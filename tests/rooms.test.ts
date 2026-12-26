import assert from 'node:assert/strict'
import { on, once } from 'node:events'
import test, { type TestContext } from 'node:test'
import { WebSocket, WebSocketServer } from 'ws'
import { attachRooms } from '../server/rooms.ts'
import { applyAction, createMatch, type Action } from '../src/game/rules.ts'
import { replay } from '../src/game/table.ts'
import {
  AVATAR_IDS, DICE_MS, PROTOCOL, RECONNECT_MS, ROOM_ALPHABET, TURN_MS, turnIndex,
  type ClientMessage, type RoomState, type ServerMessage,
} from '../src/protocol.ts'

const roll = { type: 'roll', round: 1, attempt: 1 } as const

async function setup(t: TestContext, faces = [6, 4, 1, 5], options?: Parameters<typeof attachRooms>[3]) {
  const wss = new WebSocketServer({ host: '127.0.0.1', port: 0, maxPayload: 4096 })
  let time = 1_800_000_000_000
  let face = 0
  const activity = attachRooms(wss, () => time, () => faces[face++ % faces.length]!, options)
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

  async function pair(variant?: RoomState['variant']) {
    const [a, b] = await Promise.all([connect(), connect()])
    a.send({ type: 'create', rules:true, name: '棋手甲', version: PROTOCOL, variant })
    const waiting = await a.state()
    assert.equal(waiting.variant, variant ?? 'seals')
    assert.equal(waiting.game, null)
    assert.equal(waiting.dice, null)
    assert.equal(waiting.round, 0)
    assert.deepEqual(waiting.chat, [])
    assert.equal(waiting.deadline, null)
    assert.equal(waiting.code.length, 6)
    assert.ok(Array.from(waiting.code).every(c => ROOM_ALPHABET.includes(c)))
    b.send({ type: 'join', rules:true, name: '棋手乙', code: waiting.code.toLowerCase(), version: PROTOCOL })
    const [first, second] = await Promise.all([a.state(), b.state()])
    assert.equal(first.seat, 0)
    assert.equal(second.seat, 1)
    assert.deepEqual(second.chat, [])
    for (const state of [first, second]) {
      assert.equal(state.variant, waiting.variant)
      assert.equal(state.game, null)
      assert.equal(state.deadline, null)
      assert.equal(state.round, 1)
      assert.deepEqual(state.dice, { attempt: 1, rolls: [null, null] })
      assert.equal(state.preference, null)
      assert.equal(state.opponentReady, false)
    }
    assert.equal(first.token, waiting.token)
    assert.ok(!JSON.stringify(second).includes(first.token))
    assert.ok(!JSON.stringify(first).includes(second.token))
    return { a, b, first, second }
  }

  async function duel(variant?: RoomState['variant']) {
    const { a, b } = await pair(variant)
    a.send(roll)
    const [self, opponent] = await Promise.all([a.state(), b.state()])
    assert.deepEqual(self.dice, { attempt: 1, rolls: [{ faces: [6, 4], at: time }, null] })
    assert.deepEqual(self.dice, opponent.dice)
    assert.equal(opponent.game, null)
    assert.equal(opponent.deadline, null)
    b.send(roll)
    const [last, seen] = await Promise.all([b.state(), a.state()])
    assert.deepEqual(last.dice?.rolls[1], { faces: [1, 5], at: time })
    assert.deepEqual(seen.dice, last.dice)
    assert.equal(last.game, null)
    assert.equal(last.deadline, null)
    time += DICE_MS
    const [first, second] = await Promise.all([a.state(), b.state()])
    assert.equal(first.game?.turn, 0)
    assert.equal(first.game?.variant, variant ?? 'seals')
    assert.equal(first.variant, first.game?.variant)
    assert.equal(second.variant, first.variant)
    assert.deepEqual(first.dice, last.dice)
    assert.deepEqual(second.dice, last.dice)
    assert.equal(first.deadline, time + TURN_MS)
    assert.deepEqual(first.game, second.game)
    assert.ok(!JSON.stringify(first).includes('"deck"'))
    return { a, b, first, second }
  }

  return { connect, pair, duel, activity, advance(ms: number) { time += ms } }
}

const limit = { timeout: 5000 }

test('部署前的伺服器活動摘要僅含房間總數，擲骰與重連寬限都算對戰中', limit, async t => {
  const { connect, pair, activity, advance } = await setup(t)
  const solo = await connect()
  solo.send({ type: 'presence', version: PROTOCOL, browserId: 'a'.repeat(32) })
  assert.deepEqual(activity(), { waiting: 0, playing: 0, finished: 0 })
  const { a, b } = await pair()
  const third = await connect()
  third.send({ type: 'match', version: PROTOCOL })
  await third.state()
  assert.deepEqual(activity(), { waiting: 1, playing: 1, finished: 0 })
  a.socket.close()
  await b.state()
  assert.deepEqual(activity(), { waiting: 1, playing: 1, finished: 0 })
  advance(RECONNECT_MS)
  assert.equal((await b.read()).type, 'left')
  assert.deepEqual(activity(), { waiting: 1, playing: 0, finished: 0 })
})

