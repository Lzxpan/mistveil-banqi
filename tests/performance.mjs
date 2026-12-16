// npm run test:performance after npm run build. Run without other CPU/GPU workloads.
// Optional URL=http://127.0.0.1:... for a local build, QUALITY=standard to exercise
// WebGL on software-only CI, REPS=5 for more samples. No artificial network delay.
// Output: JSON lines per viewport. Times in ms, nearest-rank P95. rAF callbacks
// estimate animation cadence, not presented frames. Software rendering cannot
// predict physical phone latency, battery use or sustained thermal performance.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { applyAction, createMatch } from '../src/game/rules.ts'
import { freshGame } from '../src/game/storage.ts'
import { action } from './navigation.mjs'

const port = process.env.TEST_PORT || 3533
const root = process.env.URL || 'http://127.0.0.1:' + port
assert.ok(['127.0.0.1','localhost','[::1]'].includes(new URL(root).hostname))
const quality = process.env.QUALITY || 'auto'
const reps = Number(process.env.REPS || 4)
assert.ok(['auto','low','standard','high'].includes(quality))
assert.ok(Number.isInteger(reps) && reps > 0)
const round = n => Math.round(n * 10) / 10
const p95 = samples => samples.length ? round([...samples].sort((a,b)=>a-b)[Math.ceil(samples.length * .95)-1]) : null
const errors = []

// B1 red rook can move to A1 or capture B2 and claim a seal. Undo restores
// the draw order and the same public position after every real touch sequence.
function fixture() {
  let match = createMatch(0,()=>.6)
  function flip(side, rank, at) {
    const deck = match.deck
    const i = deck.findIndex(p=>p.side === side && p.rank === rank)
    assert.ok(i >= 0)
    deck.push(deck.splice(i,1)[0])
    match = applyAction(match,{type:'flip',at})
  }
  flip('red','rook',0)
  flip('black','pawn',1)
  match = applyAction(match,{type:'move',from:0,to:1})
  flip('black','rook',9)
  return {...freshGame('easy'),match,dice:null,opening:false}
}

function instrument({quality,game}) {
  sessionStorage.setItem('mist-entered','1')
  sessionStorage.setItem('mist-practice-v2',JSON.stringify(game))
  localStorage.setItem('mist-preferences',JSON.stringify({quality,autoFullscreen:false,dialogue:false,motion:true}))
  const gl = WebGL2RenderingContext.prototype
  const draw = gl.drawElementsInstanced
  window.meter = {draws:0,instances:0,events:[]}
  gl.drawElementsInstanced = function(...args) {
    // Indexed jade mesh only. Exclude the simple planar shadow pass.
    if (args[1] > 100) {
      window.meter.draws++
      window.meter.instances += args[4]
    }
    return draw.apply(this,args)
  }
  document.addEventListener('pointerdown',event=>{
    const square = event.target.closest('main .square')
    if (!square) return
    const meter = window.meter
    const start = event.timeStamp
    const {draws,instances} = meter
    const {kind,ms} = meter.next
    let visible = 0
    let previous
    const intervals = []
    // Sample the same fixed windows on each build. Count callbacks only while
    // the board interaction is active, never the AI wait or undo menu.
    const sample = timestamp=>{
      if (!visible) {
        const changed = kind === 'select' ? square.ariaPressed === 'true' :
          square.ariaDisabled === 'true' && square.classList.contains('latest')
        if (!changed) return requestAnimationFrame(sample)
        visible = performance.now()
      } else {
        // One more animation frame gives the changed DOM a paint opportunity.
        // This is a proxy, not a measurement of hardware display latency.
        if (!intervals.length) meter.feedback = performance.now() - start
        intervals.push(timestamp - previous)
        if (timestamp >= visible + ms) {
          meter.events.push({kind,intervals,feedback:meter.feedback,draws:meter.draws-draws,
            instances:meter.instances-instances})
          return
        }
      }
      previous = timestamp
      requestAnimationFrame(sample)
    }
    requestAnimationFrame(sample)
  },true)
}

