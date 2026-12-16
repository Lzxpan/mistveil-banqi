// Run after node scripts/study-viewer.mjs, without a network or file:// access.
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'

const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'})
try {
 const p=await browser.newPage({viewport:{width:1080,height:755}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',r=>{if(r.url().startsWith('http'))errors.push(r.url())})
 await p.setContent((await import('node:fs')).readFileSync('scratch/qa201/Replay.html','utf8'))
 assert.deepEqual(errors,[])
 assert.equal(await p.locator('#record').inputValue(),'B03-A-0')
 assert.equal(await p.locator('.cell').count(),32)
 if(process.env.SHOTS) await p.screenshot({path:'scratch/qa201/viewer.png'})
 await p.locator('#switch').click()
 assert.equal(await p.locator('#record').inputValue(),'B03-B-0')
 assert.match(await p.locator('#draw').innerText(),/B2.*G2/)
 await p.locator('#next').click()
 await p.locator('#next').click()
 assert.match(await p.locator('#turn').innerText(),/甲勝/)
 for (const b of await p.locator('#picks button').all()){
  await b.click()
  const label=await p.locator('#record').inputValue()
  if(label.startsWith('T')){
    assert.ok(await p.locator('#switch').isHidden())
    if(label==='T2'){
      assert.equal(await p.locator('#repeated > button').count(),3)
      const positions=[]
      for(const btn of await p.locator('#repeated > button').all()){
        await btn.click()
        positions.push(await p.locator('#board').getAttribute('aria-label'))
      }
      assert.equal(new Set(positions).size,1)
      assert.match(await p.locator('#turn').innerText(),/和棋/)
    }
    continue
  }
  await p.locator('#switch').click()
  assert.notEqual(await p.locator('#record').inputValue(),label)
  await p.locator('#switch').click()
  assert.equal(await p.locator('#record').inputValue(),label)
 }
 assert.equal((await p.evaluate(()=>books.length)),1222)
 for(const [width,height] of [[844,390],[640,360],[390,844],[1280,720]]){
   await p.setViewportSize({width,height})
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false)
 }
 assert.deepEqual(errors,[])
 console.log('OK: 1222 offline records, paired switching, no network requests')
}finally{await browser.close()}