test('第一局只接受本人手動擲骰，拒絕自填、代擲、重複、過期和跳號指令', limit, async t => {
  const { pair, advance } = await setup(t)
  const { a, b, first } = await pair()
  for (const command of [
    { type: 'order', round: 1, preference: 'first' },
    { ...roll, faces: [6, 6] }, { ...roll, seat: 1 }, { ...roll, at: first.now },
    { ...roll, round: 2 }, { ...roll, attempt: 0 }, { ...roll, attempt: 2 }, { ...roll, attempt: '1' },
  ]) {
    a.socket.send(JSON.stringify(command))
    await a.expectError()
  }
  a.send(roll)
  const firstRoll = await a.state()
  assert.deepEqual(firstRoll.dice?.rolls, [{ faces: [6, 4], at: first.now }, null])
  assert.deepEqual((await b.state()).dice, firstRoll.dice)
  advance(2 * DICE_MS)
  a.send(roll)
  await a.expectError(/已擲/)
  b.send({ ...roll, attempt: 2 })
  await b.expectError()
  b.send(roll)
  const lastRoll = await b.state()
  assert.deepEqual(lastRoll.dice?.rolls[1], { faces: [1, 5], at: first.now + 2 * DICE_MS })
  assert.deepEqual((await a.state()).dice, lastRoll.dice)
  b.send(roll)
  await b.expectError(/已擲/)
  advance(DICE_MS)
  assert.equal((await a.state()).game?.turn, 0)
  assert.equal((await b.state()).game?.turn, 0)
  a.send({ ...roll, attempt: 2 })
  await a.expectError()
})

test('合計相同要各自手動重擲，延時前禁止操作，延時後仍保留骰果直到下一輪第一擲', limit, async t => {
  const { pair, connect, advance } = await setup(t, [3, 4, 6, 1, 5, 5, 6, 4, 1, 2, 3, 5])
  const { a, b, second } = await pair()
  a.send(roll)
  await Promise.all([a.state(), b.state()])
  advance(1500)
  b.send(roll)
  const tie = await b.state()
  assert.deepEqual((await a.state()).dice, tie.dice)
  assert.deepEqual(tie.dice?.rolls.map(r => r?.faces), [[3, 4], [6, 1]])
  const next = { ...roll, attempt: 2 }
  advance(DICE_MS - 1)
  b.send(next)
  await b.expectError()
  advance(TURN_MS)
  const guest = await connect()
  guest.send({ type: 'resume', code: second.code, token: second.token, version: PROTOCOL })
  assert.equal((await b.read()).type, 'left')
  const waiting = await guest.state()
  assert.equal(waiting.game, null)
  assert.equal(waiting.deadline, null)
  assert.deepEqual(waiting.dice, tie.dice)
  assert.deepEqual((await a.state()).dice, tie.dice)
  a.send(roll)
  await a.expectError()
  a.send({ ...roll, attempt: 3 })
  await a.expectError()
  guest.send(next)
  const reroll = await guest.state()
  assert.deepEqual(reroll.dice, { attempt: 2, rolls: [null, { faces: [5, 5], at: reroll.now }] })
  assert.deepEqual((await a.state()).dice, reroll.dice)
  a.send(roll)
  await a.expectError()
  a.send(next)
  assert.deepEqual((await a.state()).dice?.rolls.map(r => r?.faces), [[6, 4], [5, 5]])
  assert.equal((await guest.state()).game, null)
  advance(DICE_MS)
  const third = { ...roll, attempt: 3 }
  a.send(third)
  assert.deepEqual((await a.state()).dice?.rolls.map(r => r?.faces), [[1, 2], undefined])
  assert.equal((await guest.state()).game, null)
  guest.send(third)
  const final = await a.state()
  assert.equal(final.dice?.attempt, 3)
  assert.equal((await guest.state()).deadline, null)
  advance(DICE_MS)
  const started = await a.state()
  assert.equal(started.game?.turn, 1)
  assert.equal(started.deadline, final.now + DICE_MS + TURN_MS)
  assert.deepEqual(started.game, (await guest.state()).game)
  assert.deepEqual(started.dice, final.dice)
})

test('重連保留單方與雙方點數，展示期結束時若有人離線須等他回來才開始完整倒數', limit, async t => {
  const { pair, connect, advance } = await setup(t)
  const { a, b, first } = await pair()
  const resume = { type: 'resume', code: first.code, token: first.token, version: PROTOCOL } as const
  a.send(roll)
  const one = await b.state()
  await a.state()
  a.socket.close()
  assert.equal((await b.state()).players[0].online, false)
  const rejoined = await connect()
  rejoined.send(resume)
  assert.deepEqual((await rejoined.state()).dice, one.dice)
  assert.deepEqual((await b.state()).dice, one.dice)
  rejoined.send(roll)
  await rejoined.expectError()
  b.send(roll)
  const two = await rejoined.state()
  await b.state()
  advance(1000)
  rejoined.socket.close()
  assert.equal((await b.state()).game, null)
  advance(DICE_MS * 2)
  b.send({ type: 'play', round: 1, ply: 0, action: { type: 'flip', at: 0 } })
  await b.expectError(/擲骰/)
  const restored = await connect()
  restored.send(resume)
  const started = await restored.state()
  assert.deepEqual(started.dice, two.dice)
  assert.equal(started.game?.turn, 0)
  assert.equal(started.deadline, started.now + TURN_MS)
  assert.deepEqual((await b.state()).game, started.game)
})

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
  const { a, b, first } = await duel()
  const to = first.game!.seals[0]
  // Leave the randomly selected starting square face down for a legal swap.
  const [from, at, second] = [0, 1, 2, 3].filter(i => i !== to)
  const flip = { type: 'play', round: 1, ply: 0, action: { type: 'flip', at: from } } as const
  a.send(flip)
  await Promise.all([a.state(), b.state()])
  b.send({ ...flip, ply: 1, action: { type: 'flip', at, second } })
  const [local, remote] = await Promise.all([a.state(), b.state()])
  assert.deepEqual(local.game, remote.game)
  const game = local.game!
  assert.equal(game.turn, 0)
  assert.equal(game.history.length, 2)
  assert.equal(game.used[1].length, 1)
  assert.equal(game.board.filter(c => c === 'hidden').length, 29)
  assert.deepEqual(game.history[1]?.piece, game.board[at])
  assert.deepEqual(game.history[1]?.secondPiece, game.board[second])
  assert.deepEqual(game.seals, [to])
  a.socket.send(JSON.stringify({ ...flip, ply: 2, action: { type: 'move', from, to, skill: 'swap', nextSeal: to } }))
  const [moved, seen] = await Promise.all([a.state(), b.state()])
  assert.deepEqual(moved.game, seen.game)
  assert.equal(moved.game?.board[from], 'hidden')
  assert.deepEqual(moved.game?.board[to], game.board[from])
  assert.equal(moved.game?.history[2]?.claimed, to)
  assert.deepEqual(moved.game?.scores, [1, 0])
  assert.notEqual(moved.game?.seals[0], to)
  assert.equal(moved.game!.board[moved.game!.seals[0]], 'hidden')
  b.send({ ...flip, ply: 3, action: { type: 'flip', at: 5, second: 6 } })
  await b.expectError()
})

