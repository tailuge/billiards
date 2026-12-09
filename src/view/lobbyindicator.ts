import {
  MessagingClient,
  Lobby,
  PresenceMessage,
  ChatMessage,
} from "@tailuge/messaging"
import { Session } from "../network/client/session"
import { Rules } from "../controller/rules/rules"
import { id } from "../utils/dom"
import { LOBBY_URL } from "../network/client/constants"
import { VERSION } from "../utils/version"
import { NetworkLogger } from "../utils/network-logger"
import { getRuleEmoji, ruleTypeMap } from "../utils/utils"
import { t } from "../utils/i18n"

export class LobbyIndicator {
  private readonly element: HTMLElement | null
  private readonly countElement: HTMLSpanElement | null
  private readonly ruleElement: HTMLElement | null
  private readonly nameElement: HTMLElement | null
  private readonly iconElement: HTMLElement | null
  private readonly totalElement: HTMLElement | null
  private readonly challengePill: HTMLElement | null
  private messagingClient: MessagingClient | null = null
  private initPromise: Promise<void> | null = null
  private lobby: Lobby | null = null
  private count = 0
  private challenger: {
    userId: string
    userName: string
    ruleType: string
    options?: Record<string, string>
    tournamentId?: string
    // Carried so the Accept redirect can name the table the player accepted;
    // without it the lobby has to invent a new one (see getLobbyUrl).
    tableId?: string
    nextTurnId?: string
  } | null = null
  private readonly rules: Rules
  private readonly ruleType: string
  private readonly tableSize: number
  private readonly freeAim: boolean
  private static readonly NCHAN_URL = "https://billiards-network.onrender.com"
  private static readonly OFFLINE_ANNOUNCEMENT_DELAY_MS = 30_000
  private readonly messagingUrl: string
  private currentTableId: string | null = null
  private readonly replayMode: boolean
  private readonly isSpectator: boolean
  /**
   * The session's own name — the URL-seeded `?userName=`, or "Anon" — captured
   * once at construction. `BrowserContainer.startReplay()` later overwrites
   * `Session.playername` with the replay footage's player 1, and this indicator
   * re-renders on every presence change, so reading the session at render time
   * would label the watcher with the recorded player's name.
   */
  private readonly userName: string
  private opponentOnline: boolean | null = null
  /** Set once the opponent has been seen at our table, so their first
   * appearance reads as "joined", not "reconnected". */
  private opponentSeen = false
  private users: PresenceMessage[] = []
  private readonly onChatMessage: ((msg: string) => void) | undefined
  private readonly isEnd: (() => boolean) | undefined
  private readonly offlineHandler: () => void
  private lobbyLeaveTimer: ReturnType<typeof setTimeout> | null = null
  private offlineAnnouncementTimer: ReturnType<typeof setTimeout> | null = null
  private offlineAnnounced = false

  constructor(
    botMode: boolean,
    replayMode: boolean,
    rules: Rules,
    onChatMessage?: (msg: string) => void,
    messagingUrl?: string,
    isEnd?: () => boolean
  ) {
    this.offlineHandler = () => {
      this.onChatMessage?.("🚫")
    }
    this.rules = rules
    this.replayMode = replayMode
    this.onChatMessage = onChatMessage
    this.isEnd = isEnd
    const isInsecure =
      messagingUrl?.startsWith("ws://") || messagingUrl?.startsWith("http://")
    const httpProtocol = isInsecure ? "http" : "https"
    this.messagingUrl = messagingUrl
      ? `${httpProtocol}://${messagingUrl.replace(/^(https?|wss?):\/\//, "")}`
      : LobbyIndicator.NCHAN_URL
    this.isSpectator = Session.getInstance().spectator
    this.userName = Session.getInstance().playername || "Anon"
    this.tableSize = parseFloat(
      new URLSearchParams(globalThis.location?.search ?? "").get("tableSize") ||
        "10"
    )
    this.freeAim =
      new URLSearchParams(globalThis.location?.search ?? "").get("freeaim") ===
      "true"
    if (botMode) {
      this.ruleType = `${this.rules.rulename}-bot`
    } else if (Session.isExamMode()) {
      this.ruleType = `${this.rules.rulename}-exam`
    } else if (Session.isSpeedrunMode()) {
      // Sagu speedruns are the k-food challenge, so the lobby shows the bowl
      // ("-eat") rather than the running shoe for them.
      const suffix = this.rules.rulename === "sagu" ? "-eat" : "-speedrun"
      this.ruleType = `${this.rules.rulename}${suffix}`
    } else if (replayMode) {
      this.ruleType = "replay"
    } else if (Session.getInstance().spectator) {
      this.ruleType = "spectator"
    } else {
      this.ruleType = this.rules.rulename
    }
    const clubName = new URLSearchParams(globalThis.location?.search ?? "").get(
      "clubName"
    )
    if (clubName) {
      this.ruleType = `${this.ruleType}-club`
    }
    this.element = id("lobbyOverlay")
    this.countElement = this.element?.querySelector(
      ".lobby-count"
    ) as HTMLSpanElement
    this.ruleElement = this.part(".lobby-rule")
    this.nameElement = this.part(".lobby-name")
    this.iconElement = this.part(".lobby-icon")
    this.totalElement = this.part(".lobby-total")
    this.challengePill = id("challengePill")
    this.setupElement()
  }

