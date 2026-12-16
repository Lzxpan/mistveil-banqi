import assert from 'node:assert/strict'
import test from 'node:test'
import { applyAction, createMatch, type Action, type Match } from '../src/game/rules.ts'
import { firstSealFlip, replay, undoTo } from '../src/game/table.ts'

const flip = (at: number) => ({ type: 'flip', at } as const)

test('翻印說明依玩家分開，重播後記得第一次翻印，翻過一般暗子仍能看到說明', () => {
  let match = applyAction(createMatch(0, undefined, 'seals', 'dual3'), flip(0))
  assert.deepEqual(firstSealFlip(match.game, 0), [])
  match = applyAction(match, flip(9))
  assert.deepEqual(firstSealFlip(match.game, 1), [9])
  assert.deepEqual(firstSealFlip(match.game, 0), [])
  match = applyAction(match, flip(22))
  assert.deepEqual(firstSealFlip(match.game, 0), [22])
  assert.deepEqual(firstSealFlip(replay(match.game, 2).game, 1), [9])
})

test('首度雙照翻中兩枚靈印只提示一次，印路移動後依照當手位置判定', () => {
  const matched = applyAction(createMatch(0, undefined, 'seals', 'dual3'), flip(0))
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
  const old = applyAction(createMatch(0, undefined, 'seals', 'dual3'), flip(9))
  delete old.game.variant
  delete old.game.ruleset
  assert.deepEqual(firstSealFlip(old.game, 0), [9])
  const classic = applyAction(createMatch(0, Math.random, 'classic'), flip(9))
  assert.deepEqual(firstSealFlip(classic.game, 0), [])
})

test('五印決勝逐手重播不重抽，連續兩次悔棋和重整後重走保留首印、牌序及每次落點', () => {
  const start = createMatch(0, () => 0)
  const [rook] = start.deck.splice(start.deck.findIndex(p => p.side === 'red' && p.rank === 'rook'), 1)
  const [pawn] = start.deck.splice(start.deck.findIndex(p => p.side === 'black' && p.rank === 'pawn'), 1)
  start.deck.push(pawn, rook)
  const actions: Action[] = [flip(1), flip(0)]
  for (let i = 0; i < 5; i++) {
    if (i) actions.push(flip(32 - i))
    actions.push({ type: 'move', from: 1 - i % 2, to: i % 2 })
  }
  const snapshots: Match[] = [start]
  let draws = 0
  for (const action of actions) snapshots.push(applyAction(snapshots.at(-1)!, action, () => { draws++; return 0 }))
  assert.equal(draws, 4)
  const last = snapshots.at(-1)!
  assert.deepEqual(firstSealFlip(snapshots[2].game, 1), [0])
  assert.deepEqual(snapshots[7].game.scores, [3, 0])
  assert.equal(snapshots[7].game.result, null)
  assert.deepEqual(last.game.scores, [5, 0])
  assert.deepEqual(last.game.result, { winner: 0, reason: 'seals' })
  for (const [ply, snapshot] of snapshots.entries()) {
    assert.deepEqual(replay(last.game, ply).game, snapshot.game)
  }
  const twice = undoTo(undoTo(snapshots[10], 6), 1)
  assert.deepEqual(twice.game, snapshots[1].game)
  assert.deepEqual(twice.deck, snapshots[1].deck)
  assert.equal(twice.pendingSeals?.length, 4)
  assert.equal('pendingSeals' in twice.game, false)
  let resumed: Match = JSON.parse(JSON.stringify(twice))
  for (const action of actions.slice(1)) resumed = applyAction(resumed, action, () => assert.fail('重走不重抽'))
  assert.deepEqual(resumed, last)
})

test('新局奪印後雙照翻中新印時提示，尚未完成的局面重播保持新印位置', () => {
  let match = createMatch(0, () => 0)
  match = applyAction(match, flip(1))
  match = applyAction(match, flip(2))
  match = applyAction(match, { type: 'move', from: 1, to: 0, skill: 'swap' }, () => .999)
  const claimed = match.game
  match = applyAction(match, { ...flip(3), second: 31 })
  assert.deepEqual(firstSealFlip(match.game, 1), [31])
  assert.deepEqual(match.game.scores, [1, 0])
  assert.deepEqual(replay(match.game, 3).game, claimed)
  assert.deepEqual(replay(match.game, 4).game, match.game)
})
