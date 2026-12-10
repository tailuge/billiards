import { Container } from "../container/container"
import { Session } from "../network/client/session"
import { ReplayEncoder } from "../utils/replay-encoder"

export class LinkFormatter {
  container: Container
  replayUrl: string = ""
  hiScoreUrl = "https://scoreboard-tailuge.vercel.app/hiscore.html"

  constructor(container: Container) {
    this.container = container
  }

  getReplayUri(state: any): string {
    const serialised = typeof state === "string" ? state : JSON.stringify(state)
    const compressed = ReplayEncoder.crush(serialised)
    return `${this.replayUrl}${ReplayEncoder.fullyEncodeURI(compressed)}`
  }

  getHiScoreUri(state: any, score: number): string {
    state.score = score
    const serialised = JSON.stringify(state)
    const compressed = ReplayEncoder.crush(serialised)
    // A non-practice three-cushion break belongs on the traditional board. The
    // scoreboard keys that board off `practice=false` while the ruletype stays
    // plain `threecushion`, so the stored body and its replay URL remain valid
    // for this game. Practice three-cushion and every other rule are unchanged.
    const practice =
      this.container.rules.rulename === "threecushion" &&
      !Session.isPracticeMode()
        ? "&practice=false"
        : ""
    // Identity (userId/userName) is deliberately omitted: the hi-score replay
    // is shared publicly and must not expose the recorder's name.
    return `${this.hiScoreUrl}?ruletype=${
      this.container.rules.rulename
    }&state=${ReplayEncoder.fullyEncodeURI(compressed)}&score=${score}&v=1${practice}`
  }

  wholeGameLink(game: any) {
    this.container.ballTray.addGame(game)
  }
}