for (const policy of ['A', 'B'] as const) {
  test(policy + ' 五印單機與好友房逐手一致，4 比 1 換印後重連、棋譜與交換先手再戰', limit, async t => {
    const deckRng = () => 6.5 / 32
    const drawAt = (event: number, draw: number) => event === 4 || draw === 2 ? .99 : 0
    const events: number[][] = []
    const { duel, connect } = await setup(t, undefined, {
      policy: policy === 'A' ? undefined : policy, deckRng,
      sealRng(event, draw) {
        events.push([event, draw])
        return drawAt(event, draw)
      },
    })
    const { a, b, first, second } = await duel()
    const players = [a, b]
    const both = async () => {
      const [left, right] = await Promise.all(players.map(p => p.state()))
      assert.deepEqual(left.game, right.game)
      return left.game
    }
    const flip = (at: number): Action => ({ type: 'flip', at })
    const move = (from: number, to: number): Action => ({ type: 'move', from, to })
    // The rook wins four on A1/B1. Opponent swaps to G4, spawning A1
    // (walk) or H4 (second draw, still a win by swap). No third draw.
    const actions: Action[] = [
      flip(1), flip(0), move(1, 0), flip(31), move(0, 1), flip(23), move(1, 0), flip(15),
      move(0, 1), { type: 'move', from: 31, to: 30, skill: 'swap' },
      policy === 'A' ? move(1, 0) : { type: 'move', from: 1, to: 31, skill: 'swap' },
    ]
    for (const starter of [0, 1] as const) {
      const round = starter + 1
      let initial = first.game
      if (starter === 1) {
        for (const p of players) {
          p.send({ type: 'rematch' })
          await both()
        }
        for (const [i, p] of players.entries()) {
          p.send({ type: 'order', round, preference: i === starter ? 'first' : 'second' })
          initial = await both()
        }
      }
      let local = createMatch(starter, deckRng, 'seals', 'single5', () => drawAt(0, 1))
      assert.deepEqual(initial, local.game)
      for (const [ply, action] of actions.entries()) {
        const { turn, scores } = local.game
        players[turn].socket.send(JSON.stringify({
          type: 'play', round, ply, action, policy: policy === 'A' ? 'B' : 'A', nextSeal: 17,
        }))
        let draw = 0
        local = applyAction(local, action, () => drawAt(scores[0] + scores[1] + 1, ++draw), policy)
        const game = await both()
        assert.deepEqual(game, local.game)
        if (ply === 9) {
          assert.equal(game.turn, starter)
          assert.equal(game.scores[starter], 4)
          assert.equal(game.scores[1 - starter], 1)
          assert.deepEqual(game.seals, [policy === 'A' ? 0 : 31])
          players[1].socket.close()
          assert.equal((await a.state()).players[1]?.online, false)
          players[1] = await connect()
          players[1].send({ type: 'resume', code: second.code, token: second.token, version: PROTOCOL })
          assert.deepEqual(await both(), game)
        }
      }
      assert.deepEqual(local.game.result, { winner: starter, reason: 'seals' })
      assert.deepEqual(replay(local.game, 10).game.seals, [policy === 'A' ? 0 : 31])
      assert.deepEqual(replay(local.game, 11).game, local.game)
      assert.deepEqual(events.splice(0), [
        [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], ...(policy === 'B' ? [[5, 2]] : []),
      ])
    }
  })
}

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
  assert.equal(choosing.dice, null)
  assert.equal(choosing.deadline, null)
  assert.equal(choosing.preference, null)
  assert.equal(choosing.opponentReady, false)
  b.send({ ...roll, round: 2 })
  await b.expectError()
  b.send({ type: 'order', round: 2, preference: 'first' })
  const [opponent, self] = await Promise.all([a.state(), b.state()])
  assert.equal(self.preference, 'first')
  assert.equal(self.opponentReady, false)
  assert.equal(opponent.opponentReady, true)
  assert.equal(opponent.preference, null)
  assert.ok(!JSON.stringify(opponent).includes('"first"'))
  assert.equal(opponent.game, null)
  assert.equal(opponent.deadline, null)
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

test('每手 25 秒，最後 1 毫秒可落子，和棋請求和無效步不延長，壓線逾時', limit, async t => {
  assert.equal(TURN_MS, 25_000)
  assert.equal(RECONNECT_MS, 60_000)
  const { duel, advance } = await setup(t)
  const { a, b, first } = await duel('classic')
  advance(24_999)
  a.send({ type: 'play', round: 1, ply: 0, action: { type: 'flip', at: 9 } })
  for (const state of await Promise.all([a.state(), b.state()])) {
    assert.equal(state.deadline, first.now + 24_999 + 25_000)
    assert.equal(state.game?.turn, 1)
  }
  advance(20_000)
  b.send({ type: 'play', round: 1, ply: 1, action: { type: 'flip', at: 9 } })
  await b.expectError()
  b.send({ type: 'draw' })
  for (const state of await Promise.all([a.state(), b.state()])) {
    assert.equal(state.deadline, state.now + 5_000)
  }
  advance(5_000)
  b.send({ type: 'play', round: 1, ply: 1, action: { type: 'flip', at: 10 } })
  for (const state of await Promise.all([a.state(), b.state()])) {
    assert.equal(state.game?.result, null)
    assert.equal(state.game?.history.length, 1)
    assert.deepEqual(state.game?.skips, [{ ply: 1, seat: 1 }])
    assert.deepEqual(state.timeouts, [0, 1])
    assert.equal(state.game?.turn, 0)
    assert.equal(state.drawOffer, null)
    assert.equal(state.deadline, state.now + TURN_MS)
  }
})

