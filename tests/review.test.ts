import assert from 'node:assert/strict'
import test from 'node:test'
import { instantFinish, repetitionPlies, resultText, resultTitle } from '../src/game/review.ts'
import { applyAction, createMatch, positionKey, type Game } from '../src/game/rules.ts'
import { replay } from '../src/game/table.ts'

test('遊戲結果由原因決定，認輸、計時、和局不會因印分改判', () => {
  const g = createMatch().game
  for (const scores of [[2,1],[3,2]] as Game['scores'][]) {
    g.scores = scores
    const result = { winner:null, reason:'repetition' } as const
    assert.equal(resultTitle(result,0),'和棋')
    assert.equal(resultText(result,0,g),'三次重複，印分不作裁決')
    assert.equal(resultText(result,1,g),'三次重複，印分不作裁決')
    assert.equal(resultText(result,0,{...g,variant:'classic'}),'三次重複')
  }
  g.scores = [4,3]
  g.result = { winner:0, reason:'resign' }
  assert.equal(resultTitle(g.result,0),'勝利')
  assert.equal(resultText(g.result,0,g),'對手認輸')
  assert.equal(resultTitle(g.result,1),'落敗')
  assert.equal(resultText({winner:0,reason:'timeout'},1,g),'我方連續 3 次行棋逾時')
  assert.equal(resultText({winner:0,reason:'disconnect'},0,g),'對手離線 60 秒未重連')
  assert.equal(instantFinish(g),undefined)
})

test('三次重複只回溯到本輪計數開始處，不能跨奪印、吃子、棋術或不完整紀錄', () => {
  const m = createMatch()
  const { game:g } = m
  m.deck=[]
  g.sides=['red','black']
  g.board.fill(null)
  g.board[0]={side:'red',rank:'rook'}
  g.board[31]={side:'black',rank:'rook'}
  g.seals=[15]
  g.repetitions = { [positionKey(g)]:1 }
  const end = [[0,1],[31,30],[1,0],[30,31],[0,1],[31,30],[1,0],[30,31]]
    .reduce((prev,[from,to])=>applyAction(prev,{type:'move',from,to}),m).game
  assert.equal(end.result?.reason,'repetition')
  assert.deepEqual(repetitionPlies(end),[0,4,8])
  assert.deepEqual(repetitionPlies({...end,history:end.history.slice(1)}),[])
  for(const change of [{claimed:1},{captured:g.board[31]},{action:{type:'move' as const,from:0,to:1,skill:'diagonal' as const}}]){
    const copy=structuredClone(end)
    Object.assign(copy.history[0]!,change)
    assert.deepEqual(repetitionPlies(copy),[])
  }
})

test('歷史印格脫離有效候選池時，讀取棋譜拒絕重新抽印',()=>{
  let m=createMatch(0,()=>0)
  m=applyAction(m,{type:'flip',at:1})
  m=applyAction(m,{type:'flip',at:2})
  m=applyAction(m,{type:'move',from:1,to:0,skill:'swap'})
  assert.throws(()=>replay({...m.game,seals:[0]},3),/換印紀錄/)
})