  /**
   * One part of the pill. The parts are elements in index.html and only their
   * text is ever set, because the name arrives unsanitised from `?userName=`:
   * building this row as markup would let a player name run as HTML.
   */
  private part(selector: string): HTMLElement | null {
    return this.countElement?.querySelector(selector) as HTMLElement | null
  }

  private setupElement(): void {
    if (!this.element) return

    // Caption under the crossed swords, hinting that the ✅ beside them accepts.
    const hint = id("challengeHint")
    if (hint) {
      hint.textContent = t("Accept challenge")
    }

    if (this.element instanceof HTMLAnchorElement) {
      this.element.setAttribute("target", "_self")
      this.element.setAttribute("rel", "noopener")
    } else {
      this.element.style.cursor = "pointer"
    }

    this.element.addEventListener("click", (e) => {
      // Two-player games stay put; only the status light (above) is clickable.
      if (this.isTwoPlayerGame()) {
        e.preventDefault()
        e.stopPropagation()
        return
      }

      if (!(this.element instanceof HTMLAnchorElement)) {
        if (typeof globalThis.open === "function") {
          globalThis.open(this.getLobbyUrl(), "_self")
        }
      }
    })

    id("challengeDecline")?.addEventListener("click", (e) => {
      e.stopPropagation()
      if (this.lobby && this.challenger) {
        this.lobby.declineChallenge(this.challenger.userId, this.ruleType)
      }
      this.challenger = null
      this.updateDisplay()
    })

    id("challengeAccept")?.addEventListener("click", () => {
      if (typeof globalThis.open !== "function") return
      const url = this.getLobbyUrl(true)
      // An embedded game must not steer the host page or vanish from under it,
      // so in an iframe the lobby gets its own tab. That leaves this game
      // running, so it also drops its presence: otherwise the lobby still lists
      // it at the old table and the accepted game has two clients on one table.
      if (this.isEmbedded()) {
        globalThis.open(url, "_blank")
        void this.lobby?.leave()
        return
      }
      globalThis.open(url, "_self")
    })
  }

  /** Whether this page is framed, where navigating it would steer the host. */
  private isEmbedded(): boolean {
    // Local runs are often framed by another project's harness, where a new
    // tab would break its tests. Only a framed page on a real host counts.
    const host = globalThis.location?.hostname ?? ""
    if (host.includes("localhost")) return false
    return globalThis.self !== globalThis.top
  }

  async init(): Promise<void> {
    if (!this.element) return
    if (this.initPromise) return this.initPromise
    this.initPromise = this.doInit()
    return this.initPromise
  }

