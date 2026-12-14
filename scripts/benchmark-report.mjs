import assert from 'node:assert/strict'
import { join } from 'node:path'
import { readFileSync, writeFileSync } from 'node:fs'
import { groups, json, levels } from './benchmark.mjs'
import { notation, readProbes, replay } from './benchmark-replay.mjs'
import { overall, resamples } from './benchmark-stats.mjs'
import { skills, tacticalSummary } from './benchmark-tactics.mjs'

const names = { easy: '初階', normal: '中階', hard: '高階', double: '雙照', swap: '移形', diagonal: '踏風' }
const pct = n => (100 * n).toFixed(1) + '%'
const rate = (n, d) => d ? n + '/' + d + '（' + pct(n / d) + '）' : '無機會'
const ci = ([v, l, h]) => pct(v) + '（' + pct(l) + ' 至 ' + pct(h) + '）'
const time = iso => new Date(Date.parse(iso) + 8 * 3600_000).toISOString().slice(0, 19).replace('T', ' ')
const table = (labels, rows) => [
  '| ' + labels.join(' | ') + ' |', '|' + ' --- |'.repeat(labels.length),
  ...rows.map(row => '| ' + row.join(' | ') + ' |'),
].join('\n')

function report({ overall: o, tactics: t, unique }, manifest, probe) {
  const { actual, common, comparison: cmp } = t
  const c = common[0]
  const [middle, high, duel] = o.matchups
  const env = manifest.runtime
  const original = manifest.engine['ai.ts'] === '688ea69a2d6cec867b8f90eb0134a52eb2232921ff7ea0a7f64619fd818a0491' &&
    manifest.engine['rules.ts'] === '2abf2d4a65007321a6131e73b382814486440168a9c8d5979343b6d856eebdea'
  const rulesNote = manifest.engine['rules.ts'] === probe.engine['rules.ts'] ? '兩階段規則檔雜湊一致。' :
    original && probe.engine['rules.ts'] === '877938fb3ff58dc2271aacf23931562b7e9644aa5cabf94070e1179d71345344'
      ? '共同局面驗證時，規則檔已將印格前進計算抽成 nextSeal。' : '兩階段的規則檔雜湊不同。'
  const reasonNames = { seals: '奪印', elimination: '吃光敵方', blocked: '無合法著法', repetition: '重複和局', quiet: '未吃未翻和局' }
  const results = Object.entries(o.reasons).map(([key,n]) => (reasonNames[key] ?? key) + ' ' + n + ' 局').join('、')
  const tactics = rows => table(['難度','有機會直接取第三印時得手','有穩擋手段時選穩擋','對手奪印後有機會立即反奪時得手','其中同路線／另一路線'],
    rows.map((v, i) => [names[levels[i]], rate(v.takesThird, v.immediateThird),
      rate(v.blocked, v.guaranteed), rate(v.counter, v.replyOptions), v.samePath + '／' + (v.counter - v.samePath)]))
  const brackets = duel.seat1[1] <= .5 && duel.seat1[2] >= .5
  return [
    '# 霧隱暗棋 AI 配對實驗',
    '三種難度兩兩交手，共 ' + o.games + ' 局、' + o.plies + ' 手。中階對初階得分率 ' + pct(middle.seat1[0]) +
      '，高階對初階 ' + pct(high.seat1[0]) + '。高階對中階的得分率為 ' + ci(duel.seat1) +
      '。' + (brackets ? '**區間涵蓋 50%，目前無法確認高階穩定勝過中階。**' : '此區間未涵蓋 50%，解讀仍限本次實驗條件。'),
    '## 同牌序交換先手',
    '每組 50 副牌，各下兩局。表中以左方難度計分，勝得 1 分、和得 0.5 分、敗得 0 分。配對比較加總同一副牌的兩局分數，平分可包含各勝一局。',
    table(['左方對右方','勝／和／敗','先手勝／和／敗','後手勝／和／敗','配對領先／平分／落後','得分率及 95% 區間','平均手數'],
      o.matchups.map(v => [names[v.seats[1]] + ' 對 ' + names[v.seats[0]], v.wdl.join('／'),
        v.firstWdl.join('／'), v.secondWdl.join('／'), v.pairs.join('／'), ci(v.seat1), v.plies.mean.toFixed(2)])),
    '終局原因為' + results + '。合併三組的先手得分率為 ' + ci(o.starterPoints) + '。' +
      '線上限時、斷線、提和及真人棋力不在測試範圍內。',
    '以牌堆為單位做 ' + resamples + ' 次有放回重抽，每次抽 50 副，保留同副牌的兩局，合併先手統計則保留六局。' +
      '取平均得分率的第 2.5、97.5 百分位為配對 bootstrap 區間。三組共用這 50 副牌，區間各自估計，未做多重比較校正。' +
      '高階減中階的對戰得分率差為 ' + (duel.difference[0] * 100).toFixed(1) + ' 個百分點，95% 區間為 ' +
      (duel.difference[1] * 100).toFixed(1) + ' 至 ' + (duel.difference[2] * 100).toFixed(1) + ' 個百分點。',
    '## 在相同局面比較決策',
    '把每手行動前的公開 Game 連同棋譜、輪走方及重複次數做雜湊去重，得到 ' + unique +
      ' 個實際可達局面。每個局面讓三種難度各選一手，共 ' + unique * 3 +
      ' 次。這些局面來自同一批對局，有前後關聯，表中比例只描述這批局面。',
    tactics(common),
    '若對方已有兩印，且現在交給對方走就有合法奪印手段，計為一次威脅。共 ' + c.threats +
      ' 次，依序剔除我方可以直接走棋取勝的 ' + c.canWin + ' 次、無解的 ' + c.impossible +
      ' 次，以及只能靠翻棋機率化解的 ' + c.probabilistic + ' 次，剩下 ' + c.guaranteed +
      ' 次可以穩擋。穩擋代表落子後，對手下一手無法奪得第三印。它不保證最終贏棋。',
    '防守判定遍歷引擎列出的合法動作，包含全部棋術。翻棋不改變占格，只有翻掉所有受移形威脅的印格才可能解除現有威脅。' +
      '對這些候選，按未翻棋種枚數加權，不放回列舉單翻或雙照結果。所有結果皆可解除才算穩擋。只靠機率可解的局面，三階所選動作的平均化解機率依序為 ' +
      common.map(v => v.probabilistic ? pct(v.chanceOnlyExpected / v.probabilistic) : '無資料').join('、') + '。',
    '反奪限對方剛奪印且我方有合法奪印著法時立即得印。對方剛奪印的 ' + c.replies + ' 個局面中，' + c.replyOptions +
      ' 個符合條件。原印已移到下一格，同路線指取得移動後的那枚印。中、高階同時反奪 ' + cmp.bothCounter +
      ' 次，僅中階反奪 ' + cmp.onlyNormal + ' 次，僅高階反奪 ' + cmp.onlyHard +
      ' 次。兩階在全部共同局面選擇完全相同動作的比例為 ' + rate(cmp.sameAction, unique) + '。',
    '## 棋術的保留與後續使用',
    '沿實際棋譜，遇到本方首次能施展某棋術且另有不使用它的選擇時，記一次機會。選擇別的動作就算保留。' +
      '共同局面只評當下選擇。後續使用追蹤限完整對局，分母為當時真正保留的次數。保留率高低本身不能代表決策好壞。',
    table(['棋術','難度','共同局面保留','完整對局保留','保留後再用','保留後以該術奪印','保留後用於當手獲勝或穩擋'],
      skills.flatMap(k => actual.map((v,i) => {
        const a = v.skills[k], b = common[i].skills[k]
        return [names[k], names[levels[i]], rate(b.held,b.opportunities), rate(a.held,a.opportunities),
          rate(a.heldThenUsed,a.held), rate(a.heldThenScored,a.held), rate(a.heldThenWonOrBlocked,a.held)]
      }))),
    '奪印與獲勝或穩擋可以重疊。雙照只能翻子，無法當手奪印。未使用的棋術未必仍有合法目標。',
    '## 完整對局的實際機會',
    tactics(actual),
    '各階面對的對手及局面不同。比較當下決策時應優先看共同局面，避免把不同的出手機會當成能力差異。',
    table(['難度','實戰決策數','中位耗時（毫秒）','第 95 百分位（毫秒）','最久（毫秒）'],
      levels.map(level => { const v = o.timingUs[level]; return [names[level],v.n,...[v.median,v.p95,v.max].map(x => (x/1000).toFixed(3))] })),
    '耗時涵蓋 Node.js 中的 chooseAction 呼叫，不含瀏覽器排程、動畫和網路。初階依機率選擇，中、高階保留搜尋時限 35、230 毫秒，' +
      '每 64 個搜尋節點檢查時間。時限只涵蓋搜尋部分，系統負載和暖機會影響完成的深度。',
    '## 可重播的局面',
    '下列各取紀錄順序中第一個符合條件、三階選擇有差異的例子。重播到指定手數後，可查閱相同局面的三個候選。單步驗證使用獨立隨機種子，候選可以和原對局不同。',
    table(['觀察項目','對局 ID','已下手數','初階','中階','高階'],
      Object.entries(t.examples).map(([k, e]) => [({block:'穩擋',counter:'反奪',hold:'保留棋術'})[k], e.id,e.ply,...e.steps.map(notation)])),
    '## 環境與重播方法',
    '完整對局於台灣時間 ' + time(manifest.started) + ' 至 ' + time(manifest.finished) + ' 執行，共同局面於 ' +
      time(probe.started) + ' 至 ' + time(probe.finished) + ' 執行。Node.js ' + env.node + '，' + env.os + ' ' + env.release + ' ' + env.arch +
      '，' + env.cpu + '，程序可使用 ' + env.logicalCPUs + ' 個邏輯核心。兩階段分別使用 ' + manifest.workers + '、' + probe.workers + ' 個工作執行緒。',
    (original ? '完整對局的 AI 與規則檔已和原始提交 1458875 的 SHA-256 核對。' : '') +
      rulesNote + 'AI 檔雜湊相同，完整對局逐手重播的棋譜雜湊、分數和終局均相符。' +
      '完整雜湊與執行資訊列在 run.json 及 probe.json。',
    '以 ' + manifest.rootSeed + ' 為根種子。依序用斜線串接根種子與下列參數，取 SHA-256 開頭 8 位十六進位數初始化 Mulberry32。',
    '- 洗牌使用 deck／牌堆編號，編號從 1 開始。先手對調，席次固定，首翻同色。實際取子依翻開次序，不固定在棋格上。\n' +
      '- 實戰決策使用 move／牌堆編號／已下手數。同牌堆同手次共用起始種子，每一手重設，與洗牌分流。\n' +
      '- 共同局面使用 probe／首見對局 ID／已下手數。三階都只能讀取公開 Game。重抽統計使用 ci。',
    '檔名中的兩種難度依序是座位 0、1。對局 ID 依序為組別、牌堆編號、先手座位。組別從 0 起，順序為 ' +
      groups.map(g => g.join('-')).join('、') + '。deck 為翻開順序。steps 每手依序記錄動作碼、來源或首翻格、目的或次翻格、微秒數。' +
      'F 代表單翻，無次翻格填 −1。D 為雙照，M 為一般走吃，S 為移形，X 為踏風。棋格從 A1 的 0 到 H4 的 31，逐列編號。' +
      'probe 檔以 id 和 ply 指定對局及已下手數，decisions 依初、中、高階排列。',
    '在專案根目錄執行以下指令。核對與重播不重新呼叫 AI。重跑計時搜尋即使種子相同，也可能產生不同著法。',
    '```sh\nnode scripts/benchmark.mjs --verify docs/ai-benchmark\nnode scripts/benchmark.mjs --replay 0-13-0 docs/ai-benchmark\nnpm run benchmark\n```',
    '完整重跑會在 docs/ai-benchmark 下建立新目錄，保留此批資料。核對會檢查所有牌序、每手合法性、終局、完整棋譜與檔案雜湊，再依紀錄重算摘要。',
  ].join('\n\n') + '\n'
}

export async function analyse(out, verify) {
  const { manifest, games, unique } = replay(out)
  const probe = readProbes(out, unique)
  const summary = { overall: overall(games), unique: unique.length, tactics: tacticalSummary(games) }
  const files = { 'summary.json': json(summary), 'report.md': report(summary, manifest, probe) }
  for (const [name, content] of Object.entries(files)) {
    const filename = join(out, name)
    if (verify) assert.equal(readFileSync(filename, 'utf8'), content, name + ' 與重算結果不符')
    else writeFileSync(filename, content)
  }
  console.log(verify ? '核對完成' : '已產生摘要與報告', games.length, '局', summary.overall.plies, '手', unique.length * 3, '次共同局面決策')
}
