// Real compiled worker on minimal fully visible endgames. No hidden deck or
// mocked engine decisions. Use a fresh context per position.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { positionKey } from '../src/game/rules.ts'
import { freshGame } from '../src/game/storage.ts'
import { click, more } from './navigation.mjs'

const port = process.env.TEST_PORT || 3641
const root = 'http://127.0.0.1:' + port
const server = spawn(process.execPath,['server/index.ts'],{ env:{...process.env, PORT:String(port)} })
let browser
const errors = []
function fixture(variant, turn, quiet, loss=false) {
  const local = freshGame('easy',variant)
  local.opening = false
  local.dice = null
  local.opponentId = 'ling'
  local.match.deck = []
  const { game } = local.match
  game.board.fill(null)
  game.sides = ['red','black']
  game.turn = turn
  game.board[loss ? 1 : 0] = {side:'red',rank:'guard'}
  game.board[31] = {side:'black',rank:loss?'pawn':'guard'}
  if(variant==='seals'){
    game.seals = [loss ? 9 : 12]
    game.used = [['swap','double','diagonal'],['swap','double','diagonal']]
    if(loss)game.scores[0]=4
  }
  game.quiet = quiet
  game.repetitions = {[positionKey(game)]:1}
  return local
}
const read = page=>page.evaluate(()=>JSON.parse(sessionStorage.getItem('mist-practice-v2')))
async function visit(local) {
  const p=await browser.newPage({viewport:{width:640,height:360},hasTouch:true,isMobile:true})
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(12000)
  await p.addInitScript(data=>{
    new MutationObserver(() => {
      if (document.querySelector('.rival-target')) window.replyAt ??= performance.now()
      if (document.querySelector('dialog[open][aria-label="凌霜提和"]')) window.offerAt ??= performance.now()
    }).observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['open','class']})
    sessionStorage.setItem('mist-entered','1')
    if(!sessionStorage.getItem('mist-practice-v2'))sessionStorage.setItem('mist-practice-v2', JSON.stringify(data))
    localStorage.setItem('mist-preferences', JSON.stringify({music:false,sound:false,quality:'low',motion:false,autoFullscreen:false}))
  },local)
  await p.goto(root)
  await p.locator('main .square').first().waitFor()
  return p
}
const dlg = (p,name)=>p.getByRole('dialog',{name,exact:true})
try {
  await once(server.stdout,'data')
  browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH ||
    ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)})
  for(const variant of ['classic','seals']) {
    for(const quiet of [0,24]){
      const initial=fixture(variant,0,quiet)
      const p=await visit(initial)
      await click(await more(p),'提和')
      await click(dlg(p,'提議和棋'),'送出提和')
      if(quiet) {
        await dlg(p,'和棋').getByText(/雙方同意和棋/).waitFor()
        const {match}=await read(p)
        assert.deepEqual(match.game.result,{reason:'agreement',winner:null})
        assert.equal(match.game.history.length,0)
      } else {
        await p.getByText(/婉拒提和/).waitFor()
        assert.deepEqual((await read(p)).match,initial.match)
        assert.equal(await (await more(p)).getByText('12 手後可提和').isDisabled(),true)
      }
      await p.close()
    }
    for(const accept of [true,false]) {
      const p=await visit(fixture(variant,1,24))
      await dlg(p,'凌霜提和').waitFor()
      const trace = await p.evaluate(() => window.offerAt - window.replyAt)
      assert.ok(trace >= 450 && trace < 850, '電腦提和前應保留 0.5 秒供玩家看棋路，實際 ' + trace + ' ms')
      const before=await read(p)
      assert.equal(before.match.game.history.length,1)
      assert.ok(before.drawOffer)
      await p.reload()
      await click(dlg(p,'凌霜提和'),accept?'同意和棋':'繼續對局')
      if(accept) {
        await dlg(p,'和棋').getByText(/雙方同意和棋/).waitFor()
        const {match}=await read(p)
        assert.deepEqual(match.game.result,{reason:'agreement',winner:null})
        assert.deepEqual(match.game.history,before.match.game.history)
      }else{
        await p.locator('.turn.mine').waitFor()
        assert.deepEqual((await read(p)).match,before.match)
        await p.locator('main [data-at="0"]').click()
        await p.locator('main .available').first().click()
        await p.waitForFunction(()=>JSON.parse(sessionStorage.getItem('mist-practice-v2')).match.game.history.length===3)
        assert.equal((await read(p)).drawOffer,false)
      }
      await p.close()
    }
    console.log('✔',variant,'玩家提和、婉拒、AI 主動提和、重整、繼續走棋、冷卻與和局')
  }
  const p = await visit(fixture('seals',1,24,true))
  await dlg(p,'勝利').getByText(/對手認輸/).waitFor()
  assert.deepEqual((await read(p)).match.game.result,{reason:'resign',winner:0})
  assert.equal((await read(p)).match.game.history.length,0)
  assert.equal(await dlg(p,'凌霜提和').count(),0)
  console.log('✔ 第五印必敗時 AI 優先投降，不提和、不增加棋步')
  assert.deepEqual(errors,[])
}finally{
  await browser?.close()
  server.kill()
}
