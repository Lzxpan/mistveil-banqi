// Recreate full public histories from legal moves. All pages use isolated local storage.
import { chromium, webkit } from 'playwright-core'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { classicSweep, paired, repeat, resignation } from './review-fixtures.mjs'
import { replay } from '../src/game/table.ts'
import { freshGame } from '../src/game/storage.ts'
import { readSave, sealDuel, waitForSave } from './progress.mjs'
import { action, button, click, enter } from './navigation.mjs'

const port=process.env.TEST_PORT||3527
const useWebkit=process.env.TEST_BROWSER==='webkit'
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
async function client(wide=false){
  const p=await browser.newPage({
    viewport:wide?{width:1366,height:768}:{width:844,height:390},locale:'zh-TW',hasTouch:!wide,
    reducedMotion:useWebkit?'reduce':'no-preference',
  })
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(useWebkit?20000:8500)
  await p.addInitScript(()=>{
    localStorage.setItem('mist-profile-ready','1')
    localStorage.setItem('mist-preferences',JSON.stringify({sound:false,music:false,dialogue:false,voice:false,autoFullscreen:false,motion:false,quality:'low'}))
  })
  return p
}
async function show(match,wide=false){
  const p=await client(wide)
  const data={...freshGame(),match,dice:null,opening:false}
  await p.addInitScript(local=>{
    sessionStorage.setItem('mist-entered','1')
    sessionStorage.setItem('mist-practice-v2',JSON.stringify(local))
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
    // Only archived 2.0.0 screenshot runs may manually open the summary.
    if (process.env.REVIEW_BASELINE) {
      await p.locator('.again').waitFor()
      if (!await p.locator('dialog[open]').isVisible()) await click(p,'對局結果')
      await p.locator('dialog[open]').waitFor()
    } else {
      await p.locator('dialog[open] .end-reason').waitFor()
    }
  }
  return p
}
const turns=p=>p.locator('.turning-points button')
const index=p=>p.getByRole('slider',{name:'棋譜進度'}).inputValue()
const dialog=(p,name)=>p.getByRole('dialog',{name,exact:true})

// Check the actual hit targets before Playwright gets a chance to scroll them.
async function forcedResult(p,title) {
  const result=dialog(p,title)
  await result.waitFor()
  const offset=await result.evaluate(async el=>{
    await document.fonts.ready
    await Promise.allSettled(el.getAnimations().map(a=>a.finished))
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
    const box=el.getBoundingClientRect()
    const board=document.querySelector('main .wood').getBoundingClientRect()
    return {
      x:box.left+box.width/2-(board.left+board.width/2),
      y:box.top-Math.max(6,board.top+(board.height-box.height)/2)
    }
  })
  assert.ok(Math.abs(offset.x)<2 && Math.abs(offset.y)<2,'結算浮窗應在棋盤中央 '+JSON.stringify(offset))
  assert.equal(await button(result,'關閉').count(),0)
  for (const name of ['再玩一局','回到首頁','回顧棋局']) {
    const target=button(result,name)
    assert.ok(await target.evaluate(el=>{
      const box=el.getBoundingClientRect()
      return box.left>=0 && box.right<=innerWidth+1 && box.top>=0 && box.bottom<=innerHeight+1 &&
        el.contains(document.elementFromPoint(box.left+box.width/2,box.top+box.height/2))
    }),JSON.stringify([p.viewportSize(),name]))
  }
  await p.keyboard.press('Escape')
  await p.mouse.click(2,2)
  assert.ok(await result.isVisible(),'終局不能靠 Esc 或點擊背景關閉')
  return result
}

async function classicEnding() {
  // Enter a legal position one move before elimination. Only the UI can
  // produce the 35th move or open the mandatory summary for this live game.
  const p=await show(replay(classicSweep().game,34))
  await p.setViewportSize({width:568,height:320})
  for (const at of [16,17]) await p.locator('main [data-at="'+at+'"]').click()
  const win=await forcedResult(p,'勝利')
  assert.equal(await win.locator('.result-mode').innerText(),'經典暗棋')
  assert.equal(await win.locator('.end-reason').innerText(),'對手棋子已全數被吃')
  const count=(await win.locator('.end-count').innerText()).replace(/\s/g,'')
  assert.match(count,/我方吃子16枚/)
  assert.match(count,/對手吃子0枚/)
  assert.match(count,/共35手/)
  assert.match(await win.locator('.final-move').innerText(),/A3 → B3/)
  assert.doesNotMatch(await win.innerText(),/靈印|奪印|印分/)
  await snap(p,'classic-win-568')
  await click(win,'回顧棋局')
  assert.equal(await index(p),'35')
  await click(p,'上一步')
  assert.equal(await index(p),'34')
  await click(p,'返回結果')
  await win.waitFor()
  assert.equal((await readSave(p)).classicStats.normal.win,0,'練習局不應寫入正式戰績')
  await click(win,'再玩一局')
  await button(p,'開始擲骰').waitFor()
  assert.equal(await button(p.locator('main .variant-picker'),'經典暗棋').getAttribute('aria-pressed'),'true')
  await p.close()

  const q=await show(classicSweep(1))
  const loss=await forcedResult(q,'落敗')
  assert.equal(await loss.locator('.end-reason').innerText(),'我方棋子已全數被吃')
  assert.match((await loss.locator('.end-count').innerText()).replace(/\s/g,''),/對手吃子16枚/)
  await click(loss,'回到首頁')
  await q.locator('.cover').waitFor()
  assert.equal(await q.locator('dialog[open]').count(),0)
  await q.close()
}

async function classicQuickMatch() {
  const players=await Promise.all([client(),client()])
  const [a,b]=players
  const both=fn=>Promise.all(players.map(fn))
  await both(async p=>{
    await p.goto(root)
    await enter(p,'線上對戰')
    await click(p.locator('dialog .variant-picker'),'經典暗棋')
    await click(p,'快速配對')
    await p.locator('.network').waitFor({state:'attached'})
  })
  const started=p=>p.locator('main .turn').filter({hasText:/你的回合|對手回合/})
  const retry=button(a,'重新擲骰')
  for (let label='開始擲骰'; ; label='重新擲骰') {
    // Wait for the server to acknowledge both rolls before checking a new tie.
    await both(async p=>{
      await click(p,label)
      await button(p,label).waitFor({state:'hidden'})
    })
    await started(a).or(retry).waitFor()
    if (await started(a).isVisible()) break
  }
  await both(p=>started(p).waitFor())
  await action(a,'提和')
  await click(b,'同意和棋')
  await both(async p=>{
    await p.setViewportSize({width:568,height:320})
    const draw=await forcedResult(p,'和棋')
    assert.equal(await draw.locator('.end-reason').innerText(),'雙方同意和棋')
    await button(draw,'重新配對').waitFor()
    await waitForSave(p,s=>s.classicStats.online.draw===1)
  })
  // A completed match must survive a reconnect without counting twice.
  await a.reload()
  const draw=await forcedResult(a,'和棋')
  await click(draw,'回顧棋局')
  assert.equal(await index(a),'0')
  await a.keyboard.press('Escape')
  await draw.waitFor()
  await both(p=>click(p,'再玩一局'))
  await both(async p=>{
    await dialog(p,'決定先手').waitFor()
    await click(p,p===a?'我要先手':'我要後手')
    await click(p,'確認選序')
    await started(p).waitFor()
  })
  await action(a,'認輸')
  await click(a,'確認認輸')
  await both(async p=>{
    const win=p===b
    const result=await forcedResult(p,win?'勝利':'落敗')
    assert.equal(await result.locator('.end-reason').innerText(),win?'對手認輸':'我方認輸')
    const save=await waitForSave(p,s=>s.classicStats.online[win?'win':'lose']===1)
    assert.equal(save.classicStats.online.draw,1)
  })
  await click(a,'回到首頁')
  await b.getByText('對手已離開房間').waitFor()
  assert.ok(await button(dialog(b,'勝利'),'再玩一局').isDisabled())
  await click(b,'回到首頁')
  await both(async p=>{
    await p.locator('.cover').waitFor()
    assert.equal(await p.evaluate(()=>sessionStorage.getItem('mist-banqi.room.v1')),null)
    await p.close()
  })
}

try{
  await once(server.stdout,'data')
  browser=useWebkit ? await webkit.launch({executablePath:webkit.executablePath()}) :
    await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'})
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
      await click(p,'返回結果')
      await modal.waitFor()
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
      if(!wide) await p.setViewportSize({width:568,height:320})
      const win=await forcedResult(p,'勝利')
      assert.equal(await win.locator('.result-mode').innerText(),'奪印之戰')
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
  if (!old) {
    await classicEnding()
    await classicQuickMatch()
    console.log('✔ 經典吃光與還原、快配和棋與再戰、雙方離房、手機強制結算與返回結果')
  }
  assert.deepEqual(errors,[])
  console.log(old?'Captured 2.0.0 baseline':'✔ 勝負與印分分列、兩組三次重複跳轉、4 比 3 認輸、換印決勝兩手回看及紀錄一致')
}finally{
  await browser?.close()
  server.kill()
}
