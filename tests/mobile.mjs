// Exercise the production build on loopback, using a fresh profile for each player.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { button } from './navigation.mjs'
import { readSave, waitForSave } from './progress.mjs'

const port = process.env.TEST_PORT || 3527
const root = 'http://127.0.0.1:' + port
const desktop = [1366,768]
const portrait = [390,844]
const compact = [320,568]
// Width, height and required minimum cell side in CSS pixels, with no safe area.
const landscapes = [[568,320,44],[667,375,55],[740,360,60],[844,390,72],[915,412,78]]
const square = (page,at) => page.locator('main .square[data-at="' + at + '"]')
const myTurn = page => page.locator('main .square[data-at="0"][aria-disabled="false"]').waitFor()
const errors = []
let browser

async function openPage([width,height],mobile,fullscreen = true) {
  const page = await browser.newPage({
    viewport:{width,height},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:mobile ? 2 : 1,locale:'zh-TW',
  })
  page.setDefaultTimeout(10000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{ if (m.type() === 'error') errors.push(m.text()) })
  if (!fullscreen) await page.addInitScript(()=>{
    for (const key of ['fullscreenEnabled','webkitFullscreenEnabled']) Object.defineProperty(document,key,{value:false})
    for (const key of ['requestFullscreen','webkitRequestFullscreen']) Object.defineProperty(Element.prototype,key,{value:undefined})
  })
  await page.goto(root)
  await page.locator('.cover').waitFor()
  return page
}

async function resize(page,[width,height]) {
  await page.setViewportSize({width,height})
  await page.evaluate(async()=>{
    await document.fonts.ready
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
  })
}

async function shot(page,name) {
  if (process.env.SHOTS) await page.screenshot({path:process.env.SHOTS + '/mobile-' + name + '.png',animations:'disabled'})
}

async function reachable(control) {
  await control.waitFor()
  assert.ok(await control.evaluate(el=>{
    const r = el.getBoundingClientRect()
    return !el.disabled && r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight &&
      el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
  }),String(control) + ' 應可直接操作')
}

async function inspectCover(page,resume) {
  const cover = page.locator('.cover')
  await cover.waitFor()
  assert.equal(await button(cover,'繼續對局').count(),resume ? 1 : 0)
  for (const size of [landscapes[0],compact,portrait]) {
    await resize(page,size)
    await shot(page,(resume ? 'continue-' : 'cover-') + size[0])
    const title = await cover.locator('.cover-title').boundingBox()
    if (title.x < 0 || title.y < 0 || title.x + title.width > size[0] || title.y + title.height > size[1]) {
      errors.push(size.slice(0,2).join('×') + (resume ? ' 有存檔' : ' 首次') + '封面標題超出畫面 ' + JSON.stringify(title))
    }
    const controls = cover.getByRole('button')
    assert.equal(await controls.count(),resume ? 6 : 5)
    for (const control of await controls.all()) await reachable(control)
  }
}

async function resumeFromCover(page,saved) {
  const pieces = () => page.locator('main .square').evaluateAll(cells=>cells.map(cell=>{
    const token = cell.querySelector('.token')
    return token ? token.className + token.textContent : null
  }))
  const before = await pieces()
  await button(page,'更多').tap()
  await button(page.getByRole('dialog'),'回到封面').tap()
  await inspectCover(page,true)
  await button(page,'電腦對戰').tap()
  const restart = page.getByRole('dialog',{name:'重新開局'})
  await button(restart,'取消').tap()
  await restart.waitFor({state:'hidden'})
  assert.deepEqual(await readSave(page),saved)
  await button(page,'繼續對局').tap()
  await myTurn(page)
  assert.deepEqual(await pieces(),before)
  assert.deepEqual(await readSave(page),saved)
  console.log('✔ 兩手後返回封面、取消重開、繼續對局，盤面與完整存檔不變')
}

