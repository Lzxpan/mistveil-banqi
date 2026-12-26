// Run against the production build. Script local dice and isolated worker timing. Online
// clients use the loopback server's rolls, turn clock and rematch preferences.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium, webkit } from 'playwright-core'
import { freshGame } from '../src/game/storage.ts'
import { action, button, click, enter, reloadBoard } from './navigation.mjs'

const useWebKit = process.env.ENGINE === 'webkit'
const port = process.env.TEST_PORT || 3534
const server = spawn(process.execPath, ['server/index.ts'], {env:{...process.env, PORT:port}, stdio:['ignore','pipe','inherit']})
const notice = p => p.locator('main .wood .first-turn[role="status"]')
const open = p => p.locator('main .square.open')
const errors = []
let browser

async function newPlayer(mobile, online = false) {
  const viewport = mobile ? {width:568,height:320} : useWebKit ? {width:844,height:390} : {width:1366,height:768}
  const page = await browser.newPage({viewport, isMobile:mobile || useWebKit, hasTouch:mobile || useWebKit, locale:'zh-TW',
    reducedMotion:mobile ? 'reduce' : 'no-preference'})
  page.setDefaultTimeout(useWebKit ? 25000 : 10000)
  page.on('dialog',d=>d.type()==='confirm' && d.message().includes('聊天規範')?d.accept():d.dismiss())
  page.on('pageerror',error => errors.push(error.message))
  await page.addInitScript(() => {
    localStorage.setItem('mist-profile-ready', '1')
    localStorage.setItem('mist-preferences', JSON.stringify({
      quality:'low', music:false, sound:false, voiceConfigured:true, voice:false, autoFullscreen:false,
    }))
    // Measure DOM lifetime on the page, independent of Playwright scheduling.
    window.notices = []
    let previous, path
    new MutationObserver(() => {
      const cue = document.querySelector('.first-turn')
      const arrow = document.querySelector('.rival-path')
      if (!window.firstReply && document.querySelector('main .rival-target')) {
        window.firstReply = { at:performance.now(), covered:!!cue }
      }
      if (path && !arrow) window.notices.at(-1).arrow = performance.now() - window.notices.at(-1).start
      path = arrow
      if (cue === previous) return
      const now = performance.now()
      if (previous) window.notices.at(-1).duration = now - window.notices.at(-1).start
      if (cue) window.notices.push({start:now,label:cue.textContent})
      previous = cue
    }).observe(document,{subtree:true,childList:true})
  })
  await page.goto('http://127.0.0.1:' + port)
  await enter(page, online ? '線上對戰' : '電腦對戰')
  return page
}

async function checkNotice(page,label) {
  const cue = notice(page)
  await cue.filter({hasText:label}).waitFor()
  const info = await cue.evaluate(el => {
    const box = el.getBoundingClientRect()
    const board = el.closest('.wood').getBoundingClientRect()
    const note = el.closest('.wood').querySelector('.float-note')?.getBoundingClientRect()
    const animation = el.getAnimations()[0]
    const offsets = []
    if (animation) {
      const now = animation.currentTime
      for (const ms of [0,999]) {
        animation.currentTime = ms
        offsets.push(el.getBoundingClientRect().left + box.width/2 - board.left - board.width/2)
      }
      animation.currentTime = now
    }
    return {
      label:el.textContent, pointer:getComputedStyle(el).pointerEvents,
      x:box.left + box.width/2 - (board.left + board.width/2),
      overlap:note && note.bottom > box.top,
      reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,
      animation:getComputedStyle(el).animationName, duration:animation?.effect.getTiming().duration, offsets,
    }
  })
  assert.equal(info.label,label)
  assert.equal(info.pointer,'none')
  assert.ok(!info.overlap,'上緣的台詞或訊息不應擋住換手提示')
  if (info.reduced) {
    assert.equal(info.animation,'none')
    assert.ok(Math.abs(info.x)<1,'減少動態時，換手提示應靜止於中央')
  } else {
    assert.equal(info.duration, 1000, '飛字動畫應在一秒內完成')
    const dir = label==='我方回合' ? 1 : -1
    assert.ok(info.offsets[0]*dir > 0 && info.offsets.at(-1)*dir < 0,'飛字方向錯誤 ' + JSON.stringify(info))
  }
}

