// Run against a clean production server after npm run build.
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { once } from 'node:events'
import { chooseAction } from '../src/game/ai.ts'

const port = process.env.TEST_PORT || 3328
const root = 'http://127.0.0.1:' + port
const server = spawn(process.execPath, ['server/index.ts'], { env: { ...process.env, PORT: port }, stdio: ['ignore', 'pipe', 'inherit'] })
const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium', '/usr/bin/google-chrome'].find(existsSync)
let browser
const errors = []
const latest = new WeakMap()
const button = (p, name) => p.getByRole('button', { name, exact: true })
const modal = p => p.locator('dialog[open]')
const dialog = (p, name) => p.getByRole('dialog', {name, exact:true}).waitFor()
const click = (p, name) => button(p, name).click()
const square = (p, at) => p.locator('main [data-at="' + at + '"]')
const waitTurn = p => p.locator('main .turn').filter({hasText:'你的回合'}).waitFor()
const cells = p => p.locator('main .open')
const snap = async (p, name) => {
  if (!process.env.SHOTS) return
  await p.waitForTimeout(600)
  await p.screenshot({path:process.env.SHOTS + '/' + name + '.png',fullPage:true})
}
async function newPage(width, height, path = '/') {
  const page = await browser.newPage({ viewport:{width,height},locale:'zh-TW' })
  page.setDefaultTimeout(5500)
  page.on('websocket',socket => socket.on('framereceived',({payload})=>{
    const msg = JSON.parse(payload.toString())
    if (msg.type === 'state') latest.set(page, msg)
  }))
  page.on('pageerror',e => errors.push(e.message))
  page.on('console',m => { if (m.type()==='error') errors.push(m.text()) })
  await page.goto(root + path)
  await square(page,0).waitFor()
  await page.evaluate(()=>document.fonts.ready)
  return page
}
const state = p => p.locator('main .square').evaluateAll(buttons=>buttons.map(btn=>btn.ariaLabel))
async function chooseOrder(a, b, firstChoice, secondChoice, round) {
  const choice = pref => pref === 'first' ? '我要先手' : '我要後手'
  await Promise.all([a,b].map(p=>dialog(p,'決定先手')))
  await click(a, choice(firstChoice))
  await click(a,'確認選序')
  await button(a,'已確認選序').waitFor()
  await b.getByText('對手已確認，輪到你選擇').waitFor()
  // One locked preference must not start the game or the turn clock.
  for (const page of [a,b]) {
    const room = latest.get(page)
    assert.equal(room.round, round)
    assert.equal(room.game, null)
    assert.equal(room.deadline, null)
  }
  assert.equal(latest.get(a).preference, firstChoice)
  assert.equal(latest.get(b).preference, null)
  assert.equal(latest.get(b).opponentReady, true)
  assert.ok(await button(a,choice(firstChoice)).isDisabled())
  await click(b, choice(secondChoice))
  await click(b,'確認選序')
  await Promise.all([a,b].map(async page => {
    await modal(page).waitFor({state:'hidden'})
    await page.locator('.network').waitFor()
  }))
  const host = latest.get(a)
  const guest = latest.get(b)
  assert.equal(guest.preference, secondChoice)
  assert.notEqual(host.seat, guest.seat)
  assert.deepEqual(host.game, guest.game)
  assert.equal(host.game.history.length, 0)
  assert.equal(host.deadline, guest.deadline)
  assert.ok(host.deadline > host.now)
  if (firstChoice !== secondChoice) {
    assert.equal(host.game.turn, firstChoice === 'first' ? host.seat : guest.seat)
  }
  for (const page of [a,b]) {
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
  await click(a,'玩法說明')
  await snap(a,'rules')
  for (const tab of ['暗棋規則','對局方式','奪印與棋術']) await click(a,tab)
  await click(a,'關閉')
  await click(a,'電腦難度 中階')
  await a.locator('dialog .option').last().click()
  await button(a,'電腦難度 高階').waitFor()
  await click(a,'對局設定')
  await a.getByRole('switch',{name:'古琴配樂'}).click()
  await click(a,'關閉')
  await square(a,7).focus()
  await a.keyboard.press('ArrowRight')
  assert.equal(await a.locator(':focus').getAttribute('data-at'),'7')
  await a.keyboard.press('Enter')
  await waitTurn(a)
  assert.equal(await a.locator(':focus').getAttribute('data-at'),'7')
  const initial = await cells(a).count()
  assert.ok(initial >= 2)
  await snap(a,'ai')
  await a.locator('.spell.double').click()
  await a.locator('main .source').first().click()
  await a.locator('main .available').first().click()
  await waitTurn(a)
  assert.ok(await a.locator('.spell.double').isDisabled())
  await snap(a,'double')
  const before = await state(a)
  await a.reload()
  await cells(a).first().waitFor()
  assert.deepEqual(await state(a),before)
  await click(a,'棋譜')
  await click(a,'回到開局')
  assert.equal(await a.locator('dialog .open').count(),0)
  await click(a,'下一步')
  assert.equal(await a.locator('dialog .open').count(),1)
  await click(a,'最新一步')
  assert.equal(await a.locator('dialog .open').count(),await cells(a).count())
  await snap(a,'record')
  await click(a,'關閉')
  await click(a,'悔棋')
  assert.equal(await cells(a).count(),initial)
  await click(a,'認輸')
  await click(a,'確認認輸')
  await dialog(a,'惜敗')
  await click(a,'再戰一局')
  assert.equal(await cells(a).count(),0)
  console.log('✔ 電腦回應、棋術、讀檔、回放、悔棋、結算與再戰')
  await click(a,'線上對戰')
  await snap(a,'lobby')
  await click(a,'建立好友房')
  const code = await a.locator('dialog .code').innerText()
  assert.match(code,/^[A-Z0-9]{6}$/)
  const b = await newPage(390,844,'/?room=' + code)
  await click(b,'加入房間')
  const greeting = '我想選 <b>先手</b>，可以嗎？'
  const answer = '好，我選後手。'
  await Promise.all([a,b].map(p=>dialog(p,'決定先手')))
  await snap(a,'order')
  await snap(b,'order-mobile')
  await Promise.all([a,b].map(openChat))
  await sendChat(a,greeting)
  await readMessage(b,greeting)
  await sendChat(b,answer)
  await readMessage(a,answer)
  await Promise.all([a,b].map(p=>closeChat(p,'決定先手')))
  await chooseOrder(a,b,'first','second',1)
  await waitTurn(a)
  await square(a,0).click()
  await waitTurn(b)
  await b.locator('.spell.double').click()
  await square(b,3).click()
  await square(b,10).click()
  await waitTurn(a)
  await a.locator('.spell.swap').click()
  await square(a,0).click()
  await square(a,9).click()
  await waitTurn(b)
  assert.deepEqual(await state(a),await state(b))
  assert.equal(await a.locator('.self .jewel.lit').count(),1)
  assert.equal(await b.locator('.top .jewel.lit').count(),1)
  await snap(a,'online')
  await snap(b,'online-mobile')
  const { game: position, deadline } = latest.get(a)
  const board = await state(a)
  const inGame = '移形拿到第一枚印了。'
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
  await b.reload()
  await b.locator('.network').waitFor()
  await openChat(b)
  for (const text of [greeting, answer, inGame]) await readMessage(b,text)
  await closeChat(b)
  await waitTurn(b)
  for (const p of [a,b]) {
    assert.deepEqual(await state(p),board)
    assert.deepEqual(latest.get(p).game,position)
    assert.equal(latest.get(p).deadline,deadline)
  }
  await click(a,'提和')
  await dialog(b,'對手提和')
  await click(b,'同意和棋')
  await Promise.all([a,b].map(p=>dialog(p,'和棋')))
  const afterGame = '再來一局嗎？'
  await Promise.all([a,b].map(openChat))
  await sendChat(b,afterGame)
  await readMessage(a,afterGame)
  await Promise.all([a,b].map(p=>closeChat(p,'和棋')))
  await click(a,'再戰一局')
  await click(b,'再戰一局')
  for (const p of [a,b]) {
    await dialog(p,'決定先手')
    await openChat(p)
    const log = await p.getByRole('log').innerText()
    for (const text of [greeting,answer,inGame,afterGame]) assert.ok(!log.includes(text))
    await closeChat(p,'決定先手')
  }
  console.log('✔ 選序、對局與賽後聊天，純文字、重連保留、換局清空與盤面計時不變')
  await chooseOrder(a,b,'second','first',2)
  await waitTurn(b)
  await square(b,31).click()
  await waitTurn(a)
  await click(b,'離房')
  await click(b,'確認離開房間')
  await dialog(a,'你贏了')
  await click(b,'對局設定')
  assert.match(await b.locator('dialog .stats').last().innerText(), /1 敗/)
  await click(b,'關閉')
  await click(a,'離開房間')
  console.log('✔ 雙瀏覽器好友房、連結加入、雙照、移形、奪印、重整、提和、再戰與離房')
  await click(a,'線上對戰')
  await click(a,'快速配對')
  await a.getByRole('heading',{name:/搜尋對手中/}).waitFor()
  assert.equal(latest.get(a).mode,'match')
  assert.equal(latest.get(a).players[1],null)
  await click(a,'取消配對')
  await button(a,'建立好友房').waitFor()
  await click(a,'快速配對')
  await click(b,'線上對戰')
  await click(b,'快速配對')
  await chooseOrder(a,b,'first','first',1)
  assert.equal(latest.get(a).mode,'match')
  console.log('✔ 取消快速配對、重新配對與雙方同選先手後的回合同步')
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
    await waiting.locator('main .turn').filter({ hasText:/你的回合|和棋|你贏了|惜敗/ }).waitFor()
    const next = latest.get(waiting).game
    assert.equal(next.history.length,game.history.length + 1)
    assert.deepEqual(next.history.at(-1).action,action)
    game = next
  }
  await Promise.all([a,b].map(p=>modal(p).waitFor()))
  assert.deepEqual(latest.get(a).game,latest.get(b).game)
  assert.deepEqual(await state(a),await state(b))
  console.log('✔ 完整對局',game.history.length,'手',game.result.reason,game.scores)
  await click(a,'回看棋譜')
  await snap(a,'finished')
  await click(a,'關閉')
  const previousCode = latest.get(a).code
  await click(a,'對局結果')
  await click(a,'重新配對')
  await a.getByRole('heading',{name:/搜尋對手中/}).waitFor()
  assert.notEqual(latest.get(a).code, previousCode)
  assert.equal(latest.get(a).round,0)
  await click(a,'取消配對')
  await button(a,'建立好友房').waitFor()
  console.log('✔ 結算後直接重新配對並返回大廳')
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  server.kill()
}
