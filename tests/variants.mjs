// Run against a production build using disposable Chromium profiles.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { applyAction, createMatch } from '../src/game/rules.ts'
import { readSave, sealDuel, waitForSave } from './progress.mjs'
import { action, button, click, more, enter, reloadBoard } from './navigation.mjs'

const port = process.env.TEST_PORT || 3523
const root = 'http://127.0.0.1:' + port
const desktop = {width:1363,height:936}
const phone = {width:844,height:390}
const square = (page,at) => page.locator('main [data-at="' + at + '"]')
const myTurn = page => page.locator('main .turn').filter({hasText:'你的回合'}).waitFor()
const choose = (page,name,scope = 'dialog') => click(page.locator(scope + ' .variant-picker'),name)
const rooms = new WeakMap()
const errors = []
let browser

async function openPage(viewport = desktop,path = '/',mode) {
  const mobile = viewport === phone
  const page = await browser.newPage({viewport,locale:'zh-TW',isMobile:mobile,hasTouch:mobile})
  page.setDefaultTimeout(10000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{ if (m.type()==='error') errors.push(m.text()) })
  page.on('websocket',socket=>socket.on('framereceived',({payload})=>{
    const message = JSON.parse(payload.toString())
    if (message.type === 'state') rooms.set(page,message)
  }))
  await page.goto(root + path)
  await enter(page,mode)
  return page
}

async function snapshot(page,name,viewport = desktop,fullPage = true) {
  await page.setViewportSize(viewport)
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),name + ' 水平溢出')
  if (process.env.SHOTS) await page.screenshot({
    path:process.env.SHOTS + '/' + name + '.png',fullPage,animations:'disabled',
  })
}

// Draw the chosen public pieces, retaining a legal deck and move history.
const flip = at => ({type:'flip',at})
const move = (from,to) => ({type:'move',from,to})
function fixture(variant,pieces,actions) {
  const match = createMatch(0,()=>0.4,variant,'dual3')
  const draws = pieces.map(([side,rank])=>{
    const i = match.deck.findIndex(piece=>piece.side === side && piece.rank === rank)
    assert.ok(i >= 0)
    return match.deck.splice(i,1)[0]
  })
  match.deck.push(...draws.reverse())
  return actions.reduce((m,a)=>applyAction(m,a),match)
}

function threatPosition(ply) {
  const match = fixture('seals',[
    ['black','rook'], ['red','king'], ['red','rook'], ['black','pawn'],
    ['black','pawn'], ['red','guard'], ['black','rook'], ['red','rook'],
  ],[
    flip(0),flip(11),flip(1),flip(9),flip(22),move(1,9),flip(21),move(21,22),flip(20),flip(12),
  ].slice(0,ply))
  delete match.game.variant // pre-variant saves must retain seals mode
  delete match.game.ruleset
  return match
}
function nearDraw() {
  return fixture('classic',[
    ['red','rook'], ['black','rook'], ['black','pawn'], ['red','pawn'], ['red','king'],
  ],[
    flip(0),flip(31),flip(1),flip(30),move(0,1),move(31,30),flip(9),
    move(30,31),move(1,0),move(31,30),move(0,1),move(30,31),move(1,0),move(31,30),
  ])
}

// Replace only the position of an idle, rolled game in this disposable profile.
async function loadPosition(page,match) {
  const save = await readSave(page)
  assert.equal(save.current.opening,false)
  assert.equal(save.current.match.game.turn,0)
  save.current.match = match
  await page.evaluate(save=>new Promise((resolve,reject)=>{
    const request = indexedDB.open('mist-banqi-v2')
    request.onerror = () => reject(request.error)
    request.onsuccess = () => {
      const db = request.result
      const tx = db.transaction('saves','readwrite')
      tx.oncomplete = () => resolve()
      tx.onabort = () => reject(tx.error)
      tx.objectStore('saves').put(save,'main')
      db.close()
    }
  }),save)
  await reloadBoard(page)
  await myTurn(page)
}