test('斷線寬限內可恢復盤面且不重設時限，及時換手後較早的斷線期限生效', limit, async t => {
  const { duel, connect, advance } = await setup(t)
  const { a, b, second } = await duel()
  b.socket.close()
  const offline = await a.state()
  assert.equal(offline.players[1]?.reconnectUntil, second.now + RECONNECT_MS)
  advance(5000)
  const resumed = await connect()
  resumed.send({ type: 'resume', code: second.code, token: second.token, version: PROTOCOL })
  assert.equal((await a.state()).players[1]?.online, true)
  const board = await resumed.state()
  assert.equal(board.deadline, second.deadline)
  assert.deepEqual(board.game, second.game)
  advance(10_000)
  resumed.socket.close()
  const reconnect = await a.state()
  assert.equal(reconnect.deadline, reconnect.now + 10_000)
  advance(6000)
  a.send({ type: 'play', round: 1, ply: 0, action: { type: 'flip', at: 9 } })
  const played = await a.state()
  assert.equal(played.players[1]?.reconnectUntil, played.now + 54_000)
  assert.equal(played.deadline, played.now + 25_000)
  advance(RECONNECT_MS)
  const result = await a.state()
  assert.deepEqual(result.timeouts, [1, 1])
  assert.deepEqual(result.game?.result, { winner: 0, reason: 'disconnect' })
  const last = await connect()
  last.send({ type: 'resume', code: second.code, token: second.token, version: PROTOCOL })
  assert.deepEqual((await last.state()).game?.result, { winner: 0, reason: 'disconnect' })
})

test('重連前後讓過紀錄與剩餘時間一致，自己的第三次逾時才判負', limit, async t => {
  const { duel, connect, advance } = await setup(t)
  const { a, b, first, second } = await duel()
  assert.deepEqual(first.timeouts, [0, 0])
  advance(2 * TURN_MS + 5000)
  // The board and turn look exactly the same after two passes. A delayed
  // submission from the initial turn must still be rejected.
  a.send({ type: 'play', round: 1, ply: 0, action: { type: 'flip', at: 4 } })
  const passed = await a.state()
  assert.deepEqual((await b.state()).game, passed.game)
  await a.expectError(/盤面已更新/)
  assert.deepEqual(passed.game, { ...first.game, skips: [{ ply: 0, seat: 0 }, { ply: 0, seat: 1 }] })
  assert.deepEqual(passed.timeouts, [1, 1])
  assert.equal(passed.deadline, first.now + 3 * TURN_MS)
  assert.equal(turnIndex(passed.game!), 2)
  a.send({ type: 'play', round: 1, ply: 2, action: { type: 'flip', at: 4 } })
  for (const state of await Promise.all([a.state(), b.state()])) {
    assert.deepEqual(state.timeouts, [0, 1])
    assert.equal(turnIndex(state.game!), 3)
  }
  b.send({ type: 'play', round: 1, ply: 3, action: { type: 'flip', at: 4 } })
  await b.expectError()
  advance(TURN_MS)
  for (const state of await Promise.all([a.state(), b.state()])) {
    assert.deepEqual(state.timeouts, [0, 2])
    assert.equal(state.game?.turn, 0)
    assert.equal(state.game?.result, null)
  }
  a.send({ type: 'play', round: 1, ply: 4, action: { type: 'flip', at: 5 } })
  const [played] = await Promise.all([a.state(), b.state()])
  assert.deepEqual(played.timeouts, [0, 2])
  assert.equal(played.game?.history[1]?.seat, 0)
  b.socket.close()
  await a.state()
  advance(15_000)
  const resumed = await connect()
  resumed.send({ type: 'resume', code: second.code, token: second.token, version: PROTOCOL })
  for (const state of await Promise.all([a.state(), resumed.state()])) {
    assert.deepEqual(state.timeouts, [0, 2])
    assert.deepEqual(state.game, played.game)
    assert.equal(state.deadline, state.now + 10_000)
  }
  advance(10_000)
  for (const state of await Promise.all([a.state(), resumed.state()])) {
    assert.deepEqual(state.timeouts, [0, 3])
    assert.deepEqual(state.game?.result, { winner: 0, reason: 'timeout' })
    assert.equal(state.deadline, null)
    assert.deepEqual(state.game?.skips, played.game?.skips)
    assert.equal(turnIndex(state.game!), 5)
    assert.deepEqual(replay(state.game!, 2).game, state.game)
  }
  a.send({ type: 'rematch' })
  await Promise.all([a.state(), resumed.state()])
  resumed.send({ type: 'rematch' })
  for (const state of await Promise.all([a.state(), resumed.state()])) {
    assert.deepEqual(state.timeouts, [0, 0])
    assert.equal(state.round, 2)
  }
})

test('剩 10 秒時對手離線，自己讓過後不重設對手 60 秒斷線期限', limit, async t => {
  const { duel, connect, advance } = await setup(t)
  const { a, b, second } = await duel()
  advance(15_000)
  b.socket.close()
  const offline = await a.state()
  assert.equal(offline.deadline, offline.now + 10_000)
  assert.equal(offline.players[1]?.reconnectUntil, offline.now + 60_000)
  advance(10_000)
  const firstSkip = await a.state()
  assert.deepEqual(firstSkip.timeouts, [1, 0])
  assert.equal(firstSkip.players[1]?.reconnectUntil, offline.now + 60_000)
  advance(50_000)
  // An equal turn deadline is processed before the disconnect.
  const end = await a.state()
  assert.deepEqual(end.timeouts, [2, 1])
  assert.deepEqual(end.game?.result, { winner: 0, reason: 'disconnect' })
  const last = await connect()
  last.send({ type: 'resume', code: second.code, token: second.token, version: PROTOCOL })
  assert.deepEqual((await last.state()).game, end.game)
})