  private async doInit(): Promise<void> {
    if (!this.element) return
    NetworkLogger.logLobby("init")

    const userId = Session.getInstance().clientId

    this.messagingClient = new MessagingClient({
      baseUrl: this.messagingUrl,
      // Presence frames are the bulk of the lobby's traffic; slimPresence sends
      // them in the server's compact name-table form instead of full JSON.
      slimPresence: true,
    })
    this.messagingClient.setVersion(VERSION.slice(2))
    this.messagingClient.start()

    const params = new URLSearchParams(globalThis.location?.search ?? "")
    this.currentTableId = params.get("tableId")

    const tournamentId = Session.getInstance().tournamentId
    const presence: {
      messageType: "presence"
      type: "join"
      userId: string
      userName: string
      ruleType: string
      tableId?: string
      arenaId?: string
      isSpectator?: boolean
      options?: Record<string, string>
    } = {
      messageType: "presence",
      type: "join",
      userId,
      userName: this.userName,
      ruleType: this.ruleType,
      options: {
        ...(this.tableSize !== 10 && { tableSize: String(this.tableSize) }),
        ...(this.freeAim && { freeaim: "true" }),
      },
      ...(this.isSpectator && { isSpectator: true }),
      ...(tournamentId && { arenaId: tournamentId }),
    }
    if (this.currentTableId) {
      presence.tableId = this.currentTableId
    }

    this.lobby = await this.messagingClient.joinLobby(presence, {
      onReconnect: () => {
        NetworkLogger.logLobby("lobby reconnect")
        NetworkLogger.logGame("lobby reconnect")
        this.onChatMessage?.("📶")
      },
    })
    NetworkLogger.logLobby("joined")
    globalThis.addEventListener?.("offline", this.offlineHandler)

    this.lobby.onUsersChange((users) => {
      this.users = users
      this.count = users.length
      const opponentId = Session.getInstance().opponentClientId
      if (opponentId) {
        const wasOnline = this.opponentOnline
        this.opponentOnline = this.isOpponentPresent(users, opponentId)
        this.handleOpponentStatusChange(wasOnline, opponentId)
      } else {
        this.opponentOnline = null
      }
      this.updateDisplay()
    })

    this.lobby.onChat((chat: ChatMessage) => {
      const sender = this.users.find((u) => u.userId === chat.senderId)
      const senderName = sender ? sender.userName : "Unknown"
      this.onChatMessage?.(`[${senderName}: ${chat.text}]`)
    })

    this.lobby.onChallenge((challenge) => {
      NetworkLogger.logLobby(`challenge: ${challenge.type}`)
      if (challenge.type === "offer") {
        this.challenger = {
          userId: challenge.challengerId,
          userName: challenge.challengerName,
          ruleType: challenge.ruleType,
          options: challenge.options,
          tournamentId: challenge.options?.tournamentId,
          tableId: challenge.tableId,
          nextTurnId: challenge.nextTurnId,
        }
      } else if (challenge.type === "decline" || challenge.type === "cancel") {
        this.challenger = null
      }
      this.updateDisplay()
    })

    this.updateDisplay()
  }

  /** Expose the MessagingClient for use by MessagingMessageRelay. */
  getMessagingClient(): MessagingClient | null {
    return this.messagingClient
  }

  /** Leave the lobby once the game has been idle in End, so no ghost presence lingers. */
  scheduleLeave(delayMs: number): void {
    this.cancelScheduledLeave()
    this.lobbyLeaveTimer = setTimeout(() => {
      this.lobbyLeaveTimer = null
      void this.lobby?.leave()
    }, delayMs)
  }

  private cancelScheduledLeave(): void {
    if (this.lobbyLeaveTimer !== null) {
      clearTimeout(this.lobbyLeaveTimer)
      this.lobbyLeaveTimer = null
    }
  }

  setTableId(tableId: string | null | undefined): void {
    this.currentTableId = tableId ?? null
    if (this.lobby) {
      const tournamentId = Session.getInstance().tournamentId
      this.lobby.updatePresence({
        tableId: tableId ?? undefined,
        ...(tournamentId && { arenaId: tournamentId }),
        options: {
          ...(this.tableSize !== 10 && { tableSize: String(this.tableSize) }),
          ...(this.freeAim && { freeaim: "true" }),
        },
      })
    }
  }

  private updateDisplay(): void {
    if (!this.element) return
    const challenged = this.challenger !== null

    this.updateCountDisplay()
    this.updateChallengePill(challenged)

    this.element.setAttribute(
      "aria-label",
      challenged
        ? `${this.element.textContent?.trim() ?? ""} CHALLENGE FROM ${this.challenger!.userName}`
        : (this.element.textContent?.trim() ?? "")
    )

    if (this.element instanceof HTMLAnchorElement) {
      this.element.setAttribute("href", this.getLobbyUrl())
    }
  }

