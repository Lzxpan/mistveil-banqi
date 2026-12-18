// Production CSS and components with synthetic capture lists. 16:16 stresses
// the geometry only. tests/variants.mjs separately plays a legal 16:1 finish.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium, webkit } from 'playwright-core'
import { themes } from '../src/appearance.ts'
import { glyph } from '../src/game/rules.ts'
import { fixture } from './touch-fixture.mjs'

const port = process.env.TEST_PORT || 3534
const engine = process.env.TEST_ENGINE === 'webkit' ? webkit : chromium
const sizes = [[427,240],[568,320],[640,360],[844,390],[1280,720],[1366,768],[1920,1080]]
const counts = [[16,1],[1,16],[12,7],[7,12],[0,0],[1,0],[4,4],[5,5],[8,8],[16,16]]
const ranks = 'king guard elephant rook horse cannon pawn guard elephant rook horse cannon pawn pawn pawn pawn'.split(' ')
const server = spawn(process.execPath,['server/index.ts'],{env:{...process.env,PORT:port},stdio:['ignore','pipe','inherit']})
let browser
try {
  await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('伺服器啟動失敗')})])
  const executablePath = engine === webkit ? webkit.executablePath() :
    process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
  browser = await engine.launch({executablePath})
  for (const n of counts) {
    const game = fixture()
    const move = game.match.game.history.find(h=>h.captured)
    const lists = ['black','red'].map((side,i)=>ranks.slice(0,n[i]).map(rank=>({side,rank})))
    game.match.game.history = lists.flat().map(captured=>({...move,captured}))
    const page = await browser.newPage({locale:'zh-TW'})
    page.setDefaultTimeout(20000)
    await page.addInitScript(game=>{
      sessionStorage.setItem('mist-entered','1')
      sessionStorage.setItem('mist-practice-v2',JSON.stringify(game))
      localStorage.setItem('mist-profile-ready','1')
      localStorage.setItem('mist-nickname',JSON.stringify('春江潮水連海平海上明月共'))
      localStorage.setItem('mist-preferences',JSON.stringify({quality:'low',motion:false,dialogue:false}))
    },game)
    await page.goto('http://127.0.0.1:'+port)
    await page.locator('.loss-tray').waitFor()
    await page.evaluate(()=>document.fonts.ready)
    assert.deepEqual(await page.locator('.lost-stone').allTextContents(),lists.flat().map(p=>glyph(p)))
    const metrics = []
    for (const [width,height] of sizes) {
      await page.setViewportSize({width,height})
      const result = await page.evaluate(()=>{
        const rect = el=>el.getBoundingClientRect()
        const wood = rect(document.querySelector('.wood'))
        const errors = []
        for (const el of document.querySelectorAll('.player')) {
          const face = rect(el.querySelector('.portrait'))
          const player = rect(el)
          if (Math.abs(face.width-face.height)>1 || face.width>player.width+1 ||
              face.top<player.top-.5 || face.bottom>player.bottom+.5) errors.push('頭像形狀或位置錯誤')
        }
        let diameter, font
        const diameters = Array.from(document.querySelectorAll('.losses'),side=>{
          const box = rect(side)
          let previous
          const rows = new Set()
          for (const piece of side.querySelectorAll('.lost-stone')) {
            const r = rect(piece)
            const size = parseFloat(getComputedStyle(piece).fontSize)
            const ratio = size/r.width
            diameter ??= r.width
            font ??= size
            if (Math.abs(r.width-diameter)>.05 || Math.abs(size-font)>.05)
              errors.push('全盤損子必須等大，字級也必須相同')
            if (r.top<wood.bottom-.5 || r.bottom>innerHeight+.5 || r.left<box.left-.5 ||
                r.right>box.right+.5 || r.top<rect(side.querySelector('.loss-title')).bottom-.5)
              errors.push('損子與標題重疊或超界')
            if (ratio<.48 || ratio>.52 || Math.abs(r.width-r.height)>.5) errors.push('損子比例錯誤')
            if (previous && (Math.abs(previous.top-r.top)<1 ? previous.right>r.left+.5 : previous.bottom>r.top+.5))
              errors.push('損子順序或間距錯誤')
            previous = r
            rows.add(Math.round(r.top))
          }
          const count = side.querySelectorAll('.lost-stone').length
          if (rows.size>2 || ((count<=4 || (innerWidth===640 && count===5)) && rows.size>1))
            errors.push('少量損子應單排，最多兩排')
          return previous ? Number(previous.width.toFixed(1)) : 0
        })
        return {errors,diameters}
      })
      assert.deepEqual(result.errors,[],JSON.stringify({width,height,n,result}))
      metrics.push(width+'='+result.diameters.join('/'))
    }
    if (n[0]===16 && n[1]===16) {
      await page.setViewportSize({width:844,height:390})
      for (const id of Object.keys(themes)) {
        await page.evaluate(async id=>{
          document.querySelector('.app').dataset.pieces=id
          for (const side of ['red','black']) {
            const stone = document.querySelector('.lost-stone.'+side)
            const url = getComputedStyle(stone).backgroundImage.split('"')[1]
            if (!url.endsWith('/'+id+'-render-'+side+'.webp')) throw Error(url)
            const image = new Image()
            image.src=url
            await image.decode()
          }
        },id)
        if (process.env.SHOTS) await page.screenshot({path:process.env.SHOTS+'/loss-'+id+'.png'})
      }
    }
    await page.close()
    console.log(engine.name(),n.join(':'),metrics.join(' '))
  }
} finally {
  await browser?.close()
  server.kill()
}
