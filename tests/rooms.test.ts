import assert from 'node:assert/strict'
import { on, once } from 'node:events'
import test, { type TestContext } from 'node:test'
import { WebSocket, WebSocketServer } from 'ws'
import { attachRooms } from '../server/rooms.ts'
import {
  PROTOCOL, RECONNECT_MS, ROOM_ALPHABET, TURN_MS,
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
      async expectError(pattern = /[\p{Script=Han}]/u) {
        const msg = await read()
        assert.equal(msg.type, 'error')
        assert.match(msg.message, pattern)
      },
      async chat() {
        const msg = await read()
        assert.equal(msg.type, 'chat')
        return msg
      },
    }
  }

  async function pair() {
    const [a, b] = await Promise.all([connect(), connect()])
    a.send({ type: 'create', name: '棋手甲', version: PROTOCOL })
    const waiting = await a.state()
    assert.equal(waiting.game, null)
    assert.equal(waiting.round, 0)
    assert.deepEqual(waiting.chat, [])
    assert.equal(waiting.deadline, null)
    assert.equal(waiting.code.length, 6)
    assert.ok(Array.from(waiting.code).every(c => ROOM_ALPHABET.includes(c)))
    b.send({ type: 'join', name: '棋手乙', code: waiting.code.toLowerCase(), version: PROTOCOL })
    const [first, second] = await Promise.all([a.state(), b.state()])
    assert.equal(first.seat, 0)
    assert.equal(second.seat, 1)
    assert.deepEqual(second.chat, [])
    for (const state of [first, second]) {
      assert.equal(state.game, null)
      assert.equal(state.deadline, null)
      assert.equal(state.round, 1)
      assert.equal(state.preference, null)
      assert.equal(state.opponentReady, false)
    }
    assert.equal(first.token, waiting.token)
    assert.ok(!JSON.stringify(second).includes(first.token))
    assert.ok(!JSON.stringify(first).includes(second.token))
    return { a, b, first, second }
  }

  async function duel() {
    const { a, b } = await pair()
    a.send({ type: 'order', round: 1, preference: 'first' })
    const [self, opponent] = await Promise.all([a.state(), b.state()])
    assert.equal(self.preference, 'first')
    assert.equal(self.opponentReady, false)
    assert.equal(opponent.opponentReady, true)
    assert.equal(opponent.preference, null)
    assert.ok(!JSON.stringify(opponent).includes('"first"'))
    assert.equal(opponent.game, null)
    assert.equal(opponent.deadline, null)
    b.send({ type: 'order', round: 1, preference: 'second' })
    const [first, second] = await Promise.all([a.state(), b.state()])
    assert.equal(first.game?.turn, 0)
    assert.equal(first.deadline, time + TURN_MS)
    assert.deepEqual(first.game, second.game)
    assert.ok(!JSON.stringify(first).includes('"deck"'))
    return { a, b, first, second }
  }

  return { connect, pair, duel, advance(ms: number) { time += ms } }
}

const limit = { timeout: 5000 }

