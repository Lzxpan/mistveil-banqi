// npm run test:performance after npm run build. Run without other CPU/GPU workloads.
// Optional URL=http://127.0.0.1:... for a local build, QUALITY=standard to exercise
// WebGL on software-only CI, REPS=5 for more samples, THEME=neon for a different
// set, SKILLS=1 for all three techniques and STRICT_PERF=1 for a dedicated gate.
// ENGINE=webkit or chromium, PROFILE=640 or 844, RAW=1 includes each event.
// REPEAT_SELECT=1 keeps a single running page for select/cancel cycles.
// Output: JSON lines per viewport. Times in ms, nearest-rank P95. rAF callbacks
// estimate animation cadence, not presented frames. Software rendering cannot
// predict physical phone latency, battery use or sustained thermal performance.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium, webkit, devices } from 'playwright-core'
import { fixture } from './touch-fixture.mjs'

const port = process.env.TEST_PORT || 3533
const root = process.env.URL || 'http://127.0.0.1:' + port
assert.ok(['127.0.0.1','localhost','[::1]'].includes(new URL(root).hostname))
const quality = process.env.QUALITY || 'auto'
// ENGINE=webkit uses Playwright's WebKit with an iPhone user agent on Linux.
const engine = process.env.ENGINE || 'chromium'
const profile = process.env.PROFILE || ''
assert.ok(['chromium','webkit'].includes(engine))
assert.ok(['','640','844'].includes(profile))
const theme = process.env.THEME || 'jade'
const skills = process.env.SKILLS === '1'
const repeatSelect = process.env.REPEAT_SELECT === '1'
const reps = Number(process.env.REPS || 4)
assert.ok(['auto','low','standard','high'].includes(quality))
assert.ok(['jade','neon','forest','sky','sea','sand','snow'].includes(theme))
assert.ok(Number.isInteger(reps) && reps > 0)
const round = n => Math.round(n * 10) / 10
const p95 = samples => samples.length ? round([...samples].sort((a,b)=>a-b)[Math.ceil(samples.length * .95)-1]) : null
const errors = []