async function playThrough(page) {
  const cue = notice(page)
  await page.waitForFunction(() => {
    const el = document.querySelector('.first-turn')
    const box = el?.getBoundingClientRect()
    const board = el?.closest('.wood').getBoundingClientRect()
    return box && Math.abs(box.left + box.width/2 - board.left - board.width/2) < 1
  })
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
  const cue = await page.evaluate(() => window.notices.at(-1))
  assert.ok(cue.duration >= 950 && cue.duration < 1350, cue.label + ' 應顯示一秒，實際 ' + cue.duration + ' ms')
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
    await checkNotice(p,'我方回合')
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
    await checkNotice(p,'我方回合')
    await playThrough(p)
  }
  const expected = human ? ['我方回合','對方回合','我方回合'] : ['對方回合','我方回合']
  await p.waitForFunction(n => window.notices.length >= n, expected.length)
  assert.deepEqual(await p.evaluate(() => window.notices.map(n => n.label)),expected)
  const { before, reply, after } = await p.evaluate(() => ({
    before:window.notices.at(-2), reply:window.firstReply, after:window.notices.at(-1),
  }))
  assert.ok(before.duration >= 950 && before.duration < 1350, '電腦動棋前的浮窗應顯示完整一秒，實際 ' + before.duration + ' ms')
  assert.ok(reply.at > before.start + before.duration && !reply.covered, '電腦落子時不可有浮窗')
  const gap = after.start - reply.at
  // Reduced motion skips travel. A normal opening flip takes 250 ms.
  const expectedGap = human ? 500 : 750
  assert.ok(gap >= expectedGap - 50 && gap < expectedGap + 350, '翻棋動畫後應等 0.5 秒換手，實際總間隔 ' + gap + ' ms')
  console.log('電腦回合提示 %d ms，落子至我方提示 %d ms', Math.round(before.duration), Math.round(gap))
  await checkDuration(p)
  assert.ok(await p.locator('main .rival-target').count() >= 1,'電腦步驟應持續標示')
  if (human) {
    await reloadBoard(p)
    await open(p).first().waitFor()
    assert.equal(await p.evaluate(() => window.notices.length),0,'讀取已落子的存檔不能重播')
  }
  await p.close()
}