test('私房隱藏牌堆、拒絕第三人、錯誤回合與非法或過期步驟', limit, async t => {
  const { duel, connect, advance } = await setup(t)
  const { a, b, first } = await duel()
  const c = await connect()
  c.send({ type: 'join', code: first.code, version: PROTOCOL })
  await c.expectError()
  c.send({ type: 'resume', code: first.code, token: 'invalid', version: PROTOCOL })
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

test('和棋只能由對手回覆，再戰雙方同意才重置棋局並重新選序', limit, async t => {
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
  const choosing = await both()
  assert.equal(choosing.round, 2)
  assert.equal(choosing.game, null)
  assert.equal(choosing.deadline, null)
  assert.equal(choosing.preference, null)
  assert.equal(choosing.opponentReady, false)
  b.send({ type: 'order', round: 2, preference: 'first' })
  assert.equal((await both()).opponentReady, true)
  a.send({ type: 'order', round: 2, preference: 'second' })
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
  resumed.send({ type: 'resume', code: second.code, token: second.token, version: PROTOCOL })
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

test('快速配對與私房隔離，連線搜尋可超過九十秒，私人閒置房間自動清理', limit, async t => {
  const { connect, advance } = await setup(t)
  const [a, b, c] = await Promise.all([connect(), connect(), connect()])
  a.send({ type: 'create', version: PROTOCOL })
  const host = await a.state()
  b.send({ type: 'match', version: PROTOCOL })
  const waiting = await b.state()
  assert.notEqual(waiting.code, host.code)
  c.send({ type: 'join', code: waiting.code, version: PROTOCOL })
  await c.expectError()
  advance(16 * 60_000)
  assert.equal((await a.read()).type, 'left')
  a.send({ type: 'join', code: host.code, version: PROTOCOL })
  await a.expectError()
  c.send({ type: 'match', version: PROTOCOL })
  const pair = await c.state()
  assert.equal(pair.code, waiting.code)
  assert.equal(pair.mode, 'match')
  assert.equal(pair.round, 1)
  assert.equal(pair.game, null)
  assert.deepEqual((await b.state()).game, pair.game)
  b.send({ type: 'order', round: 1, preference: 'second' })
  assert.equal((await b.state()).game, null)
  assert.equal((await c.state()).opponentReady, true)
  c.send({ type: 'order', round: 1, preference: 'second' })
  const result = await c.state()
  assert.ok(result.game?.turn === 0 || result.game?.turn === 1)
  assert.deepEqual((await b.state()).game, result.game)
  assert.equal(result.deadline, result.now + TURN_MS)
})

test('缺少版本、舊版及未知版本都無法開房、加入、配對或接管座位', limit, async t => {
  const { connect } = await setup(t)
  const [a, b] = await Promise.all([connect(), connect()])
  a.send({ type: 'create', version: PROTOCOL })
  const { code, token } = await a.state()
  for (const version of [undefined, PROTOCOL - 1, PROTOCOL + 1]) {
    for (const request of [
      { type: 'create' }, { type: 'match' }, { type: 'join', code }, { type: 'resume', code, token },
    ] as const) {
      b.send({ ...request, version })
      await b.expectError(/更新/)
    }
  }
  b.send({ type: 'join', code, version: PROTOCOL })
  assert.equal((await b.state()).seat, 1)
  assert.equal((await a.state()).token, token)
})

test('取消搜尋不會留下配對；離線的搜尋者接回後可與等待中的新人配對', limit, async t => {
  const { connect } = await setup(t)
  const [a, b, c] = await Promise.all([connect(), connect(), connect()])
  a.send({ type: 'match', version: PROTOCOL })
  const cancelled = await a.state()
  a.send({ type: 'order', round: 0, preference: 'first' })
  await a.expectError()
  a.send({ type: 'chat', round: 0, text: '尚未配對' })
  await a.expectError()
  a.send({ type: 'leave' })
  assert.equal((await a.read()).type, 'left')
  a.send({ type: 'resume', code: cancelled.code, token: cancelled.token, version: PROTOCOL })
  await a.expectError()
  b.send({ type: 'match', version: PROTOCOL })
  const waiting = await b.state()
  assert.equal(waiting.round, 0)
  b.socket.close()
  await once(b.socket, 'close')
  c.send({ type: 'match', version: PROTOCOL })
  const current = await c.state()
  assert.equal(current.round, 0)
  a.send({ type: 'resume', code: waiting.code, token: waiting.token, version: PROTOCOL })
  const rejoined = await a.state()
  assert.equal(rejoined.code, current.code)
  assert.equal(rejoined.round, 1)
  assert.equal(rejoined.seat, 1)
  assert.notEqual(rejoined.players[0].name, rejoined.players[1]?.name)
  assert.equal((await c.state()).round, 1)
})

test('選序須雙方鎖定，鎖定後不能反悔或提早走棋，斷線期間保留選擇且不倒數', limit, async t => {
  const { pair, connect, advance } = await setup(t)
  const { a, b, first } = await pair()
  a.socket.send(JSON.stringify({ type: 'order', round: 1, preference: 'other' }))
  await a.expectError()
  a.send({ type: 'order', round: 1, preference: 'second' })
  await Promise.all([a.state(), b.state()])
  a.send({ type: 'order', round: 1, preference: 'first' })
  await a.expectError(/鎖定/)
  a.send({ type: 'play', round: 1, ply: 0, action: { type: 'flip', at: 0 } })
  await a.expectError()
  advance(2 * TURN_MS)
  a.socket.close()
  const offline = await b.state()
  assert.equal(offline.players[0].reconnectUntil, offline.now + RECONNECT_MS)
  assert.equal(offline.opponentReady, true)
  b.send({ type: 'order', round: 1, preference: 'first' })
  const pending = await b.state()
  assert.equal(pending.deadline, null)
  assert.equal(pending.game, null)
  advance(RECONNECT_MS - 1)
  const restored = await connect()
  restored.send({ type: 'resume', code: first.code, token: first.token, version: PROTOCOL })
  const started = await restored.state()
  assert.equal(started.preference, 'second')
  assert.equal(started.game?.turn, 1)
  assert.equal(started.deadline, started.now + TURN_MS)
  assert.deepEqual(started.game, (await b.state()).game)
})

test('選序中離房或斷線超過寬限時結束配對並通知對手，不結算勝負', limit, async t => {
  const { pair, advance } = await setup(t)
  for (const voluntary of [true, false]) {
    const { a, b, first } = await pair()
    if (voluntary) {
      a.send({ type: 'leave' })
      assert.equal((await a.read()).type, 'left')
    } else {
      a.socket.close()
      assert.equal((await b.state()).game, null)
      advance(RECONNECT_MS)
    }
    const ended = await b.read()
    assert.equal(ended.type, 'left')
    assert.match(ended.message!, /配對已取消/)
    b.send({ type: 'join', code: first.code, version: PROTOCOL })
    await b.expectError(/找不到/)
  }
})

test('選序聊天只在本房增量送達，Unicode 上限、空訊息與每秒兩則限制由伺服器執行', limit, async t => {
  const { pair, advance, connect } = await setup(t)
  const { a, b, first } = await pair()
  const other = await pair()
  for (const text of [null, {}, '', '  \n ', '\u200b', '🀄'.repeat(301)]) {
    a.socket.send(JSON.stringify({ type: 'chat', round: 1, text }))
    await a.expectError()
  }
  const text = '🀄'.repeat(300)
  a.socket.send(JSON.stringify({ type: 'chat', round: 1, text, id: 99, seat: 1, at: 1234, token: 'x' }))
  const echo = await a.chat()
  assert.deepEqual(echo, { type: 'chat', round: 1, message: { id: 1, seat: 0, text, at: first.now } })
  assert.deepEqual(await b.chat(), echo)
  advance(700)
  a.send({ type: 'chat', round: 1, text: '第一行\n第二行' })
  assert.equal((await b.chat()).message.text, '第一行\n第二行')
  assert.equal((await a.chat()).message.id, 2)
  a.socket.close()
  await b.state()
  const rejoined = await connect()
  rejoined.send({ type: 'resume', code: first.code, token: first.token, version: PROTOCOL })
  assert.equal((await rejoined.state()).chat?.length, 2)
  assert.equal((await b.state()).chat, undefined)
  advance(299)
  rejoined.send({ type: 'chat', round: 1, text: '太早了' })
  await rejoined.expectError(/每秒/)
  b.send({ type: 'chat', round: 1, text: '收到' })
  assert.equal((await b.chat()).message.seat, 1)
  assert.equal((await rejoined.chat()).message.id, 3)
  advance(1)
  rejoined.send({ type: 'chat', round: 1, text: '時間到' })
  assert.equal((await b.chat()).message.id, 4)
  assert.equal((await rejoined.chat()).message.id, 4)
  other.a.send({ type: 'chat', round: 1, text: '另一間' })
  assert.equal((await other.a.chat()).message.id, 1)
  assert.equal((await other.b.chat()).message.text, '另一間')
})

test('只保留本局最新一百則，重連復原，聊天不變更棋盤、輪次、時鐘或求和狀態', limit, async t => {
  const { duel, connect, advance } = await setup(t)
  const { a, b, first, second } = await duel()
  b.send({ type: 'draw' })
  await Promise.all([a.state(), b.state()])
  for (let i = 1; i <= 102; i++) {
    a.send({ type: 'chat', round: 1, text: '棋訊 ' + i })
    const [local, remote] = await Promise.all([a.chat(), b.chat()])
    assert.equal(local.message.id, i)
    assert.deepEqual(remote, local)
    advance(500)
  }
  b.socket.close()
  const end = await a.state()
  assert.equal(end.chat, undefined)
  assert.equal(end.deadline, first.deadline)
  assert.equal(end.drawOffer, 1)
  assert.deepEqual(end.game, first.game)
  const rejoined = await connect()
  rejoined.send({ type: 'resume', code: second.code, token: second.token, version: PROTOCOL })
  const restored = await rejoined.state()
  assert.equal(restored.chat?.length, 100)
  assert.equal(restored.chat?.[0]?.id, 3)
  assert.equal(restored.chat?.at(-1)?.text, '棋訊 102')
  assert.equal(restored.deadline, first.deadline)
  assert.deepEqual(restored.game, first.game)
})

test('結算仍可聊天，再戰拒絕上局指令並清空歷史，對手離房後禁止發話', limit, async t => {
  const { duel, connect } = await setup(t)
  const { a, b, first } = await duel()
  b.send({ type: 'resign' })
  await Promise.all([a.state(), b.state()])
  a.send({ type: 'chat', round: 1, text: '再來一局' })
  assert.deepEqual(await a.chat(), await b.chat())
  a.send({ type: 'rematch' })
  await Promise.all([a.state(), b.state()])
  b.send({ type: 'rematch' })
  await Promise.all([a.state(), b.state()])
  b.send({ type: 'chat', round: 1, text: '過期' })
  await b.expectError(/局次/)
  b.send({ type: 'order', round: 1, preference: 'second' })
  await b.expectError(/局次/)
  const restored = await connect()
  restored.send({ type: 'resume', code: first.code, token: first.token, version: PROTOCOL })
  assert.equal((await a.read()).type, 'left')
  assert.deepEqual((await restored.state()).chat, [])
  assert.equal((await b.state()).round, 2)
  a.send({ type: 'chat', round: 2, text: '來自已失效的連線' })
  await a.expectError()
  b.send({ type: 'chat', round: 2, text: '重新開始' })
  assert.equal((await b.chat()).message.id, 1)
  assert.equal((await restored.chat()).round, 2)
  const finished = await duel()
  finished.a.send({ type: 'leave' })
  assert.equal((await finished.b.state()).players[0].left, true)
  finished.b.send({ type: 'chat', round: 1, text: '禁止送出' })
  await finished.b.expectError(/已離開/)
})
