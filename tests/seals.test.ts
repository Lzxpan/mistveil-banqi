import assert from 'node:assert/strict'
import test from 'node:test'
import { applyAction, createMatch, isLegacy, nextSeal, sealCandidates, skillTargets, winScore, type Cell } from '../src/game/rules.ts'

test('兩條靈印預覽路線從各自的起點出發，各自循環', () => {
  const { game } = createMatch(0, undefined, 'seals', 'dual3')
  assert.ok(isLegacy(game))
  assert.equal(winScore(game), 3)
  const routes = [[9, 20, 14, 2, 25, 12, 9], [22, 11, 17, 29, 6, 19, 22]]
  routes.forEach(([start, ...steps], path) => {
    let at = game.seals[path]
    assert.equal(at, start)
    for (const expected of steps) {
      at = nextSeal(path, at)
      assert.equal(at, expected)
    }
  })
  assert.deepEqual(game.seals, [9, 22])
})

test('踏風從 D2 到 E3 只移動 E3 的印，起點的印不動', () => {
  const match = createMatch(0, undefined, 'seals', 'dual3')
  const { game } = match
  game.sides = ['red', 'black']
  game.scores = [1, 1]
  game.seals = [20, 11]
  game.board.fill(null)
  game.board[11] = { side: 'red', rank: 'pawn' }
  game.board[31] = { side: 'black', rank: 'rook' }
  game.board[20] = 'hidden'
  match.deck = [{ side: 'black', rank: 'king' }]
  const action = { type: 'move', skill: 'diagonal', from: 11, to: 20 } as const
  assert.ok(!skillTargets(game, 11, 'diagonal').includes(20))
  assert.throws(() => applyAction(match, action))
  assert.deepEqual(game.used[0], [])
  game.board[20] = match.deck.pop()!
  const { game: after } = applyAction(match, action)
  assert.deepEqual(after.seals, [nextSeal(0, 20), 11])
  assert.deepEqual(after.scores, [2, 1])
  assert.deepEqual(after.used[0], ['diagonal'])
  assert.equal(after.history[0].claimed, 20)
})

test('新局只有一個亮印，首印可在任一格，無預告或隱藏亂數狀態', () => {
  for (let at = 0; at < 32; at++) {
    const { game } = createMatch(1, () => (at + .5) / 32)
    assert.equal(game.ruleset, 'single5')
    assert.equal(winScore(game), 5)
    assert.equal(isLegacy(game), false)
    assert.deepEqual(game.seals, [at])
    assert.equal('pendingSeals' in game, false)
  }
  assert.equal(isLegacy({}), true)
  assert.equal(isLegacy({ variant: 'classic' }), false)
  assert.throws(() => createMatch(0, () => 1), RangeError)
})

test('暗格與空格同一籤池，排除原位置，沒有候選才落到明子', () => {
  const board = Array<Cell>(32).fill({ side: 'red', rank: 'pawn' })
  board[1] = board[23] = 'hidden'
  board[4] = board[9] = null
  assert.deepEqual(sealCandidates(board, 1), [4, 9, 23])
  assert.deepEqual(sealCandidates(board, 4), [1, 9, 23])
  board.fill({ side: 'black', rank: 'rook' })
  assert.deepEqual(sealCandidates(board, 0), Array.from({ length: 31 }, (_, i) => i + 1))
})

test('移形奪印後只抽一次，包含移形後的暗格，不接受客戶端指定新印', () => {
  const game = createMatch(0, () => 0)
  const first = applyAction(game, { type: 'flip', at: 1 })
  const next = applyAction(first, { type: 'flip', at: 2 })
  const action = { type: 'move', skill: 'swap', from: 1, to: 0, nextSeal: 19 } as const
  let draws = 0
  const moved = applyAction(next, action, () => { draws++; return 0 })
  assert.equal(draws, 1)
  assert.equal(moved.game.board[1], 'hidden')
  assert.deepEqual(moved.game.seals, [1])
  assert.equal(moved.game.history.at(-1)?.claimed, 0)
  assert.equal('nextSeal' in moved.game.history.at(-1)!.action, false)
  assert.deepEqual(applyAction(next, action, () => .9999).game.seals, [31])
  assert.throws(() => applyAction(next, action, () => NaN), RangeError)
  const peek = applyAction(moved, { type: 'flip', at: 1, second: 3 }, () => assert.fail('翻棋不應重抽'))
  assert.deepEqual(peek.game.scores, [1, 0])
  assert.deepEqual(peek.game.seals, [1])
})

test('單印踏風奪第五印優先於吃光和六十手和局，不再抽下一印', () => {
  const { game } = createMatch(0, () => 0)
  game.sides = ['red', 'black']
  game.board.fill(null)
  game.board[9] = { side: 'red', rank: 'king' }
  game.board[0] = { side: 'black', rank: 'rook' }
  game.scores = [4, 4]
  game.quiet = 59
  const action = { type: 'move', skill: 'diagonal', from: 9, to: 0 } as const
  const end = () => applyAction({ game, deck: [] }, action, () => assert.fail('已終局'))
  assert.deepEqual(end().game.result, { winner: 0, reason: 'seals' })
  assert.deepEqual(end().game.scores, [5, 4])
  assert.deepEqual(end().game.seals, [])
  game.board[0] = null
  game.board[31] = { side: 'black', rank: 'rook' }
  assert.deepEqual(end().game.result, { winner: 0, reason: 'seals' })
})
