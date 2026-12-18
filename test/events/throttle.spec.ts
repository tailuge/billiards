import { expect } from "chai"
import { Throttle } from "../../src/events/throttle"
import { EventType } from "../../src/events/eventtype"
import { GameEvent } from "../../src/events/gameevent"
import { AimEvent } from "../../src/events/aimevent"
import { EventUtil } from "../../src/events/eventutil"

class MockEvent extends GameEvent {
  constructor(type: EventType) {
    super()
    this.type = type
  }
  applyToController(controller: any) {
    return controller
  }
}

function aim(angle: number, power = 3, x = 1, y = 2): AimEvent {
  const event = new AimEvent()
  event.angle = angle
  event.power = power
  event.pos.set(x, y, 0)
  return event
}

describe("Throttle", () => {
  let nowValue = 1000
  let originalNow: any

  beforeEach(() => {
    nowValue = 1000
    originalNow = performance.now
    performance.now = () => nowValue
  })

  afterEach(() => {
    performance.now = originalNow
  })

  it("should immediately send a non-AIM message", () => {
    let sentEvent: any = null
    const throttle = new Throttle(250, (event) => {
      sentEvent = event
    })
    const event = new MockEvent(EventType.HIT)
    throttle.send(event)
    expect(sentEvent).to.equal(event)
  })

  it("should immediately send the first AIM message", () => {
    let sentEvent: any = null
    const throttle = new Throttle(250, (event) => {
      sentEvent = event
    })
    const event = aim(0.1)
    throttle.send(event)
    expect(sentEvent).to.equal(event)
  })

  it("should skip subsequent AIM messages if sent within the period", () => {
    const sentEvents: any[] = []
    const throttle = new Throttle(250, (event) => {
      sentEvents.push(event)
    })

    const event1 = aim(0.1)
    const event2 = aim(0.2)

    throttle.send(event1)
    nowValue += 100 // 100ms later
    throttle.send(event2)

    expect(sentEvents).to.have.lengthOf(1)
    expect(sentEvents[0]).to.equal(event1)
  })

  it("should send AIM message if sent after the period", () => {
    const sentEvents: any[] = []
    const throttle = new Throttle(250, (event) => {
      sentEvents.push(event)
    })

    const event1 = aim(0.1)
    const event2 = aim(0.2)

    throttle.send(event1)
    nowValue += 351 // 351ms later (period grew to 350)
    throttle.send(event2)

    expect(sentEvents).to.have.lengthOf(2)
    expect(sentEvents[0]).to.equal(event1)
    expect(sentEvents[1]).to.equal(event2)
  })

  it("should always send non-AIM messages even if an AIM was just sent", () => {
    const sentEvents: any[] = []
    const throttle = new Throttle(250, (event) => {
      sentEvents.push(event)
    })

    const event1 = aim(0.1)
    const event2 = new MockEvent(EventType.HIT)

    throttle.send(event1)
    nowValue += 100 // 100ms later
    throttle.send(event2)

    expect(sentEvents).to.have.lengthOf(2)
    expect(sentEvents[0]).to.equal(event1)
    expect(sentEvents[1]).to.equal(event2)
  })

  it("should NOT send skipped AIM messages when a subsequent non-AIM message is sent", () => {
    const sentEvents: any[] = []
    const throttle = new Throttle(250, (event) => {
      sentEvents.push(event)
    })

    const event1 = aim(0.1)
    const event2 = aim(0.2)
    const event3 = new MockEvent(EventType.HIT)

    throttle.send(event1)
    nowValue += 100
    throttle.send(event2) // Should be skipped in new implementation, but pending in old
    nowValue += 50
    throttle.send(event3) // Should be sent immediately

    expect(sentEvents).to.have.lengthOf(2)
    expect(sentEvents[0]).to.equal(event1)
    expect(sentEvents[1]).to.equal(event3)
  })

  it("marks an AIM angle-only when only the rounded angle changed", () => {
    const sent: { event: AimEvent; flag: boolean; json: any }[] = []
    const throttle = new Throttle(250, (event) => {
      const aimEvent = event as AimEvent
      sent.push({
        event: aimEvent,
        flag: aimEvent.angleOnly,
        json: JSON.parse(EventUtil.serialise(aimEvent)),
      })
    })

    const first = aim(0.1)
    const second = aim(0.2)

    throttle.send(first)
    nowValue += 351
    throttle.send(second)

    expect(sent).to.have.lengthOf(2)
    expect(sent[0].flag).to.equal(false)
    expect(sent[0].json.A).to.deep.equal([10, 30, 100000, 200000])
    expect(sent[1].flag).to.equal(true)
    expect(sent[1].json.A).to.deep.equal([20])
    expect(sent[1].json.angleOnly).to.be.undefined
    expect(second.angleOnly).to.equal(false)
  })

  it("sends a full AIM when power, pos or offset changes", () => {
    const flags: boolean[] = []
    const throttle = new Throttle(250, (event) => {
      flags.push((event as AimEvent).angleOnly)
    })

    throttle.send(aim(0.1))
    nowValue += 351
    throttle.send(aim(0.2, 4))
    nowValue += 451
    throttle.send(aim(0.3, 4, 5))
    nowValue += 551
    const withOffset = aim(0.4, 4, 5)
    withOffset.offset.set(0.1, 0, 0)
    throttle.send(withOffset)
    nowValue += 651
    const sameAsBase = aim(0.5, 4, 5)
    sameAsBase.offset.set(0.1, 0, 0)
    throttle.send(sameAsBase)

    expect(flags).to.deep.equal([false, false, false, false, true])
  })

  it("compares rounded integers, so sub-resolution motion stays angle-only", () => {
    const flags: boolean[] = []
    const throttle = new Throttle(250, (event) => {
      flags.push((event as AimEvent).angleOnly)
    })

    throttle.send(aim(0.100001, 3, 1, 2))
    nowValue += 351
    throttle.send(aim(0.100002, 3, 1, 2))

    expect(flags).to.deep.equal([false, true])
  })

  it("sends a full AIM after a non-AIM event reset", () => {
    const flags: boolean[] = []
    const throttle = new Throttle(250, (event) => {
      if (event.type === EventType.AIM) {
        flags.push((event as AimEvent).angleOnly)
      }
    })

    throttle.send(aim(0.1))
    nowValue += 251
    throttle.send(new MockEvent(EventType.HIT))
    nowValue += 251
    throttle.send(aim(0.2, 3, 1, 2))

    expect(flags).to.deep.equal([false, false])
  })

  it("grows the period by 100ms per sent AIM and resets it on a non-AIM event", () => {
    const sentEvents: any[] = []
    const throttle = new Throttle(250, (event) => {
      sentEvents.push(event)
    })

    throttle.send(aim(0.1))
    nowValue += 351
    throttle.send(aim(0.2))
    nowValue += 351 // period is now 450, so this is skipped
    throttle.send(aim(0.3))
    expect(sentEvents).to.have.lengthOf(2)

    throttle.send(new MockEvent(EventType.HIT))
    nowValue += 251
    throttle.send(aim(0.4))
    expect(sentEvents).to.have.lengthOf(4)
  })
})
