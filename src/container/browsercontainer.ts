import { Container } from "./container"
import { ContainerConfig } from "./containerconfig"
import { Keyboard } from "../events/keyboard"
import { EventUtil } from "../events/eventutil"
import { BreakEvent } from "../events/breakevent"
import { GameEvent } from "../events/gameevent"
import {
  bounceHan,
  bounceHanBlend,
  mathavanAdapter,
} from "../model/physics/physics"
import { strongeAdapter } from "../model/physics/stronge"
import { ReplayCodec } from "../utils/replay-codec"
import { Assets } from "../view/assets"
import { SnookerConfig } from "../utils/snookerconfig"
import { ThreeCushionConfig } from "../utils/threecushionconfig"
import { logNetEvent } from "../utils/event-log"
import { Session } from "../network/client/session"
import { MessageRelay } from "../network/client/messagerelay"
import { MessagingMessageRelay } from "../network/client/messagingmessagerelay"
import { BotRelay } from "../network/bot/botrelay"
import { ScoreReporter } from "../network/client/scorereporter"
import { BeginEvent } from "../events/beginevent"
import { Logger } from "../network/bot/logger"
import { getUID } from "../utils/uid"
import { DrillPanel } from "../view/drillpanel"
import { AnalysisPanel } from "../view/analysispanel"
import { applyPhysicsParams } from "../utils/physicsparams"
import { ResumeStore } from "../utils/resumestore"
import { ResumeHandler } from "./resumehandler"
import { t } from "../utils/i18n"
import { TableConfig } from "../view/tableconfig"
import { VERSION } from "../utils/version"

/**
 * Integrate game container into HTML page
 */
export class BrowserContainer {
  container: Container
  canvas3d
  tableId
  clientId
  wss
  lobbyUrl
  ruletype
  playername: string
  replay: string | null
  messageRelay: MessageRelay | null = null
  private resumeHandler: ResumeHandler
  breakState: {
    init: any
    shots: any[]
    now: number
    score: number
    players?: { player1: string; player2: string }
    tableSize?: number
  } = {
    init: null,
    shots: [],
    now: 0,
    score: 0,
  }
  cushionModel
  spectator
  first
  assets: Assets
  now
  botMode: boolean = false
  botName: string = ""
  practiceMode: boolean = false
  drillMode: boolean = false
  analysisMode: boolean = false
  examMode: boolean = false
  speedrun: boolean = false
  localMesh: boolean = false
  freeAim: boolean = false
  collaborationMode: boolean = false
  raceTo: number | null = null
  readonly botDelay: number = 500
  constructor(canvas3d, params) {
    this.now = Date.now()
    this.playername = params.get("userName") ?? "Anon"
    this.tableId = params.get("tableId") ?? "default"
    this.clientId = params.get("userId") ?? getUID()
    this.replay = params.get("state")
    this.ruletype = params.get("ruletype") ?? "nineball"
    const lobbyUrl = params.get("lobbyUrl")
    const wss = params.get("websocketserver")
    this.lobbyUrl = lobbyUrl
    this.wss = wss
    this.canvas3d = canvas3d
    this.cushionModel = this.cushion(params.get("cushionModel"))
    this.spectator = params.has("spectator")
    this.first = params.has("first")
    this.botMode = params.has("bot")
    this.botName = params.get("bot") ?? ""
    this.practiceMode = params.has("practice")
      ? params.get("practice") !== "false"
      : this.ruletype !== "nineball"
    this.drillMode = params.has("drill")
    this.analysisMode = params.has("analysis")
    this.examMode = params.has("exam")
    this.speedrun = params.has("speedrun")
    this.localMesh = params.has("localmesh")
    this.freeAim = params.get("freeaim") === "true"
    this.collaborationMode = params.get("collaboration") === "true"
    SnookerConfig.reds = Number.parseInt(params.get("reds") ?? "15") || 15
    ThreeCushionConfig.raceTo =
      Number.parseInt(params.get("raceTo") ?? "7") || 7
    this.raceTo = params.has("raceTo") ? ThreeCushionConfig.raceTo : null
    console.log(
      `clientId: ${this.clientId} playername: ${this.playername} tableId: ${this.tableId} spectator: ${this.spectator} botMode: ${this.botMode} practiceMode: ${this.practiceMode} drillMode: ${this.drillMode}`
    )
    Session.init(
      this.clientId,
      this.playername,
      this.tableId,
      this.spectator,
      this.botMode,
      this.examMode,
      this.practiceMode,
      this.replay ? 4 : Number.parseInt(params.get("lod") ?? "4"),
      this.first,
      this.speedrun,
      params.get("tournamentId") ?? undefined
    )
    Session.getInstance().applyUrlParams(params)
    console.log(Session.getInstance())
    applyPhysicsParams(params)
    this.resumeHandler = new ResumeHandler(this)
  }

  cushion(model) {
    switch (model) {
      case "bounceHan":
        return bounceHan
      case "bounceHanBlend":
        return bounceHanBlend
      case "stronge": {
        return strongeAdapter
      }
      default:
        return mathavanAdapter
    }
  }

