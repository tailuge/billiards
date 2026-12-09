import { MessagingMessageRelay } from "../../../src/network/client/messagingmessagerelay"
import { MessagingClient } from "@tailuge/messaging"
import { Session } from "../../../src/network/client/session"

// Mock the Table class methods we care about
const mockTable: {
  onOpponentLeft: jest.Mock
  onOpponentRejoined: jest.Mock
  publish: jest.Mock
  opponentLeft?: boolean
  bothJoined?: Promise<void>
} = {
  onOpponentLeft: jest.fn(),
  onOpponentRejoined: jest.fn(),
  publish: jest.fn().mockResolvedValue(undefined),
  opponentLeft: false,
}

// Mock MessagingClient so joinTable returns our mock table
jest.mock("@tailuge/messaging", () => {
  return {
    MessagingClient: jest.fn().mockImplementation(() => ({
      joinTable: jest.fn().mockResolvedValue(mockTable),
    })),
    Table: jest.fn(),
  }
})

describe("MessagingMessageRelay", () => {
  let mockClient: jest.Mocked<MessagingClient>

  beforeEach(() => {
    jest.clearAllMocks()
    mockTable.onOpponentLeft.mockClear()
    mockTable.onOpponentRejoined.mockClear()
    mockTable.publish.mockClear()
    mockTable.opponentLeft = false
    Session.init("test-client", "TestPlayer", "test-table", false)
    mockClient = new (MessagingClient as any)({ baseUrl: "https://test" })
  })

  it("should connect and join the table with the correct tableId and clientId", async () => {
    const relay = new MessagingMessageRelay()
    await relay.connect(mockClient, "test-table")

    expect(mockClient.joinTable).toHaveBeenCalledWith(
      "test-table",
      "test-client",
      { onMessage: expect.any(Function), onBothJoined: expect.any(Function) }
    )
  })

  it("should register onOpponentLeft handler and call callback when opponent leaves", async () => {
    const relay = new MessagingMessageRelay()
    const onOpponentLeft = jest.fn()
    await relay.connect(mockClient, "test-table", onOpponentLeft)

    expect(mockTable.onOpponentLeft).toHaveBeenCalledWith(expect.any(Function))

    // Simulate the library firing the opponent-left event
    const registeredHandler = mockTable.onOpponentLeft.mock.calls[0][0]
    registeredHandler()
    expect(onOpponentLeft).toHaveBeenCalled()
  })

  it("should forward both-joined to the caller", async () => {
    const relay = new MessagingMessageRelay()
    const onBothJoined = jest.fn()
    await relay.connect(
      mockClient,
      "test-table",
      undefined,
      undefined,
      onBothJoined
    )

    const registeredHandler = mockClient.joinTable.mock.calls[0][2].onBothJoined
    registeredHandler()
    expect(onBothJoined).toHaveBeenCalled()
  })

  it("should not report both-joined once the opponent has already left", async () => {
    const relay = new MessagingMessageRelay()
    const onBothJoined = jest.fn()
    await relay.connect(
      mockClient,
      "test-table",
      undefined,
      undefined,
      onBothJoined
    )

    // A replayed leave landed before the handshake resolved: the dot must stay
    // red rather than flip green on a table the opponent has quit.
    mockTable.opponentLeft = true
    const registeredHandler = mockClient.joinTable.mock.calls[0][2].onBothJoined
    registeredHandler()
    expect(onBothJoined).not.toHaveBeenCalled()
  })

  it("should forward opponent-rejoined to the caller", async () => {
    const relay = new MessagingMessageRelay()
    const onOpponentRejoined = jest.fn()
    await relay.connect(mockClient, "test-table", undefined, onOpponentRejoined)

    const registeredHandler = mockTable.onOpponentRejoined.mock.calls[0][0]
    registeredHandler()
    expect(onOpponentRejoined).toHaveBeenCalled()
  })

  it("should subscribe to channel and deliver payload data with envelope type and clientId", async () => {
    const relay = new MessagingMessageRelay()
    await relay.connect(mockClient, "test-table")

    const gameCallback = jest.fn()
    relay.subscribe("test-chan", gameCallback)

    // Simulate the library delivering a TableMessage envelope
    const registeredHandler = mockClient.joinTable.mock.calls[0][2].onMessage
    const envelope = {
      type: "MyEvent",
      senderId: "other-client",
      data: { key: "value" },
    }
    registeredHandler(envelope)

    expect(gameCallback).toHaveBeenCalledWith(
      JSON.stringify({
        key: "value",
        type: "MyEvent",
        clientId: "other-client",
      }),
      undefined
    )
  })

  it("passes the server msgId through to subscribers when present", async () => {
    const relay = new MessagingMessageRelay()
    await relay.connect(mockClient, "test-table")

    const gameCallback = jest.fn()
    relay.subscribe("test-chan", gameCallback)

    const registeredHandler = mockClient.joinTable.mock.calls[0][2].onMessage
    registeredHandler({
      type: "MyEvent",
      senderId: "other-client",
      data: { key: "value" },
      meta: { msgId: "msg-7" },
    })

    expect(gameCallback).toHaveBeenCalledWith(
      JSON.stringify({
        key: "value",
        type: "MyEvent",
        clientId: "other-client",
      }),
      "msg-7"
    )
  })

  it("delivers undefined msgId when the envelope has no meta", async () => {
    const relay = new MessagingMessageRelay()
    await relay.connect(mockClient, "test-table")

    const gameCallback = jest.fn()
    relay.subscribe("test-chan", gameCallback)

    const registeredHandler = mockClient.joinTable.mock.calls[0][2].onMessage
    registeredHandler({
      type: "MyEvent",
      senderId: "other-client",
      data: { key: "value" },
    })

    expect(gameCallback).toHaveBeenCalledWith(
      JSON.stringify({
        key: "value",
        type: "MyEvent",
        clientId: "other-client",
      }),
      undefined
    )
  })

  it("delivers messages to subscribers while joinTable is still resolving (construction-time onMessage)", async () => {
    // The library registers onMessage when the table is constructed, so a
    // message arriving during the join handshake must not be dropped to an
    // empty listener list.
    const relay = new MessagingMessageRelay()
    const gameCallback = jest.fn()
    relay.subscribe("test-table", gameCallback)

    let capturedOnMessage: ((message: unknown) => void) | undefined
    let resolveJoin: (value: any) => void
    mockClient.joinTable.mockImplementationOnce(
      (_tableId, _clientId, options) => {
        capturedOnMessage = options.onMessage
        return new Promise((resolve) => {
          resolveJoin = resolve
        })
      }
    )

    // Start connect but DON'T await — joinTable has not resolved yet
    const connectPromise = relay.connect(mockClient, "test-table")

    expect(mockClient.joinTable).toHaveBeenCalled()

    // Opponent BeginEvent arrives during the handshake
    capturedOnMessage!({
      type: "BEGIN",
      senderId: "other-client",
      data: { type: "BEGIN", clientId: "other-client" },
    })
    expect(gameCallback).toHaveBeenCalledWith(
      JSON.stringify({ type: "BEGIN", clientId: "other-client" }),
      undefined
    )

    resolveJoin!(mockTable)
    await connectPromise
  })

  it("should publish a JSON message wrapped with its type and data", async () => {
    const relay = new MessagingMessageRelay()
    await relay.connect(mockClient, "test-table")

    const rawMessage = JSON.stringify({ type: "MyEvent", value: 123 })
    relay.publish("test-chan", rawMessage)

    // Allow microtask queue to flush
    await Promise.resolve()

    expect(mockTable.publish).toHaveBeenCalledWith("MyEvent", { value: 123 })
  })

  it("should publish raw strings with 'unknown' type", async () => {
    const relay = new MessagingMessageRelay()
    await relay.connect(mockClient, "test-table")

    relay.publish("test-chan", "raw-text")
    await Promise.resolve()

    expect(mockTable.publish).toHaveBeenCalledWith("unknown", "raw-text")
  })

  it("should not publish if connect has not been called", async () => {
    const relay = new MessagingMessageRelay()

    relay.publish("test-chan", JSON.stringify({ type: "SomeEvent" }))
    await Promise.resolve()

    expect(mockTable.publish).not.toHaveBeenCalled()
  })

  it("derives type and clientId from the envelope so payloads need not repeat them", async () => {
    const relay = new MessagingMessageRelay()
    await relay.connect(mockClient, "test-table")
    const gameCallback = jest.fn()
    relay.subscribe("test-table", gameCallback)

    const event = {
      type: "AIM",
      clientId: "test-client",
      angle: 0.768,
      power: 3.41,
      pos: [-0.7205, 0.0021],
    }
    relay.publish("test-table", JSON.stringify(event))
    await Promise.resolve()

    expect(mockTable.publish).toHaveBeenCalledWith("AIM", {
      angle: 0.768,
      power: 3.41,
      pos: [-0.7205, 0.0021],
    })

    const [type, data] = mockTable.publish.mock.calls[0]
    const registeredHandler = mockClient.joinTable.mock.calls[0][2].onMessage
    registeredHandler({
      type,
      senderId: "test-client",
      data,
      meta: { msgId: "msg-1" },
    })

    const [received, msgId] = gameCallback.mock.calls[0]
    expect(JSON.parse(received)).toEqual(event)
    expect(msgId).toBe("msg-1")
  })

  it("takes identity from the envelope when a peer still sends clientId", async () => {
    const relay = new MessagingMessageRelay()
    await relay.connect(mockClient, "test-table")
    const gameCallback = jest.fn()
    relay.subscribe("test-table", gameCallback)

    const registeredHandler = mockClient.joinTable.mock.calls[0][2].onMessage
    registeredHandler({
      type: "BEGIN",
      senderId: "actual-sender",
      data: { type: "BEGIN", clientId: "stale-id" },
    })

    const [received] = gameCallback.mock.calls[0]
    expect(JSON.parse(received)).toEqual({
      type: "BEGIN",
      clientId: "actual-sender",
    })
  })

  it("should not connect a second time if already connected", async () => {
    const relay = new MessagingMessageRelay()
    await relay.connect(mockClient, "test-table")
    await relay.connect(mockClient, "test-table")

    expect(mockClient.joinTable).toHaveBeenCalledTimes(1)
  })

  describe("awaitBothJoined", () => {
    it("resolves when bothJoined resolves during the wait", async () => {
      const relay = new MessagingMessageRelay()
      await relay.connect(mockClient, "test-table")
      let resolveBoth: () => void = () => {}
      mockTable.bothJoined = new Promise<void>((resolve) => {
        resolveBoth = resolve
      })

      const pending = relay.awaitBothJoined()
      resolveBoth()
      await expect(pending).resolves.toBeUndefined()
    })

    it("resolves immediately when bothJoined has already resolved", async () => {
      const relay = new MessagingMessageRelay()
      await relay.connect(mockClient, "test-table")
      mockTable.bothJoined = Promise.resolve()

      await expect(relay.awaitBothJoined()).resolves.toBeUndefined()
    })

    it("is a no-op when the relay has not connected", async () => {
      const relay = new MessagingMessageRelay()

      await expect(relay.awaitBothJoined()).resolves.toBeUndefined()
    })
  })
})
