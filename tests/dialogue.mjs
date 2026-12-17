// Use the production build by default, or URL=http://127.0.0.1:3554 for a local dev server.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { people } from '../src/appearance.ts'
import { cast, voicePath } from '../src/game/cast.ts'
import { applyAction } from '../src/game/rules.ts'
import { sayings } from '../src/game/sayings.ts'
import { freshGame } from '../src/game/storage.ts'
import { action, button, click, enter, reloadBoard, turnLandscape } from './navigation.mjs'

const checkCast = process.argv.includes('--cast')
const port = process.env.TEST_PORT || (checkCast ? 3642 : 3531)
const root = process.env.URL || 'http://127.0.0.1:' + port
const local = url => ['127.0.0.1','localhost','[::1]'].includes(url.hostname)
assert.ok(local(new URL(root)), '對話測試限本機使用')
const errors = []
const roles = checkCast ? Object.keys(people).filter(id=>id!=='xuan') : ['xuan']
const files = new Map(roles.flatMap(speaker=>Object.entries(cast[speaker]).flatMap(([cue,lines])=>
  lines.map((line,index)=>[line,voicePath({speaker,cue,index})]))))
const requests = new WeakMap()
let browser

async function visit(mobile,legacy = false,opponentId,practice,preferences) {
  const page = await browser.newPage({
    viewport: mobile ? {width:568,height:320} : {width:1366,height:768},
    isMobile:mobile, hasTouch:mobile, locale:'zh-TW',
  })
  page.setDefaultTimeout(10000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{ if (m.type() === 'error') errors.push(m.text()) })
  requests.set(page,[])
  page.on('request',request=>{
    if (new URL(request.url()).pathname.endsWith('.mp3')) requests.get(page).push(request.url())
  })
  await page.addInitScript(({legacy,opponentId,practice,preferences})=>{
    localStorage.setItem('mist-profile-ready','1')
    if (opponentId && !localStorage.getItem('mist-appearance-v1')) {
      localStorage.setItem('mist-appearance-v1',JSON.stringify({opponentId,avatarId:opponentId}))
      localStorage.setItem('mist-preferences',JSON.stringify({
        music:false,sound:false,motion:false,autoFullscreen:false,quality:'low', ...preferences,
      }))
      if (practice) sessionStorage.setItem('mist-practice-v2',JSON.stringify(practice))
    }
    if (legacy && !localStorage.getItem('mist-preferences')) {
      localStorage.setItem('mist-preferences',JSON.stringify({voice:false,voiceLevel:70,music:false,sound:false}))
    }
    // Observe real playback on the voice bus, separate from synthesized music and effects.
    const buses = []
    const connect = AudioNode.prototype.connect
    const spoken = window.spoken = []
    const firstUse = new WeakMap()
    AudioNode.prototype.connect = function(to,...args) {
      if (to instanceof AudioDestinationNode) buses.push(this)
      if (this instanceof AudioBufferSourceNode && to === buses[2]) {
        const start = this.start
        const stop = this.stop
        this.start = function(when,...args) {
          if (!firstUse.has(this.buffer)) firstUse.set(this.buffer,spoken.length+1)
          const entry = {duration:this.buffer.duration,ended:false,stopped:false,first:firstUse.get(this.buffer)}
          this.stop = function(...args) {
            entry.stopped = true
            return stop.apply(this,args)
          }
          this.addEventListener('ended',()=>{
            entry.ended = true
            entry.elapsed = this.context.currentTime - when
          })
          spoken.push(entry)
          return start.call(this,when,...args)
        }
      }
      return connect.call(this,to,...args)
    }
    window.voiceLevel = () => Math.round(buses[2]?.gain.value*100)
  },{legacy,opponentId,practice,preferences})
  // A Pages build points at the public server even if served on loopback.
  await page.routeWebSocket(url=>!local(url),ws=>ws.close())
  await page.goto(root)
  return page
}

