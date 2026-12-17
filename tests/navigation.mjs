import assert from 'node:assert/strict'

export const button = (scope,name) => scope.getByRole('button',{name,exact:true})
export const click = (scope,name) => button(scope,name).click()

export async function more(page) {
  const menu = page.getByRole('dialog',{name:'更多',exact:true})
  if (!await menu.isVisible()) await click(page,'更多')
  await menu.waitFor()
  return menu
}

// The rails keep common controls. Other commands live in 更多 on every device.
export async function action(page,name) {
  const target = button(page,name)
  await target.or(button(page,'更多')).first().waitFor()
  if (await target.isVisible()) return target.click()
  await click(await more(page),name)
}

// A portrait phone or tablet can only resume by rotating. Desktop windows of the
// same dimensions keep their usual controls.
export async function turnLandscape(page) {
  const {width,height} = page.viewportSize()
  if (width >= height || !await page.evaluate(()=>navigator.maxTouchPoints > 0)) return
  const gate = page.getByRole('dialog',{name:/請將(手機|平板)橫放/})
  await gate.waitFor()
  assert.ok((await gate.locator('button').allTextContents()).every(t=>t==='嘗試全螢幕轉向'),'直向提示不可跳過')
  await page.setViewportSize({width:height,height:width})
  await gate.waitFor({state:'hidden'})
}

async function boardReady(page) {
  await page.locator('main .square').first().waitFor({state:'attached'})
  assert.ok(!await page.locator('.cover').isVisible(),'棋桌不應被封面遮住')
  await turnLandscape(page)
}

// Each test page is a new tab. Room invitations bypass the cover, even when
// the user has never played on this device.
export async function enter(page,mode = '電腦對戰') {
  await turnLandscape(page)
  const firstVisit = page.getByRole('dialog',{name:'建立棋手身分'})
  await page.locator('.cover,dialog[open]').first().waitFor({state:'attached'})
  if (await page.locator('dialog .profile').count()) await click(firstVisit,'略過')
  const cover = page.locator('.cover')
  if (new URL(page.url()).searchParams.has('room')) {
    await button(page,'加入房間').waitFor()
    assert.ok(!await cover.isVisible(),'邀請連結應直接開啟加入房間')
    return
  }
  await click(cover,mode)
  if (mode === '線上對戰') {
    await button(page.locator('dialog[open]'),'快速配對').waitFor()
    return // The lobby stays over the cover until both players are present.
  }
  await cover.waitFor({state:'hidden'})
  await boardReady(page)
}

export async function reloadBoard(page) {
  await page.reload()
  await boardReady(page)
}
