// Generate an entirely offline, read-only browser viewer. Only revealed
// pieces and recorded outcomes are embedded. No seeds or hidden decks.
import { dirname } from 'node:path'
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { applyAction, createMatch, glyph, isPiece, sealCandidates, winningSealThreats } from '../src/game/rules.ts'
import { formatMove, levels, replay } from '../src/game/table.ts'
import { paired, repeat, resignation } from '../tests/review-fixtures.mjs'
import { instantFinish, repetitionPlies } from '../src/game/review.ts'
import { readGames, replay as replayTrial } from './seal-study.mjs'

const folder='docs/seal-study/browser'
const engine='docs/seal-study/engine'
const read=name=>JSON.parse(readFileSync(name,'utf8'))
const defenses=new Map(read(engine+'/defenses.json').events.filter(e=>e.noTurn).map(e=>[e.id,e.prior]))
const reasons={seals:'集滿五印',elimination:'吃光',blocked:'困斃',quiet:'60 手未翻未吃',repetition:'三次重複',resign:'對手認輸'}
const notes={terminal:'另有當手勝或和的選擇',safe:'另有穩擋一手的選擇',conditional:'其他走法只能在部分結果擋住',none:'其他合法選擇也擋不住'}
const books=[]
function entry(id,title,section,states,policy,choices,info,initialPly=0,review=null) {
  const game=states.at(-1)
  const end=game.result
  const direct=instantFinish(game)
  const result=end?(end.winner==null?'和棋':(end.winner?'乙':'甲')+'勝')+' · '+reasons[end.reason]:'片段結束'
  const frames=states.map(g=>{
    const move=g.history.at(-1)
    const a=move?.action
    const hit=choices.find(p=>p.ply===g.history.length)
    const mark=a ? a.type==='move'?[a.from,a.to]:[a.at,a.second] : []
    const board=g.board.map(c=>isPiece(c)?glyph(c):c?'?':'.').join('')
    return [board,g.seals[0],g.scores,g.turn,move ? formatMove(move) : '',mark,
      hit && hit.first!==g.seals[0]?hit.first:null,g.sides[0]]
  })
  books.push({id,title,section,policy,info,initialPly,frames,result,review,jumps:repetitionPlies(game),direct:!!direct})
}

// Minimal endgame fragments. All unspecified squares are empty and skills
// are spent. These are illustrative, not recovered histories.
function fragment(n, policy){
  const [offset,from,to,rank,rival,theirRank,seal,scores]=[
    [62,19,18,'elephant',9,'rook',17,[3,4]],
    [56,17,16,'horse',22,'cannon',14,[2,4]],
    [52,11,12,'rook',31,'rook',13,[3,0]],
  ][n]
  const {game:g}=createMatch(0,()=>0)
  Object.assign(g,{scores,seals:[to],sides:['red','black'],used:[['swap','double','diagonal'],['swap','double','diagonal']]})
  g.board.fill(null)
  g.board[from]={rank,side:'red'}
  g.board[rival]={rank:theirRank,side:'black'}
  const states=[g]
  const move=(f,t,...draws)=>{
    const board=states.at(-1).board.slice()
    board[t]=board[f]
    board[f]=null
    const pool=sealCandidates(board,t)
    const child=applyAction({game:states.at(-1),deck:[]},{type:'move',from:f,to:t},()=>{
      const i=pool.indexOf(draws.shift())
      assert.ok(i>=0)
      const x=(i+.5)/pool.length
      pool.splice(i,1)
      return x
    },policy)
    assert.equal(draws.length,0)
    states.push(child.game)
  }
  const redraw=n!==2&&policy==='B'
  if(redraw) move(from,to,seal,0)
  else move(from,to,seal)
  if(n===2){move(31,30);move(12,13)}
  else if(!redraw) move(rival,seal)
  else assert.equal(winningSealThreats(states[1],1).length,0)
  const info=n===2?'甲取第四印後輪到乙。乙有一手，這個簡化盤面上仍無法阻擋甲下一手奪印。':
    redraw?'指定第二抽為 A1，這次乙不能直接取勝。第二抽也可能再落入威脅格。':'乙已有四印，新印落下後能立刻取勝。甲在兩次奪印之間沒有回合。'
  entry('R'+(n+1)+'-'+policy, ['紅相追成 4 比 4','紅傌追成 3 比 4','F2 · 有一手的反例'][n],
    '局部重建',states,policy,[{ply:1,first:seal}],info,offset)
}
for(let i=0;i<3;i++)for(const p of ['A','B'])fragment(i,p)
for(const [id,title,fixture,info] of [
  ['T1','2 比 1 和棋',repeat(6),'第 7、11、15 手是同一局面，輪到同一方。印分不作裁決。'],
  ['T2','3 比 2 和棋',repeat(8),'第 9、13、17 手是同一局面，輪到同一方。印分不作裁決。'],
  ['T3','4 比 3 認輸',resignation(),'第 11 手後乙認輸，甲獲勝，未集齊五印。這是結果顯示測試，沒有呼叫電腦的認輸判定。'],
  ['T4','5 比 4 決勝',paired,'第 12 手黑車 B1 → B2 奪印，新印落在 A2。甲下一手取第五印。'],
]){
  const g=fixture.game
  const frames=Array.from({length:g.history.length+1},(_,n)=>replay(g,n).game)
  assert.deepEqual(frames.at(-1),g)
  entry(id,title,'介面測試',frames,'',[],info)
}
const names=readdirSync(folder).filter(n=>/^B0[123]-[AB]-[01]\.json$/.test(n)).sort()
assert.equal(names.length,12)
for(const f of names){
  const {id,game,policy,placements,review}=read(folder+'/'+f)
  const states=Array.from({length:game.history.length+1},(_,n)=>replay(game,n).game)
  assert.deepEqual(states.at(-1),game)
  const note=id.startsWith('B03-') && id.endsWith('-0') ?
    '第 65 手紅相追成 4 比 4。A 抽到 B2，黑象下一手即勝。B 改抽 G2，黑方雖能走一步，仍無法阻止紅方奪印。點「對照」切換。' :
    '兩個 Chromium 分頁，僅看公開盤面。替代走法已用棋譜驗證，不保證能贏。'
  entry(id,'第 '+id[2]+' 組 · '+(states[0].turn?'乙':'甲')+' 先','瀏覽器代理',states,policy,placements,
    note,0,review)
}
for(const row of readGames()){
  const frames=replayTrial(row)
  const prior=defenses.get(row.id)
  assert.equal(!!prior,!!instantFinish(frames.at(-1)))
  const note=prior?'最後兩手連續奪印。敗方在換印後沒有回合，回看前一手，'+notes[prior]+'。':'固定牌序與決策種子。點選對照組可查看另一條走勢。'
  entry(row.id,row.seats.map(s=>levels[s]).join('／')+' · '+(row.first?'乙':'甲')+' 先',
    '引擎配對',frames,row.policy,row.placements,note)
}
const template=readFileSync(new URL('./study-viewer.html',import.meta.url),'utf8')
const data=JSON.stringify(books).replaceAll('<','\\u003c')
const output=process.argv[2]||'scratch/qa201/Replay.html'
mkdirSync(dirname(output),{recursive:true})
writeFileSync(output,template.replace('/*RECORDS*/[]',()=>data))
console.log(books.length,'records ready')