async function heard(page,line,count,level=70,reusedFrom=count) {
  await page.waitForFunction(([n,gain])=>window.spoken.length>=n && window.voiceLevel()===gain,[count,level])
  const played = await page.evaluate(()=>window.spoken)
  assert.equal(played.length,count,'每次只播一句')
  assert.ok(played.at(-1).duration > .5)
  assert.equal(played.at(-1).first,reusedFrom,'重播時沿用同一句的解碼音訊')
  if (reusedFrom===count) assert.equal(requests.get(page).at(-1),new URL(files.get(line),root).href,line)
}

async function recordings() {
  // Use a new context after the game tests so this scan cannot prime their cache.
  const page = await browser.newPage()
  await page.goto(root)
  const count = await page.evaluate(async paths=>{
    const ctx = new OfflineAudioContext(1,1,24000)
    const seen = new Map()
    for (const path of paths) {
      const response = await fetch(path,{redirect:'error'})
      if (!response.ok || !response.headers.get('content-type')?.startsWith('audio/mpeg')) {
        throw Error('配音缺少或格式錯誤 ' + path)
      }
      const audio = await ctx.decodeAudioData(await response.arrayBuffer())
      const wave = audio.getChannelData(0)
      let sum = 0
      for (const sample of wave) sum+=sample*sample
      if (audio.duration < .5 || !(sum/wave.length > .00001)) throw Error('配音過短或無聲 ' + path)
      const hash = new Uint8Array(await crypto.subtle.digest('SHA-256',wave)).join()
      if (seen.has(hash)) throw Error('配音重複 ' + path + ' ' + seen.get(hash))
      seen.set(hash,path)
    }
    return seen.size
  },[...files.values()])
  assert.equal(count,checkCast ? 480 : 144)
  await page.close()
  console.log('✔ ' + count + ' 句配音皆能從網站載入、解碼且有不同聲音資料')
}

async function checkPortrait(page,id,mood) {
  const url = mood === 'neutral' ? 'art/players/' + id + '.webp' : 'art/expressions/' + id + '-' + mood + '.webp'
  const face = page.locator('.player:not(.self) .portrait i[data-mood="' + mood + '"]')
  const src = new URL(url,root).href
  assert.ok((await face.evaluate(i=>getComputedStyle(i).backgroundImage)).includes(src),url)
  await page.evaluate(async src=>{
    const img = new Image()
    img.src = src
    await img.decode()
  },src)
  assert.equal(await page.locator('.player.self .portrait i').getAttribute('data-mood'),'neutral')
}

async function greet(id,mobile) {
  const p = await visit(mobile,false,id)
  assert.equal(requests.get(p).length,0,'封面不預載角色配音')
  await enter(p)
  const name = people[id][0]
  const greeting = await line(p).innerText()
  assert.ok(cast[id].open.includes(greeting),name)
  await heard(p,greeting,1)
  await checkPortrait(p,id,'neutral')
  await ask(p).click()
  const strip = p.locator('.master-talk')
  assert.equal(await strip.locator('.answer').count(),3)
  await click(strip,name+'，好棋！')
  const reply = await line(p).innerText()
  assert.ok(cast[id].thanks.includes(reply),name)
  await heard(p,reply,2)
  await checkPortrait(p,id,'happy')
  await ask(p).click()
  await checkPortrait(p,id,'neutral')
  await click(strip,'最近對話')
  assert.equal(await strip.locator('.quotation span').innerText(),reply)
  await click(strip,'重播這句')
  await heard(p,reply,3,70,2)
  assert.equal(requests.get(p).length,2,'重播不重複下載')
  await p.close()
}

