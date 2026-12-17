// npm run build && npm run test:p3. These clients only connect to loopback.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync, readFileSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { PROTOCOL } from '../src/protocol.ts'
import { defaults } from '../src/appearance.ts'
import { action, button, click, enter, turnLandscape } from './navigation.mjs'
import { readSave, waitForSave } from './progress.mjs'

const port = process.env.TEST_PORT || 3875
const root = 'http://127.0.0.1:' + port + '/'
const initial = { background:'forest', board:'sea', pieces:'sky', avatarId:'mo', opponentId:'hu' }
const { version } = JSON.parse(readFileSync(new URL('../package.json',import.meta.url)))
const shots = process.env.SHOTS
const errors = []
let browser
const appearance = page=>page.evaluate(()=>JSON.parse(localStorage.getItem('mist-appearance-v1')))
const modal = page=>page.locator('dialog[open]')
const clipboard = page=>page.evaluate(()=>window.copied)
async function shot(page,name) {
  if (!shots) return
  await page.evaluate(()=>document.fonts.ready)
  await page.screenshot({path:shots+'/p3-'+name+'.png'})
}

async function open({url=root,tablet,options={}}={}) {
  const p = await browser.newPage({viewport:{width:844,height:390},locale:'zh-TW',...options})
  p.setDefaultTimeout(12000)
  p.on('pageerror',e=>errors.push(e.message))
  p.on('websocket',socket=>assert.equal(socket.url(),'ws://127.0.0.1:'+port+'/ws'))
  await p.addInitScript(({initial,tablet})=>{
    localStorage.setItem('mist-profile-ready','1')
    localStorage.setItem('mist-preferences',JSON.stringify({music:false,sound:false,autoFullscreen:false,motion:false,quality:'low'}))
    if (!localStorage.getItem('mist-appearance-v1')) localStorage.setItem('mist-appearance-v1',JSON.stringify(initial))
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.copied=text}}})
    if (tablet) {
      if (tablet==='ipad') {
        Object.defineProperty(navigator,'platform',{value:'MacIntel'})
        Object.defineProperty(navigator,'maxTouchPoints',{value:5})
      }
      window.locks=[]
      // A denied orientation request must leave the portrait blocker in place.
      screen.orientation.lock = async direction=>{
        window.locks.push(direction)
        throw new DOMException('denied','NotAllowedError')
      }
    }
  },{initial,tablet})
  await p.goto(url)
  return p
}

