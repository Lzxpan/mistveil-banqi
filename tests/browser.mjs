// Run against a clean production server after npm run build.
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { once } from 'node:events'
import { chooseAction } from '../src/game/ai.ts'
import { DICE_MS } from '../src/protocol.ts'
import { readSave, waitForSave } from './progress.mjs'
import { action, button, click, more, turnLandscape, enter, reloadBoard } from './navigation.mjs'

const port = process.env.TEST_PORT || 3328
const root = 'http://127.0.0.1:' + port
const server = spawn(process.execPath, ['server/index.ts'], { env: { ...process.env, PORT: port }, stdio: ['ignore', 'pipe', 'inherit'] })
const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium', '/usr/bin/google-chrome'].find(existsSync)
let browser
const errors = []
const latest = new WeakMap()
const sockets = new WeakMap()
const modal = p => p.locator('dialog[open]')
const dialog = (p, name) => p.getByRole('dialog', {name, exact:true}).waitFor()
const square = (p, at) => p.locator('main [data-at="' + at + '"]')
const waitTurn = p => p.locator('main .turn').filter({hasText:'你的回合'}).waitFor()
const cells = p => p.locator('main .open')
const snap = async (p, name, delay = 600) => {
  if (!process.env.SHOTS) return
  if (delay) await p.waitForTimeout(delay)
  await p.screenshot({path:process.env.SHOTS + '/' + name + '.png',fullPage:true})
}
async function newPage(width, height, path = '/') {
  const page = await browser.newPage({ viewport:{width,height},locale:'zh-TW' })
  page.setDefaultTimeout(10000)
  page.on('websocket',socket => {
    sockets.set(page, socket)
    socket.on('framereceived',({payload})=>{
      const msg = JSON.parse(payload.toString())
      if (msg.type === 'state') latest.set(page, msg)
    })
  })
  page.on('dialog',d=>d.type()==='confirm' && d.message().includes('聊天規範')?d.accept():d.dismiss())
  page.on('pageerror',e => errors.push(e.message))
  page.on('console',m => { if (m.type()==='error') errors.push(m.text()) })
  await page.addInitScript(() => localStorage.setItem('mist-profile-ready','1'))
  if (path.startsWith('/?room=')) await page.addInitScript(() => {
    if (!localStorage.getItem('mist-appearance-v1')) {
      localStorage.setItem('mist-appearance-v1', JSON.stringify({ avatarId: 'tuan', background:'sky' }))
    }
  })
  await page.goto(root + path)
  if (path === '/') {
    await page.locator('.cover').waitFor()
    await snap(page,'cover')
  }
  await enter(page)
  await page.evaluate(()=>document.fonts.ready)
  return page
}
const state = p => p.locator('main .square').evaluateAll(buttons=>buttons.map(btn=>btn.ariaLabel))
const stage = p => p.getByRole('region',{name:'擲骰決定先手'})
const freshDice = { attempt:1, rolls:[null,null] }
const soloDice = async p => (await readSave(p)).current.dice
const rollLabel = attempt => attempt === 1 ? '開始擲骰' : '重新擲骰'

// Check the rendered totals independently from the game code that chooses who starts.
async function checkRolls(pages, dice) {
  const totals = dice.rolls.map(({faces,at}) => {
    assert.equal(faces.length,2)
    assert.ok(faces.every(n=>Number.isInteger(n) && n >= 1 && n <= 6))
    assert.ok(at > 0)
    return faces[0] + faces[1]
  })
  await Promise.all(pages.flatMap(p => totals.map(async (sum,seat) => {
    const side = stage(p).locator(`.dice-side[data-seat="${seat}"][data-total="${sum}"]`)
    await side.filter({hasText:dice.rolls[seat].faces.join(' ＋ ') + ' ＝ ' + sum}).waitFor()
    const pips = await side.locator('.die').evaluateAll(dice => dice.map(die => {
      const box = die.getBoundingClientRect()
      const top = document.elementFromPoint(box.x + box.width/2,box.y + box.height/2)?.closest('.die-face')
      return top?.querySelectorAll('i').length
    }))
    assert.deepEqual(pips,dice.rolls[seat].faces,'兩顆骰子朝上的點數應與骰果相同')
  })))
  if (totals[0] !== totals[1]) return totals[0] > totals[1] ? 0 : 1
  await Promise.all(pages.map(p=>button(p,'重新擲骰').waitFor()))
  console.log('✔ 雙方同點，保留結果直到手動重擲',totals)
  return null
}

