export interface HiScoreUpload {
  playername: string
  ruletype: string
  score: number
  url: string
  speedrun: boolean
  practice: boolean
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
    // Non-practice three-cushion games are keyed off a "threecushion:traditional"
    // ruletype. Only the query carries the suffix; the body keeps the plain
    // ruletype that the scoreboard stores for replays.
    const traditional =
      candidate.ruletype === "threecushion" && !candidate.practice
    api.searchParams.set(
      "ruletype",
      traditional ? "threecushion:traditional" : candidate.ruletype
    )
    api.searchParams.set("id", candidate.playername)
    if (traditional) {
      // URLSearchParams escapes ':' as %3A; the scoreboard wants it literal.
      api.search = api.search.replace("%3A", ":")
    }

    void fetch(api, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      // The scoreboard appends this body straight to the replay base URL, so it
      // must keep a leading '?' for the state to stay a query parameter.
      body: traditional ? `${hiscore.search}&practice=false` : hiscore.search,
      keepalive: true,
    }).catch((error) => console.error("Hi-score upload failed", error))
  }

  static qualifies(candidate: HiScoreUpload): boolean {
    const { playername, ruletype, score, speedrun, hostname } = candidate
    const min = this.MIN_BREAK[ruletype]
    // Traditional three-cushion (practice=false) shares the tray's floor of 2.
    const traditional = ruletype === "threecushion" && !candidate.practice
    return (
      (traditional ? score >= 2 : min !== undefined && score > min) &&
      playername.length > 0 &&
      !playername.startsWith("Anon") &&
      hostname !== "localhost" &&
      hostname !== "127.0.0.1" &&
      !(speedrun && candidate.ruletype === "sagu")
    )
  }
}
