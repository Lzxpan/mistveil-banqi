// Real, isolated Chromium storage. Only the deterministic fixtures below write
// directly to the test database. Moves and game results go through the UI.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { applyAction, createMatch } from '../src/game/rules.ts'
import { action, button, click, more, turnLandscape, enter, reloadBoard } from './navigation.mjs'

function accessSave(page, setup) {
  return page.evaluate(setup => new Promise((resolve,reject) => {
    const req = indexedDB.open('mist-banqi-v2')
    req.onupgradeneeded = () => req.transaction.abort()
    req.onerror = () => reject(req.error)
    req.onsuccess = () => {
      const db = req.result
      const tx = db.transaction('saves',setup ? 'readwrite' : 'readonly')
      const store = tx.objectStore('saves')
      const read = store.get('main')
      if (setup) read.onsuccess = () => {
        const data = read.result
        Object.assign(data.current,setup)
        store.put(data,'main')
      }
      tx.oncomplete = () => resolve(read.result)
      tx.onabort = () => reject(tx.error)
      db.close()
    }
  }),setup)
}
export const readSave = page => accessSave(page)
export async function waitForSave(page, check) {
  const until = Date.now() + 10000
  do {
    const data = await readSave(page)
    if (check(data)) return data
    await page.waitForTimeout(40)
  } while (Date.now() < until)
  assert.fail('等待存檔逾時 ' + check)
}

// Keep fixtures legal by choosing the draw order and playing through the rules.
const flip = at => ({ type:'flip', at })
const move = (from, to, skill) => ({ type:'move', from, to, ...(skill && {skill}) })
const moves = [
  flip(0), flip(11), flip(1), move(1,9,'swap'), move(0,20,'swap'), move(11,20,'diagonal'),
  flip(21), flip(22), flip(6), move(21,22), flip(14), flip(1), move(6,14), flip(2), move(1,2),
]
function position(ply, first = 0) {
  const match = createMatch(first, () => 0.4, 'seals', 'dual3')
  const draws = [
    ['red','rook'], ['black','king'], ['black','rook'], ['black','rook'], ['red','pawn'],
    ['red','horse'], ['black','pawn'], ['red','rook'], ['black','pawn'],
  ].map(([side,rank]) => {
    const at = match.deck.findIndex(piece => piece.side === side && piece.rank === rank)
    assert.ok(at >= 0)
    return match.deck.splice(at,1)[0]
  })
  match.deck.push(...draws.reverse())
  return moves.slice(0,ply).reduce((m,a)=>applyAction(m,a),match)
}

// Both rooks have taken four seals and can step into A2. The first eight
// legal placements are fixed here; there must be no tenth square after 5:4.
export function sealDuel(win = false) {
  const match = createMatch(0,()=>.25)
  const draws = [['red','rook'],['black','pawn'],['black','rook'],['red','pawn']].map(([side,rank])=>{
    const i = match.deck.findIndex(p=>p.side === side && p.rank === rank)
    return match.deck.splice(i,1)[0]
  })
  match.deck.push(...draws.reverse())
  match.pendingSeals = [1,0,9,8,1,0,9,8]
  const actions = [flip(0),flip(8),move(0,8),flip(9),flip(1),move(9,1),
    move(8,0),move(1,9),move(0,8),move(9,1),move(8,0),move(1,9)]
  if (win) actions.push(move(0,8))
  const result = actions.reduce((m,a)=>applyAction(m,a,()=>assert.fail('Unexpected seal draw')),match)
  assert.deepEqual(result.game.scores,[win ? 5 : 4,4])
  assert.deepEqual(result.game.seals,win ? [] : [8])
  return result
}

const port = process.env.TEST_PORT || 3521
const root = 'http://127.0.0.1:' + port
const desktop = {width:1363,height:936}
const phone = {width:390,height:844}
const square = (page,at) => page.locator('main [data-at="' + at + '"]')
const myTurn = page => page.locator('main .turn').filter({hasText:'你的回合'}).waitFor()
const practice = page => page.evaluate(()=>JSON.parse(sessionStorage.getItem('mist-practice-v2')))
const watch = '對手已有兩枚靈印，再奪一印即勝'
const errors = []
async function openPage(context,mode) {
  const page = await context.newPage()
  await page.goto(root)
  await enter(page,mode)
  await page.evaluate(()=>document.fonts.ready)
  return page
}

