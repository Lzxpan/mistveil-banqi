// Run against a production build. ENGINE=webkit uses Playwright's WebKit binary.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium, webkit, devices } from 'playwright-core'
import { fixture } from './touch-fixture.mjs'

const engine = process.env.ENGINE || 'chromium'
assert.ok(['chromium','webkit'].includes(engine))
const port = process.env.TEST_PORT || '3568'
const server = spawn(process.execPath,['server/index.ts'],{env:{...process.env,PORT:port},stdio:['ignore','pipe','inherit']})
let browser
try {
  await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('server failed')})])
  const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
  browser = engine==='webkit' ? await webkit.launch({executablePath:webkit.executablePath()}) : await chromium.launch({executablePath})
  const page = await browser.newPage({viewport:{width:844,height:390},deviceScaleFactor:3,isMobile:true,hasTouch:true,
    userAgent:devices[engine==='webkit'?'iPhone 13':'Pixel 5'].userAgent,locale:'zh-TW'})
  const errors = []
  page.on('pageerror',e=>errors.push(e.message))
  const game = fixture()
  await page.addInitScript(game=>{
    sessionStorage.setItem('mist-entered','1')
    sessionStorage.setItem('mist-practice-v2',JSON.stringify(game))
    localStorage.setItem('mist-preferences',JSON.stringify({quality:'low',autoFullscreen:false,dialogue:false,motion:true}))
  },game)
  await page.goto('http://127.0.0.1:'+port)
  const rook = page.locator('main .square[data-at="1"]')
  await rook.waitFor()
  await page.evaluate(()=>document.fonts.ready)
  const selected = async expected=>assert.equal(await rook.getAttribute('aria-pressed'), String(expected))
  // No native click is needed on touch release. Simulate a delayed/suppressed click.
  await page.evaluate(()=>document.addEventListener('click',e=>e.stopImmediatePropagation(),{capture:true,once:true}))
  await rook.tap()
  await selected(true)
  await rook.tap()
  await selected(false)
  const box = await rook.boundingBox()
  const x = box.x + box.width / 2, y = box.y + box.height / 2
  const touch = (type,offset=0,id=10)=>rook.dispatchEvent(type,{
    pointerType:'touch',pointerId:id,isPrimary:id===10,button:0,clientX:x+offset,clientY:y,bubbles:true})
  const compatClick = ()=>rook.dispatchEvent('click',{detail:1,clientX:x,clientY:y})
  for (const kind of ['cancel','drag','second','outside']) {
    await touch('pointerdown')
    await selected(false)
    assert.equal(await rook.getAttribute('data-press'),'true')
    if (kind==='cancel') await touch('pointercancel')
    if (kind==='drag') await touch('pointermove',box.width)
    if (kind==='second') { await touch('pointerdown',1,11); await touch('pointerup',1,11) }
    await touch('pointerup',kind==='outside'?box.width:0)
    await compatClick()
    await selected(false)
    assert.equal(await rook.getAttribute('data-press'),null)
  }
  await touch('pointerdown')
  await touch('pointerup',2)
  await selected(true)
  await compatClick()
  await selected(true)
  // A later assistive click may not have a corresponding pointerdown.
  await page.waitForTimeout(850)
  await compatClick()
  await selected(false)
  await rook.tap()
  await selected(true)
  await rook.focus()
  await page.keyboard.press('Space')
  await selected(false)
  await page.keyboard.press('ArrowLeft')
  assert.equal(await page.evaluate(()=>document.activeElement.dataset.at),'0')
  await rook.click()
  await selected(true)
  await rook.evaluate(el=>el.click())
  await selected(false)
  // Chromium's browser-level input stream includes hit testing and implicit
  // pointer capture, in addition to the event-level cases above.
  if (engine === 'chromium') {
    const cd = await page.context().newCDPSession(page)
    const send = (type,...coords)=>cd.send('Input.dispatchTouchEvent',{type,
      touchPoints:coords.map((x,id)=>({x,y,id}))})
    await send('touchStart',x)
    await send('touchMove',x+box.width)
    await send('touchEnd')
    await selected(false)
    await send('touchStart',x)
    await send('touchStart',x,x+box.width)
    await send('touchEnd')
    await selected(false)
    await send('touchStart',x)
    await send('touchCancel')
    await selected(false)
    await cd.detach()
  }
  await rook.tap()
  await selected(true)

  // Persistent stationary stones should not acquire new travel variables on a capture.
  await page.evaluate(()=>{
    window.writes = 0
    const observer = new MutationObserver(list=>window.writes+=list.length)
    for (const stone of document.querySelectorAll('main .square:not(.latest):not(.chosen):not(.available) .stone')) {
      observer.observe(stone,{attributes:true,attributeFilter:['style']})
    }
  })
  await page.locator('main .square[data-at="9"]').tap()
  const ply = game.match.game.history.length
  await page.waitForFunction(n=>JSON.parse(sessionStorage.getItem('mist-practice-v2')).match.game.history.length > n,ply)
  const first = await page.evaluate(n=>JSON.parse(sessionStorage.getItem('mist-practice-v2')).match.game.history[n],ply)
  assert.deepEqual(first.action,{type:'move',from:1,to:9})
  assert.equal(first.claimed,9)
  assert.equal(await page.evaluate(()=>window.writes),0)
  assert.equal(await rook.evaluate(el=>getComputedStyle(el).transitionProperty),'none')
  assert.deepEqual(errors,[])
  console.log(engine, 'touch release, drag/cancel, second finger, click deduplication, keyboard, capture and style invalidation passed')
} finally {
  await browser?.close()
  server.kill()
}