async function startSolo(p) {
  await stage(p).waitFor()
  assert.deepEqual(await soloDice(p),freshDice)
  assert.equal(await cells(p).count(),0)
  for (let attempt = 1; ; attempt++) {
    await click(p,rollLabel(attempt))
    const {current} = await waitForSave(p, ({ current }) =>
      current.dice.attempt === attempt && current.dice.rolls.every(Boolean))
    const dice = current.dice
    const first = await checkRolls([p],dice)
    if (first == null) {
      assert.deepEqual(await soloDice(p),dice)
      continue
    }
    await stage(p).waitFor({state:'hidden'})
    await waitTurn(p)
    assert.deepEqual(await soloDice(p),dice)
    // When the computer wins the roll, it must flip once before our first turn.
    assert.equal(await cells(p).count(), first === 0 ? 0 : 1)
    return first
  }
}

async function rollOnline(player, opponent, attempt) {
  const seat = latest.get(player).seat
  const observed = [player,opponent].map(p=>sockets.get(p).waitForEvent('framereceived',({payload})=>{
    const msg = JSON.parse(payload.toString())
    return msg.type === 'state' && msg.dice?.attempt === attempt && msg.dice.rolls[seat] != null
  }))
  await Promise.all([...observed,click(player,rollLabel(attempt))])
  const {dice} = latest.get(player)
  assert.deepEqual(latest.get(opponent).dice,dice)
  for (const p of [player,opponent]) {
    assert.equal(latest.get(p).game,null)
    assert.equal(latest.get(p).deadline,null)
  }
  return dice
}

async function checkOnlineSettings(page) {
  const menu = await more(page)
  assert.doesNotMatch(await menu.innerText(),/電腦對戰|難度|初階|中階|高階|宗師/)
  await click(menu,'對局設定')
  await dialog(page,'對局設定')
  const settings = modal(page)
  assert.deepEqual(await settings.locator('.stats').evaluateAll(rows=>rows.map(row=>row.dataset.category)),['online'])
  assert.doesNotMatch(await settings.innerText(),/初階|中階|高階|宗師/)
  await click(settings,'關閉')
  await action(page,'玩法說明')
  await click(page,'對局方式')
  const rules = await modal(page).locator('.guide').innerText()
  assert.match(rules,/線上對戰/)
  assert.doesNotMatch(rules,/電腦對戰|難度/)
  await click(page,'關閉')
}