  private createContainer(scoreReporter: ScoreReporter) {
    // Analysis mode reuses the drill rules (no rings/popups); only its panel and
    // layout differ.
    const effectiveRuletype =
      (this.drillMode || this.analysisMode) && this.ruletype === "threecushion"
        ? "threecushion-drill"
        : this.ruletype
    const isSinglePlayer = !this.wss && !this.botMode && !this.replay
    const config: ContainerConfig = {
      element: this.canvas3d,
      log: console.log,
      assets: this.assets,
      ruletype: effectiveRuletype,
      keyboard: new Keyboard(this.canvas3d, { disabled: this.analysisMode }),
      id: this.playername,
      relay: this.messageRelay,
      messagingUrl: this.lobbyUrl ?? this.wss ?? undefined,
      scoreReporter: scoreReporter,
      replayMode: !!this.replay,
      botMode: this.botMode,
      isSinglePlayer,
      examMode: this.examMode,
      portraitMode: {
        roomVisible: !this.localMesh,
        singlePlayer: isSinglePlayer,
        replay: !!this.replay,
      },
      freeAim: this.freeAim,
      collaborationMode: this.collaborationMode,
    }
    return new Container(config)
  }

  start() {
    if (this.redirectForReplayState()) {
      return
    }

    this.assets = new Assets(this.ruletype)
    if (this.localMesh) {
      this.assets.createLocal(true)
      this.onAssetsReady()
    } else {
      this.assets.loadFromWeb(() => {
        this.onAssetsReady()
      })
    }
  }

  private initBotMode(scoreReporter: ScoreReporter) {
    this.container = this.createContainer(scoreReporter)
    this.container.init()
    const logs = new Logger()
    this.messageRelay = new BotRelay(logs, this.container)
    this.messageRelay.subscribe(this.tableId, (e) => {
      this.netEvent(e)
    })
    this.container.notify({
      type: "Info",
      title: this.ruletype,
      subtext: `Playing vs 🦞 ${this.botName}`,
      extra: "You first",
    } as const)
  }

  private initMultiplayer(scoreReporter: ScoreReporter) {
    this.messageRelay = new MessagingMessageRelay()
    this.container = this.createContainer(scoreReporter)
    this.container.init()
    if (this.wss && !this.replay && !this.spectator) {
      this.container.comment.openChat()
    }
  }

  onAssetsReady() {
    console.log(`${this.playername} assets ready`)
    const scoreReporter = new ScoreReporter()

    if (this.botMode) {
      this.initBotMode(scoreReporter)
    } else {
      this.initMultiplayer(scoreReporter)
    }

    if (this.raceTo !== null) {
      this.container.chat.showMessage(
        t("Race to: {score}", { score: this.raceTo })
      )
    }

    this.container.broadcast = (e) => {
      this.broadcast(e)
    }
    this.container.table.cushionModel = this.cushionModel
    if (this.analysisMode) {
      new AnalysisPanel(this.container)
    } else if (this.drillMode) {
      new DrillPanel(this.container)
    }
    this.setReplayLink()

    if (this.spectator) {
      this.connectRelayIfNeeded()
      this.container.eventQueue.push(new BeginEvent())
    } else {
      this.initGameLoop()
    }

    // trigger animation loops
    this.container.animate(performance.now())

    // Expose container for debugging/playwright verification
    globalThis.container = this.container
  }

  /**
   * If the replay state embeds a non-default tableSize, an image URL or an
   * explicit non-practice three-cushion flag and the URL doesn't have them yet,
   * add them and redirect so that all subsystems see the correct values from
   * the start. Returns true when a redirect was started.
   */
  private redirectForReplayState(): boolean {
    if (!this.replay) return false
    try {
      const state = this.parse(this.replay)
      const params = new URLSearchParams(globalThis.location.search)
      const stateTableSize = state.tableSize
      const stateImage: string | undefined = state.image
      const needsTableSize =
        stateTableSize !== undefined &&
        stateTableSize !== 10 &&
        !params.has("tableSize")
      const needsImage = stateImage !== undefined && !params.has("image")
      // `state.practice === false` only matches an explicit false (an absent
      // field is undefined, `true` fails). The value check keeps the redirect
      // from looping once `practice=false` is already in the URL.
      const needsPractice =
        this.ruletype === "threecushion" &&
        state.practice === false &&
        params.get("practice") !== "false"
      if (!needsTableSize && !needsImage && !needsPractice) {
        return false
      }
      const url = new URL(globalThis.location.href)
      if (needsTableSize) {
        url.searchParams.set("tableSize", String(stateTableSize))
      }
      if (needsImage) {
        url.searchParams.set("image", stateImage)
      }
      if (needsPractice) {
        url.searchParams.set("practice", "false")
      }
      globalThis.location.href = url.toString()
      return true
    } catch {
      // If parsing fails, proceed normally
      return false
    }
  }