async function snapshot(page,name,viewport = desktop) {
  await page.setViewportSize(viewport)
  await turnLandscape(page)
  const width = await page.evaluate(()=>document.documentElement.scrollWidth)
  assert.ok(width <= viewport.width,name + ' 畫面寬度超出 ' + viewport.width)
  if (process.env.SHOTS) {
    await page.screenshot({path:process.env.SHOTS + '/' + name + '.png',fullPage:true,animations:'disabled'})
  }
}
function settledDice(first) {
  const rolls = [[6,6],[1,1]].map(faces=>({faces,at:Date.now()-5000}))
  return {attempt:1,rolls:first ? rolls.reverse() : rolls}
}
async function setupBoard(page,ply,dice = settledDice(ply%2)) {
  await accessSave(page,{opening:false,match:position(ply,ply%2),dice})
  await reloadBoard(page)
  await myTurn(page)
}
async function checkPicker(page,selected,locked = false) {
  const picker = page.locator('.difficulty-picker')
  await button(page,'電腦難度 ' + selected).waitFor()
  await picker.getByRole('button',{name:selected,exact:true,pressed:true,disabled:locked}).waitFor()
  assert.equal(await picker.getByRole('button').count(),4)
  for (const level of ['初階','中階','高階','宗師']) {
    const choice = button(picker,level)
    assert.ok(await choice.isVisible())
    assert.equal(await choice.getAttribute('aria-pressed'),String(level === selected))
    assert.equal(await choice.isDisabled(),locked)
  }
}
async function setLevel(page,level) {
  await page.locator('.player .tier').click()
  await page.locator('dialog .option').filter({hasText:level}).click()
}
async function checkQueued(page,level) {
  await page.locator('.player .queued').filter({hasText:level}).waitFor()
  const menu = await more(page)
  await menu.locator('.local-note').filter({hasText:'下局 ' + level}).waitFor()
  await click(menu,'關閉')
}
async function checkPractice(page) {
  await page.locator('.player.practicing').waitFor()
  assert.equal(await button(page,'悔棋').count(),0)
  const menu = await more(page)
  assert.equal(await button(menu,'悔棋').count(),0)
  await button(menu,'返回正式對局').waitFor()
  await click(menu,'關閉')
}
async function coords(scope) {
  for (const [axis,labels] of [['files','ABCDEFGH'],['ranks','1234']]) {
    const ticks = scope.locator('.board-' + axis + ' > span:visible')
    assert.deepEqual(await ticks.allTextContents(),[...labels])
  }
  assert.equal(await scope.locator('.seal-routes button[aria-pressed]:visible').count(),2)
}
async function checkPreview(scope,current,next) {
  assert.equal(await scope.locator('.square.route-current').getAttribute('data-at'),String(current))
  assert.equal(await scope.locator('.square.route-next').getAttribute('data-at'),String(next))
}

