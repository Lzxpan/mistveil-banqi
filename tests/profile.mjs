// npm run build && node tests/profile.mjs. Use fresh browser contexts to exercise genuine first visits.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { chromium, webkit } from 'playwright-core'
import { button, click } from './navigation.mjs'

const port = process.env.TEST_PORT || 3644
const origin = 'http://127.0.0.1:' + port
const server = spawn(process.execPath,['server/index.ts'],{env:{...process.env,PORT:port},stdio:['ignore','pipe','inherit']})
const errors = []
let browser
const dialog = (page,name = '建立棋手身分') => page.getByRole('dialog',{name,exact:true})
const nickname = panel => panel.getByRole('textbox',{name:'你的暱稱'})
async function open(width,height,path = '',prior = {}) {
  const page = await browser.newPage({viewport:{width,height},locale:'zh-TW',hasTouch:height < 600,isMobile:height < 600})
  page.setDefaultTimeout(15000)
  page.on('dialog',d=>d.type()==='confirm' && d.message().includes('聊天規範')?d.accept():d.dismiss())
  page.on('pageerror',e => errors.push(e.message))
  await page.addInitScript(prior => Object.assign(localStorage,prior),prior)
  await page.goto(origin + '/' + path)
  return page
}
async function saved(page) {
  await page.waitForFunction(() => localStorage['mist-profile-ready'] === '1' && localStorage['mist-nickname'])
  return page.evaluate(() => [JSON.parse(localStorage['mist-nickname']), JSON.parse(localStorage['mist-appearance-v1']).avatarId])
}
try {
  await once(server.stdout,'data')
  browser = process.env.TEST_BROWSER === 'webkit' ? await webkit.launch({executablePath:webkit.executablePath()}) : await chromium.launch({
    executablePath:process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync),
  })
  for (const [width,height] of [[1366,768],[844,390],[640,360],[568,320],[427,240]]) {
    const page = await open(width,height)
    const first = dialog(page)
    await first.waitFor()
    assert.equal(await first.getByRole('group',{name:'選擇頭像'}).getByRole('button').count(),12)
    assert.ok(await first.evaluate(el => el.scrollWidth <= el.clientWidth + 1 && el.scrollHeight <= el.clientHeight + 1),
      width + '×' + height + ' 橫向身分設定應一屏可見')
    await click(first,'團團')
    assert.equal(await button(first,'團團').getAttribute('aria-pressed'),'true')
    await nickname(first).fill(' 竹  林\u200b棋手 ')
    if (width === 1366) {
      await click(first,'確認進入')
      assert.deepEqual(await saved(page),['竹 林棋手','tuan'])
      await page.reload()
      await click(page,'對局設定')
      await click(dialog(page,'對局設定'),'棋手身分')
      const edit = dialog(page,'棋手身分')
      assert.equal(await nickname(edit).inputValue(),'竹 林棋手')
      assert.equal(await button(edit,'團團').getAttribute('aria-pressed'),'true')
      await click(edit,'凌霜')
      await nickname(edit).fill('甲乙丙丁戊己庚辛壬癸子丑寅')
      await click(edit,'儲存變更')
      await dialog(page,'對局設定').waitFor()
      const expected = ['甲乙丙丁戊己庚辛壬癸子丑','ling']
      assert.deepEqual(await saved(page),expected)
      await click(dialog(page,'對局設定'),'棋手身分')
      await click(edit,'團團')
      await nickname(edit).fill('取消輸入')
      await page.keyboard.press('Escape')
      await dialog(page,'對局設定').waitFor()
      assert.deepEqual(await saved(page),expected)
      await click(dialog(page,'對局設定'),'關閉')
      await click(page,'電腦對戰')
      const self = page.locator('.player.self')
      await self.waitFor()
      assert.equal(await self.locator('.who strong').textContent(),expected[0])
      assert.match(await self.locator('.portrait i').getAttribute('style'),/ling\.webp/)
    } else {
      if (width === 844) await click(first,'關閉')
      else if (width === 640) await page.keyboard.press('Escape')
      else await click(first,'略過')
      assert.deepEqual(await saved(page),['棋友','player'])
      await page.reload()
      await page.locator('.cover').waitFor()
      assert.equal(await dialog(page).count(),0)
    }
    await page.close()
  }
  const host = await open(1024,768,'',{'mist-profile-ready':'1'})
  await click(host,'線上對戰')
  await click(dialog(host,'線上對戰'),'建立好友房')
  const code = await host.locator('dialog .code').innerText()
  const guest = await open(844,390,'?room=' + code)
  await click(dialog(guest),'小桃')
  await nickname(dialog(guest)).fill('棋逢對手')
  await click(dialog(guest),'確認進入')
  const lobby = dialog(guest,'線上對戰')
  await lobby.waitFor()
  assert.equal(await lobby.getByLabel('房號',{exact:true}).inputValue(),code)
  await click(lobby,'加入房間')
  await host.locator('.dice-stage').waitFor()
  const opponent = host.locator('.player:not(.self)')
  assert.equal(await opponent.locator('.who strong').textContent(),'棋逢對手')
  assert.match(await opponent.locator('.portrait i').getAttribute('style'),/tao\.webp/)
  // Keep only the room session. Reconnection must bypass onboarding even without saved preferences.
  await guest.locator('.dice-stage').waitFor()
  await guest.evaluate(() => { localStorage.clear(); sessionStorage.removeItem('mist-entered') })
  await guest.reload()
  await guest.locator('.dice-stage').waitFor()
  assert.equal(await dialog(guest).count(),0)
  assert.equal(await guest.locator('.player.self .who strong').textContent(),'棋逢對手')
  await guest.close()
  await host.close()
  for (const prior of [{'mist-profile-ready':'1'},{'mist-preferences':'{}'},{'mist-nickname':'"老棋友"'},
    {'mist-appearance-v1':'{"avatarId":"yan"}'}]) {
    const page = await open(1024,768,'',prior)
    await page.locator('.cover').waitFor()
    assert.equal(await dialog(page).count(),0)
    await page.close()
  }
  assert.deepEqual(errors,[])
  console.log('首次身分、略過、修改、好友邀請與重連、既有棋手與 5 種視窗尺寸驗證通過')
} finally {
  await browser?.close()
  server.kill()
}