// Keep real React rendering and practice persistence. Control only the worker
// response so both orderings can be verified independently of the machine.
async function computerTiming(slow, terminal = false) {
  const p = await browser.newPage({viewport:{width:844,height:390},hasTouch:true})
  p.setDefaultTimeout(useWebKit ? 25000 : 7500)
  p.on('pageerror',error => errors.push(error.message))
  const local = freshGame('hard', 'classic')
  local.opening = false
  local.dice = null
  local.match.deck = []
  const {game} = local.match
  game.sides = ['red','black']
  game.turn = 1
  game.board.fill(null)
  game.board[9] = {side:'black',rank:'rook'}
  game.board[10] = {side:'red',rank:'pawn'}
  if (!terminal) game.board[31] = {side:'red',rank:'king'}
  await p.addInitScript(({local,slow})=>{
    sessionStorage.setItem('mist-entered','1')
    sessionStorage.setItem('mist-practice-v2',JSON.stringify(local))
    localStorage.setItem('mist-preferences',JSON.stringify({quality:'low',motion:false,sound:false,music:false,voice:false,voiceConfigured:true}))
    window.timeline = {}
    new MutationObserver(() => {
      const now = performance.now()
      if (document.querySelector('.rival-path')) window.timeline.trace ??= now
      if (document.querySelector('dialog[open]')) window.timeline.summary ??= now
      if (document.querySelector('.first-turn[data-self=true]')) window.timeline.self ??= now
    }).observe(document,{childList:true,subtree:true,attributes:true,attributeFilter:['open']})
    window.Worker = class {
      postMessage({id}) {
        window.reply = () => this.onmessage({data:{id,action:{type:'move',from:9,to:10}}})
        if (!slow) window.reply()
      }
      terminate() {}
    }
  },{local,slow})
  await p.goto('http://127.0.0.1:' + port)
  const cue = notice(p)
  const arrow = p.locator('main .rival-path')
  const plies = () => p.evaluate(()=>JSON.parse(sessionStorage.getItem('mist-practice-v2')).match.game.history.length)
  await cue.filter({hasText:'對方回合'}).waitFor()
  await p.waitForFunction(()=>!!window.reply)
  assert.equal(await plies(),0,'復局時快速運算不可先落子')
  if (slow && !useWebKit) {
    // Reproduce a visible WebKit board that stops issuing animation frames
    // after the plaque goes away. DOM timers and the worker still run.
    await p.evaluate(() => { window.requestAnimationFrame = () => 0 })
  }
  if (!terminal && !slow) {
    await p.evaluate(() => {
      Object.defineProperty(document,'hidden',{value:true,configurable:true})
      document.dispatchEvent(new Event('visibilitychange'))
    })
    await cue.waitFor({state:'detached'})
    await p.waitForTimeout(1050)
    assert.equal(await plies(),0,'背景中的棋局不可偷偷落子')
    await p.evaluate(() => {
      delete document.hidden
      document.dispatchEvent(new Event('visibilitychange'))
    })
    await cue.waitFor()
  }
  await cue.waitFor({state:'detached'})
  if (slow) {
    assert.equal(await plies(),0,'等待較慢的電腦回覆')
    await p.evaluate(()=>{
      window.timeline.reply = performance.now()
      window.reply()
    })
  }
  await arrow.waitFor()
  assert.equal(await plies(),1)
  assert.equal(await cue.count(),0,'棋路不可被浮窗遮住')
  if (terminal) {
    await p.locator('dialog[open]').waitFor()
    const times = await p.evaluate(()=>window.timeline)
    assert.ok(times.summary - times.trace >= 1450,'決勝手仍要先展示棋路 ' + JSON.stringify(times))
    assert.equal(times.self,undefined,'決勝手後不應提示輪到我方')
  } else if (slow) {
    const times = await p.evaluate(()=>window.timeline)
    assert.ok(times.trace - times.reply < 950,'慢速運算完成後不額外等一秒 ' + JSON.stringify(times))
    // Playwright's automatic stability check waits for two animation frames,
    // which can miss the whole input window on a static WebKit board.
    for (const at of [31,30]) {
      const {x,y,width,height} = await p.locator('main [data-at="' + at + '"]').boundingBox()
      await p.touchscreen.tap(x + width/2,y + height/2)
    }
    await cue.filter({hasText:'對方回合'}).waitFor()
    assert.equal(await arrow.count(),0)
    await cue.waitFor({state:'detached'})
    assert.equal(await p.evaluate(()=>window.timeline.self),undefined,'提早行棋應取消上一步的我方提示')
  } else {
    await cue.filter({hasText:'我方回合'}).waitFor()
    const times = await p.evaluate(()=>window.timeline)
    assert.ok(times.self - times.trace >= 450 && times.self - times.trace < 850,'我方浮窗出現前應展示 0.5 秒棋路 ' + JSON.stringify(times))
    assert.equal(await arrow.count(),0)
  }
  await p.close()
}

