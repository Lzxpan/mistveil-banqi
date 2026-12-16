// Recreate full public histories from legal moves. All pages use isolated local storage.
import { chromium } from 'playwright-core'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { paired, repeat, resignation } from './review-fixtures.mjs'
import { freshGame } from '../src/game/storage.ts'
import { sealDuel } from './progress.mjs'
import { click } from './navigation.mjs'

const port=process.env.TEST_PORT||3527
const server=spawn(process.execPath,['server/index.ts'],{env:{...process.env,PORT:port},stdio:['ignore','pipe','inherit']})
const root='http://127.0.0.1:'+port
const errors=[]
let browser
const snap=async (p,label)=>{
  if(!process.env.SHOTS) return
  mkdirSync(process.env.SHOTS,{recursive:true})
  await p.evaluate(()=>document.fonts.ready)
  await p.waitForTimeout(450)
  await p.screenshot({path:process.env.SHOTS+'/'+label+'.png'})
}
async function show(match,wide=false){
  const p=await browser.newPage({viewport:wide?{width:1366,height:768}:{width:844,height:390},locale:'zh-TW',hasTouch:!wide})
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(8500)
  const data={...freshGame(),match,dice:null,opening:false}
  await p.addInitScript(local=>{
    sessionStorage.setItem('mist-entered','1')
    sessionStorage.setItem('mist-practice-v2',JSON.stringify(local))
    localStorage.setItem('mist-preferences',JSON.stringify({sound:false,music:false,dialogue:false,voice:false,autoFullscreen:false,motion:false,quality:'low'}))
  },data)
  if (process.env.REVIEW_BASELINE) {
    await p.route('**/*',req=>{
      const name = new URL(req.request().url()).pathname
      if (!/^\/mistveil-banqi\/[a-z0-9./_-]*$/i.test(name)) return req.abort()
      return req.fulfill({path: 'dist-pages/' + (name.slice('/mistveil-banqi/'.length) || 'index.html')})
    })
    await p.goto(root+'/mistveil-banqi/')
  } else await p.goto(root)
  await p.locator('main .square').first().waitFor()
  if (match.game.result) {
    await p.locator('.again').waitFor()
    if (!await p.locator('dialog[open]').isVisible()) await click(p,'對局結果')
    await p.locator('dialog[open]').waitFor()
  }
  return p
}
const turns=p=>p.locator('.turning-points button')
const index=p=>p.getByRole('slider',{name:'棋譜進度'}).inputValue()
try{
  await once(server.stdout,'data')
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'})
  const old=!!process.env.REVIEW_BASELINE
  for(const ply of [6,8]){
    const m=repeat(ply)
    const p=await show(m,ply===6)
    await snap(p,'repeat-'+ply)
    if(!old){
      const modal=p.getByRole('dialog',{name:'和棋',exact:true})
      assert.equal(await modal.locator('.end-reason').innerText(),'三次重複，印分不作裁決')
      assert.equal(await modal.locator('.end-count b').innerText(),m.game.scores.join(' 比 '))
      await turns(p).first().click()
      assert.equal(await index(p),String(ply+1))
      const positions=[]
      for(const [i,at] of [ply+1,ply+5,ply+9].entries()){
        await turns(p).nth(i).click()
        assert.equal(await index(p),String(at))
        positions.push(await p.locator('dialog .mini .square').evaluateAll(ns=>ns.map(n=>n.getAttribute('aria-label'))))
      }
      assert.equal(positions[0].length,32)
      assert.deepEqual(positions[0],positions[2])
      assert.deepEqual(positions[0],positions[1])
      await snap(p,'repeat-review-'+ply)
      await click(p,'關閉')
      assert.equal(await p.evaluate(()=>JSON.parse(sessionStorage.getItem('mist-practice-v2')).match.game.history.length),ply+9)
    }
    await p.close()
  }
  const r=resignation()
  const resign=await show(r,true)
  assert.deepEqual(r.game.scores,[4,3])
  if(!old){
    assert.equal(await resign.locator('.end-reason').innerText(),'對手認輸')
    assert.equal(await turns(resign).count(),0)
  }
  await snap(resign,'resign')
  await resign.close()
  for (const wide of [false,true]) {
    const p=await show(paired,wide)
    await snap(p,'decisive-'+(wide?'desktop':'phone'))
    if(!old){
      assert.match(await p.locator('.turning-points').innerText(),/新印落在 A2/)
      await turns(p).first().click()
      assert.equal(await index(p),'12')
      assert.equal(await p.locator('dialog .sealed').getAttribute('data-at'),'8')
      await turns(p).last().click()
      assert.equal(await index(p),'13')
      assert.equal(await p.locator('dialog .sealed').count(),0)
      assert.equal(await p.locator('dialog').evaluate(e=>e.scrollWidth>e.clientWidth+1),false)
    }
    await p.close()
    const q=await show(sealDuel(),wide)
    await snap(q,'rival-'+(wide?'desktop':'phone'))
    await q.close()
  }
  assert.deepEqual(errors,[])
  console.log(old?'Captured 2.0.0 baseline':'✔ 勝負與印分分列、兩組三次重複跳轉、4 比 3 認輸、換印決勝兩手回看及紀錄一致')
}finally{
  await browser?.close()
  server.kill()
}
