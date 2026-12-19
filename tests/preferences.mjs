// Reopen the same browser profile without injecting localStorage or IndexedDB.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium, webkit } from 'playwright-core'
import { action, button, click } from './navigation.mjs'

const port = process.env.TEST_PORT || 3651
const origin = 'http://127.0.0.1:' + port
const profile = mkdtempSync(join(tmpdir(), 'mist-settings-'))
const server = spawn(process.execPath, ['server/index.ts'], {env:{...process.env,PORT:port}})
const engine = process.env.ENGINE === 'webkit' ? webkit : chromium
const executablePath = engine === webkit ? webkit.executablePath() :
  process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
const errors = []
let context
async function open() {
  context = await engine.launchPersistentContext(profile, {
    executablePath, viewport:{width:844,height:390},isMobile:true,hasTouch:true,locale:'zh-TW',
  })
  context.setDefaultTimeout(15000)
  const page = context.pages()[0] ?? await context.newPage()
  page.on('pageerror', e => errors.push(e.message))
  await page.goto(origin)
  return page
}
const settings = page => page.getByRole('dialog',{name:'對局設定'})
const option = (page, name) => settings(page).getByRole('switch',{name})
const switches = ['背景配樂','對局音效','標示可走位置','動態效果','電腦發言']
const values = {'配樂曲目':'guqin','棋子畫質':'low','主動發言':'chatty','配樂音量':'32','音效音量':'17','語音音量':'41'}
async function checkSettings(page) {
  await action(page,'對局設定')
  for (const name of switches) assert.equal(await option(page,name).getAttribute('aria-checked'),'false',name)
  for (const [name,value] of Object.entries(values)) assert.equal(await settings(page).getByLabel(name,{exact:true}).inputValue(),value,name)
  await click(settings(page),'關閉')
}
async function checkBoard(page) {
  await button(page,'開始擲骰').waitFor()
  await page.locator('main .difficulty-picker .master[aria-pressed=true]:enabled').waitFor()
  await button(page,'電腦難度 宗師').waitFor()
  assert.equal(await button(page.locator('main .variant-picker'),'經典暗棋').getAttribute('aria-pressed'),'true')
  assert.equal(await page.locator('.top .who strong').innerText(),'零號')
  assert.equal(await page.locator('.player.self .who strong').innerText(),'青竹')
  assert.match(await page.locator('.player.self .portrait i').getAttribute('style'),/tuan\.webp/)
  await page.locator('.app[data-scene=neon][data-board=neon][data-pieces=neon]').waitFor()
}
try {
  await once(server.stdout,'data')
  let page = await open()
  await page.getByLabel('你的暱稱',{exact:true}).fill('青竹')
  await click(page,'團團')
  await click(page,'確認進入')
  await click(page,'對局設定')
  if (await option(page,/自動全螢幕/).count()) switches.push(/自動全螢幕/)
  for (const [name,value] of Object.entries(values)) {
    const field = settings(page).getByLabel(name,{exact:true})
    if (name.endsWith('音量')) await field.fill(value)
    else await field.selectOption(value)
  }
  for (const name of switches) await option(page,name).click()
  await click(settings(page),'關閉')
  await click(page,'造型與角色')
  await click(page.locator('.catalogue'),'霓虹機城')
  await click(page,'套用造型')
  await click(page,'電腦對戰')
  await click(page.locator('main .variant-picker'),'經典暗棋')
  await click(page.locator('.difficulty-picker'),'宗師')
  await checkBoard(page)
  await page.reload()
  await checkBoard(page)
  await checkSettings(page)
  const playing = page.locator('main .table[data-opening=false]')
  for (let roll = '開始擲骰'; ; roll = '重新擲骰') {
    await click(page,roll)
    await button(page,roll).waitFor({state:'hidden'})
    await playing.or(button(page,'重新擲骰')).waitFor()
    if (await playing.isVisible()) break
  }
  await button(page,'電腦難度 宗師').waitFor()
  await action(page,'認輸')
  await click(page,'確認認輸')
  await click(page,'再玩一局')
  await checkBoard(page)
  await action(page,'對局設定')
  await settings(page).locator('.stats[data-category=master]').filter({hasText:'1 敗'}).waitFor()
  await settings(page).locator('.stats[data-category=hard]').filter({hasText:'0 敗'}).waitFor()
  await click(settings(page),'關閉')
  await checkSettings(page)
  console.log('✔ 重新整理、再玩一局保留棋手、造型、音訊、畫質、提示、玩法與難度')
  await action(page,'回到封面')
  await click(page,'線上對戰')
  await click(page.locator('dialog .variant-picker'),'奪印之戰')
  await context.close()
  page = await open()
  await checkSettings(page)
  await click(page,'電腦對戰')
  await checkBoard(page)
  console.log('✔ 完全關閉瀏覽器再開啟，同一設定檔保留電腦對戰與全部對局偏好')
  await action(page,'回到封面')
  await click(page,'線上對戰')
  const lobby = page.locator('dialog .variant-picker')
  assert.equal(await button(lobby,'奪印之戰').getAttribute('aria-pressed'),'true','線上玩法應與電腦對戰分開記憶')
  await click(page,'建立好友房')
  assert.equal(await page.locator('dialog .room-variant').innerText(),'奪印之戰')
  await click(page,'取消等候')
  await click(lobby,'經典暗棋')
  await click(page.locator('dialog'),'關閉')
  await click(page,'線上對戰')
  assert.equal(await button(lobby,'經典暗棋').getAttribute('aria-pressed'),'true')
  console.log('✔ 線上玩法獨立記憶，重開後可直接依選擇開房')
  await click(page.locator('dialog'),'關閉')
  const other = await context.newPage()
  await other.goto(origin)
  await click(other,'對局設定')
  await click(page,'對局設定')
  await settings(page).getByLabel('音效音量',{exact:true}).fill('26')
  await settings(other).getByLabel('配樂音量',{exact:true}).fill('23')
  values['音效音量'] = '26'
  values['配樂音量'] = '23'
  await other.close()
  await page.reload()
  await checkSettings(page)
  assert.deepEqual(errors,[])
  console.log('✔ 兩個分頁依序調整不同音量，重整後兩項都保留')
} finally {
  await context?.close()
  server.kill()
  rmSync(profile,{recursive:true,force:true})
}