// Restore a two-piece practice position just before the player's fifth claim,
// resignation or draw offer. Exercise the real board and result dialogue.
async function finish(id,cue,muted = false) {
  const practice = freshGame('easy',cue === 'lose' ? 'seals' : 'classic')
  Object.assign(practice,{opponentId:id,dice:null,opening:false})
  practice.match.deck = []
  const { game } = practice.match
  game.board.fill(null)
  game.board[1] = {side:'red',rank:'guard'}
  game.board[31] = {side:'black',rank:'guard'}
  game.sides = ['red','black']
  game.turn = 1
  if (cue === 'lose') {
    game.scores = [4,0]
    game.seals = [9]
  }
  if (cue === 'draw') game.quiet = 23
  practice.match = applyAction(practice.match,{type:'move',from:31,to:30})
  const p = await visit(true,false,id,practice,muted ? {dialogue:true,voice:false,voiceConfigured:true} : undefined)
  await enter(p,'繼續對局')
  assert.equal(requests.get(p).length,0,'續局不應重新問候')
  if (cue === 'lose') {
    await p.locator('main [data-at="1"]').click()
    await p.locator('main [data-at="9"]').click()
  } else if (cue === 'draw') {
    await action(p,'提和')
    await click(p,'送出提和')
  } else {
    await action(p,'認輸')
    await click(p,'確認認輸')
  }
  if (muted) {
    await p.locator('dialog[open] .end-summary').waitFor()
    await silent(p)
    await p.close()
    return
  }
  const parting = await p.locator('dialog .parting').innerText()
  const text = cast[id][cue].find(line=>parting.includes(line))
  assert.ok(text && parting.includes(people[id][0]),parting)
  await heard(p,text,1)
  await checkPortrait(p,id,{win:'happy',lose:'sad',draw:'neutral'}[cue])
  await p.close()
}

async function shot(page,name) {
  if (process.env.SHOTS) await page.screenshot({path:process.env.SHOTS + '/talk-' + name + '.png'})
}

async function inspect(page,name) {
  const strip = page.locator('.master-talk')
  await strip.waitFor()
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('.master-talk')).opacity==='1')
  await shot(page,name)
  const issues = await strip.evaluate(el=>{
    const problems = []
    const cells = [...document.querySelectorAll('main .square')]
    if (cells.length !== 32) problems.push('棋格數量有誤')
    // Only passive subtitles must allow play through them. The explicit
    // replies/history panel has interactive controls of its own.
    const passive = el.classList.contains('line')
    if (passive && (!el.matches('.float-note') || getComputedStyle(el).pointerEvents!=='none' ||
      el.querySelector('button,a,input,[tabindex]'))) problems.push('浮貼攔截點擊或鍵盤焦點')
    if (passive) {
      const text = el.querySelector('.quotation span')
      const style = getComputedStyle(text)
      if (parseFloat(style.fontSize)<18 || style.opacity!=='1' ||
        text.clientHeight>Math.ceil(parseFloat(style.lineHeight)*2)) problems.push('浮貼文字需清晰、最多兩行')
    }
    for (const cell of passive ? cells : []) {
      const r = cell.getBoundingClientRect()
      const at = cell.ariaLabel.slice(0,2)
      for (const x of [.1,.5,.9]) for (const y of [.1,.5,.9]) {
        if (!cell.contains(document.elementFromPoint(r.x + r.width*x,r.y + r.height*y))) problems.push(at)
      }
    }
    for (const node of el.querySelectorAll('button')) {
      const r = node.getBoundingClientRect()
      if (r.left<0 || r.top<0 || r.right>innerWidth || r.bottom>innerHeight ||
         !node.contains(document.elementFromPoint(r.x + r.width/2,r.y + r.height/2))) {
        problems.push(node.className + ' 超出畫面或被遮住')
      }
    }
    return [...new Set(problems)]
  })
  assert.deepEqual(issues,[],name + ' ' + issues.join('、'))
}

