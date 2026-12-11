# Arena mode: Crowd instead of Room

Plan for the arena/tournament cutover, now implemented.

## Goal

In arena (tournament) mode, construct `Crowd` in place of `Room`, drop the wall
portraits, and remove the `?crowd=N` URL parameter so the crowd always uses its
own defaults. Outside arena mode nothing changes.

## Decisions taken

- **Mode predicate:** `Session.getInstance().tournamentId` (set from
  `?tournamentId=`). It is already the flag `room.ts` and `crowd.ts` branch on
  for their black tournament palettes, and `BrowserContainer` initialises
  `Session` in its constructor, before `start()` builds `Assets`, so it is
  readable at construction time.
- **No new mode plumbing:** do not thread a flag from `BrowserContainer` through
  `Assets`. `Assets` already reads `Session` for the tournament palette, so it
  can pick the background builder the same way.
- **Defaults, not parameters:** the spectator count becomes the
  `defaultSpectators` class default in `crowd.ts`. `Crowd.fromUrl()` and both
  `?crowd=N` doc mentions are deleted;
  nothing else in `src/` reads that parameter. `dist/crowd.html` has its own
  private copy of the layout and is unaffected.
- **Spectators behave like players:** a spectator of an arena match carries
  `tournamentId`, so they get the crowd and no portraits, same as the players.
- **Cheer on End:** `End.onFirst()` calls `crowd?.cheer()` for winner and loser
  alike (replacing the win-only particle trigger), and `End.handleBegin()` calls
  `crowd?.stopCheer()` when the End screen is left. The cheer loops while it is
  on. `View.update()` ticks `crowd.update()`, which returns immediately when no
  cheer runs, so idle frames still cost a guard.
- **Keep static imports:** "not load" means not construct. `room.ts` and
  `portrait.ts` stay in the `index` bundle. Code-splitting them would make
  `Assets.loadFromWeb` async and delay `ready()` — out of scope.

## Change surface

### 1. `src/view/crowd.ts`

- Added `private static readonly defaultSpectators = 135` next to the existing
  layout knobs (the value the tuning page starts at).
- `constructor(spectators: number)` → `constructor(spectators = Crowd.defaultSpectators)`.
  The existing `Math.min(..., this.capacity)` clamp already handles a count
  larger than the stands hold.
- Delete `static fromUrl()` (lines ~100–108) and rewrite the class doc (lines
  ~33–35) which currently says the arena is opened with `?crowd=N`.

No geometry, seating or palette code changes.

### 2. `src/view/assets.ts`

- Import `Crowd`.
- Add `crowd?: Crowd` alongside the existing `room: Room` field.
- In `loadFromWeb` (lines ~93–94), replace the unconditional
  `this.room = new Room(); this.background = this.room.generateRoom()`
  with a single branch:

  ```
  if (Session.getInstance().tournamentId) {
    this.crowd = new Crowd()
    this.background = this.crowd.generateRoom()
  } else {
    this.room = new Room()
    this.background = this.room.generateRoom()
  }
  ```

  `Session` is not imported in `assets.ts` yet — add the import.
- Mark `room` optional (`room?: Room`) since it is undefined in arena mode;
  `view.ts` already uses `this.assets.room?.xWall`.
- Leave `createLocal(withRoom)` untouched: local-mesh, diagram and test paths
  keep the `Room` and never construct a crowd.

Table sizing is already correct: the `Assets` constructor calls
`rules.tableGeometry()`, which runs `TableConfig.apply(rulename, tableSizeFromUrl())`
before the background is built, so `Crowd` measures the configured table for
`?tableSize=` and every rule.

### 3. Where portraits are switched off

Preferred (one line, no new plumbing): `src/container/browsercontainer.ts`,
`createContainer` → `portraitMode`:

```
roomVisible: !this.localMesh && !Session.getInstance().tournamentId,
```

`portraitSpecs()` returns `[]` when `!roomVisible`, so `Portraits` still exists
with an empty list and both `refresh()` call sites (`browsercontainer.ts:442`,
`spectate.ts:115`) keep working untouched. `portrait.ts` is still imported but
never instantiated.

Alternative if you would rather keep the decision in the view: expose
`assets.crowd` to `View.initialiseScene()` and pass
`{ ...this.portraitMode, roomVisible: false }` there. Slightly larger, and it
duplicates the predicate.

### 4. Not touched

- `room.ts` keeps its tournament palette; that branch simply becomes
  unreachable. Deleting it is a separate cleanup.
- `crowd.ts` palette/`tournament` branching in `generateRoom()` stays; arena is
  the only caller now, so it always takes the tournament path, but leaving it
  keeps `new Crowd()` usable outside arena later.
- `portraitplacements.ts`, `portraits.ts`, `Scene` setup, lights, camera.

## Behaviour after the change

| Mode | Background | Portraits |
| --- | --- | --- |
| Arena (`?tournamentId=`) | `Crowd` (black floor, dark shirts) | none |
| Arena spectator | `Crowd` | none |
| Normal game / lobby match | `Room` | as today |
| `?localmesh`, tests, diagrams | `Room` via `createLocal` | as today |
| Replay (`?state=`, no tournamentId) | `Room` | as today |

The crowd builds a floor mat, risers and seated figures and adds no lights, so
the existing ambient light plus table point light still light the scene.

## Risks to check when implemented

- **No walls in arena:** the room's four walls currently hide the horizon. The
  stands surround the table but the default aim view sits near table height, so
  confirm nothing reads as an empty black void at the edge of frame.
- **Camera framing:** `Crowd.xWall`/`yWall` are larger than `Room`'s walls, and
  the aim/top cameras are not adjusted here. Confirm the stands do not intrude
  into the aim view.
- **Floor height differs:** `Room.floorZ = -0.75`, `Crowd.floorZ = -0.55`. Only
  the background moves; the table does not.
- **Portraits gone means names gone:** in arena the player names no longer
  appear anywhere in the 3D scene. HUD only. Acceptable per the decision.

## Verification

- `yarn lint` (tsc + eslint) — catches the now-optional `room`.
- `yarn test` — no existing crowd/room/asset tests; `view.spec.ts` uses
  `Assets.localAssets()`, so it exercises `createLocal` and is unaffected.
- `yarn build`.
- Manual: open `?tournamentId=test`, expect stands and no portraits; open
  `?ruletype=eightball&tableSize=6`, expect the room as before.

## Optional follow-ups (not this change)

- One unit test on the background choice, if the branch is extracted into a
  small predicate.
- Cheer trigger on pot/break, if wanted later.
- Delete the unreachable tournament palette from `room.ts`.
