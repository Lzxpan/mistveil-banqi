// Use the production build by default, or URL=http://127.0.0.1:3554 for a local dev server.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { sayings } from '../src/game/sayings.ts'
import { action, button, click, enter, reloadBoard } from './navigation.mjs'

const port = process.env.TEST_PORT || 3531
const root = process.env.URL || 'http://127.0.0.1:' + port
const local = url => ['127.0.0.1','localhost','[::1]'].includes(url.hostname)
assert.ok(local(new URL(root)), '對話測試限本機使用')
const errors = []
let browser

async function visit(mobile) {
  const page = await browser.newPage({
    viewport: mobile ? {width:568,height:320} : {width:1366,height:768},
    isMobile:mobile, hasTouch:mobile, locale:'zh-TW',
  })
  page.setDefaultTimeout(10000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{ if (m.type() === 'error') errors.push(m.text()) })
  // A Pages build points at the public server even if served on loopback.
  await page.routeWebSocket(url=>!local(url),ws=>ws.close())
  await page.goto(root)
  return page
}

async function shot(page,name) {
  if (process.env.SHOTS) await page.screenshot({path:process.env.SHOTS + '/talk-' + name + '.png',animations:'disabled'})
}

async function inspect(page,name) {
  const strip = page.locator('.master-talk')
  await strip.waitFor()
  await shot(page,name)
  const issues = await strip.evaluate(el=>{
    const problems = []
    const cells = [...document.querySelectorAll('main .square')]
    if (cells.length !== 32) problems.push('棋格數量有誤')
    for (const cell of cells) {
      const r = cell.getBoundingClientRect()
      const at = cell.ariaLabel.slice(0,2)
      for (const x of [.1,.5,.9]) for (const y of [.1,.5,.9]) {
        if (!cell.contains(document.elementFromPoint(r.x + r.width*x,r.y + r.height*y))) problems.push(at)
      }
    }
    for (const node of [el,...el.querySelectorAll('button')]) {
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

const ask = page => button(page,page.viewportSize().width===568 ? '玄機子' : '與玄機子交談')
async function solo(classic) {
  const label = classic ? 'classic' : 'seals'
  const page = await visit(classic)
  await enter(page)
  if (classic) await click(page,'經典暗棋')
  const quote = page.locator('.master-talk .quotation span')
  await page.locator('.table[data-variant=' + label + ']').waitFor()
  assert.ok(sayings.open.includes(await quote.innerText()))
  await click(page,'收起對話')
  await reloadBoard(page)
  const strip = page.locator('.master-talk')
  assert.equal(await strip.count(),0,'重整不應再問候')
  await roll([page])
  await page.locator('main .turn').filter({hasText:'你的回合'}).waitFor()
  if (classic) await ask(page).tap()
  else await ask(page).click()
  await inspect(page,label + '-answers')
  const answers = strip.locator('.answer')
  assert.equal(await answers.count(),3)
  const before = () => page.locator('main .square').evaluateAll(items=>items.map(el=>el.ariaLabel))
  const board = await before()
  const replies = []
  for (let i=0; i<3; i++) {
    await answers.nth(i).click()
    const text = await quote.innerText()
    assert.ok([sayings.retort,sayings.challenge,sayings.thanks,sayings.mercy].some(pool=>pool.includes(text)))
    replies.push(text)
    if (i===0) await inspect(page,label + '-reply')
    await quote.click()
  }
  assert.equal(new Set(replies).size,3)
  await click(strip,'最近對話')
  assert.equal(await quote.innerText(),replies[2])
  await inspect(page,label + '-recent')
  await click(strip,'上一句')
  assert.equal(await quote.innerText(),replies[1])
  await click(strip,'下一句')
  assert.equal(await quote.innerText(),replies[2])
  if (classic) {
    await page.setViewportSize({width:320,height:568})
    await inspect(page,'portrait')
  }
  await click(strip,'收起對話')
  assert.deepEqual(await before(),board,'交談不改變盤面')
  await action(page,'對局設定')
  const toggle = page.getByRole('switch',{name:'玄機子對話'})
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
  assert.equal(await quote.innerText(),replies[2])
  // Play a real move without closing the log first.
  await page.locator('main .square:has(.token.back)').first().click()
  await strip.waitFor({state:'hidden'})
  await page.locator('main .turn').filter({hasText:'你的回合'}).waitFor()
  await action(page,'認輸')
  await click(page,'確認認輸')
  const parting = await page.locator('dialog .parting').innerText()
  assert.ok(sayings.win.some(line=>parting.includes(line)))
  await shot(page,label + '-end')
  await page.close()
  console.log('✔ ' + label + ' 開局問候、回話三選一、最近對話、觸控、偏好、重整續局與終局')
}

async function online() {
  const pages = await Promise.all([visit(false),visit(true)])
  await Promise.all(pages.map(async p=>{
    await enter(p,'線上對戰')
    await click(p,'快速配對')
    await p.locator('.network').waitFor()
  }))
  const check = async p=>{
    assert.equal(await p.locator('.sage,.sage-name,.master-talk,.parting').count(),0)
    await button(p,'聊天').waitFor()
  }
  await Promise.all(pages.map(check))
  await roll(pages)
  await Promise.all(pages.map(check))
  await Promise.all(pages.map(p=>p.close()))
  console.log('✔ 本機雙人擲骰與行棋只顯示真人聊天')
}

const server = !process.env.URL && spawn(process.execPath,['server/index.ts'],{
  env:{...process.env,PORT:port}, stdio:['ignore','pipe','inherit'],
})
try {
  if (server) await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('伺服器啟動失敗')})])
  const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
  browser = await chromium.launch({executablePath})
  await solo(false)
  await solo(true)
  await online()
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  if (server) server.kill()
}