async function roll(players) {
  for (let roll = '開始擲骰'; ; roll = '重新擲骰') {
    await Promise.all(players.map(p=>click(p,roll)))
    await Promise.all(players.map(p=>button(p,roll).waitFor({state:'hidden'})))
    await Promise.all(players.map(p=>button(p,'重新擲骰').or(p.locator('.table[data-opening=false]')).waitFor()))
    if (!await button(players[0],'重新擲骰').isVisible()) break
  }
}

const ask = page => page.locator('.sage:visible,.sage-name:visible').first()
const line = page => page.locator('.master-talk.line .quotation span')
const speechSwitch = page => page.getByRole('switch',{name:'電腦發言',exact:true})

async function silent(page,downloads=0) {
  assert.equal(await page.locator('.sage,.sage-name,.master-talk,.parting').count(),0,'靜音不留互動入口、浮貼或結算台詞')
  assert.equal(requests.get(page).length,downloads,'靜音不抓取配音')
  assert.equal(await page.evaluate(()=>window.spoken.length),0,'靜音不播放配音')
}

async function upgradedMute(id,index) {
  const previous = [
    {dialogue:true, voice:false, voiceLevel:47},
    {dialogue:false, voice:true, voiceLevel:70},
    {dialogue:true, voice:true, voiceLevel:0},
  ][index % 3]
  const p = await visit(index % 2 === 1,false,id,undefined,{...previous,voiceConfigured:true})
  await enter(p)
  await silent(p)
  await action(p,'對局設定')
  const toggle = speechSwitch(p)
  assert.equal(await toggle.getAttribute('aria-checked'),'false')
  assert.ok(await button(p,'試聽'+people[id][0]).isDisabled())
  await toggle.click()
  assert.equal(await toggle.getAttribute('aria-checked'),'true')
  assert.equal(await p.getByLabel('語音音量',{exact:true}).inputValue(),String(previous.voiceLevel || 70))
  await click(p,'關閉')
  await ask(p).waitFor()
  await reloadBoard(p)
  await ask(p).waitFor()
  assert.equal(await line(p).count(),0,'重新開啟後不補播問候')
  assert.equal(requests.get(p).length,0,'重新開啟跟重整都不補抓靜音期間的配音')
  await p.close()
}

async function flipThroughNote(page, mobile) {
  const target = await page.locator('.float-note.master-talk.line').evaluate(note=>{
    const rect = note.getBoundingClientRect()
    const hidden = [...document.querySelectorAll('main .square')].filter(c=>c.querySelector('.token.back'))
    for (const cell of hidden) {
      const r = cell.getBoundingClientRect()
      const x1 = Math.max(rect.left,r.left), x2 = Math.min(rect.right,r.right)
      const y1 = Math.max(rect.top,r.top), y2 = Math.min(rect.bottom,r.bottom)
      if (x2-x1>8 && y2-y1>8) return {x:(x1+x2)/2,y:(y1+y2)/2,at:cell.dataset.at}
    }
  })
  assert.ok(target,'浮貼下有可點擊的暗子')
  if (mobile) await page.touchscreen.tap(target.x,target.y)
  else await page.mouse.click(target.x,target.y)
  await page.locator('main .square[data-at="'+target.at+'"].open').waitFor()
}

