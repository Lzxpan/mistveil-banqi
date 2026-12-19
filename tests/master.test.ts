import assert from 'node:assert/strict'
import test from 'node:test'
import { isDeepStrictEqual } from 'node:util'
import { chooseAction } from '../src/game/ai.ts'
import {
  applyAction, createMatch, glyph, legalActions, positionKey, winningSealThreats,
  type Action, type Game, type Match, type Rank, type Side, type Variant,
} from '../src/game/rules.ts'
import { unseen } from '../src/game/search.ts'

const seeded = (s: number) => () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32)

function choose(game: Game, nodes = 4000) {
  const snapshot = structuredClone(game)
  const action = chooseAction(game, 'master', seeded(962), { nodes })
  assert.deepEqual(game, snapshot)
  assert.ok(legalActions(snapshot).some(a => isDeepStrictEqual(a, action)), JSON.stringify(action))
  return action
}

// Only the test referee arranges and reveals actual pieces.
function reveal(match: Match, at: number, side: Side, rank: Rank) {
  const i = match.deck.findIndex(p => p.side === side && p.rank === rank)
  assert.ok(i >= 0)
  match.deck.push(...match.deck.splice(i, 1))
  return applyAction(match, { type: 'flip', at })
}

test('宗師只用公開盤面與吃子紀錄，交換暗子順序及未來印格不改變固定預算下的選擇', t => {
  t.mock.method(crypto, 'getRandomValues', () => assert.fail('搜尋不得抽取實戰亂數'))
  t.mock.method(Math, 'random', () => assert.fail('搜尋應使用獨立的指定亂數'))
  t.mock.method(performance, 'now', () => assert.fail('固定節點不看時間'))
  for (const variant of ['seals', 'classic'] as const) {
    let a = createMatch(1, seeded(77), variant, 'single5', () => 8.5 / 32)
    a = reveal(a, 8, 'red', 'rook')
    a = reveal(a, 9, 'black', 'pawn')
    a = applyAction(a, { type: 'move', from: 8, to: 9 })
    a = reveal(a, 13, 'black', 'guard')
    const b = structuredClone(a)
    b.deck.reverse()
    const flip = { type: 'flip', at: 0 } as const
    assert.notDeepEqual(applyAction(a, flip).game.board, applyAction(b, flip).game.board)
    if (variant === 'seals') {
      a.pendingSeals = [0]
      b.pendingSeals = [31]
      const claim = { type: 'move', from: 9, to: 8 } as const
      assert.deepEqual(applyAction(a, claim).game.seals, [0])
      assert.deepEqual(applyAction(b, claim).game.seals, [31])
    }
    assert.deepEqual(a.game, b.game)
    assert.deepEqual(unseen(a.game).map(glyph).sort(), b.deck.map(glyph).sort())
    for (const game of [a.game, b.game]) {
      for (const key of ['deck', 'pendingSeals']) {
        Object.defineProperty(game, key, { get: () => assert.fail('不可讀取 ' + key) })
      }
    }
    assert.deepEqual(choose(a.game), choose(b.game))
  }
})

test('宗師優先以移形、踏風或隔暗子炮架直接取第五印', () => {
  for (const [from, to, rank, skill] of [
    [0, 9, 'guard', 'swap'], [0, 9, 'pawn', 'diagonal'], [8, 10, 'cannon', undefined],
  ] as const) {
    let match = createMatch(1, seeded(56), 'seals', 'single5', () => (to + .5) / 32)
    match = reveal(match, from, 'red', rank)
    match = reveal(match, skill === 'swap' ? 31 : to, 'black', 'king')
    match.game.scores = [4, 4]
    const action = choose(match.game, 0)
    assert.deepEqual(action, { type: 'move', from, to, ...(skill && { skill }) })
    assert.deepEqual(applyAction(match, action).game.result, { winner: 1, reason: 'seals' })
  }
})

test('宗師翻開 B2 封住敵方移形，暗子無論翻出哪一枚都不讓對手立即取勝', () => {
  let match = createMatch(1, seeded(86), 'seals', 'single5', () => 9.5 / 32)
  match = reveal(match, 0, 'red', 'guard')
  match = reveal(match, 31, 'black', 'rook')
  const { game, deck } = match
  game.scores = [4, 3]
  game.used[1] = ['double', 'swap']
  assert.deepEqual(winningSealThreats(game, 0), [{ type: 'move', from: 31, to: 9, skill: 'swap' }])
  const action = choose(game)
  assert.deepEqual(action, { type: 'flip', at: 9 })
  for (let i = 0; i < deck.length; ++i) {
    const next = applyAction({ game, deck: [...deck.slice(i), ...deck.slice(0, i)] }, action)
    assert.deepEqual(winningSealThreats(next.game, 0), [])
    assert.deepEqual(next.game.scores, [4, 3])
  }
})

function endgame(variant: Variant, red: Record<number, Rank>, black: Record<number, Rank>) {
  const { game } = createMatch(1, seeded(83), variant)
  game.board.fill(null)
  game.sides = ['black', 'red']
  for (const side of ['black', 'red'] as const) {
    for (const [at, rank] of Object.entries(side === 'red' ? red : black)) game.board[Number(at)] = { side, rank }
  }
  game.repetitions = { [positionKey(game)]: 1 }
  return game
}

test('宗師用踏風斜吃唯一能靠踏風取得第五印的黑馬', () => {
  const game = endgame('seals', { 0: 'guard' }, { 9: 'horse', 31: 'rook' })
  game.scores = [4, 3]
  game.seals = [18]
  assert.deepEqual(winningSealThreats(game, 0), [{ type: 'move', from: 9, to: 18, skill: 'diagonal' }])
  const action = choose(game)
  assert.deepEqual(action, { type: 'move', from: 0, to: 9, skill: 'diagonal' })
  assert.deepEqual(winningSealThreats(applyAction({ game, deck: [] }, action).game, 0), [])
})

test('經典宗師以 E2 相進 F2 封路，對手每種回應都能在五手內收局', () => {
  const game = endgame('classic', { 10: 'cannon', 12: 'elephant', 17: 'elephant' }, { 6: 'pawn' })
  function wins(g: Game, plies: number): boolean {
    if (g.result) return g.result.winner === 1
    if (!plies) return false
    const after = (a: Action) => wins(applyAction({ game: g, deck: [] }, a).game, plies - 1)
    return g.turn === 1 ? after(choose(g, 16_000)) : legalActions(g).every(after)
  }
  const first = choose(game, 16_000)
  assert.deepEqual(first, { type: 'move', from: 12, to: 13 })
  assert.ok(wins(applyAction({ game, deck: [] }, first).game, 4))
})

test('經典宗師在連續 45 手未翻棋也未吃子後，選擇唯一趕得及的追將路線', () => {
  const game = endgame('classic', { 8: 'pawn' }, { 18: 'king' })
  game.quiet = 45
  const best = choose(game, 0)
  assert.deepEqual(best, { type: 'move', from: 8, to: 9 })
  for (const action of legalActions(game)) {
    let next = applyAction({ game, deck: [] }, action).game
    while (!next.result) next = applyAction({ game: next, deck: [] }, choose(next, 0)).game
    if (isDeepStrictEqual(action, best)) {
      assert.equal(next.history.length, 15)
      assert.deepEqual(next.result, { winner: 1, reason: 'elimination' })
    } else assert.equal(next.result.winner, null)
  }
})