async function online() {
  const players = await Promise.all([newPlayer(false,true),newPlayer(true,true)])
  const both = fn => Promise.all(players.map(fn))
  await both(p => click(p,'快速配對'))
  for (let label = '開始擲骰'; ; label = '重新擲骰') {
    await both(p => click(p,label))
    await both(p => button(p,label).waitFor({state:'hidden'}))
    const p = players[0]
    await notice(p).or(button(p,'重新擲骰')).waitFor()
    if (await notice(p).isVisible()) break
  }
  await both(p => notice(p).waitFor())
  const [first,second] = await players[0].locator('main .square[aria-disabled=false]').count() ? players : players.reverse()
  const labels = current => both(p => checkNotice(p,p === current ? '我方回合' : '對方回合'))
  const move = async (p,skill,...cells) => {
    if (skill) await p.locator('.spell.' + skill).click()
    for (const cell of cells) await p.locator('main .square[data-at="' + cell + '"]').click()
    await labels(p === first ? second : first)
  }
  const marks = p => p.locator('main .square:is(.rival-target,.rival-origin)').evaluateAll(els=>els.map(el=>[
    Number(el.dataset.at),el.classList.contains('rival-origin') ? 'from' : 'to'
  ]))
  await labels(first)
  await both(p => p.locator('main .clock').first().waitFor())
  await playThrough(first)
  await labels(second)
  assert.deepEqual(await marks(second),[[20,'to']])
  assert.deepEqual(await marks(first),[])
  await move(second,'double',0,3)
  assert.deepEqual(await marks(first),[[0,'to'],[3,'to']])
  assert.deepEqual(await marks(second),[])
  await move(first,'swap',20,31)
  const arrow = second.locator('main .rival-path')
  assert.deepEqual(await marks(second),[[20,'from'],[31,'to']])
  assert.equal(await arrow.evaluate(el => getComputedStyle(el).pointerEvents),'none')
  assert.equal(await first.locator('main .rival-path').count(),0)
  assert.match(await second.locator('.rival-origin').getAttribute('aria-description'),/對方上一手起點/)
  assert.match(await second.locator('.rival-target').getAttribute('aria-description'),/對方上一手終點/)
  if (process.env.SHOTS) {
    await second.waitForTimeout(400)
    await second.screenshot({path:process.env.SHOTS + '/turn-arrow.png'})
    await first.screenshot({path:process.env.SHOTS + '/turn-rival.png'})
  }
  await arrow.waitFor({state:'detached'})
  const elapsed = await second.evaluate(() => window.notices.at(-1).arrow)
  assert.ok(elapsed >= 1400 && elapsed < 1950,'箭頭約 1.5 秒 ' + elapsed)
  await both(checkDuration)
  assert.deepEqual(await marks(second),[[20,'from'],[31,'to']])
  await click(first,'聊天')
  await first.locator('textarea[aria-label="訊息"]').fill('好棋！')
  await click(first,'送出訊息')
  await second.locator('.float-note').filter({hasText:'好棋！'}).waitFor()
  await click(first,'關閉聊天')
  assert.equal(await second.evaluate(() => window.notices.length),4,'聊天不應重播')
  await reloadBoard(second)
  await open(second).first().waitFor()
  assert.equal(await second.evaluate(() => window.notices.length),0,'連線重整不能重播')
  assert.equal(await arrow.count(),0)
  assert.deepEqual(await marks(second),[[20,'from'],[31,'to']])
  assert.equal(await first.evaluate(() => window.notices.length),4,'對家重連不應重播')

  await action(first,'提和')
  await click(second,'同意和棋')
  await both(p => click(p,'再玩一局'))
  await click(first,'我要後手')
  await click(first,'確認選序')
  await button(first,'已確認選序').waitFor()
  await click(second,'我要先手')
  await click(second,'確認選序')
  await labels(second)
  await playThrough(second)
  await action(first,'提和')
  await click(second,'同意和棋')
  await both(p => click(p,'再玩一局'))
  await both(p => button(p,'確認選序').waitFor())
  await first.reload()
  await button(first,'確認選序').waitFor()
  assert.equal(await button(first,'我要後手').getAttribute('aria-pressed'),'true','重連後預選上次的後手')
  assert.equal(await button(second,'我要先手').getAttribute('aria-pressed'),'true')
  assert.ok(await button(first,'我要先手').isEnabled(),'記住選序不能代替確認')
  await both(p => click(p,'確認選序'))
  await labels(second)
}

try {
  await once(server.stdout,'data')
  const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
  browser = useWebKit ? await webkit.launch({executablePath:webkit.executablePath()}) : await chromium.launch({executablePath})
  await solo(true)
  await solo(true,true)
  await solo(false)
  console.log('✔ 電腦對戰首手與每手飛字、同點重擲、即時換手、減少動態、讀檔')
  await computerTiming(false)
  await computerTiming(true)
  await computerTiming(false,true)
  console.log('✔ 經典暗棋快速與慢速電腦、背景中斷、提前回應、決勝棋路')
  await online()
  assert.deepEqual(errors,[])
  console.log('✔ 線上兩端飛字方向、翻棋與雙照、移形箭頭、常駐起終點、連線重整與再戰選序')
} finally {
  await browser?.close()
  server.kill()
}
