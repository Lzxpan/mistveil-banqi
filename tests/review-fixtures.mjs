// Shared by the Chromium UI checks and the offline replay viewer.
import assert from 'node:assert/strict'
import { applyAction, createMatch } from '../src/game/rules.ts'
import { replay } from '../src/game/table.ts'
import { repetitionPlies } from '../src/game/review.ts'
import { sealDuel } from './progress.mjs'

export const paired = sealDuel(true)
const move=(from,to)=>({type:'move',from,to})
export function repeat(ply) {
  let m=replay(paired.game,ply)
  // Keep the next seal away from the two rooks' four-move cycle.
  m.pendingSeals=[31]
  m=applyAction(m,paired.game.history[ply].action)
  for(let i=0;i<2;i++) {
    for(const a of [move(1,9),move(0,8),move(9,1),move(8,0)]) m=applyAction(m,ply===6?a:move(a.to,a.from))
  }
  assert.deepEqual(repetitionPlies(m.game),[ply+1,ply+5,ply+9])
  assert.deepEqual(replay(m.game,m.game.history.length).game,m.game)
  return m
}

export function resignation() {
  const r = replay(paired.game,11)
  delete r.pendingSeals
  r.game.result = {reason:'resign',winner:0}
  return r
}

// Red captures the general with the marshal. A guard takes the remaining
// fifteen black pieces as they are revealed along a winding path to B3.
export function classicSweep(first = 0) {
  const match = createMatch(first, () => .5, 'classic')
  const take = (side,rank) => {
    const i = match.deck.findIndex(p => p.side === side && p.rank === rank)
    return match.deck.splice(i,1)[0]
  }
  const draws = [take('red','king'),take('black','king'),take('red','guard'),take('red','pawn')]
  match.deck = [...draws,...match.deck.filter(p=>p.side==='black'),...match.deck.filter(p=>p.side==='red')].reverse()
  const flip = at => ({type:'flip',at})
  const actions = [flip(0),flip(1),move(0,1),flip(2),flip(31)]
  let from = 2
  for (const to of [3,4,5,6,7,15,14,13,12,11,10,9,8,16,17]) {
    actions.push(flip(to),move(from,to))
    from = to
  }
  const end = actions.reduce((m,a)=>applyAction(m,a),match)
  assert.deepEqual(end.game.result,{winner:first,reason:'elimination'})
  assert.deepEqual(replay(end.game,35).game,end.game)
  return end
}