async function tactics(context) {
  const page = await openPage(context)
  const board = page.locator('main')
  await setupBoard(page,4)
  await coords(board)
  assert.equal(await button(board,watch).count(),0)
  await click(page,'對手踏風，未用，查看說明')
  await page.locator('dialog').filter({hasText:'斜走'}).waitFor()
  await click(page,'關閉')
  await square(page,0).click()
  await page.locator('.spell.swap').click()
  await page.getByText('已選 A1，請選暗子換位').waitFor()
  await click(board,'E3 → G2')
  await checkPreview(board,20,14)
  await snapshot(page,'swap-route')
  await snapshot(page,'swap-route-mobile',phone)
  await page.keyboard.press('Escape')
  await board.locator('.route-current,.route-next').first().waitFor({state:'detached'})
  assert.equal(await square(page,0).getAttribute('aria-pressed'),'true')
  assert.equal(await page.locator('.spell.swap').getAttribute('aria-pressed'),'true')
  await square(page,20).click()
  const played = await waitForSave(page,s=>s.current.match.game.history.length >= 5)
  assert.deepEqual(played.current.match.game.history[4].action,moves[4])
  await myTurn(page)

  // Reverse the starting seat so the tester can play the black king.
  await setupBoard(page,5)
  await page.locator('.spell.diagonal').click()
  await square(page,11).click()
  await page.getByText('已選 D2，請選斜向落點').waitFor()
  await board.locator('.available[data-at="20"]').waitFor()
  await snapshot(page,'diagonal')
  await square(page,20).click()
  const reply = await waitForSave(page,s=>s.current.match.game.history.length >= 6)
  assert.deepEqual(reply.current.match.game.history[5],position(6,1).game.history[5])
  await myTurn(page)
  await setupBoard(page,10)
  await button(board,watch).waitFor()
  for (const skill of ['swap','diagonal']) {
    await page.locator('.rival-skills [data-skill=' + skill + ']').filter({hasText:'已用'}).waitFor()
  }
  await button(page,'對手雙照，未用，查看說明').waitFor()
  for (const view of [desktop,phone,{width:320,height:640},{width:844,height:390}]) {
    await snapshot(page,'threat-' + view.width,view)
    await coords(board)
    assert.ok(await button(board,watch).isVisible())
  }
  console.log('✔ 主盤座標、印路預覽與 Esc、先選子移形、D2→E3 踏風反吃、兩印提醒與對手棋術')
}

async function formalGame(context) {
  const page = await openPage(context)
  // Force a tie followed by a 12:2 win. The deck and game IDs keep their own RNG.
  await page.evaluate(()=>{
    const original = crypto.getRandomValues.bind(crypto)
    const bytes = [0,5,2,3,5,5,0,0]
    crypto.getRandomValues = array => {
      if (bytes.length && array instanceof Uint8Array && array.length === 1) {
        array[0] = bytes.shift()
        return array
      }
      return original(array)
    }
  })
  await checkPicker(page,'中階')
  for (const level of ['初階','中階','宗師','高階']) {
    await click(page.locator('.difficulty-picker'),level)
    await checkPicker(page,level)
  }
  await click(page,'開始擲骰')
  await button(page,'重新擲骰').waitFor()
  await setLevel(page,'初階')
  await checkQueued(page,'初階')
  await checkPicker(page,'高階',true)
  const tie = (await readSave(page)).current
  assert.equal(tie.level,'hard')
  assert.equal(tie.nextLevel,'easy')
  await click(page,'重新擲骰')
  await myTurn(page)
  const played = (await readSave(page)).current
  assert.equal(played.dice.attempt,2)
  assert.equal(played.level,'hard')
  await setupBoard(page,14,played.dice)
  await button(page,'電腦難度 高階').waitFor()
  await setLevel(page,'中階')
  await checkQueued(page,'中階')
  await snapshot(page,'pending-level')
  await square(page,1).click()
  await square(page,2).click()
  await page.getByRole('dialog',{name:'勝利'}).waitFor()
  const win = await readSave(page)
  assert.equal(win.previous.id,played.id)
  assert.equal(win.previous.level,'hard')
  assert.deepEqual(win.previous.dice,played.dice)
  assert.deepEqual(win.previous.game,position(15).game)
  assert.equal(win.dualStats.hard.win,1)
  assert.equal(win.dualStats.normal.win,0)
  assert.equal(win.stats.hard.win,0)
  await click(page,'再玩一局')
  await checkPicker(page,'中階')
  await button(await more(page),'上一局棋譜').waitFor()
  await reloadBoard(page)
  await checkPicker(page,'中階')
  await action(page,'上一局棋譜')
  const replay = page.locator('dialog')
  await replay.locator('.replay-title').filter({hasText:/高階.*3 比 2/}).waitFor()
  await replay.locator('.dice-summary').filter({hasText:'我方先手'}).waitFor()
  await coords(replay)
  await click(page,'回到開局')
  await click(replay,'B2 → E3')
  await checkPreview(replay,9,20)
  await button(replay,'G3 → D2').waitFor()
  for (let i = 0; i < 4; i++) await click(page,'下一步')
  await checkPreview(replay,20,14)
  await click(page,'下一步')
  await checkPreview(replay,14,2)
  await click(page,'下一步')
  await replay.getByText(/踏風.*D2 → E3.*吃/).waitFor()
  await snapshot(page,'previous-diagonal')
  await click(page,'跳到決勝手')
  const ply = replay.getByRole('slider')
  assert.equal(await ply.inputValue(),'15')
  await replay.getByText(/B1 → C1.*奪印/).waitFor()
  await snapshot(page,'previous-mobile',phone)
  await page.keyboard.press('Escape')
  await replay.locator('.route-current,.route-next').first().waitFor({state:'detached'})
  assert.ok(await replay.isVisible())
  await click(page,'關閉')
  await action(page,'對局設定')
  assert.equal(await button(replay,'五印制').getAttribute('aria-pressed'),'true')
  await replay.locator('.stats[data-category=hard]').filter({hasText:'0 勝'}).waitFor()
  await click(replay,'舊版三印')
  assert.equal(await replay.locator('.stats[data-category]').count(),6)
  await replay.locator('.stats[data-category=hard]').filter({hasText:/1 勝.*100%/}).waitFor()
  await snapshot(page,'stats-mobile',phone)
  await click(page,'關閉')
  await setupBoard(page,0)
  await action(page,'棋譜')
  await click(page,'上一局')
  assert.equal(await ply.inputValue(),'15')
  await click(page,'本局')
  assert.equal(await ply.inputValue(),'0')
  await click(page,'關閉')
  assert.deepEqual((await readSave(page)).stats,win.stats)
  console.log('✔ 首擲同點即鎖難度、下局生效、分類戰績及重整後上一局棋譜、座標、路徑與決勝手')
  return page
}