// Playwright normally scrolls a target into view before tapping it. Measure and
// hit-test the actual viewport first, without scrolling or changing the game.
async function inspect(page,size,label) {
  const [width,height,minimum = 0] = size
  await resize(page,size)
  const name = label + '-' + width + 'x' + height
  const {failures,side} = await page.evaluate(({width,height,minimum})=>{
    const failures = []
    const board = document.querySelector('main .grid').getBoundingClientRect()
    const cells = [...document.querySelectorAll('main .square')]
    if (document.documentElement.scrollWidth > width || innerWidth > width) failures.push('頁面水平溢出')
    if (cells.length !== 32) failures.push('棋格數量 ' + cells.length)
    let side = Infinity
    for (const [i,cell] of cells.entries()) {
      const r = cell.getBoundingClientRect()
      const at = 'ABCDEFGH'[i%8] + (1+Math.floor(i/8))
      side = Math.min(side,r.width,r.height)
      if (+cell.dataset.at !== i || !cell.ariaLabel.startsWith(at + ' ') ||
        Math.abs(r.x - (board.x + i%8 * board.width/8)) > 1 ||
        Math.abs(r.y - (board.y + Math.floor(i/8)*board.height/4)) > 1) failures.push(at + ' 格位錯誤')
      if (r.left < 0 || r.top < 0 || r.right > width || r.bottom > height) failures.push(at + ' 超出畫面')
      if (cell.disabled || cell.ariaDisabled !== 'false' || cell.closest('[inert]')) failures.push(at + ' 無法操作')
      for (const [x,y] of [[.5,.5],[.1,.1],[.9,.1],[.1,.9],[.9,.9]]) {
        const hit = document.elementFromPoint(r.x + r.width*x,r.y + r.height*y)
        if (!cell.contains(hit)) {
          failures.push(at + ' 被 ' + (hit?.className || hit?.tagName || '視窗邊界') + ' 遮住')
          break
        }
      }
    }
    if (side + .05 < minimum) failures.push('單格 ' + side + 'px，至少應為 ' + minimum + 'px')
    const controls = 'button:not(.square),.player,.scores,.turn,.prompt,.clock,.network'
    for (const el of document.querySelectorAll(controls)) {
      if (!el.checkVisibility({visibilityProperty:true,opacityProperty:true})) continue
      const r = el.getBoundingClientRect()
      if (Math.min(r.right,board.right) - Math.max(r.left,board.left) > .5 &&
          Math.min(r.bottom,board.bottom) - Math.max(r.top,board.top) > .5) {
        failures.push((el.ariaLabel || el.innerText || el.className) + ' 與棋格重疊')
      }
      if (el.matches('.spell,.scores,.seal-routes button,.rival-skills button,.phone-tools button,.chat-control') &&
          !el.contains(document.elementFromPoint(r.x + r.width/2,r.y + r.height/2))) {
        failures.push((el.ariaLabel || el.innerText) + ' 無法直接操作')
      }
    }
    return {failures,side}
  },{width,height,minimum})
  await shot(page,name)
  assert.deepEqual(failures,[],name + ' ' + failures.join('、'))
  console.log('✔ ' + name + ' 單格 ' + side.toFixed(2) + 'px，32 格均可操作')
}

async function fullscreenToggle(page,supported) {
  const enter = button(page,'全螢幕')
  assert.equal(await page.evaluate(()=>!!document.fullscreenElement),false)
  if (!supported) {
    assert.equal(await enter.count(),0)
    return
  }
  await reachable(enter)
  await enter.tap()
  await page.waitForFunction(()=>!!document.fullscreenElement)
  await button(page,'退出全螢幕').tap()
  await page.waitForFunction(()=>!document.fullscreenElement)
  await enter.waitFor()
}

async function fullscreenDenied(page) {
  // A browser may expose the API but refuse a particular request.
  await page.evaluate(()=>{
    document.documentElement.requestFullscreen = async()=>{ throw new DOMException('denied','NotAllowedError') }
  })
  try {
    await button(page,'全螢幕').tap()
    await page.getByText(/瀏覽器未允許全螢幕/).waitFor()
    assert.equal(await page.evaluate(()=>!!document.fullscreenElement),false)
  } finally {
    await page.evaluate(()=>{delete document.documentElement.requestFullscreen})
  }
}

async function rollFirst(page,mobile) {
  // Control only the four solo dice, leaving the deck and CPU decisions random.
  await page.evaluate(()=>{
    const random = crypto.getRandomValues.bind(crypto)
    const bytes = [5,5,0,0]
    crypto.getRandomValues = array=>{
      if (array instanceof Uint8Array && array.length === 1) {
        array[0] = bytes.shift()
        if (!bytes.length) crypto.getRandomValues = random
        return array
      }
      return random(array)
    }
  })
  const roll = button(page,'開始擲骰')
  await reachable(roll)
  if (mobile) await roll.tap()
  else await roll.click()
  await myTurn(page)
}

