// From a normal local build, run: node scripts/duel-study.mjs run <new-output-directory>
// Without arguments, replay and audit the recorded games. No connection to production.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { once } from 'node:events'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, resolve, sep } from 'node:path'
import { WebSocketServer } from 'ws'
import { chromium } from 'playwright-core'
import { attachRooms } from '../server/rooms.ts'
import { applyAction, createMatch, glyph, isPiece, sealCandidates, winningSealThreats } from '../src/game/rules.ts'
import { unseen } from '../src/game/search.ts'
import { formatMove, position, replay } from '../src/game/table.ts'
import { enter, click } from '../tests/navigation.mjs'
import { observe, play, preferences } from './duel-player.mjs'

const seeds = [1,2,3].map(n => 'mistveil/browser/201/' + n)
const jobs = seeds.flatMap((seed,i) => [0,1].flatMap(first => ['A','B'].map(policy =>
  ({id:'B0'+(i+1)+'-'+policy+'-'+first, seed, policy, first}))))
const dist = resolve(process.env.DUEL_DIST ?? 'dist')
const output = resolve(process.argv[3] ?? 'docs/seal-study/browser')
const digest = value => createHash('sha256').update(value).digest('hex')
const fraction = label => parseInt(digest(label).slice(0,8),16) / 2 ** 32
function streams(seed) {
  let index = 0
  return {
    deckRng: () => fraction(seed+'/deck/'+index++),
    sealRng: (event,draw) => fraction([seed,'seal',event,draw].join('/')),
  }
}

// Isolated test origin. The injected referee, not the client, controls dice
// and draws. There is no protocol field to set the rules, seed or first move.
async function room({seed, first, policy}) {
  const mime = {'.js':'text/javascript','.html':'text/html','.css':'text/css','.webp':'image/webp',
    '.svg':'image/svg+xml','.woff':'font/woff','.mp3':'audio/mpeg'}
  const server = createServer((request,response) => {
    const path = new URL(request.url,'http://localhost').pathname
    const file = resolve(dist,path === '/' ? 'index.html' : '.'+path)
    if (!file.startsWith(dist+sep) || !mime[extname(file)] || !existsSync(file)) return response.writeHead(404).end()
    response.setHeader('Content-Type', mime[extname(file)])
    response.end(readFileSync(file))
  })
  const socket = new WebSocketServer({server,path:'/ws'})
  const dice = first ? [1,2,6,5] : [6,5,1,2]
  attachRooms(socket,Date.now,()=>dice.shift(),{ policy, ...streams(seed) })
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  return {
    root:'http://127.0.0.1:'+server.address().port+'/',
    close() { for (const c of socket.clients) c.terminate(); socket.close(); server.close() },
  }
}

async function duel(browser, job) {
  const server = await room(job)
  const pages = []
  const errors = []
  const frames = [], actions = []
  const both = fn => Promise.all(pages.map(fn))
  async function open(url) {
    const page = await browser.newPage({viewport:{width:1024,height:576},locale:'zh-TW'})
    pages.push(page)
    page.on('pageerror',err => errors.push(err.message))
    page.setDefaultTimeout(10000)
    await page.addInitScript(() => localStorage.setItem('mist-preferences',JSON.stringify({
      autoFullscreen:false, motion:false, quality:'low', sound:false, music:false, voice:false, hints:true,
    })))
    await page.goto(url)
    return page
  }
  try {
    const host = await open(server.root)
    await enter(host,'線上對戰')
    await click(host,'建立好友房')
    const code = await host.locator('dialog .code').innerText()
    const guest = await open(server.root+'?room='+code)
    await enter(guest)
    await click(guest,'加入房間')
    await click(host,'開始擲骰')
    await click(guest,'開始擲骰')
    await both(p => p.locator('main .table[data-opening="false"]').waitFor())
    for (let i=0; i<=400; i++) {
      const seat = (job.first+i)%2
      await both((p,s) => p.locator('main .player.active'+(seat === s ? '.self' : ':not(.self)'))
        .or(p.locator('dialog[open]')).first().waitFor())
      const views = await both(observe)
      assert.deepEqual(views[0],views[1],job.id+' seat mismatch at ply '+i)
      const current = views[seat]
      frames.push(current)
      if (await pages[seat].locator('dialog[open]').isVisible()) {
        await both(p => p.locator('dialog[open]').waitFor())
        assert.deepEqual(errors,[])
        return {frames,actions}
      }
      const [choice] = preferences(current,seat,actions.at(-2))
      assert.ok(choice)
      await play(pages[seat],choice)
      actions.push(choice)
    }
    throw Error('No result after 400 plies, record and investigate')
  } catch (e) {
    console.error('At ply', actions.length, actions.at(-1), errors, await both(p=>p.locator('body').innerText()))
    throw e
  } finally {
    await both(p => p.close())
    server.close()
  }
}

const snap = g => ({board:g.board,seals:g.seals,sides:g.sides,scores:g.scores,
  used:g.used.map(skills=>[...skills].sort())})