function instrument({quality,game,theme}) {
  sessionStorage.setItem('mist-entered','1')
  sessionStorage.setItem('mist-practice-v2',JSON.stringify(game))
  localStorage.setItem('mist-appearance-v1', JSON.stringify({background:theme,board:theme,pieces:theme}))
  localStorage.setItem('mist-preferences',JSON.stringify({quality,autoFullscreen:false,dialogue:false,motion:true}))
  const gl = window.WebGL2RenderingContext?.prototype ?? {}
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
    const queue = performance.now() - start
    const {draws,instances} = meter
    const {kind,ms} = meter.next
    // Keep the original rAF metrics. Also measure within the document:
    // release to the actual selection/move DOM update, before painting.
    const received = performance.now()
    let released, rim, changedAt, visible = 0, press
    document.addEventListener('pointerup',()=>{released=performance.now()},{capture:true,once:true})
    const updated = () => kind === 'select' || kind === 'cancel' ? square.getAttribute('aria-pressed') === String(kind === 'select') :
      square.getAttribute('aria-disabled') === 'true' && square.classList.contains('latest')
    const observer = new MutationObserver(()=>{
      if (rim == null && square.dataset.press) rim = performance.now() - received
      if (updated()) {
        changedAt = performance.now()
        observer.disconnect()
      }
    })
    observer.observe(square,{attributes:true,attributeFilter:['class','data-press','aria-pressed','aria-disabled']})
    let previous
    const intervals = []
    // The response is no longer held back a full second. Fixed sampling
    // windows may include a quick CPU reply but exclude fixture setup.
    const sample = timestamp=>{
      if (press === undefined && square.dataset.press) press = performance.now() - start
      if (!visible) {
        if (!updated()) return requestAnimationFrame(sample)
        visible = performance.now()
      } else {
        // One more animation frame gives the changed DOM a paint opportunity.
        // This is a proxy, not a measurement of hardware display latency.
        if (!intervals.length) meter.feedback = performance.now() - start
        intervals.push(timestamp - previous)
        if (timestamp >= visible + ms) {
          meter.events.push({kind,intervals,queue,press,rim,release:changedAt-released,feedback:meter.feedback,draws:meter.draws-draws,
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
    userAgent:devices[engine==='webkit'?'iPhone 13':'Pixel 5'].userAgent,
    screen:{width,height},isMobile:true,hasTouch:true,locale:'zh-TW',reducedMotion:'no-preference'})
  page.setDefaultTimeout(12000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if (m.type()==='error') errors.push(m.text())})
  const game = fixture(skills)
  await page.addInitScript(instrument,{quality,game,theme})
  const square = at=>page.locator('main .square[data-at="'+at+'"]')
  const read = ()=>page.evaluate(()=>JSON.parse(sessionStorage.getItem('mist-practice-v2')).match.game)
  async function loadFixture() {
    await page.goto(root)
    await square(1).waitFor()
    await page.locator('.app[data-pieces="'+theme+'"]').waitFor()
    await page.evaluate(()=>document.fonts.ready)
    if (quality === 'high' || quality === 'standard') await page.locator('.jade-layer[data-ready]').waitFor()
    await page.waitForTimeout(1000)
    assert.deepEqual(await read(),game.match.game)
    assert.equal(await page.getByRole('button',{name:'悔棋'}).count(),0)
  }
  await loadFixture()
  const build = await page.locator('script[type=module]').first().getAttribute('src')
  const cell = await square(1).boundingBox()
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
  const events = []
  const ply = game.match.game.history.length
  async function tap(at,kind,ms) {
    await page.evaluate(sample=>{window.meter.next=sample},{kind,ms})
    await square(at).tap()
    await page.waitForFunction(()=>window.meter.events.length>0)
    events.push(await page.evaluate(()=>window.meter.events.shift()))
  }
  const actions = [
    ['flip',380,{type:'flip',at:21}],
    ['move',250,{type:'move',from:1,to:0}],
    ['capture',450,{type:'move',from:1,to:9}],
  ]
  if (skills) actions.push(
    ['double',330,{type:'flip',at:7,second:24}],
    ['swap',330,{type:'move',from:1,to:31,skill:'swap'}],
    ['diagonal',410,{type:'move',from:1,to:8,skill:'diagonal'}],
  )
  if (repeatSelect) {
    // Keep one live board, audio graph and worker for a steady-state sample.
    // Selecting and cancelling never hands the turn to a new AI position.
    for (let i=0; i<=reps; i++) {
      await tap(1,'select',230)
      await tap(1,'cancel',200)
      if (!i) events.length=0
    }
    assert.deepEqual(await read(),game.match.game)
  } else {
    // Discard the first cycle to warm browser caches. Each sample starts
    // after the practice fixture is loaded, with a fresh game worker.
    for (let i=0; i<=reps; i++) {
      for (const [kind,ms,expected] of actions) {
        if (i || kind !== 'flip') await loadFixture()
        const skill = expected.skill ?? (expected.second != null ? 'double' : null)
        if (skill) await page.locator('main .spell.'+skill).tap()
        if (kind !== 'flip') await tap(expected.from ?? expected.at,'select',200)
        await tap(expected.to ?? expected.second ?? expected.at,kind,ms)
        const record = (await read()).history[ply]
        assert.equal(record.seat,0)
        assert.deepEqual(record.action,expected)
        if (kind==='capture') assert.ok(record.captured && record.claimed===9)
      }
      if (!i) events.length = 0
    }
  }
  const taps = repeatSelect ? 2 : actions.length*2-1
  const {actual,renderer} = await page.evaluate(()=>{
    const canvas = document.querySelector('.jade-layer[data-ready]')
    const gl = canvas?.getContext('webgl2')
    const info = gl?.getExtension('WEBGL_debug_renderer_info')
    return {actual:canvas?.dataset.quality??'prerendered',
      renderer:info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : null}
  })
  await page.close()
  assert.equal(events.length,reps*taps)
  assert.ok(events.every(e=>Number.isFinite(e.press)),'每次觸控都應立刻亮框')
  assert.ok(events.every(e=>Number.isFinite(e.release) && e.release>=0 && Number.isFinite(e.rim)))
  const summarize = data=>{
    const frames = data.flatMap(e=>e.intervals)
    const jadeDraws = data.reduce((n,e)=>n+e.draws,0)
    const instances = data.reduce((n,e)=>n+e.instances,0)
    return {taps:data.length,queueP95:p95(data.map(e=>e.queue)),pressP95:p95(data.map(e=>e.press)),
      rimP95:p95(data.map(e=>e.rim)),releaseP50:round([...data].map(e=>e.release).sort((a,b)=>a-b)[Math.ceil(data.length*.5)-1]),
      releaseP95:p95(data.map(e=>e.release)),feedbackP95:p95(data.map(e=>e.feedback)),intervals:frames.length,
      intervalP95:p95(frames),over33Percent:round(100*frames.filter(ms=>ms>33).length/frames.length),
      jadeDraws,stonesPerDraw:jadeDraws ? round(instances/jadeDraws) : null}
  }
  const total = summarize(events)
  const kinds = repeatSelect ? ['select','cancel'] : ['select',...actions.map(a=>a[0])]
  const byAction = Object.fromEntries(kinds.map(kind=>[kind,summarize(events.filter(e=>e.kind===kind))]))
  const meets60HzTargets = total.pressP95<=33 && total.feedbackP95<=90 && total.intervalP95<=20 && total.over33Percent<2 && idleDraws===0
  return {engine,build,width,height,dpr,cellCSS:round(cell.width),theme,quality,actual,renderer,idleDraws,
    syntheticVisibilityCheck:true,total,byAction,meets60HzTargets,
    events:process.env.RAW==='1'?events:undefined}
}

let browser,server
try {
  if (!process.env.URL) {
    server=spawn(process.execPath,['server/index.ts'],{env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','inherit']})
    await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('伺服器啟動失敗')})])
  }
  const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
  browser = engine === 'webkit' ? await webkit.launch({executablePath:webkit.executablePath()})
    : await chromium.launch({executablePath,args:['--enable-unsafe-swiftshader']})
  for (const viewport of [[640,360,3],[844,390,3]]) {
    if (profile && String(viewport[0])!==profile) continue
    const result = await measure(browser,...viewport)
    console.log(JSON.stringify({browser:browser.version(),...result}))
    if (!result.meets60HzTargets) console.warn('⚠ ' + viewport[0] + '×' + viewport[1] + ' 模擬結果未達 60 Hz 目標，請以實機複驗。')
    if (!result.meets60HzTargets && process.env.STRICT_PERF==='1') process.exitCode = 1
  }
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  server?.kill()
}