async function solo(variant,mobile) {
  const seals = variant === 'seals'
  const page = await openPage(mobile ? portrait : desktop,mobile,!mobile || seals)
  const main = page.locator('main')
  const play = button(page.locator('.cover'),'電腦對戰')
  if (mobile) {
    if (seals) await inspectCover(page,false)
    await play.tap()
    await button(page,'繼續直向遊玩').tap()
    await button(page,'繼續直向遊玩').waitFor({state:'hidden'})
    await reachable(button(page,'更多'))
    await fullscreenToggle(page,seals)
  } else await play.click()
  await button(page,'開始擲骰').waitFor()
  if (!seals) {
    const classic = button(main.locator('.variant-picker'),'經典暗棋')
    if (mobile) await classic.tap()
    else await classic.click()
  }
  const initial = await waitForSave(page,s=>s.current.match.game.variant === variant)
  assert.equal(initial.current.opening,true)
  assert.deepEqual(initial.current.dice.rolls,[null,null])
  if (mobile) {
    await resize(page,landscapes[0])
    await shot(page,variant + '-opening')
  }
  await rollFirst(page,mobile)
  assert.equal(await main.locator('.spell:visible').count(),seals ? 3 : 0)
  assert.equal(await main.locator('.seal-routes button:visible').count(),seals ? 2 : 0)
  if (!mobile) {
    await inspect(page,desktop,variant)
    await page.close()
    return
  }
  await square(page,0).tap()
  const played = await waitForSave(page,s=>s.current.match.game.history.length === 2)
  assert.deepEqual(played.current.match.game.history[0].action,{type:'flip',at:0})
  await myTurn(page)
  await square(page,0).tap()
  if (seals) await button(main,'B2 → E3').tap()
  for (const size of [...landscapes.slice(0,4),portrait,compact,landscapes[4]]) {
    await inspect(page,size,variant)
    assert.equal(await button(page,'繼續直向遊玩').isVisible(),false)
    assert.equal(await square(page,0).getAttribute('aria-pressed'),'true')
    if (seals) {
      assert.equal(await main.locator('.route-current').getAttribute('data-at'),'9')
      assert.equal(await main.locator('.route-next').getAttribute('data-at'),'20')
    }
    await reachable(button(page,'更多'))
  }
  await fullscreenToggle(page,seals)
  if (seals) await fullscreenDenied(page)
  assert.deepEqual((await readSave(page)).current,played.current)
  await button(page,'更多').tap()
  await button(page,'棋譜').tap()
  await page.locator('dialog .mini').waitFor()
  await button(page,'關閉').tap()
  await resumeFromCover(page,played)
  await page.close()
}

async function online() {
  const pages = await Promise.all(landscapes.slice(0,2).map(size=>openPage(size,true)))
  await Promise.all(pages.map(async page=>{
    await button(page.locator('.cover'),'線上對戰').tap()
    await button(page,'快速配對').tap()
    await page.locator('.network').waitFor()
  }))
  for (let roll = '開始擲骰'; ; roll = '重新擲骰') {
    await Promise.all(pages.map(page=>button(page,roll).tap()))
    await Promise.all(pages.map(page=>button(page,roll).waitFor({state:'hidden'})))
    await Promise.all(pages.map(page=>button(page,'重新擲骰').or(page.locator('.network .clock')).waitFor()))
    if (!await button(pages[0],'重新擲骰').isVisible()) break
  }
  const [first,second] = await square(pages[0],0).getAttribute('aria-disabled') === 'false' ? pages : pages.toReversed()
  await myTurn(first)
  for (const size of [...landscapes,portrait,compact]) {
    if (size === portrait) {
      await resize(first,size)
      await button(first,'繼續直向遊玩').tap()
    }
    await inspect(first,size,'online')
    await reachable(button(first,'聊天'))
    await first.locator('.network .clock').waitFor()
  }
  await button(first,'聊天').tap()
  await first.getByRole('dialog',{name:'與對手聊天'}).waitFor()
  await button(first,'關閉聊天').tap()
  await square(first,31).tap()
  await myTurn(second)
  await second.locator('main .open[data-at="31"]').waitFor()
  await Promise.all(pages.map(page=>page.close()))
}

const server = spawn(process.execPath,['server/index.ts'],{env:{...process.env,PORT:port},stdio:['ignore','pipe','inherit']})
try {
  await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('伺服器啟動失敗')})])
  const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
  browser = await chromium.launch({executablePath})
  for (const variant of ['seals','classic']) {
    await solo(variant,true)
    await solo(variant,false)
  }
  await online()
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  server.kill()
}
