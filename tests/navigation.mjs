import assert from 'node:assert/strict'

export const button = (scope,name) => scope.getByRole('button',{name,exact:true})
export const click = (scope,name) => button(scope,name).click()

// Reach commands through the actual compact menu when the toolbar is hidden.
export async function action(page,name) {
  const target = button(page,name)
  const menu = button(page,'更多')
  await target.or(menu).first().waitFor()
  if (!await target.isVisible()) await menu.click()
  await target.click()
}

export async function continuePortrait(page) {
  // A resize while reviewing a game can reveal the hint behind a modal.
  if (await page.locator('dialog[open]').count()) return
  const dismiss = button(page,'繼續直向遊玩')
  if (await dismiss.isVisible()) await dismiss.click()
}

async function boardReady(page) {
  await page.locator('main .square').first().waitFor({state:'attached'})
  assert.ok(!await page.locator('.cover').isVisible(),'棋桌不應被封面遮住')
  await continuePortrait(page)
}

// Each test page is a new tab. Room invitations bypass the cover, even when
// the user has never played on this device.
export async function enter(page,mode = '電腦對戰') {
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