async function measure(browser,width,height,dpr) {
  const page = await browser.newPage({viewport:{width,height},deviceScaleFactor:dpr,
    isMobile:true,hasTouch:true,locale:'zh-TW',reducedMotion:'no-preference'})
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if (m.type()==='error') errors.push(m.text())})
  const game = fixture()
  await page.addInitScript(instrument,{quality,game})
  await page.goto(root)
  const build = await page.locator('script[type=module]').first().getAttribute('src')
  const square = at=>page.locator('main .square[data-at="'+at+'"]')
  await square(1).waitFor()
  await page.evaluate(()=>document.fonts.ready)
  if (quality === 'high' || quality === 'standard') await page.locator('.jade-layer[data-ready]').waitFor()
  await page.waitForTimeout(1000)
  const cell = await square(1).boundingBox()
  const read = ()=>page.evaluate(()=>JSON.parse(sessionStorage.getItem('mist-practice-v2')).match.game)
  assert.deepEqual(await read(),game.match.game)
  const drawCount = ()=>page.evaluate(()=>window.meter.draws)
  const before = await drawCount()
  await page.waitForTimeout(500)
  const idleDraws = await drawCount()-before
  // Headless Chromium keeps every tab in the foreground. Exercise the game's
  // visibility handler explicitly without claiming a physical tab switch.
  await page.evaluate(()=>{
    Object.defineProperty(document,'hidden',{configurable:true,value:true})
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await page.waitForTimeout(150)
  assert.equal(await drawCount(),before+idleDraws,'分頁隱藏時不可繪製棋盤')
  await page.evaluate(()=>{
    delete document.hidden
    document.dispatchEvent(new Event('visibilitychange'))
  })
  assert.deepEqual(await read(),game.match.game)
  let count = 0
  async function tap(at,kind,ms) {
    await page.evaluate(sample=>{window.meter.next=sample},{kind,ms})
    await square(at).tap()
    await page.waitForFunction(n=>window.meter.events.length===n,++count)
  }
  // The first cycle warms up audio, rendering and worker creation.
  for (let i=0; i<=reps; i++) {
    for (const [at,kind,ms] of [[21,'flip',380],[0,'move',250],[9,'capture',450]]) {
      if (kind !== 'flip') await tap(1,'select',130)
      await tap(at,kind,ms)
      const record = (await read()).history[4]
      assert.equal(record.seat,0)
      assert.deepEqual(record.action,kind==='flip' ? {type:'flip',at} : {type:'move',from:1,to:at})
      if (kind==='capture') assert.ok(record.captured && record.claimed===9)
      await action(page,'悔棋')
      await page.waitForFunction(()=>JSON.parse(sessionStorage.getItem('mist-practice-v2')).match.game.history.length===4)
      assert.deepEqual(await read(),game.match.game)
      await page.waitForTimeout(200)
    }
  }
  const {events,actual,renderer} = await page.evaluate(()=>{
    const canvas = document.querySelector('.jade-layer[data-ready]')
    const gl = canvas?.getContext('webgl2')
    const info = gl?.getExtension('WEBGL_debug_renderer_info')
    return {events:window.meter.events.slice(5),actual:canvas?.dataset.quality??'prerendered',
      renderer:info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : null}
  })
  await page.close()
  assert.equal(events.length,reps*5)
  const summarize = data=>{
    const frames = data.flatMap(e=>e.intervals)
    const jadeDraws = data.reduce((n,e)=>n+e.draws,0)
    const instances = data.reduce((n,e)=>n+e.instances,0)
    return {taps:data.length,feedbackP95:p95(data.map(e=>e.feedback)),intervals:frames.length,
      intervalP95:p95(frames),over33Percent:round(100*frames.filter(ms=>ms>33).length/frames.length),
      jadeDraws,stonesPerDraw:jadeDraws ? round(instances/jadeDraws) : null}
  }
  const total = summarize(events)
  const byAction = Object.fromEntries(['select','flip','move','capture'].map(kind=>[kind,summarize(events.filter(e=>e.kind===kind))]))
  const meets60HzTargets = total.feedbackP95<=100 && total.intervalP95<=20 && total.over33Percent<5 && idleDraws===0
  return {build,width,height,dpr,cellCSS:round(cell.width),quality,actual,renderer,idleDraws,
    syntheticVisibilityCheck:true,total,byAction,meets60HzTargets}
}

let browser,server
try {
  if (!process.env.URL) {
    server=spawn(process.execPath,['server/index.ts'],{env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','inherit']})
    await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('伺服器啟動失敗')})])
  }
  const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
  browser = await chromium.launch({executablePath,args:['--enable-unsafe-swiftshader']})
  for (const profile of [[640,360,3],[844,390,3]]) {
    const result = await measure(browser,...profile)
    console.log(JSON.stringify({browser:browser.version(),...result}))
    if (!result.meets60HzTargets) console.warn('⚠ ' + profile[0] + '×' + profile[1] + ' 模擬結果未達 60 Hz 目標，請以實機複驗。')
  }
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  server?.kill()
}
