import assert from 'node:assert/strict'
import test from 'node:test'
import { applyAction, createMatch } from '../src/game/rules.ts'
import { firstSealFlip, replay } from '../src/game/table.ts'

const flip = (at: number) => ({ type: 'flip', at } as const)

test('翻印說明依玩家分開，重播後記得第一次翻印，翻過一般暗子仍能看到說明', () => {
  let match = applyAction(createMatch(), flip(0))
  assert.deepEqual(firstSealFlip(match.game, 0), [])
  match = applyAction(match, flip(9))
  assert.deepEqual(firstSealFlip(match.game, 1), [9])
  assert.deepEqual(firstSealFlip(match.game, 0), [])
  match = applyAction(match, flip(22))
  assert.deepEqual(firstSealFlip(match.game, 0), [22])
  assert.deepEqual(firstSealFlip(replay(match.game, 2).game, 1), [9])
})

test('首度雙照翻中兩枚靈印只提示一次，印路移動後依照當手位置判定', () => {
  const matched = applyAction(createMatch(), flip(0))
  const both = applyAction(matched, { ...flip(9), second: 22 })
  assert.deepEqual(firstSealFlip(both.game, 1), [9, 22])
  assert.deepEqual(both.game.scores, [0, 0])

  const first = applyAction(matched, flip(1))
  const taken = applyAction(first, { type: 'move', from: 0, to: 9, skill: 'swap' })
  assert.deepEqual(firstSealFlip(taken.game, 0), [])
  const double = applyAction(taken, { ...flip(2), second: 20 })
  assert.deepEqual(firstSealFlip(double.game, 1), [20])
  const later = applyAction(applyAction(double, flip(3)), flip(22))
  assert.deepEqual(firstSealFlip(later.game, 1), [])
  assert.deepEqual(firstSealFlip(replay(later.game, 6).game, 1), [])
})

test('舊奪印存檔仍有翻印提示，經典局不顯示', () => {
  const old = applyAction(createMatch(), flip(9))
  delete old.game.variant
  assert.deepEqual(firstSealFlip(old.game, 0), [9])
  const classic = applyAction(createMatch(0, Math.random, 'classic'), flip(9))
  assert.deepEqual(firstSealFlip(classic.game, 0), [])
})
