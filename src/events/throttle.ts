import { EventType } from "./eventtype"
import { GameEvent } from "./gameevent"
import { AimEvent } from "./aimevent"
import { EventUtil } from "./eventutil"

/**
 * Throttle AIM events.
 */
export class Throttle {
  period: number
  basePeriod: number
  sentTime: number = 0
  apply = (_) => {}
  lastFullA: number[] | null = null

  constructor(period, apply) {
    this.period = period
    this.basePeriod = period
    this.apply = apply
  }

  send(event: GameEvent) {
    if (event.type !== EventType.AIM) {
      this.period = this.basePeriod
      this.lastFullA = null
      this.apply(event)
      return
    }

    if (performance.now() > this.sentTime + this.period) {
      const aim = event as AimEvent
      const a = EventUtil.aimToA(aim)
      const base = this.lastFullA
      const angleOnly =
        base !== null &&
        a.length === base.length &&
        a.slice(1).every((v, i) => v === base[i + 1])
      if (angleOnly) {
        aim.angleOnly = true
        try {
          this.apply(event)
        } finally {
          aim.angleOnly = false
        }
      } else {
        this.lastFullA = [...a]
        this.apply(event)
      }
      this.sentTime = performance.now()
      this.period += 100
    }
  }
}
