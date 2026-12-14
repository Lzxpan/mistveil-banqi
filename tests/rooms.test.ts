import assert from 'node:assert/strict'
import { on, once } from 'node:events'
import test, { type TestContext } from 'node:test'
import { WebSocket, WebSocketServer } from 'ws'
import { attachRooms } from '../server/rooms.ts'
import {
  RECONNECT_MS, ROOM_ALPHABET, TURN_MS,
  type ClientMessage, type RoomState, type ServerMessage,
} from '../src/protocol.ts'

async function setup(t: TestContext) {
  const wss = new WebSocketServer({ host: '127.0.0.1', port: 0, maxPayload: 4096 })
  let time = 1_800_000_000_000
  attachRooms(wss, () => time)
  await once(wss, 'listening')
  t.after(() => {
    for (const socket of wss.clients) socket.terminate()
    wss.close()
  })
  const address = wss.address()
  assert.ok(address && typeof address !== 'string')
  const { port } = address

  async function connect() {
    const socket = new WebSocket(`ws://127.0.0.1:${port}/ws`)
    await once(socket, 'open')
    const inbox = on(socket, 'message')
    const read = async (): Promise<ServerMessage> => {
      const msg = await inbox.next()
      assert.ok(!msg.done)
      return JSON.parse(msg.value[0].toString())
    }
    return {
      socket,
      send(msg: ClientMessage) { socket.send(JSON.stringify(msg)) },
      read,
      async state(): Promise<RoomState> {
        const msg = await read()
        assert.equal(msg.type, 'state')
        return msg
      },
      async expectError() {
        const msg = await read()
        assert.equal(msg.type, 'error')
        assert.match(msg.message, /[\p{Script=Han}]/u)
      },
    }
  }

  async function duel() {
    const [a, b] = await Promise.all([connect(), connect()])
    a.send({ type: 'create', name: '棋手甲' })
    const waiting = await a.state()
    assert.equal(waiting.game, null)
    assert.equal(waiting.deadline, null)
    assert.equal(waiting.code.length, 6)
    assert.ok(Array.from(waiting.code).every(c => ROOM_ALPHABET.includes(c)))
    b.send({ type: 'join', name: '棋手乙', code: waiting.code.toLowerCase() })
    const [first, second] = await Promise.all([a.state(), b.state()])
    assert.equal(first.seat, 0)
    assert.equal(second.seat, 1)
    assert.equal(first.game?.turn, 0)
    assert.equal(first.deadline, time + TURN_MS)
    assert.deepEqual(first.game, second.game)
    assert.equal(first.token, waiting.token)
    assert.ok(!JSON.stringify(second).includes(first.token))
    assert.ok(!JSON.stringify(first).includes(second.token))
    assert.ok(!JSON.stringify(first).includes('"deck"'))
    return { a, b, first, second }
  }

  return { connect, duel, advance(ms: number) { time += ms } }
}

const limit = { timeout: 5000 }

test('私房隱藏牌堆、拒絕第三人、錯誤回合與非法或過期步驟', limit, async t => {
  const { duel, connect, advance } = await setup(t)
  const { a, b, first } = await duel()
  const c = await connect()
  c.send({ type: 'join', code: first.code })
  await c.expectError()
  c.send({ type: 'resume', code: first.code, token: 'invalid' })
  await c.expectError()
  a.socket.send('{')
  await a.expectError()
  const flip = { type: 'play', round: 1, ply: 0, action: { type: 'flip', at: 7 } } as const
  b.send(flip)
  await b.expectError()
  a.send({ ...flip, action: { type: 'flip', at: -1 } })
  await a.expectError()
  a.send({ ...flip, round: 2 })
  await a.expectError()
  advance(3200)
  a.send(flip)
  const [current, remote] = await Promise.all([a.state(), b.state()])
  assert.deepEqual(current.game, remote.game)
  assert.equal(current.game?.history.length, 1)
  assert.equal(current.game?.turn, 1)
  assert.equal(current.deadline, first.deadline! + 3200)
  b.send({ ...flip, action: { type: 'flip', at: 6 } })
  await b.expectError()
  b.send({ ...flip, ply: 1 })
  await b.expectError()
})

