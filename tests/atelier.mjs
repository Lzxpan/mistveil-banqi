// npm run build && npm run test:atelier. Also accepts a local standalone file.
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { themes, people } from '../src/appearance.ts'
import { samples } from '../src/samples.ts'

const port = process.env.TEST_PORT || 3640
const offline = process.argv[2]
const origin = 'http://127.0.0.1:' + port + '/'
const server = offline ? null : spawn(process.execPath, ['server/index.ts'], { env:{...process.env,PORT:port} })
const errors = []
let browser
try {
  if (server) await once(server.stdout,'data')
  browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH||
    ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync),args:['--enable-unsafe-swiftshader']})
  const p = await browser.newPage({viewport:{width:1280,height:720},locale:'zh-TW'})
  p.setDefaultTimeout(8000)
  p.on('pageerror',e=>errors.push(e.message))
  p.on('response',r=>{if(r.status()>=400) errors.push(r.url())})
  // Managed Chromium blocks file://. Fulfil only the HTML from disk, with no
  // listening server. All further HTTP requests, even same-origin, must fail.
  if (offline) await p.route(/^https?:/,r=>{
    if (r.request().url()===origin && r.request().resourceType()==='document') {
      return r.fulfill({path:offline, contentType:'text/html; charset=utf-8'})
    }
    errors.push(r.request().url())
    return r.abort()
  })
  await p.addInitScript(()=>{
    const start = AudioBufferSourceNode.prototype.start
    window.voices = []
    AudioBufferSourceNode.prototype.start = function(...args){
      if(this.buffer && this.buffer.duration >= .7) window.voices.push(this.buffer.duration)
      return start.apply(this,args)
    }
    localStorage.setItem('mist-preferences',JSON.stringify({music:false,sound:false,autoFullscreen:false,motion:false}))
  })
  const btn = (s,name)=>s.getByRole('button',{name,exact:true})
  const panel = p.getByRole('dialog',{name:'造型與角色'})
  const plain = btn(panel.locator('.catalogue'),'傳統素色')
  const pick = name=>btn(panel.locator('.catalogue'),name).click()
  const tab = name=>btn(panel.locator('nav'),name).click()
  const shot = async name=>{if (process.env.SHOTS) {
    await p.waitForTimeout(180)
    await p.screenshot({path:process.env.SHOTS+'/'+name+'.jpg',quality:93})
  }}
  await p.goto(origin)
  await p.locator('.cover').waitFor()
  if(!await panel.isVisible())await btn(p,'造型與角色').click()
  assert.equal(await plain.count(),0,'傳統素色僅為棋子樣式')
  for(const [id,[name]] of Object.entries(themes)){
    await pick(name)
    await p.locator('.showcase[data-board="'+id+'"][data-pieces="'+id+'"] .scene').evaluate(i=>i.decode())
    assert.equal(await panel.locator('.tableau .square').count(),32)
    assert.equal(await panel.locator('.tableau .sealed').count(),1)
    await shot('sample-'+id)
  }
  await tab('電腦對手')
  for (const [id,takes] of Object.entries(samples)) {
    const name = people[id][0]
    await pick(name)
    await panel.locator('.speaker img').evaluate(i=>i.decode())
    for(const [index,text] of takes.entries()) {
      const button = panel.locator('.takes button').nth(index)
      assert.ok((await button.innerText()).includes(text))
      const before = await p.evaluate(()=>window.voices.length)
      await button.click()
      await p.waitForFunction(n=>window.voices.length>n,before)
      const mood = index ? 'sad' : 'happy'
      const path = 'art/expressions/' + id + '-' + mood + '.webp'
      const paired = await panel.locator('.speaker img[data-mood="'+mood+'"]').evaluate(async (img,{path,offline})=>{
        await img.decode()
        const expected = offline ? document.getElementById('asset-'+path)?.textContent : '/' + path
        return img.getAttribute('src') === expected
      },{path,offline:!!offline})
      assert.ok(paired,path)
    }
  }
  assert.equal(await p.evaluate(()=>window.voices.length),20)
  await pick('小桃')
  for(const [width,height] of [[1366,768],[640,360],[427,240],[844,390],[768,1024]]) {
    await p.setViewportSize({width,height})
    const layout = await panel.evaluate(panel=>{
      const list = Array.from(panel.querySelectorAll('.catalogue button'), e=>e.getBoundingClientRect())
      return {overlap:list.some((a,i)=>list.slice(i+1).some(b=>a.bottom>b.top+1 && a.top+1<b.bottom && a.left+1<b.right && b.left+1<a.right)),
        width:panel.scrollWidth-panel.clientWidth,
        height: panel.scrollHeight-panel.clientHeight}
    })
    assert.equal(layout.overlap,false,JSON.stringify({width,height,layout}))
    assert.ok(layout.width<=1 && layout.height<=2,JSON.stringify({width,height,layout}))
    await shot('speaker-'+width)
  }
  await p.setViewportSize({width:844,height:390})
  await tab('我的頭像'); await pick('阿澈')
  await tab('背景'); await pick('電光雨港')
  assert.equal(await plain.count(),0)
  await tab('棋盤'); await pick('螺鈿貝母')
  assert.equal(await plain.count(),0)
  await tab('棋子')
  assert.equal(await plain.count(),1,'棋子清單應提供傳統素色')
  await plain.click()
  assert.equal(await plain.getAttribute('aria-pressed'),'true')
  const preview = panel.locator('.showcase[data-board=sea][data-pieces=plain]')
  assert.equal(await preview.locator('.scene-name strong').innerText(),'傳統素色')
  // Check the actual low-power counter textures and the live text drawn over them.
  for (const side of ['back','red','black']) {
    const sample = await preview.locator('.tableau .token.'+side).first().evaluate(async (el,side)=>{
      const style = getComputedStyle(el)
      const url = style.backgroundImage.match(/^url\("(.+)"\)$/)?.[1]
      if (!url) throw Error('缺少棋子貼圖 '+side)
      const img = new Image()
      img.src = url
      await img.decode()
      const ctx = document.createElement('canvas').getContext('2d')
      ctx.drawImage(img,0,0,100,100)
      const center = Array.from(ctx.getImageData(50,50,1,1).data)
      const base = ctx.getImageData(50,90,1,10).data
      const greenBase = base.some((g,i)=>i%4 === 1 && g > base[i-1]+30 && g > base[i+1]+15 && base[i+2] > 200)
      const ink = style.color.match(/\d+/g).map(Number)
      return {center,ink,greenBase,inline:url.startsWith('data:image/webp;'),path:new URL(url).pathname.split('/').pop()}
    },side)
    if (offline) assert.ok(sample.inline)
    else assert.equal(sample.path,'plain-render-'+side+'.webp')
    const [r,g,b,a] = sample.center
    assert.ok(a > 245 && (side === 'back' ? g > r+30 && g > b+15 : Math.min(r,g,b)>220),side+' '+sample.center)
    assert.ok(sample.greenBase,side+' 棋子下緣須露出綠色底座')
    const [red,green,blue] = sample.ink
    if (side === 'red') assert.ok(red > Math.max(green,blue)+90,'紅字')
    if (side === 'black') assert.ok(Math.max(red,green,blue)<60,'黑字')
  }
  await shot('sample-plain')
  await btn(panel,'套用造型').click()
  await panel.waitFor({state:'hidden'})
  await p.reload()
  await p.locator('.app[data-pieces=plain][data-scene=neon][data-board=sea]').waitFor()
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('mist-appearance-v1'))),
    {pieces:'plain',background:'neon',board:'sea',opponentId:'tao',avatarId:'che'})
  if(!await panel.isVisible())await btn(p,'造型與角色').click()
  await tab('棋子')
  assert.equal(await plain.getAttribute('aria-pressed'),'true')
  await pick('冰雪琺瑯')
  assert.equal(await plain.getAttribute('aria-pressed'),'false')
  console.log('✔ 傳統素色獨立混搭、綠底白面與紅黑字、重整還原及切回舊樣式')
  await btn(panel,'套用造型').click()
  await panel.waitFor({state:'hidden'})
  await p.locator('.app[data-pieces=snow][data-scene=neon][data-board=sea]').waitFor()
  await p.reload()
  await p.locator('.app[data-pieces=snow][data-scene=neon][data-board=sea]').waitFor()
  if(await panel.isVisible()) await btn(panel,'關閉').click()
  await btn(p,'電腦對戰').click()
  await btn(p,'開始擲骰').waitFor()
  assert.equal(await p.locator('.top .who strong').innerText(),'小桃')
  await btn(p,'開始擲骰').click()
  await btn(p,'造型與角色').click()
  await tab('電腦對手'); await pick('狐九')
  await tab('我的頭像'); await pick('赤焰')
  await btn(panel,'套用造型').click()
  await panel.waitFor({state:'hidden'})
  assert.equal(await p.locator('.top .who strong').innerText(),'小桃')
  await p.reload()
  await p.locator('.match .top .who').waitFor()
  assert.equal(await p.locator('.top .who strong').innerText(),'小桃')
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('mist-appearance-v1')).opponentId),'hu')
  assert.deepEqual(errors,[])
  console.log('✔ 七套棋境、十位新棋手全部 20 句試聽及對應表情、混搭預覽、五種尺寸、首擲鎖定與重整',offline?'（離線，無外部連線）':'')
}finally{
  await browser?.close()
  server?.kill()
}
