// Exercise both live WebGL modes, not just the automatic software fallback.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { action, click, enter, turnLandscape } from './navigation.mjs'
import { pieceStyles } from '../src/appearance.ts'
import { fixture } from './touch-fixture.mjs'

const port = process.env.TEST_PORT || '3532'
const root = process.env.URL || 'http://127.0.0.1:' + port
assert.ok(['127.0.0.1','localhost','[::1]'].includes(new URL(root).hostname))
const server = !process.env.URL && spawn(process.execPath, ['server/index.ts'], { env: { ...process.env, PORT:port } })
const errors = []
let browser

async function start(disabled = false, practice) {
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
      const scissor = gl.scissor
      window.jadeDrawSizes = []
      window.jadeAreas = []
      let area = 32
      gl.scissor = function(x,y,w,h) {
        area = 32*w*h/(this.drawingBufferWidth*this.drawingBufferHeight)
        return scissor.call(this,x,y,w,h)
      }
      window.resources = [0,0]
      for (const [i,key] of ['createTexture','createProgram'].entries()) {
        const allocate = gl[key]
        gl[key] = function(...args) {
          window.resources[i]++
          return allocate.apply(this,args)
        }
      }
      gl.drawElementsInstanced = function(...args) {
        // The shadow pass uses a six-index plane. Count only lathed counters.
        if (args[1] > 100) {
          window.jadeDrawSizes.push(args[4])
          window.jadeAreas.push(area)
        }
        return draw.apply(this,args)
      }
    }
  }, disabled)
  if (practice) {
    await page.addInitScript(game=>{
      sessionStorage.setItem('mist-entered','1')
      sessionStorage.setItem('mist-practice-v2',JSON.stringify(game))
      localStorage.setItem('mist-appearance-v1',JSON.stringify({pieces:'snow'}))
    }, practice)
  }
  await page.goto(root)
  if (!practice) await enter(page)
  return page
}

async function change(page, value) {
  await action(page,'對局設定')
  await page.getByLabel('棋子畫質').selectOption(value)
  await click(page,'關閉')
}

async function visible(page, quality, finish = 'jade') {
  const canvas = page.locator('main .jade-layer')
  const token = page.locator('main .stone').first()
  if (quality === 'low') {
    await canvas.waitFor({state:'detached'})
    assert.equal(await token.evaluate(t=>getComputedStyle(t).opacity),'1')
    const rendered = await token.locator('.token').evaluate(el=>getComputedStyle(el).backgroundImage)
    assert.match(rendered,new RegExp('/'+finish+'-render-(back|red|black)\\.webp'))
  } else {
    await page.locator('.jade-layer[data-quality='+quality+'][data-ready]').waitFor()
    assert.equal(await token.evaluate(t=>getComputedStyle(t).opacity),'0')
    assert.equal(await canvas.evaluate(c=>getComputedStyle(c).pointerEvents),'none')
    assert.ok(await canvas.evaluate(c=>c.width >= c.clientWidth && c.height === Math.round(c.width/2)))
    assert.deepEqual(await canvas.boundingBox(),await page.locator('main .grid').boundingBox(),
      '3D 玉棋應精準覆蓋 32 格，範圍不含下方損子')
  }
}

async function setFinish(page, pieces) {
  await page.evaluate(pieces=>{
    const key = 'mist-appearance-v1'
    localStorage.setItem(key,JSON.stringify({pieces}))
    window.dispatchEvent(new StorageEvent('storage',{key}))
  },pieces)
  await page.locator('main .jade-layer[data-finish="'+pieces+'"]').waitFor()
}