test('雙翻與移形奪印同步雙方盤面、分數與棋術消耗，不能重複使用', limit, async t => {
  const { duel } = await setup(t)
  const { a, b } = await duel()
  const flip = { type: 'play', round: 1, ply: 0, action: { type: 'flip', at: 0 } } as const
  a.send(flip)
  await Promise.all([a.state(), b.state()])
  b.send({ ...flip, ply: 1, action: { type: 'flip', at: 2, second: 3 } })
  const [local, remote] = await Promise.all([a.state(), b.state()])
  assert.deepEqual(local.game, remote.game)
  const game = local.game!
  assert.equal(game.turn, 0)
  assert.equal(game.history.length, 2)
  assert.equal(game.used[1].length, 1)
  assert.equal(game.board.filter(c => c === 'hidden').length, 29)
  assert.deepEqual(game.history[1]?.piece, game.board[2])
  assert.deepEqual(game.history[1]?.secondPiece, game.board[3])
  const to = game.seals[0]
  a.send({ ...flip, ply: 2, action: { type: 'move', from: 0, to, skill: 'swap' } })
  const [moved, seen] = await Promise.all([a.state(), b.state()])
  assert.deepEqual(moved.game, seen.game)
  assert.equal(moved.game?.board[0], 'hidden')
  assert.deepEqual(moved.game?.board[to], game.board[0])
  assert.equal(moved.game?.history[2]?.claimed, to)
  assert.deepEqual(moved.game?.scores, [1, 0])
  assert.notEqual(moved.game?.seals[0], to)
  b.send({ ...flip, ply: 3, action: { type: 'flip', at: 5, second: 6 } })
  await b.expectError()
})

test('和棋只能由對手回覆，再戰雙方同意才重置棋局及交換先手', limit, async t => {
  const { duel } = await setup(t)
  const { a, b } = await duel()
  const both = async () => {
    const [one, two] = await Promise.all([a.state(), b.state()])
    assert.deepEqual(one.game, two.game)
    return one
  }
  a.send({ type: 'draw' })
  assert.equal((await both()).drawOffer, 0)
  a.send({ type: 'accept' })
  await a.expectError()
  b.send({ type: 'decline' })
  assert.equal((await both()).drawOffer, null)
  a.send({ type: 'draw' })
  await a.expectError()
  b.send({ type: 'draw' })
  assert.equal((await both()).drawOffer, 1)
  a.send({ type: 'accept' })
  assert.deepEqual((await both()).game?.result, { winner: null, reason: 'agreement' })
  a.send({ type: 'rematch' })
  const pending = await both()
  assert.equal(pending.players[0].rematch, true)
  assert.equal(pending.round, 1)
  b.send({ type: 'rematch' })
  const next = await both()
  assert.equal(next.game?.turn, 1)
  assert.equal(next.game?.result, null)
  assert.equal(next.round, 2)
  b.send({ type: 'resign' })
  assert.deepEqual((await both()).game?.result, { winner: 0, reason: 'resign' })
  a.send({ type: 'leave' })
  assert.equal((await a.read()).type, 'left')
  assert.equal((await b.state()).players[0].left, true)
  b.send({ type: 'rematch' })
  await b.expectError()
})

test('斷線寬限內可恢復盤面且不重設時限，寬限屆滿判負', limit, async t => {
  const { duel, connect, advance } = await setup(t)
  const { a, b, second } = await duel()
  b.socket.close()
  const offline = await a.state()
  assert.equal(offline.players[1]?.reconnectUntil, second.now + RECONNECT_MS)
  advance(RECONNECT_MS - 1000)
  const resumed = await connect()
  resumed.send({ type: 'resume', code: second.code, token: second.token })
  assert.equal((await a.state()).players[1]?.online, true)
  const board = await resumed.state()
  assert.equal(board.deadline, second.deadline)
  assert.deepEqual(board.game, second.game)
  resumed.socket.close()
  await a.state()
  advance(RECONNECT_MS)
  assert.deepEqual((await a.state()).game?.result, { winner: 0, reason: 'disconnect' })
})

test('伺服器倒數逾時判負，主動離房計認輸', limit, async t => {
  const { duel, advance } = await setup(t)
  const { a, b } = await duel()
  advance(TURN_MS)
  assert.deepEqual((await a.state()).game?.result, { winner: 1, reason: 'timeout' })
  assert.equal((await b.state()).deadline, null)
  const second = await duel()
  second.a.send({ type: 'leave' })
  assert.equal((await second.a.read()).type, 'left')
  assert.deepEqual((await second.b.state()).game?.result, { winner: 1, reason: 'resign' })
})

test('隨機配對與私房隔離，閒置房間自動清理', limit, async t => {
  const { connect, advance } = await setup(t)
  const [a, b, c] = await Promise.all([connect(), connect(), connect()])
  a.send({ type: 'create' })
  const host = await a.state()
  b.send({ type: 'match' })
  const waiting = await b.state()
  assert.notEqual(waiting.code, host.code)
  c.send({ type: 'join', code: waiting.code })
  await c.expectError()
  c.send({ type: 'match' })
  const pair = await c.state()
  assert.equal(pair.code, waiting.code)
  assert.equal(pair.mode, 'match')
  assert.equal(pair.round, 1)
  assert.deepEqual((await b.state()).game, pair.game)
  advance(16 * 60_000)
  assert.equal((await a.read()).type, 'left')
  a.send({ type: 'join', code: host.code })
  await a.expectError()
})
