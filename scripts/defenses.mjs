// Exact one-turn analysis, offline only. No host deck, future seal or AI score is an input.
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { applyAction, glyph, legalActions, sealCandidates, winningSealThreats } from '../src/game/rules.ts'
import { instantFinish } from '../src/game/review.ts'
import { unseen } from '../src/game/search.ts'
import { readGames, replay } from './seal-study.mjs'

const classes = ['terminal','safe','conditional','none']
const danger = game => winningSealThreats(game,game.turn).length > 0
const unique = deck => [...new Map(deck.map((piece,i)=>[glyph(piece),i])).values()]

// Flips cannot change the number of occupied squares. Where a flip may help
// (in particular, revealing a swap target), consider every identity/order
// possible under the public multiset, not the recorded identities.
function* reveals(deck, double) {
  for (const i of unique(deck)) {
    const rest = deck.slice()
    const [a] = rest.splice(i,1)
    if (!double) yield [...rest,a]
    else for (const j of unique(rest)) {
      const draw = rest.slice()
      const [b] = draw.splice(j,1)
      yield [...draw,b,a]
    }
  }
}

export function responseClass(game, action, policy, bag = unseen(game)) {
  if (action.type === 'flip') {
    const threats = winningSealThreats(game,1-game.turn)
    if (threats.some(t=>t.skill!=='swap' || (action.at!==t.to && action.second!==t.to))) return 'none'
    let held=false, lost=false, allTerminal=true
    for (const deck of reveals(bag,action.second!=null)) {
      const child=applyAction({ game, deck },action).game
      allTerminal &&= !!child.result
      if (danger(child)) lost=true
      else held=true
      if (held && lost) break
    }
    return !held ? 'none' : lost ? 'conditional' : allTerminal ? 'terminal' : 'safe'
  }
  const next = applyAction({game,deck:bag},action,()=>0).game
  if (next.result) return 'terminal'
  if (!game.seals.includes(action.to)) return danger(next) ? 'none' : 'safe'
  const pool = sealCandidates(next.board, action.to)
  const k = pool.filter(at=>danger({...next,seals:[at]})).length
  // If precisely one destination loses, B cannot land on it: getting it on
  // the first draw removes it, and safe first draws never cause a second draw.
  if (k===pool.length) return 'none'
  return k===0 || (policy==='B' && k===1) ? 'safe' : 'conditional'
}

export function defense(game, policy, omit) {
  assert.equal(game.scores[1-game.turn],4)
  const bag = unseen(game)
  assert.equal(bag.length,game.board.filter(c=>c==='hidden').length)
  let best = 'none'
  for (const action of legalActions(game)) {
    if (omit && action.type==='move' && action.from===omit.from && action.to===omit.to && action.skill===omit.skill) continue
    if (best==='safe' && action.type==='flip') continue
    const outcome = responseClass(game,action,policy,bag)
    if (classes.indexOf(outcome) < classes.indexOf(best)) best=outcome
    if (best==='terminal') break
  }
  return best
}

// Follow the same actors across the FIRST divergence only. A later redraw
// has no common pre-move state and must not be counted as another pair.
export function followup(a, b, states) {
  if (!instantFinish(a)) return
  const ply=a.history.length-1
  const changed=b.placements.find(p=>p.first!==p.final)
  assert.equal(changed?.ply,ply)
  const before=states[ply]
  assert.equal(changed.first,a.history.at(-1).claimed)
  assert.deepEqual(before.history,a.history.slice(0,ply))
  if (danger(before)) return {ply,still:true}
  const response=g=>g.result ? 'ended' : winningSealThreats(g,1-g.turn).length ? defense(g,'B') : 'clear'
  // At ply the rival can move. Only at ply + 1 can the original loser reply.
  return {ply,still:false,rival:response(before),original:response(states[ply+1]),
    outcome:b.result.winner==null?'draw':b.result.winner===before.turn?'lost':'won'}
}

