import { Container } from "../../src/container/container"
import { EventType } from "../../src/events/eventtype"
import { Session } from "../../src/network/client/session"
import { Assets } from "../../src/view/assets"
import { LinkFormatter } from "../../src/view/link-formatter"
import { canvas3d, initDom } from "./dom"

initDom()

describe("LinkFormatter", () => {
  let container: Container

  beforeEach(() => {
    container = new Container({
      element: canvas3d,
      log: () => {},
      assets: Assets.localAssets(),
    })
  })

  it("wholeGameLink should add a link to the ball tray", () => {
    const game = {
      shots: [
        { type: EventType.AIM },
        { type: EventType.SCORE },
        { type: EventType.PLACEBALL },
        { type: EventType.AIM },
        { type: EventType.RERACK },
      ],
    }

    container.linkFormatter.wholeGameLink(game)

    expect(container.ballTray.entries).toHaveLength(1)
    const entry = container.ballTray.entries[0]
    expect(entry.icon).toBe("Ⓡ")
    expect(entry.label).toBe("Whole Game")
  })

  it("getReplayUri should return a valid URI", () => {
    const uri = container.linkFormatter.getReplayUri({ test: 1 })
    expect(uri).toBeTruthy()
  })

  it("getHiScoreUri should return a valid URI with ruletype", () => {
    const uri = container.linkFormatter.getHiScoreUri({ test: 1 }, 10)
    expect(uri).toContain("hiscore.html")
    expect(uri).toContain("ruletype=")
  })

  it("getHiScoreUri should include score and version params", () => {
    const state = { test: 1 }
    const score = 10
    const uri = container.linkFormatter.getHiScoreUri(state, score)

    const url = new URL(uri)

    expect(url.searchParams.get("score")).toBe("10")
    expect(url.searchParams.get("v")).toBe("1")
  })

  it("getHiScoreUri should not include the recorder's identity", () => {
    const uri = container.linkFormatter.getHiScoreUri({ test: 1 }, 10)
    const url = new URL(uri)

    expect(url.searchParams.has("userName")).toBe(false)
    expect(url.searchParams.has("userId")).toBe(false)
  })

  describe("three cushion traditional board", () => {
    const formatterFor = (rulename: string) =>
      new LinkFormatter({ rules: { rulename } } as any)

    afterEach(() => {
      jest.restoreAllMocks()
    })

    it("should mark a non-practice three cushion break with practice=false", () => {
      jest.spyOn(Session, "isPracticeMode").mockReturnValue(false)
      const url = new URL(
        formatterFor("threecushion").getHiScoreUri({ test: 1 }, 10)
      )

      expect(url.searchParams.get("ruletype")).toBe("threecushion")
      expect(url.searchParams.get("practice")).toBe("false")
    })

    it("should leave practice three cushion unmarked", () => {
      jest.spyOn(Session, "isPracticeMode").mockReturnValue(true)
      const url = new URL(
        formatterFor("threecushion").getHiScoreUri({ test: 1 }, 10)
      )

      expect(url.searchParams.has("practice")).toBe(false)
    })

    it("should leave other rule types unmarked", () => {
      jest.spyOn(Session, "isPracticeMode").mockReturnValue(false)
      const url = new URL(
        formatterFor("nineball").getHiScoreUri({ test: 1 }, 10)
      )

      expect(url.searchParams.has("practice")).toBe(false)
    })
  })
})
