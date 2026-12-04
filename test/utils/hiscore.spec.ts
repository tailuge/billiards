import { HiScoreUpload, HiScoreUploader } from "../../src/utils/hiscore"

const hiScoreUri = (ruletype: string, score: number) =>
  `https://scoreboard-tailuge.vercel.app/hiscore.html?ruletype=${ruletype}&state=f~abc&score=${score}&v=1`

describe("HiScoreUploader", () => {
  let mockFetch: jest.Mock
  let originalFetch: typeof fetch

  beforeEach(() => {
    originalFetch = globalThis.fetch
    mockFetch = jest.fn().mockResolvedValue({})
    globalThis.fetch = mockFetch
    jest.spyOn(console, "error").mockImplementation(() => {})
  })

  afterEach(() => {
    globalThis.fetch = originalFetch
    jest.restoreAllMocks()
  })

  const candidate = (
    overrides: Partial<HiScoreUpload> = {}
  ): HiScoreUpload => ({
    playername: "Alice",
    ruletype: "snooker",
    score: 16,
    url: hiScoreUri("snooker", 16),
    speedrun: false,
    hostname: "billiards.tailuge.workers.dev",
    ...overrides,
  })

  it("posts the top break once with the current username", () => {
    HiScoreUploader.upload(candidate())

    expect(mockFetch).toHaveBeenCalledTimes(1)
    const [url, init] = mockFetch.mock.calls[0] as [URL, RequestInit]
    expect(url.toString()).toBe(
      "https://scoreboard-tailuge.vercel.app/api/hiscore?ruletype=snooker&id=Alice"
    )
    expect(init).toMatchObject({
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      body: "?ruletype=snooker&state=f~abc&score=16&v=1",
    })
    expect((init.headers as Record<string, string>)["Content-Type"]).toBe(
      "text/plain;charset=UTF-8"
    )
  })

  it("allows a lowercase anon name", () => {
    HiScoreUploader.upload(candidate({ playername: "anon" }))

    expect(mockFetch).toHaveBeenCalledTimes(1)
  })

  it("allows sagu outside speedrun mode", () => {
    HiScoreUploader.upload(
      candidate({ ruletype: "sagu", score: 4, url: hiScoreUri("sagu", 4) })
    )

    expect(mockFetch).toHaveBeenCalledTimes(1)
  })

  const blocked: [string, Partial<HiScoreUpload>][] = [
    ["snooker at the threshold", { score: 15 }],
    ["the Anon fallback", { playername: "Anon" }],
    ["an Anon-prefixed name", { playername: "Anon-EN" }],
    ["an empty name", { playername: "" }],
    ["localhost", { hostname: "localhost" }],
    ["loopback", { hostname: "127.0.0.1" }],
    [
      "reveal",
      { ruletype: "reveal", score: 147, url: hiScoreUri("reveal", 147) },
    ],
    [
      "sagu speedrun",
      {
        ruletype: "sagu",
        score: 9,
        speedrun: true,
        url: hiScoreUri("sagu", 9),
      },
    ],
  ]

  for (const [label, overrides] of blocked) {
    it(`does not upload ${label}`, () => {
      HiScoreUploader.upload(candidate(overrides))

      expect(mockFetch).not.toHaveBeenCalled()
    })
  }
})