async function tabs(context) {
  const a = await formalGame(context)
  const b = await openPage(context,'繼續對局')
  await myTurn(b)
  await square(a,0).click()
  await button(b,'保留本頁練習').waitFor()
  await b.keyboard.press('Escape')
  assert.ok(await button(b,'保留本頁練習').isVisible())
  await snapshot(b,'conflict-mobile',phone)
  await myTurn(a)
  const official = await readSave(a)
  assert.deepEqual(official.current.match.game.history[0].action,flip(0))
  await click(b,'保留本頁練習')
  await checkPractice(b)
  assert.equal((await practice(b)).match.game.history.length,0)
  await setLevel(b,'初階')
  await button(b,'電腦難度 初階').waitFor()
  await square(b,31).click()
  await b.locator('main .open[data-at="31"]').waitFor()
  await myTurn(b)
  const saved = await practice(b)
  assert.equal(saved.level,'easy')
  assert.notEqual(saved.id,official.current.id)
  assert.deepEqual(saved.match.game.history[0].action,flip(31))
  await reloadBoard(b)
  await checkPractice(b)
  assert.deepEqual(await practice(b),saved)
  await snapshot(b,'practice-mobile',phone)
  await action(b,'認輸')
  await click(b,'確認認輸')
  await b.getByRole('dialog',{name:'落敗'}).waitFor()
  assert.equal((await practice(b)).match.game.result.reason,'resign')
  await click(b,'再玩一局')
  await button(b,'開始擲骰').waitFor()
  await checkPractice(b)
  await reloadBoard(a)
  await myTurn(a)
  assert.deepEqual(await readSave(a),official)
  assert.equal(await practice(a),null)
  await action(b,'返回正式對局')
  await myTurn(b)
  assert.equal(await practice(b),null)
  await b.locator('main .open[data-at="0"]').waitFor()
  assert.deepEqual(await readSave(b),official)
  await action(a,'重開')
  await click(a,'確認重新開局')
  await click(b,'載入最新進度')
  await button(b,'開始擲骰').waitFor()
  const restarted = await readSave(b)
  assert.notEqual(restarted.current.id,official.current.id)
  assert.deepEqual(restarted.previous,official.previous)
  assert.deepEqual(restarted.stats,official.stats)
  console.log('✔ 跨分頁暫停、練習獨立續玩與即時改難度、不覆寫正式戰績或棋譜、切回正式對局及重開同步')
}