// Separate from the live players. Once both tabs have finished, reconstruct
// what the *local referee* did and compare it to every saved DOM snapshot.
function record(job, actions, frames) {
  const {deckRng,sealRng} = streams(job.seed)
  let match = createMatch(job.first,deckRng,'seals','single5',()=>sealRng(0,1))
  const placements = [{ply:0,candidates:Array.from({length:32},(_,i)=>i),first:match.game.seals[0],
    second:null,chosen:match.game.seals[0]}]
  const deckHash = digest(match.deck.map(glyph).reverse().join(''))
  if (frames) assert.deepEqual(snap(match.game),frames[0])
  for (const [i,action] of actions.entries()) {
    const fractions = []
    match = applyAction(match,action,()=>{
      fractions.push(sealRng(placements.length,fractions.length+1))
      return fractions.at(-1)
    },job.policy)
    if (frames) assert.deepEqual(snap(match.game),frames[i+1],job.id+' referee mismatch at ply '+(i+1))
    if (fractions.length) {
      const {game} = match
      const candidates = sealCandidates(game.board,action.to)
      const first = candidates[Math.floor(fractions[0]*candidates.length)]
      const alternatives = candidates.filter(x=>x!==first)
      const second = fractions.length === 2 ? alternatives[Math.floor(fractions[1]*alternatives.length)] : null
      const [chosen] = game.seals
      assert.equal(chosen,second ?? first)
      placements.push({ply:i+1,candidates,first,second,chosen})
    }
  }
  const {game} = match
  assert.ok(game.result)
  assert.deepEqual(replay(game,game.history.length).game,game)
  return {...job,deckHash,game,placements,review:review(game)}
}

function review(game) {
  if (game.result.winner == null) return null
  const seat = 1-game.result.winner
  // Revisit only this seat's public perspective. A different move into the
  // current seal would sample another chance event; never use an observed
  // future draw as a guarantee in a hypothetical line.
  const proposals = []
  for (let i=game.history.length-1; i>=0; i--) {
    const original = game.history[i]
    if (original.seat !== seat) continue
    const {game:before} = replay(game,i)
    const deck = unseen(before)
    const moves = preferences(snap(before),seat,game.history[i-2]?.action)
    assert.deepEqual(moves[0],original.action)
    const danger = winningSealThreats(before,1-seat).length
    for (const a of moves.slice(1)) {
      if (a.type !== 'move' || before.seals.includes(a.to)) continue
      const after = applyAction({game:before,deck},a,()=>assert.fail('review cannot use a random draw')).game
      const left = winningSealThreats(after,1-seat).length
      const move = after.history.at(-1)
      const effect = after.result ? after.result.winner === null ? '此手會判和' : '此手能當場取勝'
        : danger && !left ? '可化解當下 '+danger+' 條第五印威脅'
        : left ? '仍有 '+left+' 條第五印威脅，不能解圍'
        : before.scores[1-seat] === 4 ? '印留在 '+position(before.seals[0])+'，對方無法下一手奪第五印'
        : isPiece(move.captured) ? '這手能先減少對方一枚明子' : '可改變明子站位'
      const priority = (after.result ? 500 : left ? -100 : danger ? 300 : before.scores[1-seat] === 4 ? 200 : 0) +
        (move.captured ? 20 : 0) - (game.history.length-i)*3
      proposals.push({priority,seat,ply:i+1,played:formatMove(original),alternative:formatMove(move),action:a,
        note:effect+(after.result ? '。' : '，後續勝負未定。')})
    }
    if (proposals.some(p=>p.priority>275)) break
  }
  const best = proposals.sort((a,b)=>b.priority-a.priority)[0]
  assert.ok(best,'no comparable non-random alternative')
  const {priority,...proposal} = best
  return proposal
}

function verifyPairings(rows) {
  for (const seed of seeds) {
    const matches = rows.filter(row=>row.seed===seed)
    assert.equal(matches.length,4)
    assert.equal(new Set(matches.map(m=>m.deckHash)).size,1)
    assert.equal(new Set(matches.map(m=>m.placements[0].chosen)).size,1)
    for (const first of [0,1]) {
      const [a,b] = matches.filter(row=>row.first===first)
      const until = b.placements.find(step=>step.second != null)?.ply ?? Infinity
      assert.deepEqual(a.game.history.slice(0,until),b.game.history.slice(0,until))
      if (until === Infinity) assert.deepEqual(a.game,b.game)
    }
  }
}

if (process.argv[2] === 'run') {
  assert.ok(existsSync(join(dist,'index.html')),'Run npm run build first')
  assert.ok(process.argv[3],'Provide an output directory')
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium'})
  try {
    mkdirSync(output,{recursive:true})
    const rows=[]
    for (const job of jobs) {
      console.log('start',job.id)
      const {frames,actions} = await duel(browser,job)
      const row=record(job,actions,frames)
      writeFileSync(join(output,job.id+'.json'),JSON.stringify(row)+'\n',{flag:'wx'})
      rows.push(row)
      console.log(job.id,actions.length,row.game.result,row.game.scores,'rerolls',row.placements.filter(x=>x.second!=null).length)
    }
    verifyPairings(rows)
  } finally { await browser.close() }
} else {
  const rows=jobs.map(job=>{
    const row=JSON.parse(readFileSync(join(output,job.id+'.json'),'utf8'))
    const actual = record(job,row.game.history.map(m=>m.action))
    assert.deepEqual(actual,row)
    return row
  })
  verifyPairings(rows)
  console.log('12 recorded browser games match their referee draws and public replay.')
}
