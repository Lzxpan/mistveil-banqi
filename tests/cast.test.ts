import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { people, type Character } from '../src/appearance.ts'
import { cast, voicePath } from '../src/game/cast.ts'
import { newConversation, responses, say } from '../src/game/conversation.ts'
import { createMatch } from '../src/game/rules.ts'
import { sayings, type Cue } from '../src/game/sayings.ts'
import { samples } from '../src/samples.ts'

const roles = (Object.keys(people) as Character[]).filter(id => id !== 'xuan')
const cues = Object.keys(sayings) as Cue[]
const root = new URL('../public/voice/', import.meta.url)

test('十位新棋手各有 24 種情境、兩句不同台詞，保留通過試聽的得意與認輸', () => {
  assert.equal(roles.length, 10)
  assert.deepEqual(Object.keys(cast).sort(), Object.keys(people).sort())
  assert.deepEqual(Object.keys(samples).sort(), [...roles].sort())
  assert.deepEqual(cast.xuan, sayings)
  const all = new Set<string>()
  for (const id of roles) {
    const lines = cast[id]
    assert.deepEqual(Object.keys(lines).sort(), [...cues].sort(), id)
    assert.deepEqual([lines.cpuSeal[0], lines.lose[0]], samples[id])
    for (const cue of cues) {
      assert.equal(lines[cue].length, 2)
      for (const text of lines[cue]) {
        assert.ok(text.trim() && text.length <= 22 && !all.has(text), `${id}/${cue} ${text}`)
        all.add(text)
      }
    }
  }
  assert.equal(all.size, 480)
})

test('五印局能選到每位棋手的兩句台詞，僅玩家主動回話會循環', () => {
  const { game } = createMatch(0, () => 0)
  for (const speaker of roles) {
    const log = newConversation('solo', speaker)
    for (const cue of cues) {
      const next = () => say(log, cue, () => 0.999, game)
      for (const index of [1, 0]) {
        const line = next()
        assert.ok(line)
        assert.equal(line.speaker, speaker)
        assert.equal(line.cue, cue)
        assert.equal(line.index, index, speaker + '/' + cue)
      }
      assert.equal(next()?.index, Object.hasOwn(responses, cue) ? 1 : undefined)
    }
    assert.equal(log.recent.length, 10)
  }
})

test('480 段配音路徑與 MP3 標題相符，沿用原有 20 段試音', () => {
  const paths = new Set<string>()
  const approved: Partial<Record<Cue, number>> = { cpuSeal: 0, lose: 1 }
  for (const speaker of roles) {
    const files = []
    for (const cue of cues) {
      for (const [index, text] of cast[speaker][cue].entries()) {
        const take = index === 0 ? approved[cue] : undefined
        const file = cue + index + '.mp3'
        const path = take == null ? `cast/${speaker}/${file}` : `samples/${speaker}-${take}.mp3`
        const title = take == null ? text : people[speaker][0] + (take === 0 ? '・得意' : '・認輸')
        assert.equal(voicePath({ speaker, cue, index }), 'voice/' + path)
        const audio = readFileSync(new URL(path, root))
        assert.ok(audio.subarray(0, 1024).includes(Buffer.from('\x03' + title + '\0')), path + ' — ' + title)
        if (take == null) files.push(file)
        paths.add(path)
      }
    }
    assert.deepEqual(readdirSync(new URL('cast/' + speaker + '/', root)).sort(), files.sort())
  }
  assert.equal(paths.size, 480)
})
