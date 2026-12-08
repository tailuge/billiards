import { Container } from "../container/container"
import { Outcome } from "../model/outcome"
import { EventType } from "./eventtype"
import { HitEvent } from "./hitevent"
import { GameEvent } from "./gameevent"
import { LinkFormatter } from "../view/link-formatter"
import { ReplayEncoder } from "../utils/replay-encoder"
import { Session } from "../network/client/session"
import { RecordEntry } from "./recordentry"

export class Recorder {
  container: Container
  linkFormatter: LinkFormatter
  entries: RecordEntry[] = []
  start = Date.now()
  breakStart: number | undefined
  breakStartTime: number | undefined

  constructor(container: Container, linkFormatter: LinkFormatter) {
    this.container = container
    this.linkFormatter = linkFormatter
  }

  get shots(): GameEvent[] {
    return this.entries.map((e) => e.event)
  }

  get states(): number[][] {
    return this.entries.map((e) => e.state)
  }

  record(event: GameEvent, _recordOrigin = "unknown") {
    let recordedEvent = event
    if (event.type === EventType.HIT) {
      recordedEvent = this.recordHitEvent(event as HitEvent)
    }

    if (
      event.type === EventType.HIT ||
      event.type === EventType.RERACK ||
      event.type === EventType.PLACEBALL ||
      event.type === EventType.SCORE
    ) {
      this.entries.push({
        state: this.container.table.shortSerialise(),
        event: recordedEvent,
        pots: 0,
        isPartOfBreak: false,
        time: Date.now(),
      })
    }
  }

  private recordHitEvent(hitEvent: HitEvent) {
    const tablejson = hitEvent.tablejson
    // recordedAim is tablejson.aim which never contains stateCheck,
    // so recordings are inherently lean without explicit stripping
    const recordedAim = tablejson.aim ?? tablejson
    if (!recordedAim?.pos) {
      throw new Error("HitEvent missing aim position")
    }

    return recordedAim
  }

  private findLastIndex(
    skipTypes: EventType[] = [EventType.RERACK, EventType.SCORE]
  ): number {
    let last = this.entries.length - 1
    while (last >= 0 && skipTypes.includes(this.entries[last].event.type)) {
      last--
    }
    return last
  }

  getPlayerNames(): { player1: string; player2: string } {
    const orderedNames = Session.getInstance().orderedNamesForHud()
    return {
      player1: orderedNames.p1Name || "Player",
      player2: orderedNames.p2Name || "Opponent",
    }
  }

  wholeGame() {
    return ReplayEncoder.createState(
      this.entries[0]?.state,
      this.entries.map((e) => e.event),
      this.start,
      Session.getInstance().myScore(),
      true,
      this.getPlayerNames(),
      this.getTableSize(),
      this.getImage(),
      this.container.rules.rulename,
      Session.isPracticeMode()
    )
  }

  getWholeGameCompressed(): string {
    const game = this.wholeGame()
    return ReplayEncoder.crush(JSON.stringify(game))
  }

  /** getWholeGameCompressed() for callers that must not throw, e.g. the
   * speedrun-result message. Returns undefined when serialisation fails. */
  getWholeGameCompressedSafe(): string | undefined {
    try {
      return this.getWholeGameCompressed()
    } catch (e) {
      console.error("Failed to encode replay data", e)
      return undefined
    }
  }

  last() {
    return this.findLastIndex()
  }

  lastShot() {
    const last = this.last()
    if (last < 0) {
      return undefined
    }
    const entry = this.entries[last]
    const events: GameEvent[] = [entry.event]
    for (let i = last + 1; i < this.entries.length; i++) {
      if (this.entries[i].event.type === EventType.SCORE) {
        events.push(this.entries[i].event)
      }
    }
    return ReplayEncoder.createState(
      entry.state,
      events,
      0,
      0,
      false,
      this.getPlayerNames(),
      this.getTableSize(),
      this.getImage(),
      this.container.rules.rulename,
      Session.isPracticeMode()
    )
  }

  currentBreak() {
    if (this.breakStart !== undefined) {
      const breakEntries = this.entries.slice(this.breakStart)
      return ReplayEncoder.createState(
        this.entries[this.breakStart].state,
        breakEntries.map((e) => e.event),
        this.breakStartTime,
        this.container.rules.previousBreak,
        false,
        this.getPlayerNames(),
        this.getTableSize(),
        this.getImage(),
        this.container.rules.rulename,
        Session.isPracticeMode()
      )
    }
    return undefined
  }

  updateBreak(
    outcome: Outcome[],
    isPartOfBreak: boolean,
    isEndOfGame: boolean,
    isOpponent: boolean = false
  ) {
    const potCount = Outcome.potCount(outcome)
    const lastIndex = this.last()
    if (lastIndex >= 0) {
      this.entries[lastIndex].pots = potCount
      this.entries[lastIndex].isPartOfBreak = isPartOfBreak
    }

    if (!isPartOfBreak) {
      this.addBreakToTray(isEndOfGame)
    }

    this.addShotToTray(
      isPartOfBreak || isEndOfGame,
      potCount,
      Outcome.pots(outcome),
      isOpponent
    )

    if (isEndOfGame) {
      this.addBreakToTray(isEndOfGame)
    }

    if (!isPartOfBreak) {
      this.breakStart = undefined
      return
    }

    if (this.breakStart === undefined) {
      this.breakStart = lastIndex
      this.breakStartTime = Date.now()
    }
  }

  addShotToTray(isPartOfBreak, potCount, balls, isOpponent = false) {
    const lastShot = this.lastShot()
    if (lastShot) {
      this.container.ballTray.addShot(
        isPartOfBreak,
        potCount,
        balls,
        lastShot,
        isOpponent
      )
    }
  }

  addBreakToTray(includeLastShot: boolean) {
    const currentBreak = this.currentBreak()
    if (!currentBreak) {
      return
    }

    const breakScore =
      this.container.rules.currentBreak === 0
        ? this.container.rules.previousBreak
        : this.container.rules.currentBreak

    if (includeLastShot) {
      this.container.ballTray.addBreak(currentBreak, breakScore)
      return
    }

    const trimmedShots = (currentBreak.shots as GameEvent[]).slice()
    while (
      trimmedShots.length > 0 &&
      (trimmedShots[trimmedShots.length - 1].type === EventType.SCORE ||
        trimmedShots[trimmedShots.length - 1].type === EventType.RERACK)
    ) {
      trimmedShots.pop()
    }

    if (trimmedShots.length === 0) {
      return
    }

    const trimmedBreak = {
      ...currentBreak,
      shots: trimmedShots,
    }
    this.container.ballTray.addBreak(trimmedBreak, breakScore)
  }

  wholeGameLink() {
    this.linkFormatter.wholeGameLink(this.wholeGame())
  }

  getPastShots(
    n: number,
    skipTypes: EventType[] = [EventType.RERACK, EventType.SCORE]
  ) {
    const shots: RecordEntry[] = []

    for (let i = this.entries.length - 1; i >= 0 && shots.length < n; i--) {
      if (!skipTypes.includes(this.entries[i].event.type)) {
        shots.unshift(this.entries[i])
      }
    }

    return shots
  }

  private getTableSize(): number {
    const urlParams = new URLSearchParams(globalThis.location?.search ?? "")
    return parseFloat(urlParams.get("tableSize") || "10")
  }

  private getImage(): string | undefined {
    const urlParams = new URLSearchParams(globalThis.location?.search ?? "")
    return urlParams.get("image") ?? undefined
  }
}
