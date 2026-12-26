// Exercise the production build on loopback, using a fresh profile for each player.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium, devices } from 'playwright-core'
import { button, reloadBoard, turnLandscape } from './navigation.mjs'
import { readSave, waitForSave } from './progress.mjs'

const port = process.env.TEST_PORT || 3527
const root = 'http://127.0.0.1:' + port
const desktop = [1366,768]
const tablet = [1024,768]
const portrait = [390,844]
const compact = [320,568]
// CSS viewports. 640×360 under DPR 2 and 3 represents 720p and 1080p.
const landscapes = [[568,320],[640,360],[667,375],[740,360],[844,390],[915,412],[960,540]]
const square = (page,at) => page.locator('main .square[data-at="' + at + '"]')
const myTurn = page => page.locator('main .square[data-at="0"][aria-disabled="false"]').waitFor()
const errors = []
let browser

async function openPage([width,height],{mobile = false,fullscreen = true,dpr = 2,touch = mobile,nickname}) {
  const page = await browser.newPage({
    viewport:{width,height},isMobile:mobile,hasTouch:touch,deviceScaleFactor:touch ? dpr : 1,locale:'zh-TW',
    userAgent: mobile ? devices['Pixel 5'].userAgent : touch ? devices['iPad Pro 11'].userAgent : undefined,
  })
  page.setDefaultTimeout(10000)
  page.on('dialog',d=>d.type()==='confirm' && d.message().includes('聊天規範')?d.accept():d.dismiss())
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{ if (m.type() === 'error') errors.push(m.text()) })
  if (!fullscreen) await page.addInitScript(()=>{
    for (const key of ['fullscreenEnabled','webkitFullscreenEnabled']) Object.defineProperty(document,key,{value:false})
    for (const key of ['requestFullscreen','webkitRequestFullscreen']) Object.defineProperty(Element.prototype,key,{value:undefined})
  })
  await page.addInitScript(name=>{
    localStorage.setItem('mist-profile-ready','1')
    if (name) localStorage.setItem('mist-nickname',JSON.stringify(name))
  },nickname)
  await page.goto(root)
  await page.locator('.cover').waitFor({state:'attached'})
  assert.equal(await page.evaluate(()=>!!document.fullscreenElement),false,'進站時等待使用者點擊')
  return page
}

async function resize(page,[width,height]) {
  const current = page.viewportSize()
  if (current.width !== width || current.height !== height) await page.setViewportSize({width,height})
  await page.evaluate(async()=>{
    await document.fonts.ready
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
  })
}

async function shot(page,name) {
  if (process.env.SHOTS) await page.screenshot({path:process.env.SHOTS + '/mobile-' + name + '.png'})
}

async function reachable(control) {
  await control.waitFor()
  assert.ok(await control.evaluate(el=>{
    const r = el.getBoundingClientRect()
    return !el.disabled && r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight &&
      el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
  }),String(control) + ' 應可直接操作')
}

async function rotateBack(page,size,online = false) {
  await resize(page,size)
  const gate = page.getByRole('dialog',{name:/請將(手機|平板)橫放/})
  await gate.waitFor()
  assert.match(await gate.innerText(),/解除螢幕旋轉鎖定/)
  if (online) assert.match(await gate.innerText(),/計時/)
  assert.equal(await button(page,'繼續直向遊玩').count(),0)
  await page.touchscreen.tap(size[0]/2,size[1]/2)
  await page.keyboard.press('Escape')
  assert.ok(await gate.isVisible(),'點擊、Esc 均不能略過直向提示')
  assert.ok(await gate.evaluate(el=>el.matches(':modal') &&
    el.contains(document.elementFromPoint(innerWidth/2,innerHeight/2))),'直向提示必須阻止背景誤觸')
  await shot(page,'rotate-'+size[0])
  await turnLandscape(page)
}