async function orientation() {
  const viewport = {width:768,height:1024}
  for (const [tablet,userAgent] of [['ipad','Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) Version/17.2 Safari/605.1.15'],
      ['android','Mozilla/5.0 (Linux; Android 14; Pixel Tablet) AppleWebKit/537.36 Chrome/125.0 Safari/537.36']]) {
    const p = await open({tablet,options:{viewport,hasTouch:true,userAgent}})
    const gate = p.getByRole('dialog',{name:'請將平板橫放'})
    await gate.waitFor()
    assert.match(await gate.innerText(),/解除螢幕旋轉鎖定/)
    if (tablet==='ipad') await shot(p,'tablet')
    await button(gate,'嘗試全螢幕轉向').tap()
    await p.waitForFunction(()=>window.locks.length>0)
    assert.deepEqual(await p.evaluate(()=>window.locks),['landscape'])
    await p.keyboard.press('Escape')
    assert.equal(await gate.isVisible(),true)
    await turnLandscape(p)
    await button(p,'電腦對戰').waitFor()
    await p.close()
  }
  const p = await open({options:{viewport,hasTouch:true,userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/125.0'}})
  await button(p,'電腦對戰').waitFor()
  assert.equal(await p.locator('.rotation-gate').count(),0)
  await p.close()
  console.log('✔ iPadOS、Android 平板模擬直向引導，鎖定遭拒後仍可旋轉繼續，觸控桌機保留直向')
}

async function reset(p,online) {
  await click(p,'造型與角色')
  const preview = p.locator('.atelier')
  const scope = await preview.locator('#reset-scope').innerText()
  assert.match(scope,/背景、棋盤、棋子和我的頭像/)
  assert.ok(scope.includes(online?'保留電腦對手':'玄機子'))
  await click(preview,'還原預設')
  await preview.locator('.showcase[data-board=jade][data-pieces=jade]').waitFor()
  if (online) await shot(p,'reset-online')
  assert.deepEqual(await appearance(p),initial)
  await click(modal(p),'關閉')
  assert.deepEqual(await appearance(p),initial)
  await click(p,'造型與角色')
  await click(preview,'還原預設')
  await click(preview,'套用造型')
  await preview.waitFor({state:'hidden'})
  assert.deepEqual(await appearance(p),online?{...defaults,opponentId:initial.opponentId}:defaults)
}

async function versionCheck(p,classic) {
  await action(p,'對局設定')
  const info = p.locator('.version-info')
  await info.waitFor()
  if (!classic) await click(modal(p),'經典暗棋') // Statistics filter must not change the rules of the game.
  await click(info,'複製版本資訊')
  const label = classic?'經典暗棋 · 規則版 classic':'奪印之戰 · 規則版 single5'
  assert.equal(await clipboard(p),'霧隱暗棋 '+version+' · '+label+' · 連線協議 v'+PROTOCOL)
  if (!classic) {
    await shot(p,'version')
    await p.evaluate(()=>{navigator.clipboard.writeText=async()=>{throw new Error('blocked')}})
    const fallback = new Promise(resolve=>p.once('dialog',async dialog=>{
      const value=dialog.defaultValue()
      await dialog.dismiss()
      resolve(value)
    }))
    await click(info,'複製版本資訊')
    assert.equal(await fallback,await clipboard(p))
    await p.evaluate(()=>{navigator.clipboard.writeText=async text=>{window.copied=text}})
  }
  await click(modal(p),'關閉')
}

async function quickMatch(p,variant) {
  await action(p,'線上對戰')
  assert.match(await modal(p).innerText(),/每手 25 秒.*逾時/)
  await click(modal(p),variant)
  await click(modal(p),'快速配對')
  const status = p.locator('.wait.searching')
  await status.waitFor()
  assert.match(await status.innerText(),/搜尋對手中.*已等候 \d+:\d+/s)
  assert.doesNotMatch(await status.innerText(),/預估/)
  assert.match(await status.innerText(),/下次提醒\s*(60|5\d)\s*秒/)
  await status.locator('.queue-population').getByText(/含自己/).waitFor()
  for(const name of ['改邀好友','先和電腦下','取消配對']) {
    const b = button(status,name)
    await b.waitFor()
    assert.ok(await b.evaluate(e=>{
      const rect=e.getBoundingClientRect()
      return rect.bottom<=innerHeight && e.contains(document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2))
    }),name+' 應直接可見')
  }
}

async function queueReminders() {
  const a = await open({options:{viewport:{width:427,height:240}}})
  const b = await open()
  const sent = []
  let dropStats = false
  await a.routeWebSocket('**/ws',client=>{
    const server = client.connectToServer()
    client.onMessage(data=>{
      sent.push(JSON.parse(data).type)
      server.send(data)
    })
    server.onMessage(data=>{
      if (!dropStats || JSON.parse(data).type!=='queueStats') client.send(data)
    })
  })
  await a.clock.install()
  await quickMatch(a,'經典暗棋')
  await a.locator('.queue-population').filter({hasText:/全站在線\s*2.*快配中\s*1.*同玩法\s*1/s}).waitFor()
  await quickMatch(b,'奪印之戰')
  await a.locator('.queue-population').filter({hasText:/全站在線\s*2.*快配中\s*2.*同玩法\s*1/s}).waitFor()
  // Simulate a network that stops delivering queue statistics but still
  // carries room events. The last known count must not remain on screen.
  dropStats = true
  await a.clock.fastForward(25_100)
  await a.getByText('暫時無法取得線上與配對人數').waitFor()
  await a.clock.fastForward(35_000)
  await a.getByText(/繼續配對嗎/).waitFor()
  dropStats = false
  await click(b,'取消配對')
  await button(b,'快速配對').waitFor()
  await a.locator('.queue-population').filter({hasText:/快配中\s*1/s}).waitFor()
  await shot(a,'reminder')
  assert.ok(await modal(a).evaluate(d=>d.scrollHeight<=d.clientHeight+1),'提醒時仍須看得到全部操作')
  for (const name of ['改邀好友','先和電腦下','取消配對']) await button(a,name).click({trial:true})
  await click(a,'繼續等待')
  await button(a,'繼續等待').waitFor({state:'hidden'})
  await a.clock.fastForward(60_000)
  await button(a,'繼續等待').waitFor()
  assert.deepEqual(sent.filter(t=>['match','leave'].includes(t)),['match'])
  // Ignore the second reminder. Matching must proceed without an extra click.
  await click(b,'經典暗棋')
  await click(b,'快速配對')
  for(const p of [a,b]){
    await button(p,'開始擲骰').waitFor()
    assert.equal(await p.locator('.wait.searching').count(),0)
  }
  await Promise.all([a.close(),b.close()])
  console.log('✔ 快配顯示全站與分流統計，每分鐘提醒，回覆或略過皆保持排隊，可立即配對擲骰')
}

async function friends() {
  const a = await open({options:{viewport:{width:568,height:320}}})
  const sent = []
  a.on('websocket',s=>s.on('framesent',({payload})=>sent.push(JSON.parse(payload).type)))
  await quickMatch(a,'經典暗棋')
  await shot(a,'matching')
  await a.locator('.wait.searching time').filter({hasText:/已等候 00:0[1-9]/}).waitFor()
  const queue = await a.evaluate(()=>sessionStorage.getItem('mist-banqi.room.v1'))
  await a.reload()
  await a.locator('.wait.searching').waitFor()
  assert.equal(await a.evaluate(()=>sessionStorage.getItem('mist-banqi.room.v1')),queue)
  assert.doesNotMatch(await a.locator('.wait.searching').innerText(),/已等候 00:00/)
  await a.setViewportSize({width:427,height:240})
  for (const name of ['改邀好友','先和電腦下','取消配對']) await button(a,name).click({trial:true})
  assert.ok(await modal(a).evaluate(d=>d.scrollHeight<=d.clientHeight+1),'小畫面快配操作無須捲動')
  await click(a,'改邀好友')
  const code = await a.locator('.code').innerText()
  assert.doesNotMatch(await modal(a).innerText(),/下次提醒|快配中/)
  assert.ok(await modal(a).evaluate(d=>d.scrollHeight<=d.clientHeight+1),'小畫面邀請連結無須捲動')
  assert.deepEqual(sent.filter(t=>['match','leave','create'].includes(t)),['match','leave','create'])
  await click(a,'複製邀請連結')
  const url = await clipboard(a)
  assert.equal(url, root+'?room='+code)
  await a.setViewportSize({width:568,height:320})
  const b = await open({url})
  await enter(b)
  await click(b,'加入房間')
  for(const p of [a,b]){
    await button(p,'開始擲骰').waitFor()
    assert.equal(await p.locator('.table').getAttribute('data-variant'),'classic')
  }
  await reset(a,true)
  await versionCheck(a,true)
  await Promise.all([a.close(),b.close()])
  console.log('✔ 快配先離隊才轉私房，邀請連結與局種正確，線上還原保留電腦對手')
}

async function solo() {
  const p = await open()
  await versionCheck(p,false)
  await reset(p,false)
  await quickMatch(p,'經典暗棋')
  await click(p,'先和電腦下')
  await button(p,'開始擲骰').waitFor()
  assert.equal(await p.evaluate(()=>sessionStorage.getItem('mist-banqi.room.v1')),null)
  await waitForSave(p,s=>s.current.match.game.variant==='classic')
  await versionCheck(p,true)
  await p.evaluate(()=>{
    const random=crypto.getRandomValues.bind(crypto)
    const dice=[5,5,0,0]
    crypto.getRandomValues=a=>{
      if(a instanceof Uint8Array && a.length===1 && dice.length){a[0]=dice.shift();return a}
      return random(a)
    }
  })
  await click(p,'開始擲骰')
  await p.locator('main .square[aria-disabled=false]').first().click()
  const before = await waitForSave(p,s=>s.current.match.game.history.length===2)
  await quickMatch(p,'奪印之戰')
  assert.match(await p.locator('.wait').innerText(),/接續未完的經典暗棋/)
  await click(p,'先和電腦下')
  await p.locator('main .square[aria-disabled=false]').first().waitFor()
  assert.deepEqual(await readSave(p),before)
  await p.close()
  console.log('✔ 版本資訊可複製、還原預覽可取消；快配轉電腦會保留未完成的單機局')
}

const server = spawn(process.execPath,['server/index.ts'],{env:{...process.env,PORT:port},stdio:['ignore','pipe','inherit']})
try {
  await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('無法啟動裁判')})])
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)})
  await orientation()
  await queueReminders()
  await friends()
  await solo()
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  server.kill()
}