async function rollFirst(page) {
  await button(page,'開始擲骰').waitFor()
  // Roll 12 vs 2. All other randomness, including the deck, stays untouched.
  await page.evaluate(()=>{
    const random = crypto.getRandomValues.bind(crypto)
    const bytes = [5,5,0,0]
    crypto.getRandomValues = array => {
      if (array instanceof Uint8Array && array.length === 1) {
        array[0] = bytes.shift()
        if (!bytes.length) crypto.getRandomValues = random
        return array
      }
      return random(array)
    }
  })
  await click(page,'開始擲骰')
  await myTurn(page)
}

async function classicBoard(scope) {
  assert.equal(await scope.locator('.square').count(),32)
  assert.equal(await scope.locator('.seal-routes,.sealed,.rival-skills,.spell,.scores,.replay-skills').count(),0)
  assert.deepEqual(await scope.locator('.board-files > span:visible').allTextContents(),[...'ABCDEFGH'])
}

async function classicSolo(page) {
  const board = page.locator('main')
  const modal = page.locator('dialog')
  assert.equal((await readSave(page)).current.match.game.variant,'seals')
  await choose(page,'經典暗棋','main')
  await waitForSave(page,s=>s.current.match.game.variant === 'classic')
  await snapshot(page,'classic-opening',phone)
  await rollFirst(page)
  await classicBoard(board)
  const opening = (await readSave(page)).current
  assert.deepEqual(opening.match.game.seals,[])
  await square(page,9).click()
  const played = await waitForSave(page,s=>s.current.match.game.history.length === 2)
  await myTurn(page)
  const game = played.current.match.game
  assert.equal(game.variant,'classic')
  assert.deepEqual(game.history[0].action,flip(9))
  assert.equal(game.history[1].seat,1)
  assert.deepEqual(game.used,[[],[]])
  assert.deepEqual(game.scores,[0,0])
  await snapshot(page,'classic-mobile',phone)
  await reloadBoard(page)
  await myTurn(page)
  await classicBoard(board)
  assert.deepEqual((await readSave(page)).current,played.current)
  assert.equal(await button(page,'悔棋').count(),0)
  assert.equal(await button(await more(page),'悔棋').count(),0)
  await click(page,'棋譜')
  await click(page,'回到開局')
  assert.equal(await modal.locator('.open').count(),0)
  await click(page,'關閉')
  assert.deepEqual((await readSave(page)).current,played.current,'回看開局不會修改已下的棋')

  await loadPosition(page,nearDraw())
  await snapshot(page,'classic')
  await square(page,0).click()
  await square(page,1).click()
  await page.getByRole('dialog',{name:'和棋'}).waitFor()
  assert.match(await modal.innerText(),/三次重複/)
  assert.doesNotMatch(await modal.innerText(),/靈印|奪印/)
  const end = await readSave(page)
  assert.equal(end.previous.game.variant,'classic')
  assert.equal(end.previous.game.result.reason,'repetition')
  assert.equal(end.classicStats.normal.draw,1)
  assert.deepEqual(end.stats,played.stats)
  await click(page,'回顧棋局')
  await classicBoard(modal)
  await click(page,'回到開局')
  assert.equal(await modal.locator('.open').count(),0)
  await click(page,'最新一步')
  assert.equal(await modal.getByRole('slider').inputValue(),'15')
  await snapshot(page,'classic-history',phone)
  await click(page,'返回結果')
  await page.getByRole('dialog',{name:'和棋'}).waitFor()
  await click(page,'再玩一局')
  await button(page,'開始擲骰').waitFor()
  assert.equal((await readSave(page)).current.match.game.variant,'classic')
  await rollFirst(page)
  await action(page,'電腦對戰')
  await choose(page,'奪印之戰')
  await button(page,'確認切換').waitFor()
  assert.equal((await readSave(page)).current.match.game.variant,'classic')
  await click(page,'確認切換')
  await button(page,'開始擲骰').waitFor()
  const switched = await readSave(page)
  assert.equal(switched.current.match.game.variant,'seals')
  assert.deepEqual(switched.previous,end.previous)
  await action(page,'上一局棋譜')
  await classicBoard(modal)
  await click(page,'關閉')
  await action(page,'對局設定')
  const normal = modal.locator('.stats[data-category=normal]')
  await normal.filter({hasText:'0 和'}).waitFor()
  await choose(page,'經典暗棋')
  await normal.filter({hasText:'1 和'}).waitFor()
  await click(page,'關閉')
  assert.deepEqual(await readSave(page),switched)
  console.log('✔ 經典暗棋電腦回合、重整、三次重複和棋、獨立戰績、唯讀棋譜及切回奪印')
}

