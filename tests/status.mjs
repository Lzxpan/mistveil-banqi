// Two disposable touch clients play a private room against the real room
// controller. Only the judge's clock, dice, deck and seal draws are fixed.
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createReadStream, existsSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, resolve, sep } from 'node:path'
import { chromium } from 'playwright-core'
import { WebSocketServer } from 'ws'
import { attachRooms } from '../server/rooms.ts'
import { DICE_MS, RECONNECT_MS, TURN_MS } from '../src/protocol.ts'
import { click, enter } from './navigation.mjs'

let now = Date.now()
const faces = [6,6,1,1]
let roll = 0
const dist = resolve(process.env.STATUS_DIST || 'dist')
const mime = {'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml',
  '.webp':'image/webp','.woff':'font/woff','.mp3':'audio/mpeg','.png':'image/png'}
const http = createServer((req,res)=>{
  const path = req.url.split('?')[0]
  const file = resolve(dist,path === '/' ? 'index.html' : path.slice(1))
  if (!file.startsWith(dist+sep) || !mime[extname(file)]) return res.writeHead(404).end()
  res.setHeader('Content-Type',mime[extname(file)])
  createReadStream(file).on('error',()=>res.writeHead(404).end()).pipe(res)
})
const server = new WebSocketServer({ server:http, path:'/ws' })
attachRooms(server, () => now, () => faces[roll++ % 4], { deckRng:() => 6.5/32, sealRng:() => 0 })
http.listen(0,'127.0.0.1')
await once(http,'listening')
const origin = 'http://127.0.0.1:' + http.address().port
const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
const browser = await chromium.launch({ executablePath })
const frames = new WeakMap()
const errors = []
const square = (p,i) => p.locator('main .square[data-at="' + i + '"]')
const clock = (p,cls) => p.locator('main .network .' + cls)
const layouts = [[427,240],[568,320],[640,360],[844,390],[1024,768],[1366,768]]
const shot = async (p,name) => {
  if (process.env.SHOTS) await p.screenshot({path:process.env.SHOTS + '/' + name + '.png'})
}

async function client(path) {
  const p = await browser.newPage({ viewport:{width:844,height:390}, isMobile:true,hasTouch:true,locale:'zh-TW' })
  p.setDefaultTimeout(9000)
  p.on('pageerror',e=>errors.push(e.message))
  p.on('websocket',ws=>ws.on('framereceived',({payload})=>{
    const msg = JSON.parse(payload.toString())
    if (msg.type === 'state') frames.set(p,msg)
    if (msg.type === 'error') errors.push(msg.message)
  }))
  await p.addInitScript(()=>location.protocol === 'http:' && localStorage.setItem('mist-preferences',JSON.stringify({
    autoFullscreen:false,sound:false,music:false,motion:false,quality:'low',
  })))
  await p.goto(origin+path)
  await enter(p,'線上對戰')
  return p
}

async function checkFit(p,selector) {
  const rects = await p.locator(selector).evaluateAll(els=>els.map(el=>{
    const r = el.getBoundingClientRect()
    const bounds = document.querySelector('main .grid').getBoundingClientRect()
    const inside = r.x >= 0 && r.y >= 0 && r.right <= innerWidth+.5 && r.bottom <= innerHeight+.5
    const clear = r.right <= bounds.left || r.x >= bounds.right
    return {name:el.className, visible:r.width>0 && r.height>0 && inside && clear,
      clipped:el.scrollWidth>el.clientWidth+1, top:r.top, bottom:r.bottom}
  }))
  for (const r of rects) assert.ok(r.visible && !r.clipped,JSON.stringify([p.viewportSize(),r]))
  const rows = rects.sort((a,b)=>a.top-b.top)
  for (let i=1;i<rows.length;i++) assert.ok(rows[i-1].bottom <= rows[i].top+1,JSON.stringify(rows))
}