async function staleWrites(context) {
  // Reproduce a sleeping tab that missed notifications. Its action still has
  // to pass the ID/revision check inside the database transaction.
  await context.addInitScript(()=>Object.defineProperty(window,'BroadcastChannel',{value:undefined}))
  const a = await openPage(context)
  await setupBoard(a,0)
  const b = await openPage(context,'繼續對局')
  await myTurn(b)
  await square(a,0).click()
  await waitForSave(a,s=>s.current.match.game.history.length > 0)
  await square(b,31).click()
  await button(b,'保留本頁練習').waitFor()
  await myTurn(a)
  await reloadBoard(a)
  await myTurn(a)
  const official = await readSave(a)
  assert.equal(official.current.match.game.history.length,2)
  assert.deepEqual(official.current.match.game.history[0].action,flip(0))
  await a.locator('main .open[data-at="0"]').waitFor()
  await click(b,'保留本頁練習')
  await checkPractice(b)
  assert.deepEqual((await practice(b)).match.game.history[0].action,flip(31))
  assert.deepEqual(await readSave(b),official)
  await b.close()

  // Both pages submit the winning move against the very same revision.
  await accessSave(a,{opening:false,match:sealDuel(),dice:settledDice(0)})
  await reloadBoard(a)
  await myTurn(a)
  const other = await openPage(context,'繼續對局')
  const both = [a,other]
  const before = await readSave(a)
  for (const at of [0,8]) await Promise.all(both.map(p=>square(p,at).click()))
  const stale = await Promise.race(both.map(async p=>{
    await button(p,'載入最新進度').waitFor()
    return p
  }))
  const winner = stale === a ? other : a
  await winner.getByRole('dialog',{name:'勝利'}).waitFor()
  await click(stale,'載入最新進度')
  const result = stale.getByRole('dialog',{name:'勝利',exact:true})
  await stale.locator('main .turn').filter({hasText:'勝利'}).waitFor()
  await result.waitFor()
  const settled = await readSave(stale)
  assert.equal(settled.current.revision,before.current.revision + 1)
  assert.equal(settled.stats.normal.win,1)
  assert.deepEqual(settled.previous.game,sealDuel(true).game)
  assert.equal(settled.dualStats.normal.win,0)
  await winner.close()
  await reloadBoard(stale)
  await result.waitFor()
  assert.deepEqual(await readSave(stale),settled)

  // Retry the same game ID with a current revision to exercise the result
  // ledger independently of the stale-revision guard.
  await accessSave(stale,{opening:false,match:sealDuel(),dice:settled.current.dice})
  await reloadBoard(stale)
  await myTurn(stale)
  for (const at of [0,8]) await square(stale,at).click()
  await result.waitFor()
  const retry = await readSave(stale)
  assert.equal(retry.current.id,settled.current.id)
  assert.equal(retry.current.revision,settled.current.revision + 1)
  assert.deepEqual(retry.stats,settled.stats)
  console.log('✔ 無廣播時 A1／H4 舊寫入遭拒、保留未送達招式、雙頁同時奪第五印只結算一次')
}