  private async connectRelay(): Promise<void> {
    if (!(this.wss && this.messageRelay instanceof MessagingMessageRelay))
      return
    const relay = this.messageRelay
    const li = this.container.lobbyIndicator
    await li.init()
    const mc = li.getMessagingClient()
    if (!mc) return
    // The status dot and its 🔌 / ⚡ notes follow the table's own opponent
    // lifecycle. A leave is authoritative: a tab close or crash makes the
    // server publish one on unsubscribe, where lobby presence also goes quiet
    // on a heartbeat prune and would read as a disconnect that never happened.
    await relay.connect(
      mc,
      this.tableId,
      () => {
        li.setOpponentOnline(false)
        if (this.container.controller?.name === "End") {
          this.container.comment.closeChat()
          this.container.chat.showMessage(t("Return to lobby to chat"))
        }
      },
      () => li.setOpponentOnline(true),
      () => li.setOpponentOnline(true)
    )
  }

  private connectRelayIfNeeded(): void {
    this.connectRelay() // fire-and-forget for spectator path
  }

  private async initGameLoop() {
    if (this.wss) {
      // Subscribe FIRST so the relay's subscriber list is populated before
      // we connect/join the table. Without this ordering, an opponent who
      // sent BeginEvent before our subscribe() ran would drop on the floor
      // (Race 2).
      this.messageRelay?.subscribe(this.tableId, (e, msgId) => {
        this.netEvent(e, msgId)
      })
    }

    // Restore before connecting so the watermark filter is armed before any
    // buffered replay can be delivered (subscribe above only registers the
    // callback; messages start flowing once connectRelay() resolves).
    if (this.wss && !this.replay) {
      this.resumeHandler.tryResume()
    }

    await this.connectRelay()

    if (this.wss) {
      if (this.messageRelay instanceof MessagingMessageRelay && !this.replay) {
        // One-shot handshake promise; the library retries the join handshake
        // until accepted so it cannot hang.
        await this.messageRelay.awaitBothJoined()
      }
      if (!this.first) {
        this.broadcast(
          new BeginEvent({
            ruletype: this.ruletype,
            tableSize: TableConfig.tableSizeFromUrl(),
            version: VERSION.slice(2),
          })
        )
      }
    }

    if (this.replay) {
      this.startReplay(this.replay)
    } else if (this.container.isSinglePlayer) {
      this.container.eventQueue.push(new BreakEvent())
    }
  }

  netEvent(e: string, msgId?: string) {
    ResumeStore.noteMsgId(msgId)
    if (this.resumeHandler.shouldDropMessage(msgId)) {
      return
    }
    const event = EventUtil.fromSerialised(e)
    if (event.clientId === Session.getInstance().clientId) {
      return
    }
    if (this.resumeHandler.shouldTrace()) {
      this.resumeHandler.traceEvent(event)
    }

    if (!Session.getInstance().vsNotificationShown) {
      this.container.notification.clear()
    }

    logNetEvent(this.playername, event, "receive")

    const session = Session.getInstance()
    if (
      !session.vsNotificationShown &&
      !this.botMode &&
      !this.spectator &&
      session.playername &&
      session.opponentName
    ) {
      const names = session.orderedNamesForHud()
      if (names.p1Name && names.p2Name) {
        this.container.notifyLocal({
          type: "Info",
          title: `${this.ruletype}, ${names.p1Name} vs ${names.p2Name}`,
          extra:
            this.ruletype === "threecushion" || this.ruletype === "libre"
              ? t("Race to: {score}", { score: ThreeCushionConfig.raceTo })
              : undefined,
        })
        session.vsNotificationShown = true
      }
    }
    this.container.eventQueue.push(event)
  }

  broadcast(event: GameEvent) {
    if (this.messageRelay) {
      event.clientId = Session.getInstance().clientId
      event.playername = Session.getInstance().playername
      logNetEvent(this.playername, event, "broadcast")
      this.messageRelay.publish(this.tableId, EventUtil.serialise(event))
    }
  }

  setReplayLink() {
    const url = globalThis.location.href.split("?")[0]
    const redsParam =
      SnookerConfig.reds !== 15 ? `&reds=${SnookerConfig.reds}` : ""
    const prefix = `${url}?ruletype=${this.ruletype}${redsParam}&state=`
    this.container.linkFormatter.replayUrl = prefix
  }

  startReplay(replay) {
    this.breakState = this.parse(replay)
    const session = Session.getInstance()
    if (this.breakState.players) {
      session.playername = this.breakState.players.player1
      session.opponentName = this.breakState.players.player2
    }
    this.container.view.portraits.refresh()
    const orderedScores = session.orderedScoresForHud()
    this.container.updateScoreHud(orderedScores.p1, orderedScores.p2, 0, 0)
    const breakEvent = new BreakEvent(
      this.breakState.init,
      this.breakState.shots
    )
    this.container.eventQueue.push(breakEvent)
  }

  parse(s) {
    try {
      return JSON.parse(s)
    } catch {
      return ReplayCodec.decode(s)
    }
  }
}
