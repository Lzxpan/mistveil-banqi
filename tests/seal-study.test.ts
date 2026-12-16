import assert from 'node:assert/strict'
import test from 'node:test'
import { applyAction, type Game } from '../src/game/rules.ts'
import { unseen } from '../src/game/search.ts'

const { play, readGames, replay } = await import(new URL('../scripts/seal-study.mjs', import.meta.url).href)
const { measure, paired } = await import(new URL('../scripts/seal-report.mjs', import.meta.url).href)
const rows = readGames()
const recorded = (id: string) => rows.find((row: { id: string }) => row.id === id)

test('五印對照同牌交換先手，固定節點排除時間與外部亂數，兩組直到重抽均作出同一決策', t => {
  t.mock.method(performance, 'now', () => assert.fail('固定節點不得依賴牆鐘'))
  t.mock.method(crypto, 'getRandomValues', () => assert.fail('不得使用正式換印亂數'))
  const a = play({ group: 0, pair: 4 }, 0, 'A')
  const b = play({ group: 0, pair: 4 }, 0, 'B')
  const reverse = play({ group: 0, pair: 4 }, 1, 'B')
  assert.deepEqual(a, recorded(a.id))
  assert.deepEqual(b, recorded(b.id))
  assert.deepEqual(reverse, recorded(reverse.id))
  assert.equal(a.deck, reverse.deck)
  assert.equal(a.initial, reverse.initial)
  assert.equal(new Set([a.deckSeed, a.sealSeed, a.decisionSeed]).size, 3)
  assert.deepEqual(a.steps.slice(0, 81), b.steps.slice(0, 81))
  assert.deepEqual(a.placements.at(-1), { ply: 81, first: 17, final: 17 })
  assert.deepEqual(b.placements.at(-1), { ply: 81, first: 17, final: 4 })
})

test('重播只用紀錄的棋子與換印，備抽仍送第五印也照用，缺少紀錄不補抽', t => {
  t.mock.method(crypto, 'getRandomValues', () => assert.fail('回放不得另抽新印'))
  const row = recorded('0-3-0-B')
  const states: Game[] = replay({ ...row, deckSeed: 1, sealSeed: 2, decisionSeed: 3, policy: 'A' })
  assert.equal(states[49].seals[0], 25)
  assert.equal(states[50].history.at(-1)?.claimed, 25)
  const sample = measure(row, states)
  assert.equal(sample.direct, 1)
  assert.equal(sample.redraw, 1)
  assert.equal(sample.still, 1)
  assert.throws(() => replay({ ...row, placements: row.placements.slice(0, -1) }), /換印紀錄/)
})

test('第四印後隔一手才贏不算直接收局，換印後可奪未走也分開統計', () => {
  const delayed = recorded('0-1-0-A')
  const sample = measure(delayed, replay(delayed))
  assert.equal(sample.seals, 1)
  assert.equal(sample.direct, 0)
  assert.equal(sample.eligible, 0)
  const row = recorded('0-4-0-A')
  const states: Game[] = replay(row).slice(0, 82)
  // Leave B3 available for one turn, then take it on the next black move.
  for (const [from, to] of [[11, 3], [21, 29], [9, 17]]) {
    const game = states.at(-1)!
    states.push(applyAction({ game, deck: unseen(game) }, { type: 'move', from, to }).game)
  }
  const missed = measure(row, states)
  assert.equal(missed.eligible, 1)
  assert.equal(missed.available, 1)
  assert.equal(missed.direct, 0)
})

test('落後兩印的兩方分別入分母，同方多種棋術翻盤只算一次', () => {
  const row = recorded('0-71-0-A')
  const states: Game[] = replay(row)
  const sample = measure(row, states)
  assert.equal(sample.behind, 2)
  assert.equal(sample.comeback, 1)
  assert.equal(sample.skills.swap.won, 1)
  assert.equal(sample.skills.diagonal.won, 1)
  assert.equal(sample.skills.double.won, 0)
})

test('配對以同一牌序的四局為單位，拒絕缺席次，零事件也做上界檢查', () => {
  const block = ['A', 'B'].flatMap(policy => [0, 1].map(first => ({
    group: 0, pair: 1, first, policy, direct: policy === 'A' ? first : 0, plies: first ? 80 : 40,
    repetition: 0, behind: 1, comeback: 0,
  })))
  const result = paired(block, 20)
  assert.equal(result.direct.lo, -50)
  assert.equal(result.direct.hi, -50)
  assert.equal(result.median.a, 60)
  assert.equal(result.repetition.hi, 0)
  assert.ok(result.repetition.upper > 90)
  assert.equal(result.repetition.pass, false)
  assert.throws(() => paired(block.slice(1), 20))
})

const { followup, responseClass } = await import(new URL('../scripts/defenses.mjs', import.meta.url).href)

test('公開反制只計下一手，翻掉移形目標可擋，唯一危險格在 A 有風險、B 可穩擋', () => {
  const swap = replay(recorded('0-70-1-A'))[40]
  assert.equal(responseClass(swap, { type: 'flip', at: 6 }, 'A'), 'safe')
  assert.equal(responseClass(swap, { type: 'flip', at: 7 }, 'A'), 'none')
  const g = replay(recorded('1-29-1-A'))[19]
  const move = { type: 'move', from: 24, to: 25 }
  assert.equal(responseClass(g, move, 'A'), 'conditional')
  assert.equal(responseClass(g, move, 'B'), 'safe')
})

test('配對追蹤區分重抽仍可即勝，以及有一手卻無法防守', () => {
  const pair = (id: string) => {
    const b = recorded(id + 'B')
    return followup(replay(recorded(id + 'A')).at(-1), b, replay(b))
  }
  assert.deepEqual(pair('0-3-0-'), { ply: 49, still: true })
  assert.deepEqual(pair('0-4-0-'), { ply: 81, still: false, rival: 'clear', original: 'none', outcome: 'lost' })
})
