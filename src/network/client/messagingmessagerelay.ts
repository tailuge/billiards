import { MessagingClient, Table, TableMessage } from "@tailuge/messaging"
import { MessageRelay } from "./messagerelay"
import { Session } from "./session"
import { NetworkLogger } from "../../utils/network-logger"

/**
 * MessageRelay backed by @tailuge/messaging.
 *
 * The library now owns the transport details this relay previously worked
 * around:
 *  - `onMessage`/`onBothJoined` are construction-time options, so no messages
 *    are dropped during the join handshake.
 *  - `Table.publish()` buffers into a bounded outbox that waits for socket
 *    readiness, sends in order, and retries transient failures.
 *  - Reconnect buffer replays are deduplicated internally via server `msgId`
 *    (never by `meta.ts`, which is only event time).
 *  - `joined`/`table:leave` are handled internally and filtered from
 *    `onMessage`; use `onBothJoined`/`onOpponentLeft`/`onOpponentRejoined`
 *    for lifecycle.
 *  - `table.bothJoined` is a one-shot promise for the two-player handshake.
 *
 * Envelope fields are authoritative: `type` and `senderId` already travel with
 * every message, so payloads do not repeat them as `type`/`clientId`.
 */
export class MessagingMessageRelay implements MessageRelay {
  private table: Table | null = null
  private subscribers: Array<(message: string, msgId?: string) => void> = []

  constructor() {}

  /** Resolves once both players have joined the table (one-shot handshake). */
  async awaitBothJoined(): Promise<void> {
    if (!this.table) return
    await this.table.bothJoined
  }

  async connect(
    messagingClient: MessagingClient,
    tableId: string,
    onOpponentLeft?: () => void,
    onOpponentRejoined?: () => void,
    onBothJoined?: () => void
  ): Promise<void> {
    if (this.table) return
    const session = Session.getInstance()
    // onMessage/onBothJoined must be registered on the first call that creates
    // the table; later joinTable() calls reuse the existing Table and do not
    // add or replace listeners.
    const onMessage = (msg: TableMessage) => {
      const data = JSON.stringify(MessagingMessageRelay.withEnvelopeFields(msg))
      for (const cb of this.subscribers) cb(data, msg.meta?.msgId)
    }
    const bothJoinedHandler = () => {
      NetworkLogger.logGame(`net: both joined table ${tableId}`)
      // A replayed leave can be processed before bothJoined resolves — we
      // joined a table the opponent had already quit — and the sticky
      // opponentLeft is the truth then. Report nothing rather than turn the
      // caller's opponent back on.
      if (this.table?.opponentLeft) return
      onBothJoined?.()
    }
    this.table = session.spectator
      ? await messagingClient.spectateTable(tableId, session.clientId, {
          onMessage,
          onBothJoined: bothJoinedHandler,
        })
      : await messagingClient.joinTable(tableId, session.clientId, {
          onMessage,
          onBothJoined: bothJoinedHandler,
        })
    this.table.onOpponentLeft(() => {
      NetworkLogger.logGame(`opponent left: table ${tableId}`)
      onOpponentLeft?.()
    })
    this.table.onOpponentRejoined(() => {
      NetworkLogger.logGame(`opponent rejoined: table ${tableId}`)
      onOpponentRejoined?.()
    })
  }

  subscribe(
    _channel: string,
    callback: (message: string, msgId?: string) => void,
    _prefix?: string
  ): void {
    this.subscribers.push(callback)
  }

  publish(_channel: string, message: string, _prefix?: string): void {
    if (!this.table) return
    let type = "unknown"
    let data: unknown = message
    try {
      const parsed = JSON.parse(message)
      type = parsed.type || "unknown"
      data = MessagingMessageRelay.isRecord(parsed)
        ? MessagingMessageRelay.withoutEnvelopeFields(parsed)
        : parsed
    } catch {
      // Raw string, pass as data
    }
    // Safe immediately: joinTable() returns the session before its background
    // handshake completes, and the library outbox holds publishes until the
    // subscription is live.
    this.table.publish(type, data).catch((error) => {
      console.error("Publication error for table", _channel, error)
    })
  }

  /**
   * Reattaches `type` and `clientId` from the envelope so downstream handling
   * is unchanged, including for peers that still send those payload fields.
   * The envelope wins: it is the transport's own record of who sent what.
   */
  private static withEnvelopeFields(msg: TableMessage): unknown {
    if (!MessagingMessageRelay.isRecord(msg.data)) return msg.data
    const data = { ...msg.data }
    if (msg.type) data.type = msg.type
    if (msg.senderId) data.clientId = msg.senderId
    return data
  }

  /** `type` and `clientId` duplicate the envelope, so they are not sent twice. */
  private static withoutEnvelopeFields(data: Record<string, unknown>) {
    const payload = { ...data }
    delete payload.type
    delete payload.clientId
    return payload
  }

  private static isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value)
  }
}
