import { test } from 'node:test'
import assert from 'node:assert/strict'
import { JadeQuality } from '../src/ui/jadeQuality.ts'

function motion(quality: JadeQuality, interval: number) {
  for (let index = 0; index < 12; index++) quality.sample(interval)
  return quality.finish()
}

test('玉棋自動畫質先減背景和裝飾，再調整內部解析度，持續順暢後逐級恢復', () => {
  const q = new JadeQuality()
  for (const [effects, scale] of [[1,1],[2,1],[3,1],[3,.88],[3,.76],[3,.64]]) {
    assert.equal(motion(q, 33), false)
    assert.equal(motion(q, 33), true)
    assert.deepEqual([q.effects, q.scale], [effects, scale])
  }
  for (let run = 0; run < 10; run++) assert.equal(motion(q, 50), false)
  for (let run = 0; run < 5; run++) assert.equal(motion(q, 16.7), false)
  assert.equal(motion(q, 16.7), true)
  assert.equal(q.scale, .76)
  for (let run = 0; run < 30; run++) motion(q, 8.33)
  assert.deepEqual([q.effects, q.scale], [0, 1])
})

test('玉棋避免單次長幀、短暫卡頓、旋轉或隱藏打斷動畫造成畫質跳動', () => {
  const q = new JadeQuality()
  for (let run = 0; run < 10; run++) {
    motion(q, 42)
    q.sample(100)
    motion(q, 16.7)
    for (let i = 0; i < 10; i++) q.sample(40)
    q.cancel()
    assert.equal(q.finish(), false)
  }
  assert.deepEqual([q.effects, q.scale], [0, 1])
})