async function solo(classic) {
  const label = classic ? 'classic' : 'seals'
  const page = await visit(classic)
  assert.equal(requests.get(page).length,0,'封面不預載台詞')
  await enter(page)
  const quote = line(page)
  await heard(page,await quote.innerText(),1)
  if (classic) await click(page,'經典暗棋')
  await page.locator('.table[data-variant=' + label + ']').waitFor()
  assert.ok(sayings.open.includes(await quote.innerText()))
  await ask(page).click()
  await click(page,'收起對話')
  const count = requests.get(page).length
  await reloadBoard(page)
  const strip = page.locator('.master-talk')
  assert.equal(await strip.count(),0,'重整不應再問候')
  assert.equal(requests.get(page).length,count,'重整不應再下載問候')
  await roll([page])
  await page.locator('main .turn').filter({hasText:'你的回合'}).waitFor()
  if (classic) await ask(page).tap()
  else await ask(page).click()
  await inspect(page,label + '-answers')
  const answers = strip.locator('.answer')
  assert.equal(await answers.count(),3)
  const before = () => page.locator('main .square').evaluateAll(items=>items.map(el=>el.ariaLabel))
  const board = await before()
  const bounds = await page.locator('main .grid').boundingBox()
  const replies = []
  const first = await page.evaluate(()=>window.spoken.length)
  for (let i=0; i<3; i++) {
    await answers.nth(i).click()
    const text = await quote.innerText()
    assert.ok([sayings.retort,sayings.challenge,sayings.thanks,sayings.mercy].some(pool=>pool.includes(text)))
    await heard(page,text,first+i+1)
    replies.push(text)
    if (i===0) await inspect(page,label + '-reply')
    assert.deepEqual(await page.locator('main .grid').boundingBox(),bounds,'浮貼不改變棋盤尺寸或位置')
    await ask(page).click()
  }
  assert.equal(new Set(replies).size,3)
  await click(strip,'最近對話')
  const previousLine = strip.locator('.quotation span')
  assert.equal(await previousLine.innerText(),replies[2])
  await inspect(page,label + '-recent')
  await click(strip,'上一句')
  assert.equal(await previousLine.innerText(),replies[1])
  assert.equal(await page.evaluate(()=>window.spoken.length),first+3,'翻閱不自動播放')
  const downloads = requests.get(page).length
  await click(strip,'重播這句')
  await heard(page,replies[1],first+4,70,first+2)
  assert.equal(requests.get(page).length,downloads,'最近對話重播不重複下載')
  await click(strip,'下一句')
  assert.ok(await page.evaluate(()=>window.spoken.at(-1).stopped),'翻到下一句立即停止重播')
  assert.equal(await previousLine.innerText(),replies[2])
  await click(strip,'收起對話')
  if (classic) {
    await page.setViewportSize({width:320,height:568})
    await page.getByRole('dialog',{name:'請將手機橫放'}).waitFor()
    await shot(page,'portrait')
    await turnLandscape(page)
    await page.locator('main .square').first().waitFor()
  }
  assert.deepEqual(await before(),board,'交談不改變盤面')
  await action(page,'對局設定')
  const toggle = speechSwitch(page)
  const frequency = page.getByLabel('主動發言',{exact:true})
  await frequency.selectOption({label:'健談'})
  await toggle.click()
  await click(page,'關閉')
  await reloadBoard(page)
  assert.equal(await page.locator('.sage,.sage-name,.master-talk').count(),0)
  await action(page,'對局設定')
  assert.equal(await toggle.getAttribute('aria-checked'),'false')
  await toggle.click()
  assert.equal(await frequency.inputValue(),'chatty')
  await click(page,'關閉')
  await ask(page).click()
  await click(strip,'最近對話')
  assert.equal(await previousLine.innerText(),replies[2])
  await click(strip,'重播這句')
  await heard(page,replies[2],1)
  await click(strip,'收起對話')
  await ask(page).click()
  await answers.first().click()
  await heard(page,await quote.innerText(),2)
  await flipThroughNote(page,classic)
  assert.ok(await page.evaluate(()=>!window.spoken[1].stopped),'浮貼下落子不截斷台詞')
  await page.locator('main .turn').filter({hasText:'你的回合'}).waitFor()
  await action(page,'認輸')
  const previous = await page.evaluate(()=>window.spoken.length)
  await click(page,'確認認輸')
  const parting = await page.locator('dialog .parting').innerText()
  assert.ok(sayings.win.some(line=>parting.includes(line)))
  await heard(page,sayings.win.find(line=>parting.includes(line)),previous+1)
  await shot(page,label + '-end')
  await page.close()
  console.log('✔ ' + label + ' 開局問候、回話三選一、最近對話、觸控、偏好、重整續局與終局')
}

