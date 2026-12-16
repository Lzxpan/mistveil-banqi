// Evidence from the public game records, separate from the paired engine run.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { applyAction, isPiece, legalActions, winningSealThreats } from '../src/game/rules.ts'
import { unseen } from '../src/game/search.ts'
import { instantFinish } from '../src/game/review.ts'
import { formatMove, position, replay } from '../src/game/table.ts'
import { defense } from './defenses.mjs'
import { measure } from './seal-report.mjs'

const root = process.argv[2] ?? 'docs/seal-study/browser'
const rows=[]
for (const pair of ['B01','B02','B03']) {
  for (const first of [0,1]) {
    for (const policy of ['A','B']) {
      const id = [pair,policy,first].join('-')
      const row = JSON.parse(readFileSync(join(root,id+'.json')))
      const {game} = row
      const states = Array.from({length: game.history.length+1},(_,i) => replay(game,i).game)
      const measurements = measure({...row,placements:row.placements.slice(1)
        .map(({ply,first,chosen})=>({ply,first,final:chosen}))},states)
      assert.deepEqual(states.at(-1),game)
      assert.equal(!!instantFinish(game),!!measurements.direct)
      rows.push({...row, states, measurements})
    }
  }
}

const name = seat => ['甲','乙'][seat]
const labels = { terminal:'可當手勝或和',safe:'有一步能穩擋',conditional:'只有部分結果能擋',none:'無法擋住第五印' }
const emit = (line='') => console.log(line)
const line = cells => emit('| '+cells.join(' | ')+' |')
const pct = (n,total) => total ? n+'/'+total+'（'+Number((100*n/total).toFixed(1))+'%）' : '0/0（無樣本）'
const total = rows.reduce((n,r)=>n+r.game.history.length,0)
emit('# 五印換座對局實錄')
emit()
emit('共 12 局、'+total+' 手。這是兩個 Chromium 瀏覽器代理在本機好友房的操作紀錄，沒有真人受測者。3 副獨立牌序各做兩次先手順序、兩組規則。同一牌序、同一先手的 A 與 B 在重抽之前會相同。未與引擎實驗、原始 20 局、故障測試或重建片段合計。')
emit()
emit('## 完整棋譜與結果')
emit()
emit('甲固定為房主，較常先吃子。乙為加入者，較重視靠近靈印。每個連結提供一局可重播的公開棋譜。比分皆為甲對乙。')
emit()
emit('| 棋譜 | 先手 | 印分 | 手數 | 結果 | 符合條件的換印 | 重抽次數 | 換印後立即決勝 |')
emit('|---|---|---|---:|---|---:|---:|---|')
for (const {id,game,first,measurements:m} of rows) {
  const outcome = game.result.winner == null ? '和棋' : name(game.result.winner)+'勝'
  const reason = {seals:'第五印',repetition:'三次重複',quiet:'60 手未翻未吃',elimination:'吃光',blocked:'困斃'}[game.result.reason]
  line(['['+id+'](./'+id+'.json)',name(first),game.scores.join(' 比 '),m.plies,outcome+' · '+reason,m.eligible,m.redraw,m.direct?'是':'否'])
}
emit()
emit('「立即決勝」限前一手有人奪印、換印後下一手直接拿第五印。每個符合條件的換印事件必須仍在對局中，且下一手方已持四印。')
emit()
emit('| 規則 | 立即決勝／完成局 | 立即決勝／第五印終局 | 立即決勝／符合條件的換印 | 當下能即勝的次數 |')
emit('|---|---|---|---|---:|')
for (const policy of ['A','B']) {
  const arm=rows.filter(r=>r.policy===policy)
  const count = key => arm.reduce((n,r)=>n+r.measurements[key],0)
  const direct=count('direct')
  line([policy,pct(direct,arm.length),pct(direct,count('seals')),pct(direct,count('eligible')),count('available')])
}
emit()
const changes = rows.filter(r=>r.measurements.redraw)
if (!changes.length) emit('本批沒有觸發重抽。換座後的六組 A/B 對照各自走出相同棋譜。這批能驗證規則未觸發時的一致性，不能用來估算重抽有效程度。')
else {
  for (const r of changes) {
    for (const e of r.placements.filter(m=>m.second!=null)) {
      emit('- '+r.id+' 第 '+e.ply+' 手，原抽 '+position(e.first)+'，再抽後採用 '+position(e.chosen)+'。')
    }
  }
  emit()
  emit('三副牌的結果只用來查核觸發方式及盤面變化，不單獨推論勝率。')
}
emit()
const pivot = changes.find(row => row.measurements.redraw === 1 && row.measurements.still === 0 && row.game.result.reason === 'seals' &&
  row.placements.at(-1).second != null && row.placements.at(-1).ply === row.game.history.length-2)