async function checkLossTray(page) {
  const {width,height} = page.viewportSize()
  const wood = await page.locator('main .wood').boundingBox()
  const tray = page.locator('main .loss-tray')
  const bounds = await tray.boundingBox()
  assert.ok(bounds.y >= wood.y + wood.height - 1,'損子區應在棋盤下方')
  assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= width && bounds.y + bounds.height <= height,
    '雙方損子區須完整可見')
  const mid = wood.x + wood.width / 2
  let diameter
  for (const self of [false,true]) {
    const side = tray.locator(self ? '.losses.self' : '.losses:not(.self)')
    const box = await side.boundingBox()
    assert.ok(self ? box.x >= mid - 1 : box.x + box.width <= mid + 1,'損子左右對應各自名牌')
    const rectangles = selector => side.locator(selector + ':visible').evaluateAll(
      els=>els.map(el=>el.getBoundingClientRect().toJSON()))
    const pieces = await rectangles('.lost-stone')
    assert.equal(await side.locator('.lost-slots span:empty').count(),0,'不可留下空棋槽')
    assert.equal(pieces.length,self ? 1 : 16)
    const rows = new Set()
    pieces.forEach((rect,i)=>{
      diameter ??= rect.width
      assert.ok(Math.abs(diameter-rect.width)<.05,'經典吃光局雙方的 16 與 1 顆損子必須等大')
      assert.ok(rect.left >= box.x - 1 && rect.right <= box.x + box.width + 1 &&
        rect.top >= box.y - 1 && rect.bottom <= box.y + box.height + 1,'損子不可超出所屬區域')
      rows.add(Math.round(rect.top))
      if (i) {
        const previous = pieces[i-1]
        if (Math.abs(previous.top - rect.top) < 1)
          assert.ok(previous.right <= rect.left + 1,'同排損子按順序由左至右排列')
        else assert.ok(previous.bottom <= rect.top + 1,'跨排損子按順序由上至下排列')
      }
    })
    assert.ok(rows.size <= 2,'每方損子最多兩排')
  }
}

// The red guard walks both top rows capturing all non-kings. The black
// king then takes the guard, and a red pawn can take the final king.
async function captureOrder() {
  const page = await openPage(phone)
  await choose(page,'經典暗棋','main')
  await waitForSave(page,s=>s.current.match.game.variant === 'classic')
  await rollFirst(page)
  const path = [0,1,2,3,4,5,6,7,15,14,13,12,11,10,9,8]
  const ranks = ['pawn','rook','pawn','guard','horse','pawn','elephant','cannon',
    'cannon','guard','pawn','elephant','pawn','horse','rook']
  const state = fixture('classic',[
    ['red','guard'],...ranks.map(rank=>['black',rank]),
    ['black','king'],['red','pawn'],['red','pawn'],
  ],[
    flip(0), ...path.slice(1).flatMap((at,i)=>[flip(at),move(path[i],at)]),
    flip(16),flip(17),move(16,8),move(17,16),flip(18),
  ])
  await loadPosition(page,state)
  const rival = page.locator('main .loss-tray .losses:not(.self) .lost-stone')
  const own = page.locator('main .loss-tray .losses.self .lost-stone')
  const expected = '卒車卒士馬卒象砲砲士卒象卒馬車'
  assert.deepEqual(await rival.allTextContents(),[...expected])
  assert.deepEqual(await own.allTextContents(),['仕'])
  await action(page,'棋譜')
  const red = page.locator('dialog .captured .red')
  assert.equal(await red.innerText(),'仕')
  for (let i=0; i<4; i++) await click(page,'上一步')
  assert.equal(await red.innerText(),'','回看損子前的局面應顯示當時的損子')
  await click(page,'關閉')
  assert.deepEqual(await own.allTextContents(),['仕'],'回看不改變實際損子')
  assert.deepEqual((await readSave(page)).current.match,state)
  await square(page,16).tap()
  await square(page,8).tap()
  await page.getByRole('dialog',{name:'勝利'}).waitFor()
  // The result dialog keeps the final loss tray rendered behind its backdrop.
  await page.locator('.end-reason').filter({hasText:'對手棋子已全數被吃'}).waitFor()
  assert.deepEqual(await rival.allTextContents(),[...expected,'將'])
  assert.deepEqual(await own.allTextContents(),['仕'])
  await page.locator('main [role=group][aria-label^="對手被吃掉 16 枚"]').waitFor()
  await page.locator('main [role=group][aria-label^="我方被吃掉 1 枚"]').waitFor()
  for (const viewport of [desktop,{width:1366,height:768},phone,{width:568,height:320}]) {
    await snapshot(page,'losses-' + viewport.width,viewport,false)
    await checkLossTray(page)
  }
  await click(page,'回顧棋局')
  const black = page.locator('dialog .captured .black')
  assert.equal(await black.innerText(),[...expected,'將'].join(' '))
  await click(page,'上一步')
  assert.equal(await black.innerText(),[...expected].join(' '))
  await click(page,'回到開局')
  assert.equal(await black.innerText(),'')
  await page.close()
  console.log('✔ 雙方按順序逐顆顯示損子、16 顆完整可見、棋譜回看不改變損子')
}