async function settings() {
  const page = await visit(false,true)
  const quote = line(page)
  const toggle = speechSwitch(page)
  const volume = page.getByLabel('語音音量',{exact:true})
  const preview = button(page,'試聽玄機子')
  // Keep a long greeting playing past the four-second passive subtitle.
  await page.evaluate(()=>{ window.random = Math.random; Math.random = () => 0 })
  await enter(page)
  await page.evaluate(()=>{ Math.random = window.random })
  assert.equal(await quote.innerText(),sayings.open[0])
  const began = await page.evaluate(()=>performance.now())
  await heard(page,sayings.open[0],1)
  await quote.waitFor({state:'hidden'})
  const duration = await page.evaluate(()=>performance.now())-began
  assert.ok(duration>=3200 && duration<=4900,'浮貼約四秒後自行收起，實際 '+duration+' ms')
  assert.ok(await page.evaluate(()=>!window.spoken[0].ended),'長句收起浮貼後仍繼續播放')
  await page.waitForFunction(()=>window.spoken[0].ended)
  const greeting = await page.evaluate(()=>window.spoken[0])
  assert.ok(greeting.duration>5 && greeting.elapsed>=greeting.duration-.05 && !greeting.stopped,'長句能播完')
  await action(page,'對局設定')
  assert.equal(await toggle.getAttribute('aria-checked'),'true','舊版預留的關閉值不應阻擋首次配音')
  assert.equal(await volume.inputValue(),'70')
  await volume.fill('0')
  assert.ok(await preview.isDisabled(),'音量為零時停用試聽')
  assert.equal(await toggle.getAttribute('aria-checked'),'false')
  await volume.fill('34')
  assert.equal(await toggle.getAttribute('aria-checked'),'true')
  await preview.click()
  await heard(page,sayings.open[0],2,34,1)
  await volume.fill('47')
  await page.waitForFunction(()=>window.voiceLevel()===47)
  assert.equal(await page.evaluate(()=>window.spoken.length),2,'調整音量不重播')
  await toggle.click()
  assert.ok(await page.evaluate(()=>window.spoken.at(-1).stopped),'關閉語音立即停止試聽')
  await click(page,'關閉')
  const count = requests.get(page).length
  await reloadBoard(page)
  await action(page,'對局設定')
  assert.equal(await toggle.getAttribute('aria-checked'),'false','保留玩家主動靜音')
  assert.equal(await volume.inputValue(),'47')
  await click(page,'關閉')
  await silent(page,count)
  await roll([page])
  await page.locator('main .turn').filter({hasText:'你的回合'}).waitFor()
  await silent(page,count)
  await page.close()
  console.log('✔ 舊版偏好遷移、音樂與音效關閉時獨立試聽、語音音量及靜音保留')
}

async function silentBrowser() {
  const page = await visit(false)
  await page.clock.install()
  await page.evaluate(()=>{ window.AudioContext = undefined })
  await enter(page)
  const quote = line(page)
  assert.ok(sayings.open.includes(await quote.innerText()))
  await ask(page).click()
  await page.locator('.master-talk .answer').first().click()
  assert.ok(sayings.challenge.includes(await quote.innerText()))
  // Let the conversational cooldown expire so an opening remark and the
  // two-second first-turn notice really are on the board at the same time.
  await page.clock.fastForward(21_000)
  // Test hit targets on a human turn. During CPU play they are disabled.
  await page.evaluate(()=>{
    const random = crypto.getRandomValues.bind(crypto)
    const dice = [5,5,0,0]
    crypto.getRandomValues = array=>{
      if (!(array instanceof Uint8Array) || array.length !== 1) return random(array)
      array[0] = dice.shift()
      if (!dice.length) crypto.getRandomValues = random
      return array
    }
  })
  await roll([page])
  const opener = page.locator('main .first-turn')
  assert.equal(await opener.innerText(),'我方回合')
  assert.ok(sayings.humanFirst.includes(await quote.innerText()),'玄機子的台詞應符合先手')
  await inspect(page,'opening-remark')
  assert.ok(await opener.evaluate(el=>{
    const note = document.querySelector('.float-note.master-talk')
    return getComputedStyle(el).pointerEvents === 'none' &&
      note.getBoundingClientRect().bottom <= el.getBoundingClientRect().top
  }),'開局提示不攔截操作，也不遮住台詞')
  await opener.waitFor({state:'hidden'})
  assert.ok(await quote.isVisible(),'先手提示結束時，四秒台詞仍應保留')
  assert.equal(requests.get(page).length,0)
  await page.close()
  console.log('✔ 無音訊時仍能閱讀及回話，開局提示與台詞可同時顯示且不攔截棋格')
}