if (pivot) {
  const a = rows.find(row=>row.seed===pivot.seed && row.first===pivot.first && row.policy==='A')
  const {ply,first,chosen} = pivot.placements.at(-1)
  assert.deepEqual(a.game.history.slice(0,ply),pivot.game.history.slice(0,ply))
  assert.ok(instantFinish(a.game))
  const status = defense(pivot.states[ply],pivot.policy)
  emit('## 同一手奪印之後，兩個結局')
  emit()
  emit('['+a.id+'](./'+a.id+'.json) 與 ['+pivot.id+'](./'+pivot.id+'.json) 前 '+ply+' 手完全相同。第 '+ply+' 手'+formatMove(pivot.game.history[ply-1])+'，印分為 '+pivot.states[ply].scores.join(' 比 ')+'。')
  emit()
  emit('- A 抽到 '+position(first)+'，第 '+(ply+1)+' 手'+formatMove(a.game.history[ply])+'，'+name(a.game.result.winner)+'獲勝。')
  emit('- B 排除 '+position(first)+' 重抽到 '+position(chosen)+'。第 '+(ply+1)+' 手'+formatMove(pivot.game.history[ply])+'，第 '+(ply+2)+' 手'+formatMove(pivot.game.history[ply+1])+'，'+name(pivot.game.result.winner)+'獲勝。')
  emit()
  emit('B 中，'+name(pivot.states[ply].turn)+'在第 '+(ply+1)+' 手的反制判定為「'+labels[status]+'」。'+(status==='none'?'這一局多出一手，卻沒有能守住下一印的合法回應。只看立即決勝率會漏掉這類情況。':''))
  emit()
}
const reveal = rows.find(row => row.game.result.reason==='seals' && row.game.history.at(-2).action.type==='flip' &&
  row.game.history.at(-2).action.at===row.game.history.at(-1).action.from && !winningSealThreats(row.states.at(-3),row.game.result.winner).length)
if (reveal) {
  const before = reveal.states.at(-3)
  const capture = legalActions(before).find(a=>a.type==='move' && isPiece(before.board[a.to]) && !before.seals.includes(a.to))
  if (capture) {
    const trial = applyAction({game:before, deck:unseen(before)},capture,()=>assert.fail('expected no draw')).game
    if (!trial.result && !winningSealThreats(trial,trial.turn).length) {
      emit('## 翻棋才出現的威脅')
      emit()
      emit('['+reveal.id+'](./'+reveal.id+'.json) 第 '+(before.history.length+1)+' 手之前，對手雖有四印，盤上沒有立即奪印的路線。'+
        formatMove(reveal.game.history.at(-2))+'之後，下一手'+formatMove(reveal.game.history.at(-1))+'。')
      emit()
      emit('重播可驗證改走'+formatMove(trial.history.at(-1))+'，就不會讓對方下一手取勝。這是回看時驗證的分支，不能在翻棋前指出暗子的身分。')
      emit()
    }
  }
}
emit('## 敗方回看')
emit()
emit('每局由敗方代理的公開視角提出一手替代走法，以當時棋譜驗證合法性及當手影響。選擇能直接檢查的明子走法，不預設翻出哪顆暗子或會換到哪格。列出可行的改變，不代表走了就能逆轉。最後防守欄另行遍歷所有合法行動及公開資訊容許的隨機結果，僅判斷能否阻止下一手第五印。')
emit()
emit('| 棋局 | 敗方與手數 | 原走法 | 可改為 | 重播驗證 | 最後一次面對第五印 |')
emit('|---|---|---|---|---|---|')
for (const {id,review,game,states,policy} of rows) {
  if (!review) {line([id,'和棋','—','—','無敗方','—']);continue}
  const lastDefense = states.at(-3)
  let status = '未面對第五印'
  if (game.result.reason === 'seals' && lastDefense.scores[game.result.winner]===4) {
    const instant = instantFinish(game)
    status = (instant ? '換印後沒回合，回看原手的其他選擇' : '第 '+(game.history.length-1)+' 手')+'，'+
      labels[defense(lastDefense,policy,instant?.prior.action)]
  }
  line([id,name(review.seat)+' 第 '+review.ply+' 手',review.played,review.alternative,review.note,status])
}
emit()
emit('## 重現方式')
emit()
emit('- 每局使用兩個獨立瀏覽器工作階段，按下擲骰、翻棋、棋術與起訖格。位置、棋色、印格、印分及已用棋術從兩端頁面標示讀取，每手核對。代理只將這些公開資訊交給合法走法函式，用固定偏好選棋，不讀房間訊息、牌堆或遊戲 AI。')
emit('- 房間裁判按局組分流洗牌與落印，首印的事件編號為 0，其後按奪印次數與第 1、2 抽分流。骰子由測試裁判固定先手。局後依種子獨立核對每手畫面，再用既有棋譜回放驗證最終盤面。')
emit('- JSON 的 game 為公開對局，placements 是局後稽核用的候選池、首抽、備抽與採用格，採 A1=0 到 H4=31。review.ply 為替代著所在的手數，從 1 起算。重播棋局只用已記錄的明子與實際印格。')
emit('- 在專案目錄執行 `node scripts/duel-study.mjs` 核對所有成局。若要再操作十二局，先執行 `npm run build`，再執行 `node scripts/duel-study.mjs run scratch/duel-new`。輸出目錄請使用新的名稱。可用 `CHROMIUM_PATH` 指定 Chromium。')
emit('- 用 `node scripts/duel-report.mjs` 重新輸出本報告。')