async function previewThreat(page,label,from,to) {
  const line = button(page.locator('.threat-list'),label)
  await line.click()
  await page.locator('.threat-list').waitFor({state:'hidden'})
  assert.equal(await page.locator('main .square.threat-from').getAttribute('data-at'),String(from))
  assert.equal(await page.locator('main .square.threat-to').getAttribute('data-at'),String(to))
}

async function checkLandscape(page) {
  const more = button(page,'更多')
  await more.waitFor()
  const {width,height} = page.viewportSize()
  const wood = await page.locator('main .wood').boundingBox()
  assert.ok(wood.x >= 0 && wood.y >= 0 && wood.x + wood.width <= width && wood.y + wood.height <= height,
    '橫向棋盤完整可見')
  const menu = await more.boundingBox()
  const players = page.locator('main .player:visible')
  assert.equal(await players.count(),2)
  const badges = await players.evaluateAll(els=>els.map(el=>el.getBoundingClientRect().toJSON()))
  for (const item of [wood,...badges]) {
    assert.ok(menu.x + menu.width <= item.x || item.x + item.width <= menu.x ||
      menu.y + menu.height <= item.y || item.y + item.height <= menu.y,'更多按鈕不應遮住棋盤或雙方名牌')
  }
  const controls = page.locator('main .square').or(more)
  assert.equal(await controls.count(),33)
  const covered = await controls.evaluateAll(items=>items.filter(el=>{
    const box = el.getBoundingClientRect()
    return !el.contains(document.elementFromPoint(box.x + box.width/2, box.y + box.height/2))
  }).map(el=>el.ariaLabel))
  assert.deepEqual(covered,[],'選定威脅後仍可點按全部棋格與更多按鈕')
}