test('同時遇到第三次行棋逾時及對手離線屆滿，先裁決行棋', limit, async t => {
  const { duel, advance } = await setup(t)
  const { a, b } = await duel()
  advance(65_000)
  const [mid] = await Promise.all([a.state(), b.state()])
  assert.deepEqual(mid.timeouts, [1, 1])
  b.socket.close()
  const offline = await a.state()
  assert.equal(offline.players[1]?.reconnectUntil, mid.now + 60_000)
  advance(65_000)
  const end = await a.state()
  assert.deepEqual(end.timeouts, [3, 2])
  assert.deepEqual(end.game?.result, { winner: 1, reason: 'timeout' })
  assert.equal(end.game?.skips?.length, 4)
  assert.equal(end.game?.history.length, 0)
  assert.equal(end.deadline, null)
})

test('讓過後如接手方已無合法步，立刻判困斃', limit, async t => {
  const { duel, advance } = await setup(t, undefined, { deckRng: () => 0.999 })
  const { a, b } = await duel('classic')
  // Black faces the right half, with guards and elephants on the boundary.
  // Red pawns cannot capture across it and both red cannons are in column A.
  const flips = [5,6,7,13,14, 15,21, 22,23, 29,30, 4,12, 20,28, 31,
    3,11,19,27,1, 0,8, 2,9, 10,16, 17,18, 24,25, 26]
  for (const [ply, at] of flips.entries()) {
    const who = ply % 2 ? b : a
    who.send({ type: 'play', round: 1, ply, action: { type: 'flip', at } })
    const [state] = await Promise.all([a.state(), b.state()])
    assert.equal(state.game?.result, null)
  }
  advance(TURN_MS)
  for (const state of await Promise.all([a.state(), b.state()])) {
    assert.deepEqual(state.timeouts, [1, 0])
    assert.deepEqual(state.game?.result, { winner: 0, reason: 'blocked' })
    assert.deepEqual(state.game?.skips, [{ ply: 32, seat: 0 }])
    assert.equal(state.deadline, null)
    assert.deepEqual(replay(state.game!, 32).game, state.game)
  }
})

test('主動離房仍直接計認輸', limit, async t => {
  const { duel } = await setup(t)
  const { a, b } = await duel()
  a.send({ type: 'leave' })
  assert.equal((await a.read()).type, 'left')
  assert.deepEqual((await b.state()).game?.result, { winner: 1, reason: 'resign' })
})

test('快速配對與私房隔離，連線搜尋可超過九十秒，私人閒置房間自動清理', limit, async t => {
  const { connect, advance } = await setup(t, [4, 4, 6, 1])
  const [a, b, c] = await Promise.all([connect(), connect(), connect()])
  a.send({ type: 'create', version: PROTOCOL })
  const host = await a.state()
  assert.equal(host.queueStartedAt, null)
  b.send({ type: 'match', version: PROTOCOL })
  const waiting = await b.state()
  assert.equal(waiting.queueStartedAt, waiting.now)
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
  assert.equal(pair.queueStartedAt, null)
  assert.equal(pair.round, 1)
  assert.equal(pair.game, null)
  assert.deepEqual(pair.dice, { attempt: 1, rolls: [null, null] })
  assert.deepEqual((await b.state()).game, pair.game)
  c.send(roll)
  assert.deepEqual((await b.state()).dice?.rolls, [null, { faces: [4, 4], at: pair.now }])
  assert.equal((await c.state()).deadline, null)
  advance(2 * TURN_MS)
  b.send(roll)
  const [last, seen] = await Promise.all([b.state(), c.state()])
  assert.deepEqual(last.dice?.rolls[0], { faces: [6, 1], at: pair.now + 2 * TURN_MS })
  assert.deepEqual(last.dice, seen.dice)
  assert.equal(last.game, null)
  advance(DICE_MS - 1)
  c.send({ type: 'play', round: 1, ply: 0, action: { type: 'flip', at: 0 } })
  await c.expectError()
  advance(1)
  const result = await c.state()
  assert.equal(result.game?.turn, 1)
  assert.equal(result.now, last.now + DICE_MS)
  assert.deepEqual((await b.state()).game, result.game)
  assert.equal(result.deadline, result.now + TURN_MS)
})