  private updateCountDisplay(): void {
    if (!this.countElement) return

    const session = Session.getInstance()
    const isTwoPlayer = this.isTwoPlayerGame()

    this.renderRow()

    // The status light is a drawn dot (see .lobby-count::after), and this
    // attribute is what colours it. The state lives on the count element rather
    // than in markup because that is the element the dot is painted on, and the
    // one that outlives the per-part render below.
    //
    // "unknown" is the neutral grey third state: no opponent id, a bot, replay
    // or spectate, or a two-player game whose first presence snapshot has not
    // landed yet. Kept rather than omitted so the dot is always present and the
    // pill cannot change width when a real state arrives.
    let opponent = "unknown"
    if (isTwoPlayer) {
      if (this.opponentOnline === true) {
        opponent = "online"
      } else if (this.opponentOnline === false) {
        opponent = "offline"
      }
    }
    this.countElement.dataset.opponent = opponent

    // One entry per name; a name playing a game carries its rule emoji so the
    // tooltip shows e.g. "veli ④" for a sagu player. ruleType is absent for
    // users idling in the lobby, and unknown bases (replay, spectator) are
    // left unadorned rather than printed as text.
    const otherUsers = new Map<string, string>()
    for (const u of this.users) {
      if (u.userId === session.clientId || otherUsers.has(u.userName)) continue
      const base = u.ruleType?.split("-")[0]
      const emoji = base ? ruleTypeMap[base]?.emoji : undefined
      otherUsers.set(u.userName, emoji ? `${u.userName} ${emoji}` : u.userName)
    }
    const entries = [...otherUsers.values()].sort()

    if (entries.length > 0) {
      this.countElement.title = `Online:\n${entries.join("\n")}`
    } else {
      this.countElement.removeAttribute("title")
    }
  }

  /**
   * Writes the pill's text: the game mark, the name, the lobby icon and the
   * count. Text only, never markup — the name arrives unsanitised from
   * `?userName=`, so it can only ever become a text node. Each part is its own
   * element in index.html so the row can centre and size them separately,
   * instead of one anonymous flex item holding the whole line.
   */
  private renderRow(): void {
    if (this.ruleElement) {
      // The same map the tooltip uses, read from rules.rulename rather than
      // ruleType: in replay and spectate that is the presence label ("replay"),
      // while the rules still name the game being watched. An unknown base
      // hides the mark rather than printing the label as text.
      const base = this.rules.rulename.split("-")[0]
      const emoji = ruleTypeMap[base]?.emoji
      this.ruleElement.hidden = !emoji
      this.ruleElement.textContent = emoji ?? ""
    }

    if (this.nameElement) {
      // Not session.playername: in replay that has already been overwritten
      // with the footage's player 1 (see the userName field).
      this.nameElement.textContent = this.userName
    }

    if (this.iconElement) {
      this.iconElement.textContent = this.isSpectator ? "👀" : "👥"
    }

    // Its own element so the CSS can hold a two-digit slot for the number: as a
    // bare text node it had no box to size, so the tenth user widened the pill
    // and slid the challenge row aside.
    if (this.totalElement) {
      this.totalElement.textContent = String(this.count)
    }
  }

  private updateChallengePill(challenged: boolean): void {
    if (!this.challengePill) return

    this.challengePill.hidden = !challenged
    if (challenged) {
      const textNode = this.challengePill.childNodes[0]
      const msg = `${getRuleEmoji(this.challenger!.ruleType)} ${this.challenger!.userName} `
      if (textNode?.nodeType === Node.TEXT_NODE) {
        textNode.textContent = msg
      } else {
        this.challengePill.prepend(msg)
      }
    }
  }