async function sealHints(page) {
  await rollFirst(page)
  const board = page.locator('main')
  const opening = (await readSave(page)).current.match.game
  assert.equal(opening.ruleset,'single5')
  assert.equal(opening.seals.length,1)
  const [at] = opening.seals
  const coordinate = 'ABCDEFGH'[at%8] + (1+Math.floor(at/8))
  assert.equal(await board.locator('.sealed').getAttribute('data-at'),String(at))
  await board.locator('.current-seal strong').filter({hasText:'靈印 ' + coordinate}).waitFor()
  assert.equal(await board.locator('.seal-routes button,.route-next,.next-seal').count(),0)
  assert.equal(await board.locator('.scores .jewel').count(),10)
  await board.locator('.scores').first().click()
  const guide = page.locator('dialog .guide')
  await guide.getByText(/先奪五印/).waitFor()
  assert.doesNotMatch(await guide.innerText(),/三印|兩枚靈印|B2 → E3/)
  await click(page,'關閉')
  await square(page,at).click()
  await page.getByText(new RegExp(coordinate+' 已翻開，尚未奪印.*要從別格走入')).waitFor()
  await snapshot(page,'seal-hint',phone)
  const played = await waitForSave(page,s=>s.current.match.game.history.length === 2)
  assert.equal(played.current.match.game.scores[0],0)
  assert.deepEqual(played.current.match.game.history[0].action,flip(at))
  await myTurn(page)

  await loadPosition(page,fixture('seals',[],[]))
  await click(board,'B2 → E3')
  await board.locator('.route-next[data-at="20"]').getByText('尚未生效').waitFor()
  await snapshot(page,'future-seal',phone)

  // With E3 covered, only a swap can take the third seal. Revealing a rook
  // there allows two captures instead. Previewing either must consume no turn.
  for (const ply of [8,10]) {
    await loadPosition(page,threatPosition(ply))
    const before = await readSave(page)
    const warning = board.locator('.threat')
    const bounds = () => board.locator('.grid').boundingBox()
    const initial = await bounds()
    assert.equal(await page.locator('.threat-list:visible').count(),0)
    await warning.click()
    const lines = page.locator('.threat-list button')
    await lines.first().waitFor()
    assert.deepEqual(await bounds(),initial,'展開第三印威脅時棋盤不移動')
    if (ply === 8) {
      assert.equal(await lines.count(),3)
      await previewThreat(page,'對手紅仕 G3 → E3，移形可奪印',22,20)
      assert.deepEqual(await bounds(),initial,'收起第三印威脅時棋盤不移動')
      await snapshot(page,'threat-swap',phone,false)
    } else {
      assert.equal(await lines.count(),2)
      await previewThreat(page,'對手紅俥 E2 → E3，吃子可奪印',12,20)
      await warning.click()
      await previewThreat(page,'對手紅帥 D2 → E3，踏風可奪印',11,20)
      await snapshot(page,'threat-diagonal')
      await page.setViewportSize(phone)
      await button(page,'更多').waitFor()
      await warning.click()
      const line = button(page,'對手紅帥 D2 → E3，踏風可奪印')
      // Playwright normally scrolls before a click. Verify discoverability first.
      assert.ok(await line.evaluate(el=>{
        const rect = el.getBoundingClientRect()
        return rect.top >= 0 && rect.bottom <= innerHeight
      }),'橫向展開後應直接看得到威脅清單')
      await previewThreat(page,'對手紅帥 D2 → E3，踏風可奪印',11,20)
      for (const [width,height] of [[844,390],[720,360],[568,320]]) {
        await snapshot(page,'threat-landscape-' + width,{width,height},false)
        await checkLandscape(page)
      }
    }
    await page.keyboard.press('Escape')
    await page.locator('.threat-list').waitFor({state:'hidden'})
    assert.equal(await board.locator('.threat-from,.threat-to').count(),0)
    assert.deepEqual(await readSave(page),before)
  }
  console.log('✔ 未生效印格與首次翻印說明、舊局相容、第三印移形／吃子／踏風來源及落點預覽')

  await loadPosition(page,sealDuel())
  assert.equal(await board.locator('.scores .jewel.lit').count(),8)
  await click(board,'對手已有四枚靈印，再奪一印即勝')
  await page.getByRole('region',{name:'第五印威脅'}).waitFor()
  await previewThreat(page,'對手黑車 B2 → A2，走棋可奪印',9,8)
  await checkLandscape(page)
  await page.keyboard.press('Escape')
  await square(page,0).click()
  await square(page,8).click()
  const modal = page.locator('dialog')
  await modal.getByText(/我方集齊五枚靈印/).waitFor()
  const win = await readSave(page)
  assert.equal(win.stats.normal.win,1)
  assert.equal(win.dualStats.normal.win,0)
  assert.deepEqual(win.previous.game,sealDuel(true).game)
  await click(page,'回顧棋局')
  await modal.locator('.replay-title').filter({hasText:/5 比 4/}).waitFor()
  assert.equal(await modal.locator('.sealed,.current-seal,.route-next').count(),0)
  await click(page,'回到開局')
  const locations = [8,8,8,1,1,1,0,9,8,1,0,9,8]
  for (const [i,active] of locations.entries()) {
    assert.equal(await modal.locator('.sealed').getAttribute('data-at'),String(active),'第 '+i+' 手的印格')
    assert.equal(await modal.locator('.seal-routes button,.route-next,.next-seal').count(),0)
    await click(page,'下一步')
  }
  assert.equal(await modal.locator('.sealed,.current-seal').count(),0)
  console.log('✔ 五印新局單一亮格、無預告、4 比 4 威脅與決勝、獨立戰績、逐手回放印格')
}

