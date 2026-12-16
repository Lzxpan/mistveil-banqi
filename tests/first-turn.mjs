// Run against the production build. Only local dice are scripted. Both online
// clients use the loopback server's rolls, turn clock and rematch preferences.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { action, button, click, enter, reloadBoard } from './navigation.mjs'

const port = process.env.TEST_PORT || 3534
const server = spawn(process.execPath, ['server/index.ts'], {env:{...process.env, PORT:port}, stdio:['ignore','pipe','inherit']})
const notice = p => p.locator('main .wood .first-turn[role="status"]')
const open = p => p.locator('main .square.open')
const errors = []
let browser

async function newPlayer(mobile, online = false) {
  const viewport = mobile ? {width:568,height:320} : {width:1366,height:768}
  const page = await browser.newPage({viewport, isMobile:mobile, hasTouch:mobile, locale:'zh-TW',
    reducedMotion:mobile ? 'reduce' : 'no-preference'})
  page.setDefaultTimeout(10000)
  page.on('pageerror',error => errors.push(error.message))
  await page.addInitScript(() => {
    localStorage.setItem('mist-preferences', JSON.stringify({
      quality:'low', music:false, sound:false, voiceConfigured:true, voice:false, autoFullscreen:false,
    }))
    // Measure DOM lifetime on the page, independent of Playwright scheduling.
    window.notices = []
    new MutationObserver(() => {
      const cue = document.querySelector('.first-turn')
      const last = window.notices.at(-1)
      if (cue && (!last || last.duration)) window.notices.push({start:performance.now(),label:cue.textContent})
      if (!cue && last && !last.duration) last.duration = performance.now() - last.start
    }).observe(document,{subtree:true,childList:true})
  })
  await page.goto('http://127.0.0.1:' + port)
  await enter(page, online ? '線上對戰' : '電腦對戰')
  return page
}

async function checkNotice(page,label) {
  const cue = notice(page)
  await cue.waitFor()
  const info = await cue.evaluate(el => {
    const box = el.getBoundingClientRect()
    const board = el.closest('.wood').getBoundingClientRect()
    const note = el.parentElement.querySelector('.float-note')?.getBoundingClientRect()
    return {
      label:el.textContent, pointer:getComputedStyle(el).pointerEvents,
      x:box.left + box.width/2 - (board.left + board.width/2),
      y:box.top + box.height/2 - (board.top + board.height/2),
      overlap:note && note.bottom > box.top,
      reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,
      animation:getComputedStyle(el).animationName,
    }
  })
  assert.equal(info.label,label)
  assert.equal(info.pointer,'none')
  assert.ok(Math.abs(info.x)<1 && Math.abs(info.y)<1,'先手浮窗應置中')
  assert.ok(!info.overlap,'上緣的台詞或訊息不應擋住先手提示')
  if (info.reduced) assert.equal(info.animation,'none')
}

async function playThrough(page) {
  const cue = notice(page)
  const box = await cue.boundingBox()
  // Just inside E3, under the lower right quarter of the central plaque.
  const x = box.x + box.width/2 + 9, y = box.y + box.height/2 + 9
  assert.equal(await page.evaluate(([x,y]) => document.elementFromPoint(x,y)?.closest('.square')?.dataset.at,[x,y]),'20')
  if (await page.evaluate(() => navigator.maxTouchPoints)) await page.touchscreen.tap(x,y)
  else await page.mouse.click(x,y)
  await page.locator('main .open[data-at="20"]').waitFor()
  assert.ok(await cue.isVisible(),'浮窗消失前應能直接翻棋')
}

async function checkDuration(page) {
  await notice(page).waitFor({state:'detached'})
  const [cue] = await page.evaluate(() => window.notices)
  assert.ok(cue.duration >= 1900 && cue.duration < 2500, cue.label + ' 應顯示兩秒，實際 ' + cue.duration + ' ms')
}

async function solo(human, noMove = false) {
  const p = await newPlayer(human)
  await p.evaluate(bytes => {
    const random = crypto.getRandomValues.bind(crypto)
    crypto.getRandomValues = array => {
      if (bytes.length && array instanceof Uint8Array && array.length === 1) {
        array[0] = bytes.shift()
        return array
      }
      return random(array)
    }
  }, noMove ? [5,5,0,0] : human ? [2,2,2,2,5,5,0,0] : [0,0,5,5])
  await click(p,'開始擲骰')
  if (noMove) {
    await checkNotice(p,'玩家開局')
    await reloadBoard(p)
    await p.locator('main .turn').filter({hasText:'你的回合'}).waitFor()
    assert.equal(await open(p).count(),0)
    assert.equal(await p.evaluate(() => window.notices.length),0,'讀取未落子的存檔不能重播')
    await p.close()
    return
  }
  if (human) {
    await button(p,'重新擲骰').waitFor()
    assert.equal(await p.evaluate(() => window.notices.length),0,'同點不應宣布先手')
    await click(p,'重新擲骰')
  }
  const label = human ? '玩家開局' : 'PC開局'
  await checkNotice(p,label)
  if (human) await playThrough(p)
  else await open(p).first().waitFor()
  assert.equal(await notice(p).textContent(),label,'第一手後仍應顯示原先手')
  await checkDuration(p)
  if (human) {
    await reloadBoard(p)
    await open(p).first().waitFor()
    assert.equal(await p.evaluate(() => window.notices.length),0,'讀取已落子的存檔不能重播')
  }
  await p.close()
}

async function online() {
  const players = await Promise.all([newPlayer(false,true),newPlayer(true,true)])
  const both = fn => Promise.all(players.map(fn))
  await both(p => click(p,'快速配對'))
  for (let label = '開始擲骰'; ; label = '重新擲骰') {
    await both(p => click(p,label))
    const p = players[0]
    await notice(p).or(button(p,'重新擲骰')).waitFor()
    if (await notice(p).isVisible()) break
  }
  await both(p => notice(p).waitFor())
  const [first,second] = await players[0].locator('main .square[aria-disabled=false]').count() ? players : players.reverse()
  const labels = () => both(p => checkNotice(p,p === first ? '本人開局' : '對家開局'))
  await labels()
  await both(p => p.locator('main .clock').first().waitFor())
  await playThrough(first)
  await open(second).first().waitFor()
  await labels()
  await both(checkDuration)
  await reloadBoard(second)
  await open(second).first().waitFor()
  assert.equal(await second.evaluate(() => window.notices.length),0,'連線重整不能重播')

  await action(first,'提和')
  await click(second,'同意和棋')
  await both(p => click(p,'再戰一局'))
  await click(first,'我要後手')
  await click(first,'確認選序')
  await button(first,'已確認選序').waitFor()
  await click(second,'我要先手')
  await click(second,'確認選序')
  await both(p => checkNotice(p,p === second ? '本人開局' : '對家開局'))
  await playThrough(second)
}

try {
  await once(server.stdout,'data')
  const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
  browser = await chromium.launch({executablePath})
  await solo(true)
  await solo(true,true)
  await solo(false)
  console.log('✔ 玩家與 PC 開局，同點重擲、浮窗兩秒、即時走棋、落子前後讀檔')
  await online()
  assert.deepEqual(errors,[])
  console.log('✔ 本人與對家開局，倒數、即時走棋、連線重整與再戰選序')
} finally {
  await browser?.close()
  server.kill()
}
