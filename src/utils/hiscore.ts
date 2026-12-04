export interface HiScoreUpload {
  playername: string
  ruletype: string
  score: number
  url: string
  speedrun: boolean
  hostname: string
}

/**
 * Uploads the current player's top break to the scoreboard at game end.
 * Fire-and-forget: at most one POST, with every gate hardcoded here.
 */
export class HiScoreUploader {
  // Strictly greater than.
  private static readonly MIN_BREAK: Record<string, number> = {
    snooker: 15, // 16+
    threecushion: 8, // 9+
    sagu: 3, // 4+
    nineball: 4, // 5+
    libre: 5, // 6+
    eightball: 5, // 6+
  }

  static upload(candidate: HiScoreUpload): void {
    if (!this.qualifies(candidate)) return

    const hiscore = new URL(candidate.url)
    const api = new URL("/api/hiscore", hiscore.origin)
    api.searchParams.set("ruletype", candidate.ruletype)
    api.searchParams.set("id", candidate.playername)

    void fetch(api, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      // The scoreboard appends this body straight to the replay base URL, so it
      // must keep a leading '?' for the state to stay a query parameter.
      body: hiscore.search,
      keepalive: true,
    }).catch((error) => console.error("Hi-score upload failed", error))
  }

  static qualifies(candidate: HiScoreUpload): boolean {
    const min = this.MIN_BREAK[candidate.ruletype]
    const { playername, score, speedrun, hostname } = candidate
    return (
      min !== undefined &&
      score > min &&
      playername.length > 0 &&
      !playername.startsWith("Anon") &&
      hostname !== "localhost" &&
      hostname !== "127.0.0.1" &&
      !(speedrun && candidate.ruletype === "sagu")
    )
  }
}