async function audioSettings() {
  const page = await openPage(phone)
  const music = page.getByRole('switch',{name:'背景配樂'})
  const track = page.getByRole('combobox',{name:'配樂曲目'})
  const effects = page.getByRole('slider',{name:'音效音量'})
  const volume = page.getByRole('slider',{name:'配樂音量'})
  await action(page,'關閉配樂')
  await button(await more(page),'開啟配樂').waitFor()
  await action(page,'對局設定')
  assert.equal(await track.inputValue(),'bamboo')
  assert.equal(await music.getAttribute('aria-checked'),'false')
  await music.click()
  await track.selectOption('guqin')
  await effects.fill('63')
  await volume.fill('27')
  await page.waitForFunction(()=>{
    const prefs = JSON.parse(localStorage.getItem('mist-preferences'))
    return prefs.music && prefs.track === 'guqin' && prefs.sfxLevel === 63 && prefs.musicLevel === 27
  })
  await snapshot(page,'audio-mobile',phone)
  await reloadBoard(page)
  await action(page,'對局設定')
  assert.equal(await track.inputValue(),'guqin')
  assert.equal(await music.getAttribute('aria-checked'),'true')
  assert.equal(await effects.inputValue(),'63')
  assert.equal(await volume.inputValue(),'27')
  await track.selectOption('bamboo')
  await music.click()
  assert.equal(await music.getAttribute('aria-checked'),'false')
  await reloadBoard(page)
  await action(page,'開啟配樂')
  await button(await more(page),'關閉配樂').waitFor()
  await page.close()
  console.log('✔ 配樂切換、個別音量及重整後的設定')
}

async function paired(page) {
  // The solo board underneath the lobby also has a Start button.
  await page.locator('.network').waitFor({state:'attached'})
  await page.locator('.cover').waitFor({state:'hidden'})
  await button(page,'開始擲骰').waitFor()
  assert.equal(rooms.get(page).round,1)
  assert.equal(await page.locator('.difficulty-picker,.tier,.queued').count(),0)
}

async function startOnline(a,b) {
  const pages = [a,b]
  await Promise.all(pages.map(paired))
  // Observe server dice, including ties, without replacing either endpoint's RNG.
  for (let attempt = 1; ; attempt++) {
    await Promise.all(pages.map(p=>click(p,attempt === 1 ? '開始擲骰' : '重新擲骰')))
    const until = Date.now()+10000
    while (!pages.every(p=>{
      const dice = rooms.get(p)?.dice
      return dice?.attempt === attempt && dice.rolls.every(Boolean)
    })) {
      assert.ok(Date.now() < until,'等待雙方擲骰逾時')
      await a.waitForTimeout(40)
    }
    const totals = rooms.get(a).dice.rolls.map(({faces})=>faces[0]+faces[1])
    if (totals[0] !== totals[1]) break
  }
  for (const page of pages) {
    await page.locator('main .turn').filter({hasText:/你的回合|對手回合/}).waitFor()
    await classicBoard(page.locator('main'))
    assert.equal(rooms.get(page).game.variant,'classic')
  }
  return rooms.get(a).game.turn === rooms.get(a).seat ? [a,b] : [b,a]
}

