// Check our install entry point, not OS installation. Prompt events are simulated.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { chromium, devices, webkit } from 'playwright-core'
import { button, click } from './navigation.mjs'
import { freshGame } from '../src/game/storage.ts'

const port = process.env.TEST_PORT || 3558
const server = spawn(process.execPath,['server/index.ts'],{env:{...process.env,PORT:port},stdio:['ignore','pipe','inherit']})
const root = 'http://127.0.0.1:' + port + '/'
const errors = []
let browser
async function cover(ua,standalone = false,resume = false) {
  const page = await browser.newPage({
    ...(ua === 'iPhone' ? devices['iPhone 13 landscape'] : {viewport:{width:844,height:390},hasTouch:true,userAgent:ua}),
    locale:'zh-TW', reducedMotion:'reduce',
  })
  page.setDefaultTimeout(12000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(({standalone,practice})=>{
    Object.defineProperty(navigator,'standalone',{ value:standalone })
    Object.defineProperty(navigator,'install',{ value:undefined, configurable:true })
    localStorage.setItem('mist-profile-ready','1')
    if (practice) sessionStorage.setItem('mist-practice-v2',JSON.stringify(practice))
  },{standalone,practice:resume ? {...freshGame(),dice:null,opening:false} : null})
  await page.goto(root)
  await button(page,resume ? '繼續對局' : '電腦對戰').waitFor()
  return page
}

try {
  await once(server.stdout,'data')
  browser = process.env.TEST_BROWSER === 'webkit' ? await webkit.launch({executablePath:webkit.executablePath()}) :
    await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium'})
  const p = await cover('Mozilla/5.0 (Android 14) Chrome/133 Mobile',false,true)
  const install = button(p,'加到桌面')
  assert.ok(await install.isVisible(),'首頁須有加到桌面入口')
  for (const [width,height] of [[1366,768],[844,390],[640,360],[568,320],[427,240]]) {
    await p.setViewportSize({width,height})
    const fits = await p.locator('.cover button').evaluateAll(els=>els.every(el=>{
      const r = el.getBoundingClientRect()
      return r.top >= 0 && r.bottom <= innerHeight + 1 && r.left >= 0 && r.right <= innerWidth + 1 &&
        el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
    }))
    assert.ok(fits,width+'×'+height+' 首頁所有按鈕皆可觸及')
  }
  await install.click()
  const help = p.getByRole('dialog',{name:'加到桌面'})
  assert.match(await help.innerText(),/加入主畫面/)
  await click(help,'關閉')
  const prevented = await p.evaluate(()=>{
    const event = new Event('beforeinstallprompt',{cancelable:true})
    window.prompts = 0
    event.prompt = async () => { window.prompts++; return {outcome:'dismissed'} }
    event.userChoice = Promise.resolve({outcome:'dismissed'})
    return !dispatchEvent(event)
  })
  assert.ok(prevented)
  await install.click()
  assert.equal(await p.evaluate(()=>window.prompts),1)
  assert.ok(await help.isHidden())
  await install.click()
  assert.ok(await help.isVisible(),'已消耗的安裝事件不可重用')
  await click(help,'關閉')
  await p.evaluate(()=>dispatchEvent(new Event('appinstalled')))
  await install.waitFor({state:'hidden'})

  const manifestUrl = await p.locator('link[rel=manifest]').evaluate(e=>e.href)
  const response = await p.request.get(manifestUrl)
  assert.match(response.headers()['content-type'],/application\/manifest\+json/)
  const manifest = await response.json()
  assert.equal(manifest.display,'standalone')
  const launch = new URL(manifest.start_url,manifestUrl)
  assert.equal(launch.href,new URL('./',manifestUrl).href)
  assert.equal(new URL(manifest.scope,manifestUrl).href,launch.href)
  assert.ok((await p.request.get(launch.href)).ok())
  const apple = await p.locator('link[rel=apple-touch-icon]').evaluate(e=>e.href)
  assert.ok(manifest.icons.some(i=>i.sizes==='192x192'))
  assert.ok(manifest.icons.some(i=>i.sizes==='512x512'))
  assert.ok(manifest.icons.some(i=>i.purpose==='maskable'))
  for (const {src,sizes} of [...manifest.icons,{src:apple,sizes:'180x180'}]) {
    const image = await p.request.get(new URL(src,manifestUrl).href)
    assert.equal(image.headers()['content-type'],'image/png')
    const png = await image.body()
    assert.equal([png.readUInt32BE(16),png.readUInt32BE(20)].join('x'),sizes)
  }
  await p.close()
  const ios = await cover('iPhone')
  await button(ios,'加到桌面').tap()
  assert.match(await ios.getByRole('dialog',{name:'加到桌面'}).innerText(),/分享[\s\S]*加入主畫面/)
  await ios.close()
  const desktop = await cover('Mozilla/5.0 (Windows NT 10.0) Chrome/133')
  await click(desktop,'加到桌面')
  assert.match(await desktop.getByRole('dialog',{name:'加到桌面'}).innerText(),/建立捷徑/)
  await desktop.close()
  const standalone = await cover(undefined,true)
  assert.ok(await button(standalone,'加到桌面').isHidden())
  assert.deepEqual(errors,[])
  console.log('Install entry, one-use prompt, mobile and desktop guidance, standalone display, manifest and icons passed.')
} finally {
  await browser?.close()
  server.kill()
}
