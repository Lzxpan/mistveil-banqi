import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sayings } from '../src/game/sayings.ts'
import { advance, newConversation, reaction, repliesFor, say } from '../src/game/conversation.ts'
import { createMatch, type MoveRecord, type Seat } from '../src/game/rules.ts'

const zero = () => 0
function step(seat: Seat, capture = false): MoveRecord {
  return { seat, piece: { side: seat ? 'black' : 'red', rank:'rook' }, action:{ type:'move', from:2, to:3 },
    captured:capture ? { side: seat ? 'red' : 'black', rank:'horse' } : undefined }
}
test('玄機子的兩種玩法台詞依據公開局面，不觸及牌堆與棋局狀態', () => {
  const { game } = createMatch(0, zero)
  game.history.push(step(0,true), step(1,true))
  assert.equal(reaction(game),'cpuTake')
  game.history.push(step(0,true))
  assert.equal(reaction(game),'surprise')
  game.history[1] = step(1)
  assert.equal(reaction(game),'humanRun')
  game.history.push(step(1),{ ...step(0), claimed:9 })
  game.scores = [2,1]
  assert.equal(reaction(game,zero),'humanSeal')
  game.scores = [4,1]
  const before = structuredClone(game)
  assert.equal(reaction(game,zero),'plead')
  assert.equal(reaction(game,()=>.9),'humanTwo')
  assert.deepEqual(game,before)
  game.variant = 'classic'
  game.history = [step(0,true),step(1),step(0,true),step(1),step(0,true),step(1)]
  assert.equal(reaction(game),'plead')
  game.history = [step(0)]
  assert.equal(reaction(game),'quiet')
})

test('正常頻率 4 至 8 手、20 秒間隔，讀取舊進度和重整不重播舊事件，終局只說一次', () => {
  const log = newConversation('game')
  const { game } = createMatch(0, zero)
  const tick = (now: number) => advance(log, game, false, 'normal', now, zero)
  assert.equal(advance(log,game,true,'normal',1,zero)?.cue,'open')
  assert.equal(advance(log,game,true,'normal',2,zero),undefined)
  assert.equal(tick(3000),undefined)
  assert.equal(log.nextPly,4)
  game.history = Array.from({length:4},()=>step(0))
  assert.equal(tick(19_999),undefined)
  game.history.push(step(1,true))
  assert.equal(tick(20_001)?.cue,'cpuTake')
  game.history.splice(-2)
  assert.equal(tick(45_000),undefined)
  game.history.push(step(0),step(1,true))
  assert.equal(tick(48_000),undefined)
  assert.equal(advance(structuredClone(log),game,false,'normal',50_000,zero),undefined)
  game.result = {reason:'seals',winner:0}
  assert.equal(tick(50_001)?.cue,'lose')
  assert.equal(tick(90_000),undefined)
})

test('每局主動發言含終局不超過八句，玩家回話另計', () => {
  const log = newConversation('game')
  const { game } = createMatch(1, zero)
  const tick = (i: number) => advance(log, game, false, 'chatty', i * 25_000,zero)
  assert.equal(tick(0)?.cue,'cpuFirst')
  for (let i=1; i<=60; ++i) {
    game.history.push(step(i % 2 ? 1 : 0,true))
    tick(i)
    say(log,'thanks',zero)
  }
  game.result = {reason:'agreement',winner:null}
  assert.equal(tick(61)?.cue,'draw')
  assert.equal(log.count,8)
  assert.equal(log.recent.length,10)
  assert.equal(new Set(log.seen).size,log.seen.length)
})

test('24 個情境、至少 120 句無重複台詞及情境回應', () => {
  const lines = Object.values(sayings).flat()
  assert.ok(lines.length >= 120)
  assert.equal(Object.keys(sayings).length,24)
  assert.equal(new Set(lines).size,lines.length)
  assert.ok(lines.every(l => l.length <= 22))
  assert.ok(repliesFor('cpuTake').includes('retort'))
  assert.ok(repliesFor('plead').includes('challenge'))
  const log = newConversation('test')
  for (const _ of sayings.quiet) assert.ok(say(log,'quiet',zero))
  assert.equal(say(log,'quiet',zero),undefined)
})