async function inspectCover(page,resume) {
  const cover = page.locator('.cover')
  await cover.waitFor()
  assert.equal(await button(cover,'繼續對局').count(),resume ? 1 : 0)
  for (const size of [[427,240],landscapes[0],[844,390]]) {
    await resize(page,size)
    await shot(page,(resume ? 'continue-' : 'cover-') + size[0])
    const rating = page.locator('.tw-rating')
    assert.match(await rating.innerText(), /避免沉迷。\s*不得利用本遊戲賭博或從事違法行為。/)
    assert.ok(await rating.getByAltText('輔導十五歲級').evaluate(img =>
      img.naturalWidth > 0 && img.width >= 45 && img.height >= 45))
    const box = await rating.boundingBox()
    assert.ok(box.x >= 0 && box.y >= 0 && box.x+box.width <= size[0] && box.y+box.height <= size[1])
    assert.ok(box.y+box.height <= (await cover.locator('.cover-tools').boundingBox()).y)
    const title = await cover.locator('.cover-title').boundingBox()
    if (title.x < 0 || title.y < 0 || title.x + title.width > size[0] || title.y + title.height > size[1]) {
      errors.push(size.slice(0,2).join('×') + (resume ? ' 有存檔' : ' 首次') + '封面標題超出畫面 ' + JSON.stringify(title))
    }
    const controls = cover.getByRole('button')
    assert.equal(await controls.count(),resume ? 8 : 7)
    await reachable(button(cover,'加到桌面'))
    await reachable(button(cover,'造型與角色'))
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
  assert.equal(await page.locator('.tw-rating').count(),0)
  assert.deepEqual(await pieces(),before)
  assert.equal(await page.evaluate(()=>!!document.fullscreenElement),false,'主動離開全螢幕後不可再自動進入')
  assert.deepEqual(await readSave(page),saved)
  console.log('✔ 兩手後返回封面、取消重開、繼續對局，盤面與完整存檔不變')
}

// Playwright normally scrolls a target into view before tapping it. Measure and
// hit-test the actual viewport first, without scrolling or changing the game.
async function inspect(page,size,label,insets = [0,0,0,0]) {
  const [width,height] = size
  const [left,right,top,bottom] = insets
  const w = width-left-right, h = height-top-bottom
  // Scale the available grid, excluding the minimum rail widths and the
  // 16 px rim. A 1366 × 768 desktop should have 129.84 px squares.
  const rails = 64 + (h < 360 ? 88 : 64)
  const expected = .85 * Math.min((w-rails-16)/8,(h-16)/4)
  await resize(page,size)
  const name = label + '-' + width + 'x' + height
  const {failures,side} = await page.evaluate(({width,height,expected,left,right,top,bottom})=>{
    const failures = []
    const board = document.querySelector('main .grid').getBoundingClientRect()
    const cells = [...document.querySelectorAll('main .square')]
    const wood = document.querySelector('main .wood').getBoundingClientRect()
    const middle = (left+width-right)/2
    if (wood.left < left-.5 || wood.top < top-.5 ||
        wood.right > width-right+.5 || wood.bottom > height-bottom+.5) failures.push('棋盤超出安全區')
    if (Math.abs(wood.top-top) > .5 || Math.abs((wood.left+wood.right)/2-middle) > .5)
      failures.push('棋盤應置中並貼齊安全區上緣')
    if (document.querySelector('.app > header')?.checkVisibility()) failures.push('對局仍顯示頂欄')
    if (document.querySelectorAll('.loss-tray > .losses').length !== 2) failures.push('應有雙方損子區')
    for (const self of [false,true]) {
      const side = self ? '.self' : ':not(.self)'
      const player = document.querySelector((self ? '.bottom' : '.top') + ' .player' + side)
      const r = player?.getBoundingClientRect()
      if (!r?.width || (self ? r.left < wood.right-.5 : r.right > wood.left+.5)) failures.push('名牌位置錯誤')
      const losses = document.querySelector('.loss-tray > .losses' + side)
      const tray = losses?.getBoundingClientRect()
      if (!losses?.checkVisibility() || !tray.width || !tray.height || tray.top < wood.bottom-.5 ||
          tray.bottom > height-bottom+.5 || tray.left < left-.5 || tray.right > width-right+.5 ||
          (self ? tray.left < middle-.5 : tray.right > middle+.5))
        failures.push((self ? '我方' : '對手') + '損子區位置錯誤')
      const slots = [...losses.querySelectorAll('.lost-stone')]
      if (losses.querySelector('.lost-slots span:empty')) failures.push('不可保留空棋槽')
      if (slots.some(el=>{
        const r = el.getBoundingClientRect()
        const ratio = parseFloat(getComputedStyle(el).fontSize)/el.offsetWidth
        return ratio < .45 || ratio > .55 || r.left < tray.left-.5 || r.right > tray.right+.5 ||
          r.top < tray.top-.5 || r.bottom > tray.bottom+.5
      })) failures.push('損子字超出內圈或損子溢出')
    }
    const timer = document.querySelector('.loss-tray .turn-limit')
    if (!document.querySelector('.network') && timer) failures.push('單機局不應倒數')
    if (document.querySelector('.network')) {
      const t = timer?.getBoundingClientRect()
      if (!t?.width || Math.abs(t.left + t.width/2 - middle) > 1 || t.top < wood.bottom-.5 ||
          t.bottom > height-bottom+.5) failures.push('行棋倒數應在下方正中央')
      if (document.querySelector('.level,.difficulty-picker')) failures.push('線上對戰顯示難度')
    } else if (!document.querySelector('.player .level')?.checkVisibility()) failures.push('難度未常駐')
    if (!document.querySelector('.player.self.active .turn')?.innerText.includes('你的回合')) failures.push('回合提示不明確')
    if (document.documentElement.scrollWidth > width || innerWidth > width) failures.push('頁面水平溢出')
    if (cells.length !== 32) failures.push('棋格數量 ' + cells.length)
    let side = Infinity
    for (const [i,cell] of cells.entries()) {
      const r = cell.getBoundingClientRect()
      const at = 'ABCDEFGH'[i%8] + (1+Math.floor(i/8))
      side = Math.min(side,r.width,r.height)
      if (Math.abs(r.width-expected) > .05 || Math.abs(r.height-expected) > .05)
        failures.push(at + ' 單格 ' + r.width + '×' + r.height + 'px，應為 ' + expected.toFixed(2) + 'px')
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
    const controls = 'button:not(.square),.player,.scores,.scores .jewel,.current-seal strong,.turn,.prompt,.clock,.network'
    for (const el of document.querySelectorAll(controls)) {
      if (!el.checkVisibility({visibilityProperty:true,opacityProperty:true}) || el.closest('.float-note')) continue
      const r = el.getBoundingClientRect()
      // Shallow viewports may scroll each rail independently. The entire
      // chessboard must still be reachable without any scrolling.
      const short = height-top-bottom < 320
      const clipped = r.top < top-.5 || r.bottom > height-bottom+.5
      if (r.width && (r.left < left-.5 || r.right > width-right+.5 || (!short && clipped)))
        failures.push((el.ariaLabel || el.className) + ' 超出安全區')
      if (Math.min(r.right,board.right) - Math.max(r.left,board.left) > .5 &&
          Math.min(r.bottom,board.bottom) - Math.max(r.top,board.top) > .5) {
        failures.push((el.ariaLabel || el.innerText || el.className) + ' 與棋格重疊')
      }
      if (!short && el.matches('.spell,.scores,.seal-routes button,.rival-skills button,.rail-tools button,.level') &&
          !el.contains(document.elementFromPoint(r.x + r.width/2,r.y + r.height/2))) {
        failures.push((el.ariaLabel || el.innerText) + ' 無法直接操作')
      }
    }
    return {failures,side}
  },{width,height,expected,left,right,top,bottom})
  await shot(page,name)
  assert.deepEqual(failures,[],name + ' ' + failures.join('、'))
  console.log('✔ ' + name + ' 單格 ' + side.toFixed(2) + 'px，32 格均可操作')
}

async function cutouts(page) {
  const main = page.locator('main.match')
  for (const notch of [[47,0,0,21],[0,47,0,21],[0,0,12,21]]) {
    await main.evaluate((el,values)=>{
      const names = ['--sl','--sr','--st','--sb']
      names.forEach((name,i)=>el.style.setProperty(name,values[i]+'px'))
    },notch)
    await inspect(page,[844,390],notch[0] ? 'left-cutout' : notch[1] ? 'right-cutout' : 'top-cutout',notch)
  }
  await main.evaluate(el=>{
    for (const name of ['--sl','--sr','--st','--sb']) el.style.removeProperty(name)
  })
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

async function autoFullscreen() {
  // 720p layouts at high device pixel ratios.
  for (const [optOut,size,dpr] of [[true,[512,288],2.5],[false,[427,240],3]]) {
    const page = await openPage([640,360],{mobile:true,dpr})
    if (optOut) {
      await button(page,'對局設定').tap()
      const toggle = page.getByRole('switch',{name:'手機自動全螢幕'})
      assert.equal(await toggle.getAttribute('aria-checked'),'true')
      await toggle.tap()
      await button(page,'關閉').tap()
      await page.reload()
      await button(page,'對局設定').tap()
      assert.equal(await toggle.getAttribute('aria-checked'),'false')
      await button(page,'關閉').tap()
    }
    await page.evaluate(()=>{
      window.fullscreenAttempts = 0
      document.documentElement.requestFullscreen = async()=>{
        window.fullscreenAttempts++
        throw new DOMException('denied','NotAllowedError')
      }
    })
    await button(page,'電腦對戰').tap()
    await resize(page,size)
    await chooseLevel(page,true)
    await rollFirst(page,true)
    await inspect(page,size,'compact')
    await square(page,0).tap()
    await resize(page,[640,360])
    await waitForSave(page,s=>s.current.match.game.history.length > 0)
    assert.equal(await page.evaluate(()=>window.fullscreenAttempts),optOut ? 0 : 1)
    assert.equal(await page.evaluate(()=>!!document.fullscreenElement),false)
    await reachable(button(page,'全螢幕'))
    await page.close()
  }
  console.log('✔ 自動全螢幕偏好重整保留，拒絕後不重試且可正常行棋')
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

async function chooseLevel(page,mobile) {
  const picker = page.locator('main .difficulty-picker')
  const options = picker.getByRole('button')
  await picker.waitFor()
  await reachable(button(page.locator('main'),'造型與角色'))
  assert.equal(await options.count(),4)
  const selected = picker.locator('[aria-pressed=true]')
  await selected.filter({hasText:'中階'}).waitFor()
  for (const name of ['宗師','高階','中階','初階']) {
    const option = button(picker,name)
    await reachable(option)
    if (mobile) await option.tap()
    else await option.click()
    await selected.filter({hasText:name}).waitFor()
    assert.equal(await picker.locator('[aria-pressed=false]').count(),3)
  }
  await waitForSave(page,s=>s.current.level === 'easy' && s.current.opening && !s.current.dice.rolls[0])
}

async function solo(variant,mobile) {
  const seals = variant === 'seals'
  const page = await openPage(mobile ? portrait : desktop,{mobile,fullscreen:!mobile || seals,dpr:seals ? 3 : 2})
  const main = page.locator('main')
  const play = button(page.locator('.cover'),'電腦對戰')
  if (mobile) {
    await rotateBack(page,portrait)
    if (seals) await inspectCover(page,false)
    await play.tap()
    await reachable(button(page,'更多'))
    if (seals) {
      await page.waitForFunction(()=>!!document.fullscreenElement)
      await button(page,'退出全螢幕').tap()
      await page.waitForFunction(()=>!document.fullscreenElement)
    }
  } else {
    await play.click()
    assert.equal(await page.evaluate(()=>!!document.fullscreenElement),false,'桌面不自動全螢幕')
  }
  await button(page,'開始擲骰').waitFor()
  if (!seals) {
    const classic = button(main.locator('.variant-picker'),'經典暗棋')
    if (mobile) await classic.tap()
    else await classic.click()
  }
  const initial = await waitForSave(page,s=>s.current.match.game.variant === variant)
  assert.equal(initial.current.opening,true)
  assert.deepEqual(initial.current.dice.rolls,[null,null])
  assert.equal(await main.locator('.sealed,.current-seal').count(),0,'擲骰期間不應提前標示亮格')
  if (mobile) await resize(page,landscapes[0])
  await chooseLevel(page,mobile)
  await shot(page,variant + '-opening-' + (mobile ? 'phone' : 'desktop'))
  const opening = await main.locator('.grid').boundingBox()
  await rollFirst(page,mobile)
  assert.deepEqual(await main.locator('.grid').boundingBox(),opening,'擲骰結束時棋盤不應跳動')
  assert.equal(await main.locator('.difficulty-picker').count(),0)
  await main.locator('.player .level').filter({hasText:'初階'}).waitFor()
  assert.equal(await main.locator('.spell:visible').count(),seals ? 3 : 0)
  assert.equal(await main.locator('.current-seal strong:visible').count(),seals ? 1 : 0)
  assert.equal(await main.locator('.sealed').count(),seals ? 1 : 0)
  assert.equal(await main.locator('.scores .jewel').count(),seals ? 10 : 0)
  assert.equal(await main.locator('.open-atelier,.seal-routes button,.route-next').count(),0)
  if (!mobile) {
    for (const size of [desktop,[1920,1080],[1600,600]]) {
      await inspect(page,size,variant)
      await reachable(button(page,'更多'))
      assert.equal(await button(page,'全螢幕').count(),0)
    }
    await button(page,'更多').click()
    await reachable(button(page.getByRole('dialog'),'造型與角色'))
    await reachable(button(page.getByRole('dialog'),'對局設定'))
    await page.close()
    return
  }
  await square(page,0).tap()
  const played = await waitForSave(page,s=>s.current.match.game.history.length === 2)
  assert.deepEqual(played.current.match.game.history[0].action,{type:'flip',at:0})
  await myTurn(page)
  await square(page,0).tap()
  await rotateBack(page,compact)
  for (const size of landscapes) {
    await inspect(page,size,variant)
    assert.equal(await square(page,0).getAttribute('aria-pressed'),'true')
    if (seals) {
      const [at] = played.current.match.game.seals
      const squareName = 'ABCDEFGH'[at%8] + (1 + Math.floor(at/8))
      assert.equal(await main.locator('.sealed').getAttribute('data-at'),String(at))
      assert.match(await main.locator('.current-seal strong').innerText(),new RegExp(squareName))
      assert.equal(await main.locator('.route-next,.future-label').count(),0)
    }
    await reachable(button(page,'更多'))
  }
  await cutouts(page)
  await fullscreenToggle(page,seals)
  if (seals) await fullscreenDenied(page)
  assert.deepEqual((await readSave(page)).current,played.current)
  await button(page,'更多').tap()
  await button(page,'棋譜').tap()
  await page.locator('dialog .mini').waitFor()
  await button(page,'關閉').tap()
  await resumeFromCover(page,played)
  if (seals) {
    await reloadBoard(page)
    await myTurn(page)
    assert.equal(await page.evaluate(()=>!!document.fullscreenElement),false)
    await square(page,0).tap()
    await button(page,'退出全螢幕').waitFor()
    assert.equal(await square(page,0).getAttribute('aria-pressed'),'true','直接續局的第一下操作不可被全螢幕吃掉')
  }
  await page.close()
}

// A browser reporting the full physical size as its layout viewport still
// needs the mobile rails, including the active player's portrait ring.
async function nativePhone() {
  const page = await openPage([720,1280],{mobile:true,fullscreen:false,dpr:1})
  await rotateBack(page,[720,1280])
  await button(page,'電腦對戰').tap()
  await rollFirst(page,true)
  for (const size of [[1280,720],[1920,1080]]) await inspect(page,size,'native')
  await page.close()
}

async function tabletLayout() {
  const page = await openPage(tablet.toReversed(),{touch:true})
  await page.getByRole('dialog',{name:'請將平板橫放'}).waitFor()
  await rotateBack(page,tablet.toReversed())
  await button(page,'電腦對戰').tap()
  await button(page,'退出全螢幕').waitFor()
  await chooseLevel(page,true)
  await rollFirst(page,true)
  await inspect(page,tablet,'tablet')
  await rotateBack(page,tablet.toReversed())
  await inspect(page,tablet,'tablet-resumed')
  await reachable(button(page,'更多'))
  await reachable(button(page,'退出全螢幕'))
  await page.close()
}

async function online() {
  const names = ['春江潮水連海平海上明月共','海上明月共潮生灩灩隨波千']
  const pages = await Promise.all(landscapes.slice(0,2).map((size,i)=>openPage(size,{mobile:true,nickname:names[i]})))
  const plays = new Map(pages.map(page=>[page,[]]))
  await Promise.all(pages.map(async page=>{
    page.on('websocket',socket=>socket.on('framesent',({payload})=>{
      const msg = JSON.parse(payload.toString())
      if (msg.type === 'play') plays.get(page).push(msg)
    }))
    await button(page.locator('.cover'),'線上對戰').tap()
    await page.waitForFunction(()=>!!document.fullscreenElement)
    await button(page,'快速配對').tap()
    await page.locator('.network').waitFor({state:'attached'})
    await reachable(button(page,'開始擲骰'))
    await reachable(button(page,'造型與角色'))
    assert.equal(await page.locator('.difficulty-picker,.level').count(),0,'線上擲骰不應顯示難度')
    await reachable(button(page,'更多'))
  }))
  for (let roll = '開始擲骰'; ; roll = '重新擲骰') {
    await Promise.all(pages.map(page=>button(page,roll).tap()))
    await Promise.all(pages.map(page=>button(page,roll).waitFor({state:'hidden'})))
    await Promise.all(pages.map(page=>button(page,'重新擲骰').or(page.locator('.loss-tray .clock')).waitFor()))
    if (!await button(pages[0],'重新擲骰').isVisible()) break
  }
  const [first,second] = await square(pages[0],0).getAttribute('aria-disabled') === 'false' ? pages : pages.toReversed()
  await myTurn(first)
  await rotateBack(first,portrait,true)
  await myTurn(first)
  for (const size of [[427,240],...landscapes]) {
    await inspect(first,size,'online')
    const namesFit = await first.locator('main .who strong').evaluateAll(els=>els.map(el=>({
      name:el.innerText, fits:el.scrollWidth<=el.clientWidth+1 && el.scrollHeight<=el.clientHeight+1,
    })))
    assert.deepEqual(namesFit.filter(n=>n.fits).map(n=>n.name).sort(),[...names].sort(),'雙方十二字名牌 '+size)
    await reachable(button(first,'聊天'))
    await first.locator('.loss-tray .clock').waitFor()
  }
  await resize(first,[844,390])
  const grid = first.locator('main .grid')
  const original = await grid.boundingBox()
  const text = '穿透測試' + '收到'.repeat(148)
  await button(second,'聊天').tap()
  await second.getByLabel('訊息',{exact:true}).fill(text)
  await button(second,'送出訊息').tap()
  await button(second,'關閉聊天').tap()
  const note = first.locator('.float-note').filter({hasText:'穿透測試'})
  await note.waitFor()
  await first.waitForFunction(()=>getComputedStyle(document.querySelector('.float-note')).opacity === '1')
  assert.ok(await note.locator('span').evaluate(el=>{
    const line = parseFloat(getComputedStyle(el).lineHeight)
    return el.clientHeight <= line*2+1 && el.scrollHeight > el.clientHeight
  }),'長訊息應收為最多兩行摘要')
  await inspect(first,[844,390],'online-message')
  assert.deepEqual(await grid.boundingBox(),original,'訊息不能改變棋盤尺寸及位置')
  const point = await note.evaluate(el=>{
    const r = el.getBoundingClientRect()
    const grid = document.querySelector('main .grid').getBoundingClientRect()
    const x = grid.left + grid.width*7/16
    const y = (Math.max(grid.top,r.top) + Math.min(grid.bottom,r.bottom))/2
    return {x,y,overlaps:r.left<x && r.right>x && r.bottom>y && y>grid.top,
      at:document.elementFromPoint(x,y)?.closest('.square')?.dataset.at}
  })
  assert.ok(point.overlaps && point.at != null,'浮貼應能與棋格重疊，觸控可穿透至底下棋格')
  await first.touchscreen.tap(point.x,point.y)
  await myTurn(second)
  await first.locator('.player.active:not(.self) .turn').filter({hasText:'對手回合'}).waitFor()
  await second.locator('main .open[data-at="' + point.at + '"]').waitFor()
  await button(first,'聊天').tap()
  const chat = first.getByRole('dialog',{name:'與對手聊天'})
  await chat.getByText(text,{exact:true}).waitFor()
  await button(first,'關閉聊天').tap()
  assert.equal(await first.locator('.float-note').filter({hasText:'穿透測試'}).count(),0)
  // Dispatch in a single task, before a network reply can update the board.
  await second.evaluate(()=>{
    const cells = document.querySelectorAll('main .square')
    cells[0].click()
    cells[31].click()
  })
  await myTurn(first)
  assert.equal(plays.get(second).length,1,'同一手快速點兩格只送出一次')
  assert.deepEqual(plays.get(second)[0].action,{type:'flip',at:0})
  await first.locator('main .open[data-at="0"]').waitFor()
  assert.equal(await first.locator('main .open[data-at="31"]').count(),0)
  console.log('✔ 300 字線上聊天浮貼下方可直接點棋，完整訊息可回看，連點只送一手')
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
  await autoFullscreen()
  await nativePhone()
  await tabletLayout()
  await online()
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  server.kill()
}