async function startOnline(a,b,checkReload = false) {
  const pages = [a,b]
  for (const p of pages) {
    await p.locator('.network').waitFor({state:'attached'})
    await stage(p).waitFor()
    assert.equal(latest.get(p).round,1)
    assert.deepEqual(latest.get(p).dice,freshDice)
    assert.ok(await square(p,0).isDisabled())
    assert.equal(await cells(p).count(),0)
    const diceSeats = await stage(p).locator('.dice-side').evaluateAll(els => els.map(el => Number(el.dataset.seat)))
    assert.deepEqual(diceSeats,[1-latest.get(p).seat,latest.get(p).seat],'擲骰、名牌與損子都應左對手、右自己')
    assert.equal(await p.locator('.difficulty-picker,.tier,.queued').count(),0)
    if (checkReload) await checkOnlineSettings(p)
  }
  for (let attempt = 1; ; attempt++) {
    const one = await rollOnline(a,b,attempt)
    assert.equal(one.rolls[latest.get(b).seat],null)
    if (checkReload && attempt === 1) {
      // Let one full animation elapse. The opponent must still roll manually.
      const until = Date.now() + DICE_MS + 100
      await reloadBoard(a)
      await a.locator('.network').waitFor()
      await stage(a).waitFor()
      await a.waitForTimeout(Math.max(0,until - Date.now()))
      await stage(a).getByText('等待對手擲骰…').waitFor()
      await button(b,'開始擲骰').waitFor()
      await snap(b,'dice-wait-mobile')
      for (const p of pages) {
        assert.deepEqual(latest.get(p).dice,one)
        assert.equal(latest.get(p).game,null)
        assert.equal(latest.get(p).deadline,null)
      }
    }
    const dice = await rollOnline(b,a,attempt)
    assert.deepEqual(dice.rolls[latest.get(a).seat],one.rolls[latest.get(a).seat])
    const first = await checkRolls(pages,dice)
    if (checkReload) await snap(a,first == null ? 'dice-tie' : 'dice-result',0)
    if (first == null) {
      for (const p of pages) assert.deepEqual(latest.get(p).dice,dice)
      continue
    }
    for (const p of pages) {
      await stage(p).waitFor({state:'hidden'})
      const room = latest.get(p)
      assert.deepEqual(room.dice,dice)
      assert.ok(room.now >= Math.max(...dice.rolls.map(r=>r.at)) + DICE_MS)
    }
    await checkOpening(a,b,first)
    return latest.get(a).seat === first ? [a,b] : [b,a]
  }
}

async function rematchOrder(a, b) {
  await Promise.all([a,b].map(p=>dialog(p,'決定先手')))
  for (const p of [a,b]) assert.equal(await p.locator('.dice-stage').count(),0)
  await snap(a,'order')
  await snap(b,'order-mobile')
  await click(a,'我要後手')
  await click(a,'確認選序')
  await button(a,'已確認選序').waitFor()
  await b.getByText('對手已確認，輪到你選擇').waitFor()
  // One locked preference must not start the game or the turn clock.
  for (const page of [a,b]) {
    const room = latest.get(page)
    assert.equal(room.round, 2)
    assert.equal(room.dice, null)
    assert.equal(room.game, null)
    assert.equal(room.deadline, null)
  }
  assert.equal(latest.get(a).preference,'second')
  assert.equal(latest.get(b).preference, null)
  assert.equal(latest.get(b).opponentReady, true)
  assert.ok(await button(a,'我要後手').isDisabled())
  await click(b,'我要先手')
  await click(b,'確認選序')
  await checkOpening(a,b,latest.get(b).seat)
  assert.equal(latest.get(b).preference,'first')
}