test('缺少版本、v5 以下及未知版本都無法開房、加入、配對或接管座位', limit, async t => {
  assert.equal(PROTOCOL, 6)
  const { connect } = await setup(t)
  const [a, b] = await Promise.all([connect(), connect()])
  a.send({ type: 'create', version: PROTOCOL })
  const { code, token } = await a.state()
  for (const version of [undefined, 1, 2, 3, 4, 5, PROTOCOL + 1]) {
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

test('玩法必須有效，v3 無法建立、搜尋、加入或接管經典局，好友房以房主玩法為準', limit, async t => {
  const { connect } = await setup(t)
  const [a, b] = await Promise.all([connect(), connect()])
  for (const type of ['create', 'match'] as const) {
    for (const variant of [null, '', 'CLASSIC', 'seals ', 1, false, {}, ['classic']]) {
      b.socket.send(JSON.stringify({ type, variant, version: PROTOCOL }))
      await b.expectError(/玩法/)
    }
    b.send({ type, variant: 'classic', version: 3 })
    await b.expectError(/更新/)
  }
  a.send({ type: 'create', variant: 'classic', version: PROTOCOL })
  const { code, token } = await a.state()
  b.send({ type: 'join', code, version: 3 })
  await b.expectError(/更新/)
  b.send({ type: 'resume', code, token, version: 3 })
  await b.expectError(/更新/)
  b.socket.send(JSON.stringify({ type: 'join', code, version: PROTOCOL, variant: 'seals' }))
  assert.equal((await b.state()).variant, 'classic')
  assert.equal((await a.state()).token, token)
})

test('經典好友房翻棋、禁止棋術、斷線重連與再戰都維持經典規則', limit, async t => {
  const { duel, connect } = await setup(t)
  const { a, b, first, second } = await duel('classic')
  assert.deepEqual(first.game?.seals, [])
  a.send({ type: 'play', round: 1, ply: 0, action: { type: 'flip', at: 9 } })
  await Promise.all([a.state(), b.state()])
  const flip = { type: 'play', round: 1, ply: 1, action: { type: 'flip', at: 22 } } as const
  b.socket.send(JSON.stringify({ ...flip, variant: 'seals', action: { ...flip.action, second: 1 } }))
  await b.expectError(/規則/)
  b.send(flip)
  const [played, seen] = await Promise.all([a.state(), b.state()])
  assert.deepEqual(played.game, seen.game)
  assert.equal(played.game?.variant, 'classic')
  assert.deepEqual(played.game?.seals, [])
  assert.deepEqual(played.game?.scores, [0, 0])
  a.send({ type: 'play', round: 1, ply: 2, action: { type: 'move', from: 9, to: 20, skill: 'swap' } })
  await a.expectError(/規則/)
  b.socket.close()
  await a.state()
  const guest = await connect()
  guest.send({ type: 'resume', code: second.code, token: second.token, version: PROTOCOL })
  assert.equal((await a.state()).variant, 'classic')
  const resumed = await guest.state()
  assert.equal(resumed.variant, 'classic')
  assert.deepEqual(resumed.game, played.game)
  for (const [client, type] of [[guest, 'resign'], [guest, 'rematch'], [a, 'rematch']] as const) {
    client.send({ type })
    const both = await Promise.all([a.state(), guest.state()])
    for (const state of both) assert.equal(state.variant, 'classic')
  }
  a.send({ type: 'order', round: 2, preference: 'second' })
  await Promise.all([a.state(), guest.state()])
  guest.send({ type: 'order', round: 2, preference: 'first' })
  for (const state of await Promise.all([a.state(), guest.state()])) {
    assert.equal(state.round, 2)
    assert.equal(state.variant, 'classic')
    assert.equal(state.game?.turn, 1)
    assert.equal(state.game?.variant, 'classic')
    assert.deepEqual(state.game?.seals, [])
  }
})

test('v6 奪印好友房只亮一格，翻印不計分，接回盤面不重抽', limit, async t => {
  const { connect, duel } = await setup(t)
  const { a, b, first, second } = await duel()
  assert.equal(first.game?.ruleset, 'single5')
  assert.equal(first.game?.seals.length, 1)
  a.send({ type: 'play', round: 1, ply: 0, action: { type: 'flip', at: first.game!.seals[0] } })
  const [played, seen] = await Promise.all([a.state(), b.state()])
  assert.deepEqual(played.game, seen.game)
  assert.deepEqual(played.game?.seals, first.game?.seals)
  assert.deepEqual(played.game?.scores, [0, 0])
  const c = await connect()
  c.send({ type: 'resume', code: second.code, token: second.token, version: PROTOCOL })
  assert.equal((await b.read()).type, 'left')
  const restored = await c.state()
  assert.equal(restored.variant, 'seals')
  assert.deepEqual(restored.game, played.game)
})

test('只同步內建頭像，不接受任意檔名或網址，不轉傳本機造型', limit, async t => {
  const { connect } = await setup(t)
  const [a, b] = await Promise.all([connect(), connect()])
  const invalid = ['https://example.org/avatar.webp', '../ling', 'constructor', 'xuan ', null, 4, ['hu']]
  for (const avatarId of invalid) {
    a.socket.send(JSON.stringify({ type: 'create', avatarId, version: PROTOCOL }))
    await a.expectError(/頭像/)
  }
  a.send({ type: 'create', version: PROTOCOL })
  const waiting = await a.state()
  assert.equal(waiting.players[0].avatarId, 'player')
  a.send({ type: 'avatar', avatarId: 'yun' })
  assert.equal((await a.state()).players[0].avatarId, 'yun')
  b.socket.send(JSON.stringify({ type: 'join', code: waiting.code, avatarId: 'zero', version: PROTOCOL,
    opponentId: 'ling', pieces: 'neon', background: 'sea' }))
  const [first, second] = await Promise.all([a.state(), b.state()])
  assert.deepEqual(first.players, second.players)
  assert.deepEqual(first.players.map(p => p?.avatarId), ['yun', 'zero'])
  assert.doesNotMatch(JSON.stringify(first), /"opponentId"|"pieces"|"background"|"nextAvatarId"/)
  for (const avatarId of invalid) {
    b.socket.send(JSON.stringify({ type: 'avatar', avatarId }))
    await b.expectError(/頭像/)
  }
  for (const avatarId of AVATAR_IDS) {
    b.send({ type: 'avatar', avatarId })
    const [local, seen] = await Promise.all([b.state(), a.state()])
    assert.deepEqual(local.players, seen.players)
    assert.deepEqual(seen.players.map(p => p?.avatarId), ['yun', avatarId])
  }
})

test('首擲即鎖定雙方頭像，同點、重連及結算不變，改選在再戰生效', limit, async t => {
  const { connect, advance } = await setup(t, [3, 4, 6, 1, 4, 3, 6, 6])
  const [a, b, c] = await Promise.all([connect(), connect(), connect()])
  a.send({ type: 'create', version: PROTOCOL, avatarId: 'ling' })
  const { code, token } = await a.state()
  b.send({ type: 'join', code, version: PROTOCOL, avatarId: 'hu' })
  async function check(host = a, expected = ['ling', 'hu']) {
    const [local, remote] = await Promise.all([host.state(), b.state()])
    assert.deepEqual(local.players, remote.players)
    assert.deepEqual(local.players.map(p => p?.avatarId), expected)
    assert.doesNotMatch(JSON.stringify(remote), /"nextAvatarId"/)
    return local
  }
  await check()
  a.send(roll)
  await check()
  b.send({ type: 'avatar', avatarId: 'tao' })
  b.send(roll)
  await check()
  advance(DICE_MS)
  a.send({ type: 'avatar', avatarId: 'mo' })
  a.send({ ...roll, attempt: 2 })
  await check()
  b.send({ ...roll, attempt: 2 })
  await check()
  advance(DICE_MS)
  const started = await check()
  c.send({ type: 'resume', code, token, version: PROTOCOL, avatarId: 'tuan' })
  assert.equal((await a.read()).type, 'left')
  const restored = await check(c)
  assert.equal(restored.deadline, started.deadline)
  assert.deepEqual(restored.game, started.game)
  b.send({ type: 'avatar', avatarId: 'yan' })
  b.send({ type: 'resign' })
  await check(c)
  c.send({ type: 'rematch' })
  await check(c)
  b.send({ type: 'rematch' })
  const rematch = await check(c, ['tuan', 'yan'])
  assert.equal(rematch.round, 2)
  c.send({ type: 'avatar', avatarId: 'xuan' })
  await check(c, ['xuan', 'yan'])
  c.send({ type: 'order', round: 2, preference: 'first' })
  await check(c, ['xuan', 'yan'])
  b.send({ type: 'order', round: 2, preference: 'second' })
  assert.equal((await check(c, ['xuan', 'yan'])).game?.turn, 0)
})

test('快配統計只送給等候者，包含自己、跨分頁去重、即時區分同玩法及失聯者', limit, async t => {
  const { connect, advance } = await setup(t)
  const [a, tab, solo, b, resumed, c] = await Promise.all(Array.from({ length: 6 }, connect))
  const browserId = '1'.repeat(32)
  const secondId = '2'.repeat(32)
  a.send({ type: 'match', version: PROTOCOL, browserId })
  const waiting = await a.state()
  assert.ok(!JSON.stringify(waiting).includes(browserId))
  const stats = (online: number, queued: number, code = waiting.code) =>
    ({ type: 'queueStats', code, online, queued, matching: 1 })
  assert.deepEqual(await a.read(), stats(1, 1))

  tab.send({ type: 'presence', browserId, version: PROTOCOL })
  solo.send({ type: 'presence', browserId: '3'.repeat(32), version: PROTOCOL })
  assert.deepEqual(await a.read(), stats(2, 1))
  b.send({ type: 'match', variant: 'classic', version: PROTOCOL, browserId: secondId })
  const classic = await b.state()
  assert.deepEqual(await b.read(), stats(3, 2, classic.code))
  assert.deepEqual(await a.read(), stats(3, 2))

  advance(65_000)
  b.socket.close()
  await once(b.socket, 'close')
  assert.deepEqual(await a.read(), stats(2, 1))
  advance(5000)
  resumed.send({ type: 'resume', version: PROTOCOL, browserId: secondId, code: classic.code, token: classic.token })
  const restored = await resumed.state()
  assert.equal(restored.queueStartedAt, classic.now)
  assert.equal(restored.now, classic.now + 70_000)
  assert.deepEqual(await resumed.read(), stats(3, 2, classic.code))
  assert.deepEqual(await a.read(), stats(3, 2))

  c.send({ type: 'match', variant: 'classic', version: PROTOCOL, browserId: '4'.repeat(32) })
  for (const state of await Promise.all([resumed.state(), c.state()])) {
    assert.equal(state.queueStartedAt, null)
    assert.ok(!JSON.stringify(state).includes(secondId))
  }
  assert.deepEqual(await a.read(), stats(4, 1))
  solo.socket.close()
  assert.deepEqual(await a.read(), stats(3, 1))
  // A paired socket must not get any further queue messages.
  c.send(roll)
  assert.equal((await resumed.state()).round, 1)
  assert.equal((await c.state()).round, 1)
})

test('同瀏覽器兩種玩法只算一人，拒收無效的在線識別，缺少識別碼仍能對戰', limit, async t => {
  const { connect } = await setup(t)
  const [a, b, c] = await Promise.all([connect(), connect(), connect()])
  const browserId = 'f'.repeat(32)
  c.send({ type: 'presence', version: PROTOCOL, browserId: '這裡不填姓名' })
  await c.expectError()
  a.send({ type: 'match', version: PROTOCOL, browserId })
  const left = await a.state()
  const stats = { type: 'queueStats', online: 1, queued: 1, matching: 1 }
  assert.deepEqual(await a.read(), { ...stats, code: left.code })
  b.send({ type: 'match', variant: 'classic', version: PROTOCOL, browserId })
  const right = await b.state()
  assert.deepEqual(await b.read(), { ...stats, code: right.code })
  c.send({ type: 'match', variant: 'classic', version: PROTOCOL })
  assert.equal((await c.state()).round, 1)
  assert.equal((await b.state()).round, 1)
  assert.deepEqual(await a.read(), { ...stats, code: left.code, online: 2 })
})

test('快配及等候中重連不跨玩法，兩位玩家都能看見對方頭像', limit, async t => {
  const { connect, advance } = await setup(t)
  const [a, b, c, d, e] = await Promise.all(Array.from({ length: 5 }, connect))
  a.send({ type: 'match', variant: 'classic', avatarId: 'xing', version: PROTOCOL })
  const waiting = await a.state()
  assert.equal(waiting.variant, 'classic')
  a.socket.close()
  await once(a.socket, 'close')
  b.send({ type: 'match', avatarId: 'mo', version: PROTOCOL })
  const seals = await b.state()
  assert.equal(seals.round, 0)
  assert.equal(seals.variant, 'seals')
  c.send({ type: 'resume', code: waiting.code, token: waiting.token, version: PROTOCOL })
  const resumed = await c.state()
  assert.equal(resumed.code, waiting.code)
  assert.equal(resumed.round, 0)
  d.send({ type: 'match', variant: 'seals', avatarId: 'che', version: PROTOCOL })
  for (const state of await Promise.all([b.state(), d.state()])) {
    assert.equal(state.code, seals.code)
    assert.deepEqual(state.players.map(p => p?.avatarId), ['mo', 'che'])
    assert.equal(state.variant, 'seals')
    assert.equal(state.round, 1)
  }
  e.send({ type: 'match', variant: 'classic', version: PROTOCOL })
  for (const state of await Promise.all([c.state(), e.state()])) {
    assert.equal(state.code, waiting.code)
    assert.equal(state.variant, 'classic')
    assert.deepEqual(state.players.map(p => p?.avatarId), ['xing', 'player'])
    assert.equal(state.round, 1)
  }
  for (const p of [c, e]) {
    p.send(roll)
    await Promise.all([c.state(), e.state()])
  }
  advance(DICE_MS)
  for (const state of await Promise.all([c.state(), e.state()])) {
    assert.equal(state.game?.variant, 'classic')
    assert.deepEqual(state.game?.seals, [])
  }
})

test('取消搜尋不會留下配對；離線的搜尋者接回後可與等待中的新人配對', limit, async t => {
  const { connect } = await setup(t)
  const [a, b, c] = await Promise.all([connect(), connect(), connect()])
  a.send({ type: 'match', version: PROTOCOL })
  const cancelled = await a.state()
  a.send(roll)
  await a.expectError()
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

test('第二局選序須雙方鎖定，鎖定後不能反悔或提早走棋，斷線期間保留選擇且不倒數', limit, async t => {
  const { duel, connect, advance } = await setup(t)
  const { a, b, first } = await duel()
  for (const [client, type] of [[a, 'resign'], [a, 'rematch'], [b, 'rematch']] as const) {
    client.send({ type })
    await Promise.all([a.state(), b.state()])
  }
  a.socket.send(JSON.stringify({ type: 'order', round: 2, preference: 'other' }))
  await a.expectError()
  a.send({ type: 'order', round: 2, preference: 'second' })
  await Promise.all([a.state(), b.state()])
  a.send({ type: 'order', round: 2, preference: 'first' })
  await a.expectError(/鎖定/)
  a.send({ type: 'play', round: 2, ply: 0, action: { type: 'flip', at: 0 } })
  await a.expectError()
  advance(2 * TURN_MS)
  a.socket.close()
  const offline = await b.state()
  assert.equal(offline.players[0].reconnectUntil, offline.now + RECONNECT_MS)
  assert.equal(offline.opponentReady, true)
  b.send({ type: 'order', round: 2, preference: 'first' })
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

test('再戰同選後手時由伺服器抽籤，無須再次比骰或等候動畫', limit, async t => {
  const { duel } = await setup(t)
  const { a, b, first } = await duel()
  for (const [client, type] of [[a, 'resign'], [a, 'rematch'], [b, 'rematch']] as const) {
    client.send({ type })
    await Promise.all([a.state(), b.state()])
  }
  const order = { type: 'order', round: 2, preference: 'second' } as const
  a.send(order)
  assert.equal((await a.state()).game, null)
  assert.equal((await b.state()).opponentReady, true)
  b.send(order)
  const started = await a.state()
  assert.equal(started.dice, null)
  assert.equal(started.round, 2)
  assert.ok(started.game?.turn === 0 || started.game?.turn === 1)
  assert.equal(started.deadline, first.now + TURN_MS)
  assert.deepEqual(started.game, (await b.state()).game)
})

test('比骰中離房或斷線超過寬限時結束配對並通知對手，不結算勝負', limit, async t => {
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

test('舊版未同意規範不公開暱稱與訊息，仍可加入房間及擲骰',limit,async t=>{
  const {connect}=await setup(t)
  const a=await connect(), b=await connect()
  a.send({type:'create',version:PROTOCOL,name:'未公開'})
  const waiting=await a.state()
  b.send({type:'join',code:waiting.code,version:PROTOCOL})
  await a.state()
  assert.equal((await b.state()).players[0].name,'棋友一')
  a.send({type:'chat',round:1,text:'測試'})
  await a.expectError(/聊天規範/)
  a.send(roll)
  assert.ok((await b.state()).dice?.rolls[0])
})

test('比骰聊天只在本房增量送達，Unicode 上限、空訊息與每秒兩則限制由伺服器執行', limit, async t => {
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
  const { pair, connect, advance } = await setup(t)
  const { a, b } = await pair()
  async function sendChat(i: number) {
    a.send({ type: 'chat', round: 1, text: '棋訊 ' + i })
    const [local, remote] = await Promise.all([a.chat(), b.chat()])
    assert.equal(local.message.id, i)
    assert.deepEqual(remote, local)
    advance(500)
  }
  // Fill the history before the clock starts. 102 messages from one player
  // at two per second would otherwise exceed the new 25-second turn.
  for (let i = 1; i <= 100; i++) await sendChat(i)
  for (const p of [a, b]) {
    p.send(roll)
    await Promise.all([a.state(), b.state()])
  }
  advance(DICE_MS)
  const [first, second] = await Promise.all([a.state(), b.state()])
  b.send({ type: 'draw' })
  await Promise.all([a.state(), b.state()])
  await sendChat(101)
  await sendChat(102)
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
  restored.send({ type: 'leave' })
  assert.equal((await b.read()).type, 'left')
  const finished = await duel()
  finished.a.send({ type: 'leave' })
  assert.equal((await finished.b.state()).players[0].left, true)
  finished.b.send({ type: 'chat', round: 1, text: '禁止送出' })
  await finished.b.expectError(/已離開/)
})
