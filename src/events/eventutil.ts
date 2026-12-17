import { EventType } from "./eventtype"
import { GameEvent } from "./gameevent"
import { AimEvent } from "./aimevent"
import { WatchEvent } from "./watchevent"
import { HitEvent } from "./hitevent"
import { AbortEvent } from "./abortevent"
import { BreakEvent } from "./breakevent"
import { BeginEvent } from "./beginevent"
import { ChatEvent } from "./chatevent"
import { RejoinEvent } from "./rejoinevent"
import { PlaceBallEvent } from "./placeballevent"
import { RerackEvent } from "./rerackevent"
import { StartAimEvent } from "./startaimevent"
import { NotificationEvent } from "./notificationevent"
import { ScoreEvent } from "./scoreevent"
import { StationaryEvent } from "./stationaryevent"
import { ConcedeEvent } from "./concedeevent"
import { decodeCoords, encodeCoords, wireConfig } from "../utils/wire-codec"

/**
 * Live AIM is an advisory preview, superseded within 250 ms and always by HIT,
 * so it carries reduced precision as a compact integer array `A`:
 * [angle, power, pos.x, pos.y, offset.x, offset.y]. HIT, WATCHAIM, replay shots
 * and resume snapshots keep full precision because they stringify their
 * AimEvents directly and never come through `serialise`.
 */
const AIM_ANGLE_SCALE = 100
const AIM_POWER_SCALE = 10
const AIM_POS_SCALE = 100000
const AIM_OFFSET_SCALE = 10

/** Last full AIM received on this page. Compact AIMs rebuild from it. */
let lastA: number[] = []

export class EventUtil {
  /** Builds the compact wire array for an AIM event. */
  static aimToA(event: AimEvent): number[] {
    const a = [
      Math.round(event.angle * AIM_ANGLE_SCALE),
      Math.round(event.power * AIM_POWER_SCALE),
      Math.round(event.pos.x * AIM_POS_SCALE),
      Math.round(event.pos.y * AIM_POS_SCALE),
      Math.round((event.offset?.x ?? 0) * AIM_OFFSET_SCALE),
      Math.round((event.offset?.y ?? 0) * AIM_OFFSET_SCALE),
    ]
    // Trailing zero offset entries are omitted; the decoder defaults them.
    while (a.length > 4 && a[a.length - 1] === 0) a.pop()
    return a
  }

  static serialise(event: GameEvent) {
    if (event.type === EventType.AIM) {
      const aim = event as AimEvent
      const json: Record<string, unknown> = { ...aim.toJSON() }
      // No handler reads the name on AIM: a spectator's names come from BEGIN
      // and WATCHAIM, so the chattiest message does not carry it.
      delete json.playername
      delete json.angle
      delete json.power
      delete json.pos
      delete json.offset
      const a = aim.angleOnly
        ? [Math.round(aim.angle * AIM_ANGLE_SCALE)]
        : EventUtil.aimToA(aim)
      return JSON.stringify({ ...json, A: a })
    }
    if (
      wireConfig.compactWatchBalls &&
      event.type === EventType.WATCHAIM &&
      Array.isArray((event as WatchEvent).json?.balls)
    ) {
      const json = (event as WatchEvent).json
      const coords = json.balls.flatMap((b) => [b.pos.x, b.pos.y])
      return JSON.stringify({
        ...event,
        json: { ...json, balls: encodeCoords(coords) },
      })
    }
    return JSON.stringify(event)
  }

  /** Expands a packed `balls` string back to `Array<{pos: {x, y}, id}>`. */
  private static unpackWatchBalls(json) {
    if (typeof json?.balls !== "string") {
      return json
    }
    const coords = decodeCoords(json.balls)
    const balls: { pos: { x: number; y: number }; id: number }[] = []
    for (let i = 0; i < coords.length; i += 2) {
      balls.push({ pos: { x: coords[i], y: coords[i + 1] }, id: i / 2 })
    }
    return { ...json, balls }
  }

  /** Expands the compact AIM integer array back to the object form. */
  private static expandCompactAim(parsed) {
    let a = parsed.A
    if (!Array.isArray(a)) {
      return parsed
    }
    if (a.length > 1) {
      lastA = [...a]
    } else {
      a = [a[0], ...lastA.slice(1)]
    }
    const [angle, power, x, y, offsetX, offsetY] = a
    const rest = { ...parsed }
    delete rest.A
    return {
      ...rest,
      angle: (angle ?? 0) / AIM_ANGLE_SCALE,
      power: (power ?? 0) / AIM_POWER_SCALE,
      pos: [(x ?? 0) / AIM_POS_SCALE, (y ?? 0) / AIM_POS_SCALE],
      offset: [
        (offsetX ?? 0) / AIM_OFFSET_SCALE,
        (offsetY ?? 0) / AIM_OFFSET_SCALE,
      ],
    }
  }

  private static fromJson(parsed) {
    switch (parsed.type) {
      case EventType.BEGIN:
        return BeginEvent.fromJson(parsed)
      case EventType.STATIONARY:
        return new StationaryEvent()
      case EventType.AIM:
        return AimEvent.fromJson(EventUtil.expandCompactAim(parsed))
      case EventType.BREAK:
        return BreakEvent.fromJson(parsed)
      case EventType.WATCHAIM:
        return WatchEvent.fromJson(EventUtil.unpackWatchBalls(parsed.json))
      case EventType.HIT:
        return HitEvent.fromJson(parsed)
      case EventType.CHAT:
        return ChatEvent.fromJson(parsed)
      case EventType.REJOIN:
        return RejoinEvent.fromJson(parsed)
      case EventType.ABORT:
        return new AbortEvent()
      case EventType.PLACEBALL:
        return PlaceBallEvent.fromJson(parsed)
      case EventType.RERACK:
        return RerackEvent.fromJson(parsed)
      case EventType.STARTAIM:
        return StartAimEvent.fromJson()
      case EventType.NOTIFICATION:
        return NotificationEvent.fromJson(parsed)
      case EventType.SCORE:
        return ScoreEvent.fromJson(parsed)
      case EventType.CONCEDE:
        return new ConcedeEvent()
      default:
        throw new Error(`Unknown GameEvent: ${EventUtil.safeStringify(parsed)}`)
    }
  }

  static fromSerialised(data: string) {
    const parsed = JSON.parse(data)
    const event = EventUtil.fromJson(parsed)
    if ("sequence" in parsed) {
      event.sequence = parsed.sequence
    }
    if ("clientId" in parsed) {
      event.clientId = parsed.clientId
    }
    if ("playername" in parsed) {
      event.playername = parsed.playername
    }
    return event
  }

  private static safeStringify(value: unknown): string {
    try {
      if (typeof value === "string") return value
      return JSON.stringify(value)
    } catch {
      return String(value)
    }
  }
}
