import assert from 'node:assert/strict'
import test from 'node:test'
import { shouldResign } from '../src/game/resign.ts'
import { applyAction, createMatch, legalActions, positionKey, type Game, type Piece } from '../src/game/rules.ts'
import { unseen } from '../src/game/search.ts'
import type { SearchRequest, SearchResult } from '../src/game/worker.ts'

function endgame(classic = false): Game {
  const { game } = createMatch(1, () => 0, classic ? 'classic' : 'seals')
  game.board.fill(null)
  game.sides = ['red', 'black']
  game.used = [['swap', 'diagonal', 'double'], ['swap', 'diagonal', 'double']]
  game.board[classic ? 9 : 1] = { side: 'red', rank: 'guard' }
  game.board[classic ? 0 : 31] = { side: 'black', rank: 'pawn' }
  game.repetitions = { [positionKey(game)]: 1 }
  if (!classic) {
    game.scores[0] = 4
    game.seals = [9]
  }
  return game
}

test('五印以四印為決勝前夕，舊版仍是兩印，電腦僅在己方回合判定', () => {
  const game = endgame()
  const original = structuredClone(game)
  Object.defineProperties(game, {
    deck: { get: () => assert.fail('不得查看實際牌序') },
    pendingSeals: { get: () => assert.fail('不得讀取悔棋後保留的印格') },
  })
  assert.equal(shouldResign(game, 500), true)
  assert.deepEqual(game, original)
  assert.equal(shouldResign({ ...game, turn: 0 }), false)
  assert.equal(shouldResign({ ...game, result: { reason: 'resign', winner: 1 } }), false)
  game.scores[0] = 2
  assert.equal(shouldResign(game), false)
  game.seals.push(22)
  delete game.ruleset
  assert.equal(shouldResign(game, 500), true)
  assert.equal(shouldResign({ ...game, ruleset: 'dual3' }, 500), true)
})

test('經典殘局無論往哪格逃都必被吃光才降，能判和時照常走', () => {
  const game = endgame(true)
  assert.equal(shouldResign(game, 500), true)
  assert.equal(shouldResign({ ...game, quiet: 59 }), false)
  const repeat = applyAction({ game, deck: [] }, { type: 'move', from: 0, to: 1 }).game
  game.repetitions![positionKey(repeat)] = 2
  assert.equal(shouldResign(game), false)
})

test('AI 若能自己先拿第五印、吃光或以踏風化解，不認輸', () => {
  const game = endgame()
  game.scores[1] = 4
  game.board[16] = { side: 'black', rank: 'horse' }
  assert.equal(shouldResign(game, 500), true)
  game.used[1] = ['swap', 'double']
  assert.equal(shouldResign(game), false)
  game.board[2] = { side: 'black', rank: 'king' }
  game.scores[1] = 0
  game.used[1].push('diagonal')
  assert.equal(shouldResign(game), false)
})

test('對方砲架含暗子時，翻棋或雙照都拆不掉已成立的末印威脅', () => {
  const game = endgame()
  game.board.fill('hidden')
  game.board[0] = { side: 'red', rank: 'cannon' }
  game.board[2] = { side: 'black', rank: 'pawn' }
  game.seals = [2]
  game.used[1] = ['swap', 'diagonal']
  assert.ok(legalActions(game).some(a => a.type === 'flip' && a.second != null))
  assert.equal(shouldResign(game, 500), true)
})

// Fill the public capture list so exactly these two identities remain unknown.
function swapThreat(last: Piece): Game {
  const game = endgame()
  game.board[9] = 'hidden'
  game.board[25] = 'hidden'
  game.used = [['double', 'diagonal'], ['swap', 'diagonal']]
  const captured = unseen(game)
  for (const p of [last, { side: 'black', rank: 'horse' }]) {
    const index = captured.findIndex(c => c.side === p.side && c.rank === p.rank)
    assert.notEqual(index, -1)
    captured.splice(index, 1)
  }
  game.history = captured.map(c => ({
    seat: 0, action: { type: 'move', from: 0, to: 1 },
    piece: { side: 'red', rank: 'guard' }, captured: c,
  }))
  return game
}

test('翻開移形目標若有一種結果可解圍就不降，未知棋種不足也不猜', () => {
  // A revealed horse/pawn can be taken by the guard. A king cannot.
  const lost = swapThreat({ side: 'black', rank: 'pawn' })
  assert.equal(shouldResign(lost, 500), true)
  const escape = swapThreat({ side: 'black', rank: 'king' })
  assert.equal(shouldResign(escape), false)
  lost.history.pop()
  assert.equal(shouldResign(lost), false)
})

test('AI 可先奪印，隨機落點中有人類無法立即反奪的格，不能只試第一格就投降', t => {
  t.mock.method(crypto, 'getRandomValues', () => assert.fail('推演不得動用遊戲亂數'))
  const game = endgame()
  game.board[17] = { side: 'black', rank: 'king' }
  const move = { type: 'move', from: 17, to: 9 } as const
  const first = applyAction({ game, deck: [] }, move, () => 0)
  assert.deepEqual(first.game.seals, [0])
  assert.equal(applyAction(first, { type: 'move', from: 1, to: 0 }).game.result?.winner, 0)
  assert.equal(shouldResign(game, 500), false)
})

test('超時、開局未定色或無合法著法時，不推測認輸', t => {
  let tick = 0
  t.mock.method(performance, 'now', () => 10 * tick++)
  assert.equal(shouldResign(endgame(), 20), false)
  assert.equal(shouldResign(createMatch(1, () => 0).game), false)
  const game = endgame(true)
  game.board[0] = null
  assert.equal(shouldResign(game), false)
})

test('四種難度在 Worker 共用同一判定，認輸不夾帶著法，仍能贏則下棋', async t => {
  const replies: SearchResult[] = []
  const worker = {
    postMessage: (result: SearchResult) => replies.push(result),
    onmessage: (_event: { data: SearchRequest }) => {},
  }
  const oldSelf = Object.getOwnPropertyDescriptor(globalThis, 'self')
  Object.defineProperty(globalThis, 'self', { configurable: true, value: worker })
  t.after(() => {
    if (oldSelf) Object.defineProperty(globalThis, 'self', oldSelf)
    else Reflect.deleteProperty(globalThis, 'self')
  })
  await import('../src/game/worker.ts')
  for (const level of ['easy', 'normal', 'hard', 'master'] as const) {
    const game = endgame()
    worker.onmessage({ data: { id: 1, game, level } })
    assert.deepEqual(replies.pop(), { id: 1, resign: true })
    game.board[17] = { side: 'black', rank: 'king' }
    game.scores[1] = 4
    worker.onmessage({ data: { id: 2, game, level } })
    assert.deepEqual(replies.pop(), { id: 2, action: { type: 'move', from: 17, to: 9 } })
  }
})

test('明棋殘局可證明六手內必敗，但若提早一手判和就繼續走', () => {
  const game = endgame(true)
  game.board[18] = game.board[9]!
  game.board[9] = null
  game.repetitions = { [positionKey(game)]: 1 }
  assert.equal(shouldResign({ ...game, quiet: 54 }, 500), true)
  assert.equal(shouldResign({ ...game, quiet: 55 }, 500), false)
})