async function privateRoom(play) {
  const host = await client('/')
  await click(host,'建立好友房')
  const code = await host.locator('.code').innerText()
  const guest = await client('/?room='+code)
  await click(guest,'加入房間')
  await click(host,'開始擲骰')
  await host.locator('.dice-side[data-total="12"]').waitFor()
  await click(guest,'開始擲骰')
  await guest.locator('.dice-side[data-total="2"]').waitFor()
  now += DICE_MS
  const turn = p=>p.locator('main .player.self.active .turn').waitFor()
  const move = async (p,cells,skill) => {
    await turn(p)
    if (skill) await p.locator('.spell.'+skill).click()
    for (const cell of cells) await square(p,cell).click()
    await turn(p===host?guest:host)
  }

  // Red captures a pawn and the first seal in one diagonal step. The following
  // three claims leave A1 empty, reachable from B1 and (in one case) A2.
  await move(host,[9])
  await move(guest,[0])
  await guest.locator('.first-turn').waitFor({state:'hidden'})
  await move(host,[9,0],'diagonal')
  const last = guest.locator('main .last-move')
  assert.match(await last.innerText(),/紅俥 B2 → A1[\s\S]*踏風 吃黑卒 奪印/)
  await checkFit(guest,'.last-move')
  await guest.getByText(/A1 已翻開/).waitFor({state:'hidden'})
  if (play) await shot(guest,'last-move-capture-844')
  await move(guest,[1])
  await move(host,[0,1])
  await move(guest,[play?8:23])
  await move(host,[1,0])
  await move(guest,[15])
  await move(host,[0,1])
  const route = guest.locator('.winning-route')
  assert.match(await route.innerText(),/紅俥 B1 → A1/)
  const marked = guest.locator('main .square.threat-from')
  assert.equal(await marked.count(),0)
  const before = await last.innerText()
  const game = frames.get(guest).game
  assert.deepEqual(game.scores,[4,0])
  assert.deepEqual(game.seals,[0])
  if (play) {
    assert.match(await route.innerText(),/另1路/)
    await shot(guest,'threat-844')
    await route.click()
    assert.equal(await marked.getAttribute('data-at'),'1')
    assert.equal(await guest.locator('main .square.threat-to').getAttribute('data-at'),'0')
    await click(guest,'對手紅俥 A2 → A1，走棋可奪印')
    assert.equal(await marked.getAttribute('data-at'),'8')
    assert.match(await route.innerText(),/紅俥 A2 → A1/)
    await shot(guest,'threat-picked-844')
    await guest.locator('.spell.double').click()
    assert.equal(await last.innerText(),before)
    assert.deepEqual(frames.get(guest).game,game)
    await guest.locator('.spell.double').click()
  } else {
    await route.click()
    await click(guest,'對手紅俥 B1 → A1，走棋可奪印')
    await move(guest,[30])
    assert.equal(await marked.count(),0)
    await move(host,[1,22],'swap')
    await guest.getByText('對手四印',{exact:true}).waitFor()
    assert.equal(await guest.locator('.threat,.threat-list,.threat-to').count(),0)
    await shot(guest,'four-no-threat-844')
  }

  // Voluntary leave would forfeit. Navigating away drops only the transport,
  // preserving the original token in this tab for a post-game reconnect.
  const deadline = frames.get(guest).deadline
  now = deadline - 10000
  await host.goto('about:blank')
  const mine = clock(guest,'turn-limit')
  const reconnect = clock(guest,'reconnect')
  await reconnect.waitFor()
  assert.equal(frames.get(guest).deadline,deadline)
  assert.equal(frames.get(guest).players[0].reconnectUntil,now+RECONNECT_MS)
  await mine.filter({hasText:/我方行棋\s*(10|9)s/}).waitFor()
  assert.match(await reconnect.innerText(),/對手重連\s*(30|29)s/)
  assert.equal(await mine.getAttribute('data-first'),'true')
  assert.equal(await reconnect.getAttribute('data-first'),'false')
  for (const [width,height] of layouts) {
    await guest.setViewportSize({width,height})
    if (play) await shot(guest,'two-clocks-'+width)
    const status = '.top .player,.last-move,.turn-limit,.reconnect,.winning-route,.four-seals,.current-seal strong'
    assert.equal(await guest.locator(status).count(),6)
    await checkFit(guest,status)
    assert.equal(await guest.locator('.network .clock:visible').count(),2)
    assert.equal(await guest.locator('main .turn:visible').innerText(),'你的回合')
    assert.deepEqual(await guest.locator('.seal-meter b:visible').allTextContents(),['4/5','0/5'])
    assert.equal(await guest.locator('main .lost-slots > span:visible').count(),32)
    assert.equal(await square(guest,28).getAttribute('aria-disabled'),'false')
  }

  if (play) {
    await guest.setViewportSize({width:844,height:390})
    await square(guest,28).click()
    await mine.filter({hasText:'對手行棋'}).waitFor()
    assert.equal(frames.get(guest).deadline,now+TURN_MS)
    assert.equal(frames.get(guest).players[0].reconnectUntil,now+RECONNECT_MS)
    assert.equal(await reconnect.getAttribute('data-first'),'true')
    assert.equal(await marked.count(),0)
    await shot(guest,'two-clocks-after-turn')
    now += RECONNECT_MS
  } else now = deadline

  const end = guest.locator('.end-reason')
  const cause = play ? '斷線逾時' : '行棋逾時'
  await end.waitFor()
  assert.equal(await end.innerText(),(play?'對手':'我方')+cause)
  const result = frames.get(guest).game.result
  assert.deepEqual(result,play ? {winner:1,reason:'disconnect'} : {winner:0,reason:'timeout'})
  await host.goto(origin)
  await host.locator('.end-reason').waitFor()
  assert.equal(await host.locator('.end-reason').innerText(),(play?'我方':'對手')+cause)
  assert.deepEqual(frames.get(host).game,frames.get(guest).game)
  await Promise.all([host,guest].map(p=>p.close()))
  console.log('✔ 私房故障測試（不計對局）', play?'及時落子':'未落子',cause,'兩端一致')
}

try {
  await privateRoom(true)
  await privateRoom(false)
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
  for (const s of server.clients) s.terminate()
  server.close()
  http.close()
}
