// Shared by the Chromium UI checks and the offline replay viewer.
import assert from 'node:assert/strict'
import { applyAction } from '../src/game/rules.ts'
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
