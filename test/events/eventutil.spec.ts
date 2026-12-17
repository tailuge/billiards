import { expect } from "chai"
import { Vector3 } from "three"
import { AimEvent } from "../../src/events/aimevent"
import { AbortEvent } from "../../src/events/abortevent"
import { WatchEvent } from "../../src/events/watchevent"
import { EventUtil } from "../../src/events/eventutil"
import { EventType } from "../../src/events/eventtype"
import { Table } from "../../src/model/table"
import { Rack } from "../../src/utils/rack"
import { BreakEvent } from "../../src/events/breakevent"
import { PlaceBallEvent } from "../../src/events/placeballevent"
import { zero } from "../../src/utils/three-utils"
import { ChatEvent } from "../../src/events/chatevent"
import { BeginEvent } from "../../src/events/beginevent"
import { HitEvent } from "../../src/events/hitevent"
import { ScoreEvent } from "../../src/events/scoreevent"
import { ConcedeEvent } from "../../src/events/concedeevent"

describe("EventUtil", () => {
  it("Serialise and deserialise AimEvent", (done) => {
    const event: AimEvent = new AimEvent()
    event.i = 1
    const serialised = EventUtil.serialise(event)
    const deserialised = <AimEvent>EventUtil.fromSerialised(serialised)
    expect(deserialised.type).to.equal(EventType.AIM)
    done()
  })

  it("Serialise and deserialise AbortEvent", (done) => {
    const serialised = EventUtil.serialise(new AbortEvent())
    const deserialised = EventUtil.fromSerialised(serialised)
    expect(deserialised.type).to.equal(EventType.ABORT)
    done()
  })

  it("Serialise and deserialise WatchEvent", (done) => {
    const table = new Table(Rack.diamond())
    const serialised = EventUtil.serialise(new WatchEvent(table.serialise()))
    const deserialised = EventUtil.fromSerialised(serialised)
    expect(deserialised.type).to.equal(EventType.WATCHAIM)
    done()
  })

  it("Serialise and deserialise BreakEvent", (done) => {
    const serialised = EventUtil.serialise(new BreakEvent())
    const deserialised = EventUtil.fromSerialised(serialised)
    expect(deserialised.type).to.equal(EventType.BREAK)
    done()
  })

  it("Serialise and deserialise PlaceBallEvent", (done) => {
    const serialised = EventUtil.serialise(new PlaceBallEvent(zero))
    const deserialised = EventUtil.fromSerialised(serialised)
    expect(deserialised.type).to.equal(EventType.PLACEBALL)
    done()
  })

  it("Throw on unknown event", (done) => {
    expect(() => EventUtil.fromSerialised("{}")).to.throw(
      "Unknown GameEvent: {}"
    )
    done()
  })

  it("Serialise and deserialise ChatEvent", (done) => {
    const line = {
      p1: { x: 1, y: 2 },
      p2: { x: 3, y: 4 },
      colour: "#ff0000",
    }
    const serialised = EventUtil.serialise(new ChatEvent("a", "m", line))
    const deserialised = EventUtil.fromSerialised(serialised) as ChatEvent
    expect(deserialised.type).to.equal(EventType.CHAT)
    expect(deserialised.line?.colour).to.equal("#ff0000")
    expect(deserialised.line?.p1.x).to.equal(1)
    done()
  })

  it("Serialise and deserialise BeginEvent", (done) => {
    const serialised = EventUtil.serialise(new BeginEvent())
    const deserialised = EventUtil.fromSerialised(serialised)
    expect(deserialised.type).to.equal(EventType.BEGIN)
    done()
  })

  it("Serialise and deserialise ConcedeEvent", (done) => {
    const serialised = EventUtil.serialise(new ConcedeEvent())
    const deserialised = EventUtil.fromSerialised(serialised)
    expect(deserialised.type).to.equal(EventType.CONCEDE)
    done()
  })

  it("Serialise and deserialise HitEvent", (done) => {
    const table = new Table([])
    const event = new HitEvent(table.serialise())
    event.sequence = "seq-1000"
    const serialised = EventUtil.serialise(event)
    const deserialised = EventUtil.fromSerialised(serialised)
    expect(deserialised.type).to.equal(EventType.HIT)
    expect(deserialised.sequence).to.equal("seq-1000")
    done()
  })

  it("Serialise and deserialise ScoreEvent with active player", (done) => {
    const serialised = EventUtil.serialise(new ScoreEvent(7, 3, 2, 2))
    const deserialised = EventUtil.fromSerialised(serialised) as ScoreEvent
    expect(deserialised.type).to.equal(EventType.SCORE)
    expect(deserialised.p1).to.equal(7)
    expect(deserialised.p2).to.equal(3)
    expect(deserialised.b).to.equal(2)
    expect(deserialised.active).to.equal(2)
    done()
  })

  it("Deserialise ScoreEvent without active player defaults to none", (done) => {
    const deserialised = EventUtil.fromSerialised(
      JSON.stringify({ type: EventType.SCORE, p1: 1, p2: 0, b: 0 })
    ) as ScoreEvent
    expect(deserialised.active).to.equal(0)
    done()
  })

  it("Serialise and deserialise GameEvent with playername", (done) => {
    const event = new BeginEvent()
    event.playername = "Player 1"
    const serialised = EventUtil.serialise(event)
    const deserialised = EventUtil.fromSerialised(serialised)
    expect(deserialised.playername).to.equal("Player 1")
    done()
  })

  it("Serialise and deserialise GameEvent without playername", (done) => {
    const event: AimEvent = new AimEvent()
    const serialised = EventUtil.serialise(event)
    const deserialised = EventUtil.fromSerialised(serialised)
    expect(deserialised.playername).to.be.undefined
    done()
  })

  describe("live AIM precision", () => {
    it("omits playername", (done) => {
      const event = new AimEvent()
      event.playername = "Player 1"

      const serialised = EventUtil.serialise(event)
      const json = JSON.parse(serialised)
      const decoded = EventUtil.fromSerialised(serialised) as AimEvent

      expect(json).to.not.have.property("playername")
      expect(serialised).to.not.include("Player 1")
      expect(decoded.playername).to.be.undefined
      done()
    })

    it("writes angle at 2 dp, power at 1 dp, pos at 5 dp and offset at 1 dp as integers", (done) => {
      const event = new AimEvent()
      event.angle = 0.14088277518749237
      event.power = 3.406123
      event.pos.set(-0.7566816210746765, -0.18933309614658356, 0)
      event.offset.set(0.149, -0.261, 0)

      const serialised = EventUtil.serialise(event)
      const json = JSON.parse(serialised)

      expect(json.A).to.deep.equal([14, 34, -75668, -18933, 1, -3])
      expect(json.angle).to.be.undefined
      expect(json.power).to.be.undefined
      expect(json.pos).to.be.undefined
      expect(json.offset).to.be.undefined
      json.A.forEach((v: number) => expect(typeof v).to.equal("number"))

      const decoded = EventUtil.fromSerialised(serialised) as AimEvent
      expect(decoded.angle).to.be.closeTo(0.14, 0)
      expect(decoded.power).to.be.closeTo(3.4, 0)
      expect(decoded.pos.x).to.be.closeTo(-0.75668, 0)
      expect(decoded.pos.y).to.be.closeTo(-0.18933, 0)
      expect(decoded.offset.x).to.be.closeTo(0.1, 0)
      expect(decoded.offset.y).to.be.closeTo(-0.3, 0)
      done()
    })

    it("writes zero offset slots when offset rounds to zero", (done) => {
      const event = new AimEvent()
      event.offset.set(0.04, -0.04, 0)

      const serialised = EventUtil.serialise(event)
      const json = JSON.parse(serialised)
      const decoded = EventUtil.fromSerialised(serialised) as AimEvent

      expect(json.offset).to.be.undefined
      expect(json.A).to.have.lengthOf(4)
      expect(decoded.offset.equals(new Vector3(0, 0, 0))).to.be.true
      done()
    })

    it("round-trips within half a step and leaves elevation and i", (done) => {
      const event = new AimEvent()
      event.angle = 0.123456789
      event.power = 1.23456
      event.pos.set(0.111111111, -0.222222222, 0)
      event.offset.set(0.14, -0.24, 0)
      event.elevation = 0.15
      event.i = 1

      const serialised = EventUtil.serialise(event)
      const decoded = EventUtil.fromSerialised(serialised) as AimEvent

      expect(decoded.angle).to.be.closeTo(event.angle, 5e-3)
      expect(decoded.power).to.be.closeTo(event.power, 5e-2)
      expect(decoded.pos.x).to.be.closeTo(event.pos.x, 5e-6)
      expect(decoded.pos.y).to.be.closeTo(event.pos.y, 5e-6)
      expect(decoded.pos.z).to.equal(0)
      expect(decoded.offset.x).to.be.closeTo(event.offset.x, 5e-2)
      expect(decoded.offset.y).to.be.closeTo(event.offset.y, 5e-2)
      expect(decoded.offset.z).to.equal(0)
      expect(decoded.elevation).to.be.closeTo(0.15, 1e-9)
      expect(decoded.i).to.equal(1)
      done()
    })

    it("shortens a long-tailed pos and keeps it within 5e-6", (done) => {
      const event = new AimEvent()
      event.pos.set(-0.7566816210746765, -0.18933309614658356, 0)

      const serialised = EventUtil.serialise(event)
      const json = JSON.parse(serialised)
      const decoded = EventUtil.fromSerialised(serialised) as AimEvent

      expect(json.A.slice(2, 4)).to.deep.equal([-75668, -18933])
      expect(decoded.pos.x).to.be.closeTo(event.pos.x, 5e-6)
      expect(decoded.pos.y).to.be.closeTo(event.pos.y, 5e-6)
      done()
    })

    it("writes only the angle for an angleOnly event", (done) => {
      const event = new AimEvent()
      event.angle = 0.14
      event.power = 3.4
      event.pos.set(-0.75668, -0.18933, 0)
      event.angleOnly = true

      const json = JSON.parse(EventUtil.serialise(event))

      expect(json.A).to.deep.equal([14])
      expect(json.playername).to.be.undefined
      done()
    })

    it("decodes an angle-only AIM from the last full AIM", (done) => {
      const base = new AimEvent()
      base.angle = 0.14
      base.power = 3.4
      base.pos.set(-0.75668, -0.18933, 0)
      base.offset.set(0.3, -0.2, 0)
      const full = EventUtil.serialise(base)
      expect(JSON.parse(full).A).to.have.lengthOf(6)
      EventUtil.fromSerialised(full)

      const angleOnly = new AimEvent()
      angleOnly.angle = 0.87
      angleOnly.power = 3.4
      angleOnly.pos.set(-0.75668, -0.18933, 0)
      angleOnly.offset.set(0.3, -0.2, 0)
      angleOnly.angleOnly = true
      const compact = EventUtil.serialise(angleOnly)
      expect(JSON.parse(compact).A).to.deep.equal([87])

      const decoded = EventUtil.fromSerialised(compact) as AimEvent
      expect(decoded.angle).to.be.closeTo(0.87, 1e-9)
      expect(decoded.power).to.be.closeTo(3.4, 1e-9)
      expect(decoded.pos.x).to.be.closeTo(-0.75668, 1e-9)
      expect(decoded.pos.y).to.be.closeTo(-0.18933, 1e-9)
      expect(decoded.offset.x).to.be.closeTo(0.3, 1e-9)
      expect(decoded.offset.y).to.be.closeTo(-0.2, 1e-9)
      done()
    })

    it("keeps the stored base when a later full AIM is angle-only again", (done) => {
      const base = new AimEvent()
      base.angle = 0.14
      base.power = 3.4
      base.pos.set(0.5, -0.5, 0)
      EventUtil.fromSerialised(EventUtil.serialise(base))

      const compact = new AimEvent()
      compact.angle = 0.5
      compact.power = 3.4
      compact.pos.set(0.5, -0.5, 0)
      compact.angleOnly = true
      EventUtil.fromSerialised(EventUtil.serialise(compact))

      const next = new AimEvent()
      next.angle = 0.9
      next.power = 3.4
      next.pos.set(0.5, -0.5, 0)
      next.angleOnly = true
      const decoded = EventUtil.fromSerialised(
        EventUtil.serialise(next)
      ) as AimEvent
      expect(decoded.pos.x).to.be.closeTo(0.5, 1e-9)
      expect(decoded.pos.y).to.be.closeTo(-0.5, 1e-9)
      expect(decoded.power).to.be.closeTo(3.4, 1e-9)
      done()
    })

    it("does not turn a NaN angle into a valid 0", (done) => {
      const event = new AimEvent()
      event.angle = NaN

      const json = JSON.parse(EventUtil.serialise(event))

      expect(json.A[0]).to.be.null
      done()
    })
  })
})
