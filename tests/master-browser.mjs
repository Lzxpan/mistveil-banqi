import { chromium, webkit } from 'playwright-core'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { button, click, enter, action } from './navigation.mjs'
import { waitForSave } from './progress.mjs'
import assert from 'node:assert/strict'
const wk = process.env.ENGINE === 'webkit'
const port = wk ? '3715' : '3714'
const server = spawn(process.execPath, ['server/index.ts'], { env: { ...process.env, PORT: port } })
await once(server.stdout, 'data')
const browser = wk
  ? await webkit.launch({ executablePath: webkit.executablePath() })
  : await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium' })
try {
  for (const variant of ['classic', 'seals']) {
    const p = await browser.newPage({
      viewport: { width: 844, height: 390 },
      isMobile: true,
      hasTouch: true,
      locale: 'zh-TW',
    })
    p.setDefaultTimeout(18000)
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    await p.addInitScript(() => {
      localStorage.setItem(
        'mist-preferences',
        JSON.stringify({
          music: false,
          quality: 'low',
          sound: false,
          dialogue: false,
          autoFullscreen: false,
          motion: false,
        }),
      )
      const orig = Worker.prototype.postMessage
      window.moves = []
      Worker.prototype.postMessage = function (msg, ...rest) {
        const record = { payload: structuredClone(msg), at: performance.now() }
        this.addEventListener(
          'message',
          (evt) => {
            record.action = evt.data.action
            record.ms = performance.now() - record.at
          },
          { once: true },
        )
        window.moves.push(record)
        return orig.call(this, msg, ...rest)
      }
    })
    await p.goto('http://127.0.0.1:' + port)
    await enter(p)
    await button(p.locator('.difficulty-picker'), '宗師').tap()
    await button(p, '電腦難度 宗師').waitFor()
    if (variant === 'classic') await button(p.locator('.variant-picker'), '經典暗棋').tap()
    await waitForSave(p, (s) => s.current.match.game.variant === variant && s.current.level === 'master')
    await p.evaluate(() => {
      // Fix only the test dice so the player reveals A1 before the Worker runs.
      const original = crypto.getRandomValues.bind(crypto)
      let bytes = [5, 5, 0, 0]
      crypto.getRandomValues = (a) => {
        if (a.length === 1 && bytes.length) {
          a[0] = bytes.shift()
          return a
        }
        return original(a)
      }
    })
    await click(p, '開始擲骰')
    await waitForSave(p, (s) => !s.current.opening && s.current.match.game.turn === 0)
    await p.locator('main .square[data-at="0"]').tap()
    const state = await waitForSave(p, (s) => s.current.match.game.history.length === 2)
    assert.equal(state.current.match.game.history[1].seat, 1)
    const [record] = await p.evaluate(() => window.moves)
    assert.equal(record.payload.level, 'master')
    assert.deepEqual(Object.keys(record.payload).sort(), ['game', 'id', 'level'])
    assert.ok(!('deck' in record.payload.game || 'pendingSeals' in record.payload.game))
    assert.equal(record.payload.game.board.filter((a) => a === 'hidden').length, 31)
    assert.deepEqual(record.action, state.current.match.game.history[1].action)
    await action(p, '棋譜')
    await p.locator('.replay-title').filter({ hasText: '宗師' }).waitFor()
    await click(p, '關閉')
    await button(p, '電腦難度 宗師').tap()
    await p.locator('dialog .option').filter({ hasText: '高階' }).tap()
    await p.locator('.queued').filter({ hasText: '下局高階' }).waitFor()
    await action(p, '認輸')
    await click(p, '確認認輸')
    await click(p, '再玩一局')
    await button(p, '電腦難度 高階').waitFor()
    const save = await waitForSave(p, (s) => s.current.level === 'hard' && s.current.opening)
    assert.equal(save.previous.level, 'master')
    assert.equal((variant === 'classic' ? save.classicStats : save.stats).master.lose, 1)
    assert.deepEqual(errors, [])
    console.log(wk ? 'WebKit' : 'Chromium', variant, record.action, Math.round(record.ms), 'ms')
    await p.close()
  }
} finally {
  await browser.close()
  server.kill()
}