async function friendRoom() {
  const host = await openPage(desktop,'/','線上對戰')
  await choose(host,'經典暗棋')
  await click(host,'建立好友房')
  const code = await host.locator('dialog .code').innerText()
  assert.equal(rooms.get(host).variant,'classic')
  const guest = await openPage(phone,'/?room=' + code)
  await choose(guest,'經典暗棋')
  await choose(guest,'奪印之戰')
  await click(guest,'加入房間')
  const [first,second] = await startOnline(host,guest)
  // Both clients must render each public reveal before comparing their logs.
  // The first player's old "your turn" can still be visible during propagation.
  for (const [player,next,at] of [[first,second,9],[second,first,22]]) {
    await square(player,at).click()
    await Promise.all([host,guest].map(p=>p.locator('main .open[data-at="' + at + '"]').waitFor()))
    await myTurn(next)
  }
  const position = rooms.get(host).game
  assert.equal(position.history.length,2)
  assert.deepEqual(position.seals,[])
  assert.deepEqual(position,rooms.get(guest).game)
  await reloadBoard(guest)
  await guest.locator('.loss-tray .turn-limit').waitFor()
  assert.equal(rooms.get(guest).variant,'classic')
  assert.equal(await guest.evaluate(()=>JSON.parse(localStorage.getItem('mist-online-variant'))),'seals',
    '加入不同玩法的好友房與重連不能蓋掉自己的偏好')
  assert.deepEqual(rooms.get(guest).game,position)
  await classicBoard(guest.locator('main'))
  await snapshot(guest,'classic-friend',phone)
  await action(guest,'認輸')
  await click(guest,'確認認輸')
  await host.getByRole('dialog',{name:'勝利'}).waitFor()
  await guest.getByRole('dialog',{name:'落敗'}).waitFor()
  for (const [page,key] of [[host,'win'],[guest,'lose']]) {
    const save = await waitForSave(page,s=>s.classicStats.online[key] === 1)
    assert.equal(save.stats.online[key],0)
    assert.equal(save.current.match.game.variant,'seals')
    assert.equal(save.previous,null)
  }
  await Promise.all([host,guest].map(p=>click(p,'再玩一局')))
  await click(host,'我要先手')
  await click(host,'確認選序')
  await click(guest,'我要後手')
  await click(guest,'確認選序')
  await myTurn(host)
  assert.equal(rooms.get(host).round,2)
  assert.equal(rooms.get(host).game.variant,'classic')
  await classicBoard(host.locator('main'))
  await Promise.all([host.close(),guest.close()])
  console.log('✔ 經典好友房開局、重連、認輸、線上分開計分與再戰保留玩法')
}

async function matchmaking() {
  const [seals,host,guest] = await Promise.all([desktop,desktop,phone].map(view=>openPage(view,'/','線上對戰')))
  for (const page of [seals,host,guest]) {
    await choose(page,page === seals ? '奪印之戰' : '經典暗棋')
    await click(page,'快速配對')
    if (page !== guest) await button(page,'取消配對').waitFor()
  }
  await Promise.all([host,guest].map(paired))
  assert.equal(rooms.get(seals).variant,'seals')
  assert.equal(rooms.get(seals).players[1],null)
  assert.notEqual(rooms.get(seals).code,rooms.get(host).code)
  assert.equal(rooms.get(host).code,rooms.get(guest).code)
  for (const page of [host,guest]) {
    assert.equal(rooms.get(page).mode,'match')
    assert.equal(rooms.get(page).variant,'classic')
  }
  await click(seals,'取消配對')
  await button(seals,'建立好友房').waitFor()
  console.log('✔ 快速配對依玩法分流，經典雙方配對時奪印仍在等候')
}

const server = spawn(process.execPath,['server/index.ts'],{env:{...process.env,PORT:port},stdio:['ignore','pipe','inherit']})
try {
  await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('伺服器啟動失敗')})])
  const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
  browser = await chromium.launch({executablePath})
  const solo = await openPage()
  await classicSolo(solo)
  await solo.close()
  const mobile = await openPage(phone)
  await sealHints(mobile)
  await mobile.close()
  await captureOrder()
  await audioSettings()
  await friendRoom()
  await matchmaking()
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  server.kill()
}