async function checkOpening(a,b,first) {
  await Promise.all([a,b].map(async page => {
    await modal(page).waitFor({state:'hidden'})
    await page.locator('.loss-tray .clock').waitFor()
  }))
  const host = latest.get(a)
  const guest = latest.get(b)
  assert.notEqual(host.seat, guest.seat)
  assert.deepEqual(host.game, guest.game)
  assert.equal(host.game.history.length, 0)
  assert.equal(host.deadline, guest.deadline)
  assert.ok(host.deadline > host.now)
  assert.equal(host.game.turn, first)
  for (const page of [a,b]) {
    assert.equal(await page.locator('.difficulty-picker,.tier,.queued').count(),0)
    const mine = latest.get(page).seat === host.game.turn
    assert.equal(await page.locator('main .turn').innerText(), mine ? '你的回合' : '對手回合')
  }
}
async function openChat(page) {
  await click(page,'聊天')
  await page.getByText('與對手聊天',{exact:true}).waitFor()
  await page.getByRole('log').waitFor()
}
const readMessage = (page, text) => page.getByRole('log').getByText(text,{exact:true}).waitFor()
async function sendChat(sender, text) {
  await sender.locator('textarea[aria-label="訊息"]').fill(text)
  await click(sender,'送出訊息')
  await readMessage(sender,text)
}
async function closeChat(page, returnTo) {
  await click(page,'關閉聊天')
  await page.getByRole('log').waitFor({state:'hidden'})
  if (returnTo) await dialog(page, returnTo)
}
try {
  await Promise.race([once(server.stdout, 'data'), once(server, 'exit').then(()=>{throw Error('伺服器啟動失敗')})])
  browser = await chromium.launch({executablePath})
  const a = await newPage(1366, 768)
  assert.equal(await a.locator('main .square').count(),32)
  await stage(a).waitFor()
  assert.equal(await a.locator('header:visible').count(),0)
  await button(a,'更多').waitFor()
  await snap(a,'dice-solo')
  await action(a,'玩法說明')
  await snap(a,'rules')
  for (const tab of ['暗棋規則','對局方式','奪印與棋術']) await click(a,tab)
  await click(a,'關閉')
  await click(a.locator('.difficulty-picker'),'高階')
  await button(a,'電腦難度 高階').waitFor()
  await action(a,'對局設定')
  await a.getByRole('switch',{name:'背景配樂'}).click()
  await click(a,'關閉')
  const soloFirst = await startSolo(a)
  await button(a,'電腦難度 高階').waitFor()
  assert.equal(await a.locator('.difficulty-picker').count(),0)
  const edge = await square(a,7).locator('.face').count() ? 15 : 7
  await square(a,edge).focus()
  await a.keyboard.press('ArrowRight')
  assert.equal(await a.locator(':focus').getAttribute('data-at'),String(edge))
  await a.keyboard.press('Enter')
  const saved = await waitForSave(a, s =>
    s.current.match.game.history.length === soloFirst + 2)
  const moves = saved.current.match.game.history
  await waitTurn(a)
  assert.equal(await a.locator(':focus').getAttribute('data-at'),String(edge))
  assert.equal(moves[0].seat,soloFirst)
  assert.deepEqual(moves.at(-2).action,{type:'flip',at:edge})
  assert.equal(moves.at(-1).seat,1)
  await snap(a,'ai')
  await a.locator('.spell.double').click()
  await a.locator('main .source').first().click()
  await a.locator('main .available').first().click()
  const afterDouble = await waitForSave(a, s => s.current.match.game.history.length === moves.length + 2)
  await waitTurn(a)
  assert.ok(await a.locator('.spell.double').isDisabled())
  await snap(a,'double')
  const before = await state(a)
  const savedRolls = await soloDice(a)
  await reloadBoard(a)
  await cells(a).first().waitFor()
  assert.deepEqual(await state(a),before)
  assert.deepEqual(await soloDice(a),savedRolls)
  await action(a,'棋譜')
  await a.locator('dialog .dice-summary').getByText(soloFirst === 0 ? '我方先手' : '對手先手').waitFor()
  await click(a,'回到開局')
  assert.equal(await a.locator('dialog .open').count(),0)
  await click(a,'下一步')
  assert.equal(await a.locator('dialog .open').count(),1)
  await click(a,'最新一步')
  assert.equal(await a.locator('dialog .open').count(),await cells(a).count())
  await snap(a,'record')
  await click(a,'回到開局')
  await click(a,'關閉')
  await waitTurn(a)
  assert.deepEqual(await state(a),before,'回看開局後仍須保留目前棋盤')
  assert.deepEqual((await readSave(a)).current,afterDouble.current)
  assert.ok(await a.locator('.spell.double').isDisabled())
  assert.equal(await button(a,'悔棋').count(),0)
  assert.equal(await button(await more(a),'悔棋').count(),0)
  await click(a,'關閉')
  await action(a,'認輸')
  await click(a,'確認認輸')
  await dialog(a,'落敗')
  await click(a,'再玩一局')
  await startSolo(a)
  await action(a,'重開')
  await click(a,'確認重新開局')
  await startSolo(a)
  const solo = await readSave(a)
  assert.equal(solo.previous.game.result.reason, 'resign')
  assert.equal(solo.stats.hard.lose, 1)
  console.log('✔ 單機擲骰、電腦回應、棋術、讀檔、唯讀回放、結算、再戰與重開')
  await action(a,'線上對戰')
  await dialog(a,'線上對戰')
  assert.equal(await a.locator('.difficulty-picker,.tier,.queued').count(),0)
  await snap(a,'lobby')
  await click(a,'建立好友房')
  const code = await a.locator('dialog .code').innerText()
  assert.match(code,/^[A-Z0-9]{6}$/)
  const b = await newPage(390,844,'/?room=' + code)
  await click(b,'加入房間')
  const greeting = '比比看誰能擲到 <b>12 點</b>！'
  const answer = '好，祝你好運！'
  await Promise.all([a,b].map(async p=>{
    await p.locator('.network').waitFor({state:'attached'})
    await stage(p).waitFor()
    await turnLandscape(p)
  }))
  await snap(a,'dice')
  await snap(b,'dice-mobile')
  await Promise.all([a,b].map(openChat))
  await sendChat(a,greeting)
  await readMessage(b,greeting)
  await sendChat(b,answer)
  await readMessage(a,answer)
  await Promise.all([a,b].map(p=>closeChat(p)))
  const [first, second] = await startOnline(a,b,true)
  // The host reconnected during the roll. Both clients must still see the
  // guest's panda portrait, with no change to the host's own appearance.
  for (const [p, selector] of [[a,'.player:not(.self)'],[b,'.player.self']]) {
    const portrait = p.locator(selector + ' .portrait i')
    assert.match(await portrait.evaluate(i => getComputedStyle(i).backgroundImage), /players\/tuan\.webp/)
    assert.equal(await p.locator('.sage-name').count(), 0)
  }
  console.log('✔ 好友房重連後兩端顯示同一頭像，保留真人聊天')
  const [seal] = latest.get(first).game.seals
  const [start,left,right] = [0,3,10,17].filter(i=>i !== seal)
  await square(first,start).click()
  await waitTurn(second)
  await second.locator('.spell.double').click()
  await square(second,left).click()
  await square(second,right).click()
  await waitTurn(first)
  await first.locator('.spell.swap').click()
  await square(first,start).click()
  await square(first,seal).click()
  await waitTurn(second)
  await first.locator('.rival-skills [data-skill=double]').filter({hasText:'已用'}).waitFor()
  await second.locator('.rival-skills [data-skill=swap]').filter({hasText:'已用'}).waitFor()
  assert.deepEqual(await state(a),await state(b))
  assert.equal(await first.locator('.self .jewel.lit').count(),1)
  assert.equal(await second.locator('.player:not(.self) .jewel.lit').count(),1)
  await snap(a,'online')
  await snap(b,'online-mobile')
  const { game: position, deadline } = latest.get(a)
  const board = await state(a)
  const inGame = '第一枚靈印出現了。'
  await openChat(a)
  await readMessage(a,answer)
  await sendChat(a,inGame)
  const unread = button(b,'聊天').locator('[aria-label="1 則未讀"]')
  await unread.waitFor()
  await snap(b,'unread-mobile')
  await openChat(b)
  await readMessage(b,greeting)
  await readMessage(b,inGame)
  await snap(b,'chat-mobile')
  await Promise.all([a,b].map(p=>closeChat(p)))
  await unread.waitFor({state:'hidden'})
  await reloadBoard(b)
  await b.locator('.loss-tray .clock').waitFor()
  await openChat(b)
  for (const text of [greeting, answer, inGame]) await readMessage(b,text)
  await closeChat(b)
  await waitTurn(second)
  for (const p of [a,b]) {
    assert.deepEqual(await state(p),board)
    assert.deepEqual(latest.get(p).game,position)
    assert.equal(latest.get(p).deadline,deadline)
  }
  await action(a,'提和')
  await dialog(b,'對手提和')
  await click(b,'同意和棋')
  await Promise.all([a,b].map(p=>dialog(p,'和棋')))
  const afterGame = '再來一局嗎？'
  await Promise.all([a,b].map(openChat))
  await sendChat(b,afterGame)
  await readMessage(a,afterGame)
  await Promise.all([a,b].map(p=>closeChat(p,'和棋')))
  await click(a,'再玩一局')
  await click(b,'再玩一局')
  for (const p of [a,b]) {
    await dialog(p,'決定先手')
    await openChat(p)
    const log = await p.getByRole('log').innerText()
    for (const text of [greeting,answer,inGame,afterGame]) assert.ok(!log.includes(text))
    await closeChat(p,'決定先手')
  }
  console.log('✔ 擲骰、對局與賽後聊天，純文字、重連保留、換局清空與盤面計時不變')
  await rematchOrder(a,b)
  await waitTurn(b)
  await square(b,31).click()
  await waitTurn(a)
  await action(b,'離房')
  await click(b,'確認離開房間')
  await dialog(a,'勝利')
  await action(b,'對局設定')
  await b.locator('dialog .stats[data-category=online]').filter({hasText:'1 敗'}).waitFor()
  await click(b,'關閉')
  await click(a,'回到首頁')
  await a.locator('.cover').waitFor()
  assert.equal(await a.locator('.network').count(),0)
  console.log('✔ 連結加入好友房、單方擲骰後重整、雙照、移形、奪印、提和、再戰選序與離房')
  await action(a,'線上對戰')
  await click(a,'快速配對')
  await a.getByRole('heading',{name:/搜尋對手中/}).waitFor()
  assert.equal(latest.get(a).mode,'match')
  assert.equal(latest.get(a).players[1],null)
  await click(a,'取消配對')
  await button(a,'建立好友房').waitFor()
  await click(a,'快速配對')
  await action(b,'線上對戰')
  await click(b,'快速配對')
  await startOnline(b,a)
  assert.equal(latest.get(a).mode,'match')
  console.log('✔ 取消快速配對、重新配對與雙方擲骰後的回合同步')
  // Drive both players solely through the visible controls, using public game
  // messages as the input to the two move selectors.
  const players = latest.get(a).seat === 0 ? [a, b] : [b, a]
  let game = latest.get(a).game
  while (!game.result) {
    assert.ok(game.history.length < 200)
    const current = players[game.turn]
    const waiting = players[1-game.turn]
    await waitTurn(current)
    const action = chooseAction(game,'normal')
    if (action.type === 'flip') {
      if (action.second != null) await current.locator('.spell.double').click()
      await square(current,action.at).click()
      if (action.second != null) await square(current,action.second).click()
    } else {
      if (action.skill) await current.locator('.spell.' + action.skill).click()
      await square(current,action.from).click()
      await square(current,action.to).click()
    }
    await waiting.locator('main .turn').filter({ hasText:/你的回合|和棋|勝利|落敗/ }).waitFor()
    const next = latest.get(waiting).game
    assert.equal(next.history.length,game.history.length + 1)
    assert.deepEqual(next.history.at(-1).action,action)
    game = next
  }
  await Promise.all([a,b].map(p=>modal(p).waitFor()))
  assert.deepEqual(latest.get(a).game,latest.get(b).game)
  assert.deepEqual(await state(a),await state(b))
  console.log('✔ 完整對局',game.history.length,'手',game.result.reason,game.scores)
  await click(a,'回顧棋局')
  await modal(a).locator('.replay-title').filter({hasText:'線上對戰'}).waitFor()
  assert.equal(await button(modal(a),'上一局').count(),0,'線上棋譜不應混入上局電腦難度')
  await snap(a,'finished')
  await click(a,'返回結果')
  const previousCode = latest.get(a).code
  await click(a,'重新配對')
  await a.getByRole('heading',{name:/搜尋對手中/}).waitFor()
  assert.notEqual(latest.get(a).code, previousCode)
  assert.equal(latest.get(a).round,0)
  await click(a,'取消配對')
  await button(a,'建立好友房').waitFor()
  console.log('✔ 結算後直接重新配對並返回大廳')
  const after = await readSave(a)
  assert.deepEqual(after.previous,solo.previous)
  assert.deepEqual(after.current,solo.current)
  assert.deepEqual(after.stats.hard,solo.stats.hard)
  assert.equal(Object.values(after.stats.online).reduce((sum,n)=>sum+n,0),3)
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  server.kill()
}
