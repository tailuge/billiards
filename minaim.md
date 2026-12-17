# Minimal AIM compaction plan

Live AIM messages carry an integer array. Full form:
`A:[angle, power, x, y, offsetX, offsetY]` (4–6 entries, trailing zero
offsets trimmed). When only the angle changed, send `A:[angle]`.

The sender decides. The receiver keeps one array. No per-sender key, no
missing-base branch.

## Sender: `src/events/throttle.ts`

One field on `Throttle`:

    lastFullA: number[] | null = null

- Non-AIM event: set `lastFullA = null`, then `apply(event)` as today.
- AIM inside the 250 ms window: drop as today, do not touch `lastFullA`.
- AIM that passes the gate:
  - Build the wire array `a = EventUtil.aimToA(event)`.
  - If `lastFullA` exists and `a.slice(1)` equals `lastFullA.slice(1)`:
    mark the event as angle-only and `apply(event)`. Keep `lastFullA`.
  - Otherwise: `lastFullA = [...a]` and `apply(event)` as a full AIM.

Compare the rounded integers, not the float values. Tiny motion below wire
resolution then still sends `[angle]`.

The flag is transient. Add `angleOnly = false` to `AimEvent`, leave it out
of `toJSON`, set it in `Throttle` before `apply`, and clear it in a `finally`
block after `apply` (the call chain is synchronous).

## Shared helper: `src/events/eventutil.ts`

Pull the wire-array builder out of `EventUtil.serialise` into a reusable static
helper:

    static aimToA(event: AimEvent): number[] {
      const a = [
        Math.round(event.angle * AIM_ANGLE_SCALE),
        Math.round(event.power * AIM_POWER_SCALE),
        Math.round(event.pos.x * AIM_POS_SCALE),
        Math.round(event.pos.y * AIM_POS_SCALE),
        Math.round((event.offset?.x ?? 0) * AIM_OFFSET_SCALE),
        Math.round((event.offset?.y ?? 0) * AIM_OFFSET_SCALE),
      ]
      while (a.length > 4 && a[a.length - 1] === 0) a.pop()
      return a
    }

Both `Throttle.send` and `EventUtil.serialise` call `EventUtil.aimToA` directly
(no `toJSON`/`JSON.stringify`/`JSON.parse` round-trip). In `EventUtil.serialise`
for AIM, write `A: aim.angleOnly ? [Math.round(aim.angle * AIM_ANGLE_SCALE)] : EventUtil.aimToA(aim)`.

`apply` goes straight to `broadcast` → `EventUtil.serialise`. So the flag
never escapes the push into the messaging payload. The bot relay does not use
`Throttle`, so bot AIMs stay full.

First AIM of every turn is full: a turn ends with non-AIM events (HIT, SCORE,
WATCHAIM, BREAK, …), and the first one resets `lastFullA`. Mid-turn chat also
resets it, which is harmless.

## Receiver: `src/events/eventutil.ts`

One module-level variable:

    let lastA: number[] = []

In `expandCompactAim`, before the existing destructure:

    let a = parsed.A
    if (!Array.isArray(a)) return parsed
    if (a.length > 1) {
      lastA = [...a]
    } else {
      a = [a[0], ...lastA.slice(1)]
    }

Then expand from `a` as today. Keep a copy of the array so later changes to
`parsed` cannot touch the stored state.

Why one variable is enough:

- Only the active player sends AIM. Turns do not overlap.
- Each turn starts with a full AIM, which replaces the previous turn's array.
- Spectate runs in its own client and follows the same rule. Its page also
  gets one full AIM per turn, so one variable works there too.

No reset on non-AIM is needed. No missing-base check is needed. A full AIM
always arrives before any compact one.

