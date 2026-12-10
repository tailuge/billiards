# Auto-upload the player's top hi-run at game end

Implemented in `src/utils/hiscore.ts`, `src/controller/end.ts` and
`test/utils/hiscore.spec.ts`.

## Goal

At game end, automatically POST the current player's single highest break to the
scoreboard, but only when it clears a per-rule-type threshold, the player is not
`Anon`, the game is not on localhost, and it is not a sagu-eat speedrun.
Traditional three-cushion (non-practice) is the exception: its threshold is 2,
matching the tray's own floor.

Everything that exists today keeps working unchanged: the game-over banner still
lists the top three breaks with their trophy buttons, and `hiscore.html` still
lets a player upload manually under any initials. The gates below apply only to
the new automatic call.

## Current flow (unchanged)

- `Recorder.addBreakToTray()` → `BallTray.addBreak()` builds a `hiScoreUri` for
  breaks with `score >= 2` (`src/view/ball-tray.ts:105`).
- `End.onFirst()` calls `MatchResultHelper.getHighBreaks()` →
  `BallTray.getTopBreaks(3)` (`src/controller/end.ts:141`).
- Each banner trophy opens `hiscore.html`, which POSTs its query string to
  `POST /api/hiscore?ruletype=<type>&id=<initials>`.

`getHighBreaks()`, `BallTray`, `Notification`, `ControllerBase` and
`ScoreReporter` are not touched.

## Design

One new class in one new file, `src/utils/hiscore.ts`, plus a single call in
`End.onFirst()`. Thresholds and gates are hardcoded in the class.

```ts
// src/utils/hiscore.ts
export interface HiScoreUpload {
  playername: string
  ruletype: string
  score: number
  url: string // the existing hiScoreUri
  speedrun: boolean
  practice: boolean
  hostname: string
}

export class HiScoreUploader {
  // Strictly greater than; traditional threecushion uses >= 2 instead.
  private static readonly MIN_BREAK: Record<string, number> = {
    snooker: 15, // 16+
    threecushion: 8, // 9+ (practice only)
    sagu: 3, // 4+
    nineball: 4, // 5+
    libre: 5, // 6+
    eightball: 5, // 6+
  }

  /** Fire-and-forget: checks every gate, then makes at most one POST. */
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
      !playername.startsWith("Anon") && // case-sensitive
      hostname !== "localhost" &&
      hostname !== "127.0.0.1" &&
      !(speedrun && candidate.ruletype === "sagu")
    )
  }
}
```

- `reveal` and any unknown rule type are absent from the table, so they never
  auto-upload.
- Empty names are treated like `Anon` and skipped.
- Sagu-eat is detected by `Session.isSpeedrunMode()`; the challenge launches with
  `?ruletype=sagu&speedrun=&practice=&raceTo=32`, and `speedrun=` is truthy
  because `BrowserContainer` uses `params.has("speedrun")`.
- No AbortController, no timeout, no retry. One `fetch` per call at most.

### Call site

In `End.onFirst()`, after `highBreaks` is computed:

```ts
const top = highBreaks[0]
const session = Session.getInstance()

if (top && this.result && !Session.isSpectator()) {
  HiScoreUploader.upload({
    playername: session.playername,
    ruletype: this.container.rules.rulename,
    score: top.score,
    url: top.url,
    speedrun: Session.isSpeedrunMode(),
    practice: Session.isPracticeMode(),
    hostname: globalThis.location?.hostname ?? "",
  })
}
```

- `highBreaks[0]` is the highest break in the unchanged list; if it is below the
  threshold, the class makes no call.
- Only the current player's breaks are in the tray, so no player filter is needed.
- This sits outside the `isWinner || isSinglePlayer || isBotMode` guard, so in a
  two-player game each client uploads its own top run (the loser is not excluded).

## API notes

- The body is the existing `hiScoreUri` query string, exactly what
  `hiscore.html` forwards: `ruletype=…&state=…&score=…&v=1`. The scoreboard reads
  `request.text()` and parses it with `URLSearchParams`, so no JSON is needed.
  It keeps its leading `?` so the scoreboard can append it to the replay base URL
  unchanged.
- Non-practice three-cushion is marked on the query only: `ruletype` becomes
  `threecushion:traditional`, and the body gains a trailing `practice=false`. The
  body's own `ruletype` stays the plain `threecushion`, which is exactly what the
  scoreboard needs to return a working replay. Result:
  `POST /api/hiscore?ruletype=threecushion:traditional&id=Alice` with body
  `?ruletype=threecushion&state=…&score=9&v=1&practice=false`.
- The colon has to survive literally. `URLSearchParams` serialises it as `%3A`,
  so the query is patched back with `api.search.replace("%3A", ":")`; nothing
  else is re-encoded or re-serialised, so `state` stays byte-identical.
- The suffix is applied after `qualifies()` and only on the request: `MIN_BREAK`
  and every other lookup keep using the plain `threecushion` name.
- `practice` is `Session.isPracticeMode()`: true for every rule by default, false
  only for a three-cushion URL carrying `practice=false` (and for nineball, which
  never reaches this path as traditional). Practice three-cushion and every other
  rule type upload exactly as before, with no `practice` param in the body.
- `id` is the current username; the scoreboard uses it as the row name.
- `mode: "no-cors"` is required: the success response is a redirect to
  `/leaderboard.html` without CORS headers, so a `cors` fetch fails after the
  POST. A `text/plain` body is safelisted, so there is no preflight and the
  opaque redirect resolves. The client cannot read the result.
- `keepalive` survives an immediate "Back to Arena" click. Bodies are capped at
  64 KiB; if a very long break could exceed that, drop `keepalive` rather than
  add retry plumbing.
- The scoreboard already ignores a submission whose `state` is in the top 10, so
  a later manual trophy upload of the same break is a no-op while retained.

## Files

| File | Change |
| --- | --- |
| `src/utils/hiscore.ts` | new: `HiScoreUploader` (thresholds, gates, one fetch) |
| `src/controller/end.ts` | one guarded `HiScoreUploader.upload(...)` call |

Nothing else changes. No dependency, no Container field, no ScoreReporter method.

## Minimal test

One new file, `test/utils/hiscore.spec.ts`, mocking `fetch`:

- Allowed: `snooker` score 16, player `"Alice"` → exactly one POST to
  `/api/hiscore?ruletype=snooker&id=Alice`, `mode: "no-cors"`, `keepalive: true`,
  body containing `v=1`, `state` and `score`.
- Traditional: threecushion score 9 with `practice: false` → one POST to
  `/api/hiscore?ruletype=threecushion:traditional&id=Alice` (literal colon) with
  body `?ruletype=threecushion&state=…&score=9&v=1&practice=false`.
- Traditional floor: threecushion score 2 with `practice: false` is allowed, 1 is
  blocked.
- Not traditional: threecushion with `practice: true`, and snooker with
  `practice: false`, both stay unsuffixed and carry no `practice` in the body.
- The fixture defaults to `practice: true`, so no other case changes.
- Blocked, no fetch: snooker 15; practice threecushion 8; traditional
  threecushion 1; `"Anon"` and `"Anon-EN"`; empty name; `localhost`/`127.0.0.1`;
  sagu + speedrun.
- Allowed edge: lowercase `"anon"` is not the `Anon` prefix.

Existing banner/trophy tests need no changes. Run `yarn lint && yarn test` and
`yarn prettify` afterwards.
