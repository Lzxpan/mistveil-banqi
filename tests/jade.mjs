// Exercise both live WebGL modes, not just the automatic software fallback.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { action, click, enter, turnLandscape } from './navigation.mjs'

const port = process.env.TEST_PORT || '3532'
const server = spawn(process.execPath, ['server/index.ts'], { env: { ...process.env, PORT:port } })
const errors = []
let browser

async function start(disabled = false) {
  const page = await browser.newPage({viewport:{ width:844, height:390 }, hasTouch:true, isMobile:true})
  page.setDefaultTimeout(15000)
  page.on('pageerror', e=>errors.push(e.message))
  page.on('console', m=>{ if (m.type() === 'error') errors.push(m.text()) })
  await page.addInitScript(disabled=>{
    localStorage.setItem('mist-preferences', JSON.stringify({quality:'high', dialogue:false, autoFullscreen:false}))
    if (disabled) {
      const context = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function(type, ...args) {
        return type === 'webgl2' ? null : context.call(this,type,...args)
      }
    } else {
      const gl = WebGL2RenderingContext.prototype
      const draw = gl.drawElementsInstanced
      window.jadeDrawSizes = []
      gl.drawElementsInstanced = function(...args) {
        // The shadow pass uses a six-index plane. Count only lathed counters.
        if (args[1] > 100) window.jadeDrawSizes.push(args[4])
        return draw.apply(this,args)
      }
    }
  }, disabled)
  await page.goto('http://127.0.0.1:' + port)
  await enter(page)
  return page
}

async function change(page, value) {
  await action(page,'對局設定')
  await page.getByLabel('棋子畫質').selectOption(value)
  await click(page,'關閉')
}

async function visible(page, quality) {
  const canvas = page.locator('main .jade-layer')
  const token = page.locator('main .stone').first()
  if (quality === 'low') {
    await canvas.waitFor({state:'detached'})
    assert.equal(await token.evaluate(t=>getComputedStyle(t).opacity),'1')
    const rendered = await token.locator('.token').evaluate(el=>getComputedStyle(el).backgroundImage)
    assert.match(rendered,/jade-render-(back|red|black)\.webp/)
  } else {
    await page.locator('.jade-layer[data-quality='+quality+'][data-ready]').waitFor()
    assert.equal(await token.evaluate(t=>getComputedStyle(t).opacity),'0')
    assert.equal(await canvas.evaluate(c=>getComputedStyle(c).pointerEvents),'none')
    assert.ok(await canvas.evaluate(c=>c.width >= c.clientWidth && c.height === Math.round(c.width/2)))
    assert.deepEqual(await canvas.boundingBox(),await page.locator('main .grid').boundingBox(),
      '3D 玉棋應精準覆蓋 32 格，範圍不含下方損子')
  }
}

try {
  await once(server.stdout,'data')
  const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
  browser = await chromium.launch({ executablePath, args:['--enable-unsafe-swiftshader'] })
  const p = await start()
  await visible(p,'high')
  await p.waitForFunction(()=>window.jadeDrawSizes.includes(32))
  await change(p,'low')
  await visible(p,'low')
  await change(p,'standard')
  await visible(p,'standard')
  await click(p,'開始擲骰')
  while (await p.locator('.dice-stage').count()) {
    const reroll = p.getByRole('button',{name:'重新擲骰'})
    await reroll.or(p.locator('.table[data-opening=false]')).waitFor()
    if (await reroll.isVisible()) await reroll.click()
  }
  await p.locator('.turn').filter({hasText:'你的回合'}).waitFor()
  await visible(p,'standard')
  const squares = p.locator('main .square')
  assert.equal(await squares.count(),32)
  assert.ok(await squares.evaluateAll(items=>items.every(el=>{
    const r = el.getBoundingClientRect()
    return r.width >= 72 && el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
  })))
  await p.waitForTimeout(650)
  const draws = () => p.evaluate(()=>window.jadeDrawSizes.length)
  const before = await draws()
  await p.locator('main .square:not(.open)').first().tap()
  await p.waitForFunction(before=>window.jadeDrawSizes.length > before+1,before)
  assert.ok(await p.evaluate(before=>window.jadeDrawSizes.slice(before).some(n=>n>0 && n<32),before),
    '翻面時只重繪受影響的棋子')
  await p.locator('.turn').filter({hasText:'你的回合'}).waitFor()
  await p.waitForTimeout(950)
  const idle = await draws()
  await p.waitForTimeout(280)
  assert.equal(await draws(), idle, '閒置棋盤不重繪')
  const state = () => squares.evaluateAll(items=>items.map(el=>el.ariaLabel))
  const after = await state()
  const layer = await p.locator('.jade-layer').elementHandle()
  await p.setViewportSize({width:390,height:844})
  await turnLandscape(p)
  assert.ok(await layer.evaluate(c=>c === document.querySelector('.jade-layer')), '旋轉保留同一個 3D 棋盤')
  await visible(p,'standard')
  assert.deepEqual(await state(),after)
  await p.locator('.jade-layer').evaluate(c=>c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext())
  await visible(p,'low')
  assert.deepEqual(await state(),after)
  await p.close()
  const unsupported = await start(true)
  await visible(unsupported,'low')
  await click(unsupported,'開始擲骰')
  await unsupported.locator('.rolling').first().waitFor()
  await unsupported.close()
  assert.deepEqual(errors,[])
  console.log('✔ 立體玉棋繪製與翻面、手機 32 格操作、旋轉、切換畫質、無 WebGL 及繪圖環境中斷的降級')
} finally {
  await browser?.close()
  server.kill()
}