function study() {
  const blank=()=>Object.fromEntries(classes.map(c=>[c,0]))
  const group=()=>({ defense:blank(), prior:blank(), afterFourth:blank(), held:0 })
  const tally={ A:group(), B:group() }
  const events=[]
  const rows=readGames()
  const records=new Map(rows.map(row=>[row.id,row]))
  const pairs=[]
  for (const row of rows) {
    const states = replay(row)
    const stats=tally[row.policy]
    for (let ply=0;ply<states.length-1;ply++) {
      const g=states[ply], rival=1-g.turn
      if (!winningSealThreats(g,rival).length) continue
      const kind=defense(g,row.policy)
      stats.defense[kind]++
      const fourth=g.history.at(-1)?.claimed!=null
      if (fourth) stats.afterFourth[kind]++
      const held=!danger(states[ply+1])
      if (held) stats.held++
      events.push({id:row.id,ply,fourth,kind,held})
    }
    const finish = instantFinish(states.at(-1))
    if (finish) {
      // No response turn between those claims. Was there a different legal
      // choice on the preceding turn that blocked an immediate fifth?
      const prior=defense(states.at(-3),row.policy,finish.prior.action)
      stats.prior[prior]++
      if (row.policy==='A') {
        const b=records.get(row.id.slice(0,-1)+'B')
        pairs.push({id:row.id,...followup(states.at(-1),b,replay(b))})
      }
      events.push({id:row.id,ply:states.length-2,noTurn:true,prior})
    }
  }
  const tables = [
    ['輪到防守，對手已四印且有直接奪印走法','defense'],
    ['其中，對手剛拿第四印就有即勝威脅','afterFourth'],
    ['換印後來不及再走即落敗，回看敗方上一手的其他選擇','prior'],
  ]
  const report=['# 第五印的一手反制','',
    '以下只統計 1,200 局引擎對照。前兩表按防守回合計，一局可能出現多次。第二表是第一表的子集。第三表按立即決勝的對局計，與前兩表不可加總。','']
  for(const [title,key] of tables) {
    report.push('## '+title,'','|規則|總數|能當手贏或和|可穩擋|僅部分結果能擋|無法擋|','|---|---:|---:|---:|---:|---:|')
    for (const p of ['A','B']) {
      const counts=classes.map(c=>tally[p][key][c])
      report.push('|'+[p,counts.reduce((a,b)=>a+b),...counts].join('|')+'|')
    }
    report.push('')
  }
  report.push('只問能否讓對手下一手拿不到第五印，不推論整盤必勝或存在長期良策。當手勝和優先，其次為所有可能結果都能擋的著法，再來為只能在部分結果擋住的著法。末表排除敗方實走的奪印步。','',
    '每個局面只依公開棋史重建剩餘棋種，檢查所有合法著法。翻棋與雙照以不放回的可能棋種判定，暗子作炮架僅按佔位計算。換印會檢查整個候選池，B 在只有一個危險格且還有其他選擇時能排除該格，若有至少兩個危險格則仍可能直接落敗。','',
    '逐事件明細見 defenses.json。ply 是當下已下手數。noTurn 表示被取第五印前沒有再走的機會，prior 回看的是第 ply 手落子前的選擇。','')
  const regained=pairs.filter(p=>!p.still)
  const count=(field,value)=>regained.filter(p=>p[field]===value).length
  report.push('## 同一手換印後，原敗方有沒有機會再走','',
    `限 A 直接收局的 ${pairs.length} 組，逐一確認 B 首次重抽前的走法和首抽位置完全相同。重抽後仍有 ${pairs.length-regained.length} 組能立即取第五印。其餘 ${regained.length} 組的兩個連續回合如下。這是依 A 的結局挑出的子集，不是 B 全組的勝率。`,'',
    '|行棋方|已終局|無直接威脅|能當手贏或和|可穩擋|僅部分能擋|無法擋|','|---|---:|---:|---:|---:|---:|---:|')
  for(const [key,label] of [['rival','先走的對手'],['original','再輪到原敗方']]) {
    report.push('|'+[label,...['ended','clear',...classes].map(c=>count(key,c))].join('|')+'|')
  }
  report.push('',`在這 ${regained.length} 組，原敗方最後 ${count('outcome','won')} 勝、${count('outcome','lost')} 敗、${count('outcome','draw')} 和。每組只看第一次分歧，之後再次換印仍可能立刻決勝。兩行各自判讀，不可加總。`,'')
  writeFileSync('docs/seal-study/engine/defenses.json',JSON.stringify({tally,events,pairs})+'\n')
  writeFileSync('docs/seal-study/engine/defenses.md',report.join('\n'))
  console.log(tally)
}
if (resolve(process.argv[1] ?? '')===fileURLToPath(import.meta.url)) study()
