import assert from 'node:assert/strict'
import test from 'node:test'
import { applyAction, createMatch, type Cell, type Game, type Piece, type Rank } from '../src/game/rules.ts'
import { thirdSealThreats, winningSealThreats } from '../src/game/threats.ts'

const red = (rank: Rank): Piece => ({ side: 'red', rank })
const black = (rank: Rank): Piece => ({ side: 'black', rank })

function position(cells: Record<number, Cell>): Game {
  const { game } = createMatch(0, () => 0, 'seals', 'dual3')
  Object.assign(game.board.fill(null), cells)
  game.sides = ['red', 'black']
  game.scores = [0, 2]
  game.seals = [20, 11]
  return game
}

test('按對手假想回合列出全部走入、吃入、炮擊和踏風奪第三印，不改變實際回合', () => {
  const game = position({
    3: black('horse'), 16: black('cannon'), 19: black('pawn'), 20: red('king'), 27: black('pawn'),
  })
  game.used[0] = ['diagonal']
  const original = structuredClone(game)
  const threats = thirdSealThreats(game, 1)
  assert.deepEqual(threats, [
    { type: 'move', from: 3, to: 11 },
    { type: 'move', from: 16, to: 20 },
    { type: 'move', from: 19, to: 11 },
    { type: 'move', from: 19, to: 20 },
    { type: 'move', from: 27, to: 20, skill: 'diagonal' },
  ])
  for (const action of threats) {
    const won = applyAction({ game: { ...game, turn: 1 }, deck: [] }, action)
    assert.deepEqual(won.game.result, { winner: 1, reason: 'seals' })
  }
  assert.deepEqual(game, original)
  game.used[1].push('diagonal')
  assert.deepEqual(thirdSealThreats(game, 1), threats.filter(a => !a.skill))
})

test('移形列出每個己方明子到兩枚暗印的所有組合，雙照與翻棋不算威脅', () => {
  const game = position({ 0: red('rook'), 1: black('king'), 11: 'hidden', 20: 'hidden', 31: black('cannon') })
  game.sides = ['black', 'red']
  game.scores = [2, 0]
  game.used[1].push('swap')
  assert.deepEqual(thirdSealThreats(game, 0), [
    { type: 'move', from: 1, to: 11, skill: 'swap' },
    { type: 'move', from: 1, to: 20, skill: 'swap' },
    { type: 'move', from: 31, to: 11, skill: 'swap' },
    { type: 'move', from: 31, to: 20, skill: 'swap' },
  ])
  game.used[0].push('swap')
  assert.deepEqual(thirdSealThreats(game, 0), [])
})

test('炮需一枚炮架才可吃印格上的明子，踏風只可斜走入空格', () => {
  const game = position({ 16: black('cannon'), 18: 'hidden', 20: red('pawn'), 27: black('cannon') })
  assert.deepEqual(thirdSealThreats(game, 1), [{ type: 'move', from: 16, to: 20 }])
  game.board[17] = 'hidden'
  assert.deepEqual(thirdSealThreats(game, 1), [])
  game.board[17] = game.board[18] = null
  assert.deepEqual(thirdSealThreats(game, 1), [])
  game.board[20] = null
  assert.deepEqual(thirdSealThreats(game, 1), [{ type: 'move', from: 27, to: 20, skill: 'diagonal' }])
})

test('排除未定色、非兩印、終局、經典與無法合法進入印格的情形', () => {
  const game = position({ 19: black('king'), 20: red('pawn'), 11: black('horse') })
  assert.deepEqual(thirdSealThreats(game, 1), [{ type: 'move', from: 11, to: 20, skill: 'diagonal' }])
  game.used[1].push('diagonal')
  assert.deepEqual(thirdSealThreats(game, 1), [])
  game.board[20] = null
  delete game.variant
  assert.deepEqual(thirdSealThreats(game, 1), [{ type: 'move', from: 19, to: 20 }])
  assert.deepEqual(thirdSealThreats({ ...game, sides: [null, null] }, 1), [])
  for (const count of [0, 1, 3]) {
    assert.deepEqual(thirdSealThreats({ ...game, scores: [2, count] }, 1), [])
  }
  assert.deepEqual(thirdSealThreats({ ...game, result: { winner: 0, reason: 'timeout' } }, 1), [])
  assert.deepEqual(thirdSealThreats({ ...game, variant: 'classic' }, 1), [])
})

test('新版只在四印時提示第五印，區分普通走吃、移形和已用踏風', () => {
  const game = position({ 0: red('king'), 1: black('rook'), 9: black('pawn') })
  game.ruleset = 'single5'
  game.seals = [0]
  for (const score of [0, 1, 2, 3]) {
    game.scores[1] = score
    assert.deepEqual(winningSealThreats(game, 1), [])
  }
  game.scores[1] = 4
  assert.deepEqual(winningSealThreats(game, 1), [{ type: 'move', from: 9, to: 0, skill: 'diagonal' }])
  game.board[0] = null
  game.used[1].push('diagonal')
  assert.deepEqual(winningSealThreats(game, 1), [{ type: 'move', from: 1, to: 0 }])
  game.board[0] = 'hidden'
  assert.deepEqual(winningSealThreats(game, 1), [
    { type: 'move', from: 1, to: 0, skill: 'swap' },
    { type: 'move', from: 9, to: 0, skill: 'swap' },
  ])
  game.used[1].push('swap')
  assert.deepEqual(winningSealThreats(game, 1), [])
})
