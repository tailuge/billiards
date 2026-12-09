# Keying the opponent status dot off the table instead of lobby presence

The red/green dot in the lobby pill is driven by the `Table`'s own opponent
lifecycle (`onBothJoined`, `onOpponentLeft`, `onOpponentRejoined`), not by
lobby presence frames. Presence still feeds the count, tooltip and challenges;
it never colours the dot.

## What drives the dot

- `LobbyIndicator.setOpponentOnline(online)` is the dot's only input.
  `BrowserContainer.connectRelay()` wires the relay's three table callbacks
  into it: `onBothJoined` → `true`, `onOpponentLeft` → `false`,
  `onOpponentRejoined` → `true`.
- `MessagingMessageRelay.connect()` gained an optional third `onBothJoined`
  argument alongside the existing `onOpponentLeft` / `onOpponentRejoined`.
  `Table.onBothJoined` fires during the handshake, so the relay registers it as
  a `joinTable()` option rather than after `awaitBothJoined()`.
- The same transitions write the chat notes: 🔌 when a green dot goes red, ⚡
  when it comes back. A red dot that was never green says nothing, so waiting
  for the second player is silent.
- No debounce. Leave is authoritative, so the plug goes out on the event; the
  30 s timer existed only to absorb lobby-heartbeat noise, which no longer
  reaches this path. That removed `isEnd` from `LobbyIndicator` too.

## State

| Case | Dot |
| --- | --- |
| Two-player game, opponent not yet at the table | red (`offline`) |
| Both players joined | green (`online`) |
| Opponent left the table | red (`offline`) |
| Opponent returned | green (`online`) |
| Bot, replay, spectator, solo practice | grey (`unknown`) |

`isTwoPlayerGame()` remains the gate: an `opponentClientId` that is not `bot`,
and not a bot/replay/spectator session. Everything else stays grey rather than
claiming an opponent state it cannot know. No CSS change: `dist/css/lobby.css`
already paints `data-opponent="online"` and `"offline"`.

## Sticky leave

`Table.onOpponentLeft(cb)` invokes `cb` immediately when `opponentLeft` is
already true, so a replayed leave turns the dot red at registration. If
`bothJoined` resolves *after* that (we joined a table the opponent had quit),
the relay suppresses the both-joined callback rather than flipping the dot back
to green — otherwise nothing would turn it red again, since the library only
notifies a leave once per cycle.

## Decisions taken

- **Presence is not a fallback.** A red/green dot is informational; two signal
  sources would add state without buying accuracy. The table events are truth.
- **Server auto-leave is deployed.** The silent-departure path
  (`nchan_unsubscribe_request` → `/internal/table/unsub` → `table_unsub()`)
  lives in the server repo, and it is confirmed running, so a tab close or
  crash produces a leave.
- **bfcache restore is out of scope.** After `pagehide` the library stops all
  tables and `resumeSession()` only rejoins lobbies, so a table-keyed dot can
  freeze on a restored page. That is a pre-existing gap in game traffic, not
  something this change introduces; re-joining the table on `pageshow` is its
  own change.

## Tests

- `test/view/lobbyindicator.spec.ts` drives the dot and the 🔌/⚡ notes through
  `setOpponentOnline()`, asserts presence no longer moves the dot, and covers
  the sticky-leave silence.
- `test/network/client/messagingmessagerelay.spec.ts` covers forwarding
  `onBothJoined`, `onOpponentLeft` and `onOpponentRejoined`, plus the
  suppression when the opponent had already left.
