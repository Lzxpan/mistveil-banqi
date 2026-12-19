import assert from 'node:assert/strict'
import test from 'node:test'
import { acceptsDraw, shouldOfferDraw } from '../src/game/draw.ts'
import { applyAction, createMatch, positionKey, type Game, type Seat } from '../src/game/rules.ts'
import type { SearchRequest, SearchResult } from '../src/game/worker.ts'

function stalled(turn: Seat, variant: 'classic' | 'single5' | 'dual3' = 'classic'): Game {
  const legacy = variant === 'dual3'
  const { game } = createMatch(turn, () => 0, variant === 'classic' ? 'classic' : 'seals', legacy ? 'dual3' : 'single5')
  game.board.fill(null)
  game.sides = ['red', 'black']
  game.board[legacy ? 4 : 0] = { side: 'red', rank: 'guard' }
  game.board[legacy ? 27 : 31] = { side: 'black', rank: 'guard' }
  game.quiet = 24
  if (variant !== 'classic') game.used = [['diagonal'], ['diagonal']]
  if (variant === 'single5') game.seals = [12]
  game.repetitions = { [positionKey(game)]: 1 }
  return game
}

test('接受和主動提和分別限玩家與電腦回合，通常需僵持 12 與 24 手', () => {
  for (const variant of ['classic', 'single5', 'dual3'] as const) {
    const human = stalled(0, variant)
    const computer = stalled(1, variant)
    const original = structuredClone(human)
    assert.equal(acceptsDraw({ ...human, quiet: 11 }), false)
    assert.equal(acceptsDraw({ ...human, quiet: 12 }), true)
    assert.equal(shouldOfferDraw({ ...computer, quiet: 23 }), false)
    assert.equal(shouldOfferDraw(computer), true)
    assert.equal(acceptsDraw(computer), false)
    assert.equal(shouldOfferDraw(human), false)
    assert.deepEqual(human, original)
  }
})

test('當前局面第二次出現可提前至 8 手，已終局、未定色和仍有暗子均不提和', () => {
  for (const turn of [0, 1] as const) {
    const decide = turn === 0 ? acceptsDraw : shouldOfferDraw
    const game = stalled(turn)
    game.repetitions![positionKey(game)] = 2
    assert.equal(decide({ ...game, quiet: 7 }), false)
    assert.equal(decide({ ...game, quiet: 8 }), true)
    assert.equal(decide({ ...game, result: { winner: null, reason: 'repetition' } }), false)
    assert.equal(decide({ ...game, sides: [null, null] }), false)
    assert.equal(decide({ ...game, quiet: 8, repetitions: { other: 2 } }), false)
    game.board[1] = 'hidden'
    assert.equal(decide(game), false)
  }
})

test('明棋局勢須均衡，雙方皆檢查直接吃子與砲架，可接受相近但不同的三子組合', () => {
  const game = stalled(0)
  game.board[31] = { side: 'black', rank: 'pawn' }
  assert.equal(acceptsDraw(game), false)
  game.board[31] = null
  game.board[1] = { side: 'black', rank: 'guard' }
  assert.equal(acceptsDraw(game), false)
  game.board[1] = null
  game.board[0] = { side: 'red', rank: 'cannon' }
  game.board[2] = { side: 'red', rank: 'guard' }
  game.board[4] = { side: 'black', rank: 'cannon' }
  game.board[31] = { side: 'black', rank: 'guard' }
  assert.equal(acceptsDraw(game), false)

  const close = stalled(0)
  close.board[2] = { side: 'red', rank: 'elephant' }
  close.board[8] = { side: 'red', rank: 'horse' }
  close.board[29] = { side: 'black', rank: 'elephant' }
  assert.equal(acceptsDraw(close), false)
  close.board[23] = { side: 'black', rank: 'rook' }
  assert.equal(acceptsDraw(close), true)
  close.board[23] = { side: 'black', rank: 'king' }
  assert.equal(acceptsDraw(close), false)
})

test('新舊奪印模式都排除決勝印、比分領先、棋術差距、剛得印和可立即得印', () => {
  for (const mode of ['single5', 'dual3'] as const) {
    const game = stalled(0, mode)
    const near = mode === 'single5' ? 4 : 2
    assert.equal(acceptsDraw({ ...game, scores: [near, near] }), false)
    assert.equal(acceptsDraw({ ...game, scores: [0, 1] }), false)
    assert.equal(acceptsDraw({ ...game, used: [[], ['diagonal']] }), false)
    assert.equal(acceptsDraw({ ...game, history: [{
      action: { type: 'move', from: 1, to: 0 }, claimed: 0, seat: 1, piece: { side: 'black', rank: 'guard' },
    }] }), false)
    game.seals[0] = mode === 'single5' ? 30 : 26
    assert.equal(acceptsDraw(game), false)
  }
  const diagonal = stalled(0, 'single5')
  diagonal.board.fill(null)
  diagonal.board[3] = { side: 'red', rank: 'guard' }
  diagonal.board[21] = { side: 'black', rank: 'guard' }
  assert.equal(acceptsDraw(diagonal), true)
  diagonal.used = [[], []]
  assert.equal(acceptsDraw(diagonal), false)
})

test('Worker 一次回傳著法和提和意願，落子帶來新威脅或已判和時不再提和', async t => {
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
  t.mock.method(Math, 'random', () => 0.5)
  function decide(game: Game) {
    worker.onmessage({ data: { id: 4, game, level: 'easy' } })
    assert.equal(replies.length, 1)
    const result = replies.pop()!
    assert.equal(result.id, 4)
    assert.ok(result.action)
    const next = applyAction({ game, deck: [] }, result.action)
    assert.equal(acceptsDraw(next.game), !!result.offerDraw)
    return result.offerDraw
  }
  assert.equal(decide(stalled(1)), true)
  assert.equal(decide(stalled(1, 'single5')), true)
  assert.equal(decide({ ...stalled(1), quiet: 59 }), undefined)
  const risk = stalled(1)
  risk.board[2] = risk.board[31]!
  risk.board[31] = null
  assert.equal(shouldOfferDraw(risk), true)
  assert.equal(decide(risk), undefined)
})

test('經典宗師及高階不接受能算到必勝的單子殘局提和，仍接受真正的僵局', () => {
  const game = stalled(0)
  for (const level of ['hard','master'] as const) {
    // A1 vs H4 is an even distance. The opponent of the mover can force a win.
    assert.equal(acceptsDraw(game, level),false)
    assert.equal(acceptsDraw({...game,quiet:59},level),true)
    const next = applyAction({game,deck:[]},{type:'move',from:0,to:1}).game
    assert.equal(shouldOfferDraw(next,level),false)
  }
})