async function online() {
  // Disabling the computer must leave live player chat untouched.
  const pages = await Promise.all([visit(false,false,checkCast ? 'mo' : undefined,undefined,{dialogue:false,voice:false,voiceConfigured:true}),
    visit(true,false,checkCast ? 'yun' : undefined)])
  await Promise.all(pages.map(async p=>{
    await enter(p,'線上對戰')
    await click(p,'快速配對')
    await p.locator('.network').waitFor({state:'attached'})
  }))
  const check = async p=>{
    assert.equal(await p.locator('.sage,.sage-name,.master-talk,.parting').count(),0)
    assert.equal(requests.get(p).length,0,'真人對戰不載入任何電腦對手配音')
    assert.equal(await p.evaluate(()=>window.spoken.length),0)
    await button(p,'聊天').waitFor()
  }
  await Promise.all(pages.map(check))
  await roll(pages)
  await Promise.all(pages.map(check))
  if (checkCast) {
    await checkPortrait(pages[0],'yun','neutral')
    await checkPortrait(pages[1],'mo','neutral')
    await Promise.all(pages.map(p=>click(p,'聊天')))
    const text = '好棋！再來一局？'
    await pages[0].getByRole('textbox',{name:'訊息'}).fill(text)
    await click(pages[0],'送出訊息')
    await pages[1].getByRole('log').getByText(text,{exact:true}).waitFor()
    await Promise.all(pages.map(p=>click(p,'關閉聊天')))
    await Promise.all(pages.map(check))
  }
  await action(pages[0],'對局設定')
  assert.equal(await pages[0].getByRole('button',{name:/^試聽/}).count(),0,'真人對戰不提供試聽')
  await click(pages[0],'關閉')
  await check(pages[0])
  await Promise.all(pages.map(p=>p.close()))
  console.log('✔ 本機雙人擲骰與行棋只顯示真人聊天，不載入配音或提供試聽')
}

const server = !process.env.URL && spawn(process.execPath,['server/index.ts'],{
  env:{...process.env,PORT:port}, stdio:['ignore','pipe','inherit'],
})
try {
  if (server) await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('伺服器啟動失敗')})])
  const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
  browser = await chromium.launch({executablePath})
  for (const [index,id] of roles.entries()) await upgradedMute(id,index)
  await finish(roles[0],'lose',true)
  console.log('✔ ' + roles.length + ' 位角色舊版靜音設定、重開不補播與靜音結算')
  if (checkCast) {
    for (const [i,id] of roles.entries()) await greet(id,i%2===1)
    console.log('✔ 十位新棋手問候、具名回應、表情復原、最近對話與重播')
    await finish('ling','lose')
    await finish('zero','win')
    await finish('tuan','draw')
    console.log('✔ 第五印落敗、對手認輸、協議和棋的角色結語與表情')
  } else {
    await settings()
    await silentBrowser()
    await solo(false)
    await solo(true)
  }
  await online()
  await recordings()
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  if (server) server.kill()
}