// Switch pieces as another tab saving the same profile would. Confirm changes
// in actual pixels on a stationary board, not just data attributes and classes.
async function finishTest(page) {
  const canvas = await page.locator('main .jade-layer').elementHandle()
  const baseline = await page.evaluate(()=>window.resources)
  const signatures = new Set()
  for (const pieces of pieceStyles) {
    await setFinish(page,pieces)
    const sample = await canvas.evaluate(c=>{
      if (!c.isConnected) throw Error('Replacing the theme remounted the WebGL canvas')
      const gl = c.getContext('webgl2')
      const side = Math.floor(c.width / 8)
      const bytes = new Uint8Array(side * side * 4)
      gl.readPixels(0,0,side,side,gl.RGBA,gl.UNSIGNED_BYTE,bytes)
      return bytes.reduce((a,b)=>Math.imul(a^b,16777619),2166136261)
    })
    assert.ok(!signatures.has(sample),'棋子背面須有獨立圖樣 '+pieces)
    signatures.add(sample)
    const sources = await page.locator('.app').evaluate(async el=>{
      const style = getComputedStyle(el)
      return Promise.all(['back','red','black'].map(async side=>{
        const img = new Image()
        img.src = style.getPropertyValue('--piece-'+side).trim().match(/^url\(["']?(.*?)["']?\)$/)[1]
        await img.decode()
        return img.src
      }))
    })
    assert.ok(sources.every(url=>url.includes('/'+pieces+'-render-')))
  }
  assert.deepEqual(await page.evaluate(()=>window.resources),baseline,'切換造型不重編著色器、不額外配置紋理')
}

async function compareRedraw(page) {
  // Changing the finish invalidates the entire scene without changing a move.
  const capture = () => page.locator('main .jade-layer').evaluate(c=>{
    const gl = c.getContext('webgl2')
    const bytes = new Uint8Array(c.width*c.height*4)
    gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,bytes)
    return bytes.reduce((a,b)=>Math.imul(a^b,16777619),2166136261)
  })
  const partial = await capture()
  await setFinish(page,'jade')
  await setFinish(page,'snow')
  assert.equal(await capture(),partial,'局部繪製後的棋子、陰影與透明區域須與整盤重畫一致')
}

async function exchangeTest() {
  const p = await start(false,fixture())
  await visible(p,'high')
  await setFinish(p,'plain')
  // Sample inside the printed rings of the two rooks and the back of H4.
  const colours = await p.locator('main .jade-layer').evaluate(c=>{
    const gl = c.getContext('webgl2')
    const cell = c.width/8, size = Math.floor(cell*.4)
    const rgba = new Uint8Array(size*size*4)
    return [[1,0],[1,1],[7,3]].map(([x,y])=>{
      gl.readPixels((x+.3)*cell,(3-y+.3)*cell,size,size,gl.RGBA,gl.UNSIGNED_BYTE,rgba)
      let white=0, red=0, black=0, green=0
      for (let i=0; i<rgba.length; i+=4) {
        const r=rgba[i], g=rgba[i+1], b=rgba[i+2]
        if (rgba[i+3]<240) continue
        if (Math.min(r,g,b)>220) white++
        if (r>Math.max(g,b)+90) red++
        if (Math.max(r,g,b)<60) black++
        if (g>r+30 && g>b+15) green++
      }
      return {white,red,black,green,total:size*size}
    })
  })
  const [b1,b2,h4] = colours
  assert.ok(b1.white && b1.red && b2.white && b2.black && h4.green > .95*h4.total, JSON.stringify(colours))
  await setFinish(p,'snow')
  await p.locator('main .spell.swap').tap()
  await p.locator('main .square[data-at="1"]').tap()
  await p.locator('main .square[data-at="1"][aria-pressed="true"]').waitFor()
  await p.waitForTimeout(350)
  await compareRedraw(p)
  await p.locator('main .square[data-at="31"]').tap()
  await p.waitForFunction(()=>JSON.parse(sessionStorage.getItem('mist-practice-v2')).match.game.history
    .some(({action})=>action.skill==='swap' && action.from===1 && action.to===31))
  await p.locator('.turn').filter({hasText:'你的回合'}).waitFor()
  await p.waitForTimeout(950)
  await compareRedraw(p)
  await p.close()
}

try {
  if (server) await once(server.stdout,'data')
  const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
  browser = await chromium.launch({ executablePath, args:['--enable-unsafe-swiftshader'] })
  const p = await start()
  await visible(p,'high')
  await p.waitForFunction(()=>window.jadeDrawSizes.includes(32))
  await finishTest(p)
  await change(p,'low')
  await visible(p,'low','snow')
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
  // An interior flip has eight occupied neighbours, including any CPU opener.
  await p.locator('main .square:not(.open):is([data-at="11"],[data-at="12"],[data-at="19"],[data-at="20"])').first().tap()
  await p.waitForFunction(before=>window.jadeDrawSizes.length > before+1,before)
  const [instances,area] = await p.evaluate(i=>[window.jadeDrawSizes[i],window.jadeAreas[i]],before)
  console.log('中央翻面首幀 ·',instances,'顆棋身 ·',area.toFixed(3),'格重繪面積')
  assert.ok(instances > 0 && instances <= 5,'中央翻面時不可重繪對角鄰棋，實際繪製 ' + instances + ' 顆')
  assert.ok(area > 0 && area < 1.6,'翻面首幀重繪範圍過大，實際為 ' + area + ' 格')
  await p.locator('.turn').filter({hasText:'你的回合'}).waitFor()
  await p.waitForTimeout(950)
  const idle = await draws()
  await p.waitForTimeout(280)
  assert.equal(await draws(), idle, '閒置棋盤不重繪')
  await compareRedraw(p)
  const state = () => squares.evaluateAll(items=>items.map(el=>el.ariaLabel))
  const after = await state()
  const layer = await p.locator('.jade-layer').elementHandle()
  await p.setViewportSize({width:390,height:844})
  await turnLandscape(p)
  assert.ok(await layer.evaluate(c=>c === document.querySelector('.jade-layer')), '旋轉保留同一個 3D 棋盤')
  await visible(p,'standard')
  assert.deepEqual(await state(),after)
  await p.locator('.jade-layer').evaluate(c=>c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext())
  await visible(p,'low','snow')
  assert.deepEqual(await state(),after)
  await p.emulateMedia({reducedMotion:'reduce'})
  await p.locator('main .square:not(.open)').first().tap()
  await p.locator('main .square.latest .flipping').first().waitFor()
  assert.equal(await p.locator('main .grid').evaluate(grid=>grid.getAnimations({subtree:true}).length),0,
    '減少動態模式保留操作，不旋轉棋子或播放粒子')
  await p.close()
  await exchangeTest()
  const unsupported = await start(true)
  await visible(unsupported,'low')
  await click(unsupported,'開始擲骰')
  await unsupported.locator('.rolling').first().waitFor()
  await unsupported.close()
  assert.deepEqual(errors,[])
  console.log('✔ 八款棋子共用 3D 資源、翻面裁剪、選棋與移形像素、手機 32 格操作、旋轉、切換畫質、減少動態與 WebGL 中斷後保留造型')
} finally {
  await browser?.close()
  if (server) server.kill()
}
