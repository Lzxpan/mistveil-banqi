import assert from 'node:assert/strict'
import test from 'node:test'
import { duelValue, solveDuel } from '../src/game/duel.ts'
import { applyAction, createMatch, legalActions, positionKey, type Game, type Rank } from '../src/game/rules.ts'

function duel(a: number, b: number, red: Rank, black: Rank) {
  const { game } = createMatch(0, () => 0, 'classic')
  game.sides = ['red', 'black']
  game.board.fill(null)
  game.board[a] = { side:'red', rank:red }
  game.board[b] = { side:'black', rank:black }
  game.repetitions = { [positionKey(game)]:1 }
  return game
}

test('雙子殘局的四種吃子關係，逐一用正式規則核對全部 992 種站位的最佳解', () => {
  for (const [red,black] of [['guard','guard'],['pawn','king'],['king','pawn'],['cannon','cannon']] as const) {
    for (let a = 0; a < 32; a++) for (let b = 0; b < 32; b++) {
      if (a === b) continue
      const game = duel(a,b,red,black)
      const values = legalActions(game).map(action => {
        const next = applyAction({ game,deck:[] },action).game
        if (next.result?.winner === game.turn) return 1
        const child = duelValue(next)
        assert.notEqual(child,undefined)
        return child ? -child - Math.sign(child) : 0
      })
      const wins = values.filter(v => v > 0)
      const best = wins.length ? Math.min(...wins) : values.includes(0) ? 0 : Math.min(...values)
      assert.equal(duelValue(game),best,[a,b,red,black].join(' '))
    }
  }
})

test('兵追將可精確追到第 17 手，最後一手吃子不計為第 60 手安靜著', () => {
  let game = duel(0,3,'pawn','king')
  game.quiet = 44
  assert.equal(duelValue(game),0)
  game.quiet = 43
  for (let left = 17; left; left--) {
    assert.equal(duelValue(game),game.turn ? -left : left)
    const action = solveDuel(game)
    assert.ok(action)
    game = applyAction({ game,deck:[] },action).game
  }
  assert.deepEqual(game.result,{winner:0, reason:'elimination'})
})

test('將陷角落，若其中一條逃生路能形成三次重複則保和', () => {
  const game = duel(0,9,'king','pawn')
  assert.equal(duelValue(game),-2)
  const escape = { type:'move',from:0,to:1 } as const
  const earlier = applyAction({ game,deck:[] },escape).game
  game.repetitions![positionKey(earlier)] = 2
  assert.equal(duelValue(game),0)
  assert.deepEqual(solveDuel(game),escape)
  assert.equal(applyAction({ game,deck:[] },escape).game.result?.reason,'repetition')
})

test('最快追擊會三次重複，改繞另一條可勝路線', () => {
  const game = duel(8,15,'guard','pawn')
  const direct = { type:'move',from:8,to:9 } as const
  assert.equal(duelValue(game),15)
  assert.deepEqual(solveDuel(game),direct)
  const earlier = applyAction({ game,deck:[] },direct).game
  game.repetitions![positionKey(earlier)] = 2
  assert.equal(duelValue(game),17)
  assert.deepEqual(solveDuel(game),{type:'move',from:8,to:16})
})

test('無炮架必和，未翻完、有其他明子或有印格時交回主搜尋', () => {
  const game = duel(8,9,'cannon','guard')
  assert.equal(duelValue(game),0)
  for (const other of [
    { ...game, variant:'seals' as const, seals:[3] },
    { ...game, board:game.board.with(1,'hidden') },
    { ...game, board:game.board.with(1,{side:'red',rank:'pawn'}) },
  ] satisfies Game[]) {
    assert.equal(duelValue(other),undefined)
    assert.equal(solveDuel(other),undefined)
  }
})