  /**
   * @param accept true only for the challenge pill's Accept button, which hands
   *   the accepted tableId to the lobby. The plain lobby link stays a
   *   re-challenge so returning to the lobby never joins an unaccepted game.
   */
  private getLobbyUrl(accept = false): string {
    const url = new URL(LOBBY_URL)
    const session = Session.getInstance()

    if (this.replayMode) {
      return url.toString()
    }

    // if this page was loaded with query param test then set the user name
    const params = new URLSearchParams(globalThis.location?.search ?? "")
    if (params.get("test")) {
      url.searchParams.set("userName", session.playername)
      url.searchParams.set("userId", session.clientId)
    }

    // if the userName is Anon set userId in search params. Allows for challenges
    if (session.playername == "Anon") {
      url.searchParams.set("userId", session.clientId)
    }

    if (!this.challenger) {
      return url.toString()
    }

    url.searchParams.set("action", "join")
    url.searchParams.set("ruletype", this.challenger.ruleType)
    url.searchParams.set("opponent.userId", this.challenger.userId)
    url.searchParams.set("opponent.userName", this.challenger.userName)

    if (accept && this.challenger.tableId) {
      url.searchParams.set("acceptTableId", this.challenger.tableId)
      if (this.challenger.nextTurnId) {
        url.searchParams.set("nextTurnId", this.challenger.nextTurnId)
      }
    }

    // Forward the rule options (tableSize, reds, raceTo, shotClock, freeaim,
    // collaboration, practice, ...) so the lobby can re-issue the challenge with
    // the same settings. Without these the accepted game falls back to defaults
    // (e.g. full-size snooker with 15 reds). Keys that would clobber the
    // handoff/system params set above are ignored, since options originate from
    // the challenger and must not redirect this session elsewhere.
    const reserved = new Set([
      "action",
      "ruletype",
      "opponent.userId",
      "opponent.userName",
      "tournamentId",
      "userId",
      "userName",
      "tableId",
      "first",
      "spectator",
      "lod",
      "flip",
      "nextTurnId",
    ])
    for (const [key, value] of Object.entries(this.challenger.options ?? {})) {
      if (!reserved.has(key)) {
        url.searchParams.set(key, String(value))
      }
    }

    if (this.challenger.tournamentId) {
      url.searchParams.set("tournamentId", this.challenger.tournamentId)
    }

    return url.toString()
  }

  private isOpponentPresent(
    users: PresenceMessage[],
    opponentId: string
  ): boolean {
    const session = Session.getInstance()
    return users.some(
      (u) =>
        u.userId === opponentId &&
        u.tableId === (this.currentTableId || session.tableId)
    )
  }

  private isTwoPlayerGame(): boolean {
    const session = Session.getInstance()
    const opponentId = session.opponentClientId
    // practiceMode defaults to true for every rule except nineball, so it
    // cannot be used here — a real opponent is identified by opponentClientId.
    return (
      !!opponentId &&
      opponentId !== "bot" &&
      !session.botMode &&
      !session.spectator &&
      !this.replayMode
    )
  }

  private handleOpponentStatusChange(
    wasOnline: boolean | null,
    opponentId: string
  ): void {
    const isOnline = this.opponentOnline === true
    const hadBeenSeen = this.opponentSeen
    if (isOnline) {
      this.opponentSeen = true
    }
    if (wasOnline !== false && this.opponentOnline === false) {
      NetworkLogger.logLobby(`opponent offline: ${opponentId}`)
    }
    // Only announce real transitions: an initial offline read (no opponent in
    // the lobby yet) must not look like a disconnect, and the opponent's first
    // appearance must not look like a reconnect. Chat is informational —
    // sending is deliberately left enabled.
    if (!this.isTwoPlayerGame()) return
    if (wasOnline === true && !isOnline) {
      this.scheduleOfflineAnnouncement()
    } else if (wasOnline === false && isOnline && hadBeenSeen) {
      const hadAnnounced = this.offlineAnnounced
      this.cancelOfflineAnnouncement()
      if (hadAnnounced) {
        this.onChatMessage?.("⚡")
      }
    }
  }

  /**
   * A tab switch pauses the library's lobby heartbeat, which can briefly look
   * like the opponent left. Keep the plug back long enough for a reconnect to
   * cancel it, except once the game is over, where the disconnect is final.
   */
  private scheduleOfflineAnnouncement(): void {
    this.cancelOfflineAnnouncement()
    if (this.isEnd?.()) {
      this.announceOffline()
      return
    }
    this.offlineAnnouncementTimer = setTimeout(() => {
      this.offlineAnnouncementTimer = null
      this.announceOffline()
    }, LobbyIndicator.OFFLINE_ANNOUNCEMENT_DELAY_MS)
  }

  private announceOffline(): void {
    this.offlineAnnounced = true
    this.onChatMessage?.("🔌")
  }

  private cancelOfflineAnnouncement(): void {
    if (this.offlineAnnouncementTimer !== null) {
      clearTimeout(this.offlineAnnouncementTimer)
      this.offlineAnnouncementTimer = null
    }
    this.offlineAnnounced = false
  }

  async stop(): Promise<void> {
    this.cancelScheduledLeave()
    this.cancelOfflineAnnouncement()
    try {
      globalThis.removeEventListener?.("offline", this.offlineHandler)
      if (this.lobby) {
        await this.lobby.leave()
      }
      if (this.messagingClient) {
        await this.messagingClient.stop()
      }
    } catch {
      // Ignore shutdown failures.
    }
  }
}
