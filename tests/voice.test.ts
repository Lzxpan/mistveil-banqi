import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { sayings } from '../src/game/sayings.ts'

test('每句玄機子台詞都有同名配音，內嵌標題與字幕相符', () => {
  const dir = new URL('../public/voice/a3/', import.meta.url)
  const clips = Object.entries(sayings).flatMap(([cue, lines]) =>
    lines.map((text, index) => ({ name: cue + index + '.mp3', text })))
  assert.deepEqual(readdirSync(dir).sort(), clips.map(clip => clip.name).sort())
  for (const { name, text } of clips) {
    const audio = readFileSync(new URL(name, dir))
    // The recording carries its original caption as a UTF-8 ID3 title.
    // This also catches edits that change the line order without moving audio.
    assert.ok(audio.subarray(0, 1024).includes(Buffer.from('\x03' + text + '\0')), name + ' — ' + text)
  }
})