async function migration(context) {
  const old = {id:417,match:position(4),opening:false,dice:settledDice(0)}
  const totals = {ai:{win:3,lose:1,draw:1},online:{win:4,lose:2,draw:0},ids:[]}
  await context.addInitScript(({old,totals})=>{
    if (location.protocol !== 'http:' || localStorage.getItem('mist-game-v1')) return
    localStorage.setItem('mist-scores-v1',JSON.stringify(totals))
    localStorage.setItem('mist-level',JSON.stringify('easy'))
    localStorage.setItem('mist-game-v1',JSON.stringify(old))
  },{old,totals})
  const [page,other] = await Promise.all([openPage(context,'繼續對局'),openPage(context,'繼續對局')])
  await other.close()
  await myTurn(page)
  await button(page,'電腦難度 初階').waitFor()
  const imported = await readSave(page)
  assert.equal(imported.current.legacy,true)
  assert.deepEqual(imported.current.match,old.match)
  assert.deepEqual(imported.current.dice,old.dice)
  assert.deepEqual(imported.dualStats.legacy,totals.ai)
  assert.deepEqual(imported.dualStats.online,totals.online)
  assert.equal(imported.stats.online.win,0)
  await page.evaluate(()=>{
    localStorage.setItem('mist-game-v1','null')
    localStorage.setItem('mist-scores-v1','null')
  })
  await reloadBoard(page)
  await myTurn(page)
  assert.deepEqual(await readSave(page),imported)
  await action(page,'認輸')
  await click(page,'確認認輸')
  await page.getByRole('dialog',{name:'落敗'}).waitFor()
  const after = await readSave(page)
  assert.equal(after.dualStats.legacy.lose,2)
  assert.equal(after.dualStats.easy.lose,0)
  assert.equal(after.previous.level,null)
  await click(page,'再玩一局')
  await button(page,'開始擲骰').waitFor()
  assert.equal((await readSave(page)).current.legacy,false)
  console.log('✔ 雙頁首次讀取僅遷移一次，舊局完成歸未分級、保留原難度與線上戰績')
}

async function unavailable(context) {
  const page = await openPage(context)
  await setupBoard(page,14)
  const original = await readSave(page)
  await page.evaluate(()=>{
    // Fault only writes, leaving reads available to verify atomic rollback.
    IDBObjectStore.prototype.put = () => { throw new DOMException('Quota exceeded','QuotaExceededError') }
  })
  await square(page,1).click()
  await square(page,2).click()
  await page.locator('.save-warning').filter({hasText:'無法儲存正式進度'}).waitFor()
  assert.deepEqual((await practice(page)).match.game.result,{reason:'seals',winner:0})
  assert.deepEqual(await readSave(page),original)
  await page.close()

  await context.addInitScript(()=>{
    for (const key of ['indexedDB','sessionStorage']) Object.defineProperty(window,key,{value:undefined})
  })
  const blocked = await openPage(context)
  await blocked.locator('.save-warning').filter({hasText:/無法儲存正式進度.*重新整理將失去練習進度/}).waitFor()
  await button(blocked,'開始擲骰').waitFor()
  await snapshot(blocked,'storage-error',phone)
  for (const [width,height] of [[427,240],[640,360],[844,390],[850,240],[1366,768]]) {
    await blocked.setViewportSize({width,height})
    const picker = await blocked.locator('.difficulty-picker').boundingBox()
    const banner = await blocked.locator('.save-warning').boundingBox()
    assert.ok(picker.y + picker.height <= banner.y, width + 'px 儲存警告不得遮住難度選擇')
  }
  console.log('✔ 寫入失敗完整回滾並保留為練習，儲存完全停用時顯示警示')
}

async function run() {
  const server = spawn(process.execPath,['server/index.ts'],{env:{...process.env,PORT:port},stdio:['ignore','pipe','inherit']})
  let browser
  try {
    await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('伺服器啟動失敗')})])
    const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
    browser = await chromium.launch({executablePath})
    for (const test of [staleWrites,migration,unavailable,tabs,tactics]) {
      const context = await browser.newContext({viewport:desktop,locale:'zh-TW'})
      context.setDefaultTimeout(10000)
      context.on('page',page=>{
        page.on('pageerror',e=>errors.push(e.message))
        page.on('console',m=>{ if (m.type()==='error') errors.push(m.text()) })
      })
      await test(context)
      await context.close()
    }
    assert.deepEqual(errors,[])
  } finally {
    await browser?.close()
    server.kill()
  }
}
if (import.meta.main) await run()
