// npm run test:performance after npm run build. Run without other CPU/GPU workloads.
// Optional URL=http://127.0.0.1:... for a local build, QUALITY=standard to exercise
// WebGL on software-only CI, REPS=5 for more samples, THEME=neon for a different
// set, SKILLS=1 for all three techniques and STRICT_PERF=1 for a dedicated gate.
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
const theme = process.env.THEME || 'jade'
const skills = process.env.SKILLS === '1'
const reps = Number(process.env.REPS || 4)
assert.ok(['auto','low','standard','high'].includes(quality))
assert.ok(['jade','neon','forest','sky','sea','sand','snow'].includes(theme))
assert.ok(Number.isInteger(reps) && reps > 0)
const round = n => Math.round(n * 10) / 10
const p95 = samples => samples.length ? round([...samples].sort((a,b)=>a-b)[Math.ceil(samples.length * .95)-1]) : null
const errors = []

// B1 red rook can move to A1 or capture B2 and claim a seal. Undo restores
// the draw order and the same public position after every real touch sequence.
function fixture() {
  let match = createMatch(0,()=>9.5/32)
  assert.deepEqual(match.game.seals,[9])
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
  if (skills) {
    flip('red','pawn',12)
    flip('black','pawn',8)
  }
  return {...freshGame('easy'),match,dice:null,opening:false}
}

function instrument({quality,game,theme}) {
  sessionStorage.setItem('mist-entered','1')
  sessionStorage.setItem('mist-practice-v2',JSON.stringify(game))
  localStorage.setItem('mist-appearance-v1', JSON.stringify({background:theme,board:theme,pieces:theme}))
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
    const queue = performance.now() - start
    const {draws,instances} = meter
    const {kind,ms} = meter.next
    let visible = 0, press
    let previous
    const intervals = []
    // The response is no longer held back a full second. Fixed sampling
    // windows may include a quick CPU reply but never include the undo menu.
    const sample = timestamp=>{
      if (press === undefined && square.dataset.press) press = performance.now() - start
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
          meter.events.push({kind,intervals,queue,press,feedback:meter.feedback,draws:meter.draws-draws,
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
  await page.addInitScript(instrument,{quality,game,theme})
  await page.goto(root)
  const build = await page.locator('script[type=module]').first().getAttribute('src')
  const square = at=>page.locator('main .square[data-at="'+at+'"]')
  await square(1).waitFor()
  await page.locator('.app[data-pieces="'+theme+'"]').waitFor()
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
  const ply = game.match.game.history.length
  async function tap(at,kind,ms) {
    await page.evaluate(sample=>{window.meter.next=sample},{kind,ms})
    await square(at).tap()
    await page.waitForFunction(n=>window.meter.events.length===n,++count)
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
  const taps = actions.length*2-1
  // The first cycle warms up audio, rendering and worker creation.
  for (let i=0; i<=reps; i++) {
    for (const [kind,ms,expected] of actions) {
      const skill = expected.skill ?? (expected.second != null ? 'double' : null)
      if (skill) await page.locator('main .spell.'+skill).tap()
      if (kind !== 'flip') await tap(expected.from ?? expected.at,'select',200)
      await tap(expected.to ?? expected.second ?? expected.at,kind,ms)
      const record = (await read()).history[ply]
      assert.equal(record.seat,0)
      assert.deepEqual(record.action,expected)
      if (kind==='capture') assert.ok(record.captured && record.claimed===9)
      await action(page,'悔棋')
      await page.waitForFunction(n=>JSON.parse(sessionStorage.getItem('mist-practice-v2')).match.game.history.length===n,ply)
      assert.deepEqual(await read(),game.match.game)
      await page.waitForTimeout(200)
    }
  }
  const {events,actual,renderer} = await page.evaluate(taps=>{
    const canvas = document.querySelector('.jade-layer[data-ready]')
    const gl = canvas?.getContext('webgl2')
    const info = gl?.getExtension('WEBGL_debug_renderer_info')
    return {events:window.meter.events.slice(taps),actual:canvas?.dataset.quality??'prerendered',
      renderer:info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : null}
  },taps)
  await page.close()
  assert.equal(events.length,reps*taps)
  assert.ok(events.every(e=>Number.isFinite(e.press)),'每次觸控都應立刻亮框')
  const summarize = data=>{
    const frames = data.flatMap(e=>e.intervals)
    const jadeDraws = data.reduce((n,e)=>n+e.draws,0)
    const instances = data.reduce((n,e)=>n+e.instances,0)
    return {taps:data.length,queueP95:p95(data.map(e=>e.queue)),pressP95:p95(data.map(e=>e.press)),
      feedbackP95:p95(data.map(e=>e.feedback)),intervals:frames.length,
      intervalP95:p95(frames),over33Percent:round(100*frames.filter(ms=>ms>33).length/frames.length),
      jadeDraws,stonesPerDraw:jadeDraws ? round(instances/jadeDraws) : null}
  }
  const total = summarize(events)
  const byAction = Object.fromEntries(['select',...actions.map(a=>a[0])].map(kind=>[kind,summarize(events.filter(e=>e.kind===kind))]))
  const meets60HzTargets = total.pressP95<=33 && total.feedbackP95<=90 && total.intervalP95<=20 && total.over33Percent<2 && idleDraws===0
  return {build,width,height,dpr,cellCSS:round(cell.width),theme,quality,actual,renderer,idleDraws,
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
    if (!result.meets60HzTargets && process.env.STRICT_PERF==='1') process.exitCode = 1
  }
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  server?.kill()
}
