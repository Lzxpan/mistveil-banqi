import assert from 'node:assert/strict'
import { applyAction, createMatch } from '../src/game/rules.ts'
import { freshGame } from '../src/game/storage.ts'

// B1 red rook can move to A1 or capture B2 and claim a seal. Each navigation
// loads this same practice save before the game starts.
export function fixture(skills = true) {
  let match = createMatch(0,()=>9.5/32)
  assert.deepEqual(match.game.seals,[9])
  function flip(side, rank, at) {
    const deck = match.deck
    const i = deck.findIndex(p=>p.side === side && p.rank === rank)
    assert.ok(i >= 0)
    deck.push(deck.splice(i,1)[0])
    match = applyAction(match,{type:'flip',at})
  }
  flip('red','rook',0)
  flip('black','pawn',1)
  match = applyAction(match,{type:'move',from:0,to:1})
  flip('black','rook',9)
  if (skills) {
    flip('red','pawn',12)
    flip('black','pawn',8)
  }
  // Use the same accepted seal on B2 capture in both builds.
  match.pendingSeals = [16]
  return {...freshGame('easy'),match,dice:null,opening:false}
}
