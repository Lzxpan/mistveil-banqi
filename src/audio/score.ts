// Original scores. Pitch is in semitones from A3, beat 0 starts each phrase.
// The first piece counts quarter notes in 4/4, the second counts eighths in 6/8.
export type Track = 'guqin' | 'bamboo'
export const tracks: Record<Track, string> = { guqin: '松間落子', bamboo: '竹影穿霧' }
export const instruments = {
  qin: '古琴', zheng: '古箏', pipa: '琵琶', yangqin: '揚琴', xiao: '洞簫',
  dizi: '笛子', erhu: '二胡', sheng: '笙', drum: '堂鼓', wood: '木魚',
}
export type Part = keyof typeof instruments
export type Note = { part: Part, at: number, pitch: number, duration: number, strength: number }
export type Score = { length: number, notes: Note[] }
type Line = [beat: number, pitch: number, length: number][]
type Play = (part: Part, beat: number, pitch: number, length: number, strength?: number) => void

function compose(phrases: number, beats: number, seconds: number, arrange: (phrase: number, play: Play) => void): Score {
  const length = phrases * beats * seconds
  const notes: Note[] = []
  for (let i = 0; i < phrases; i++) {
    arrange(i, (part, beat, pitch, count, strength = 1) => {
      const at = (i * beats + beat) * seconds
      const duration = Math.min(count * seconds, length - at - .02)
      notes.push({ part, at, pitch, duration, strength })
    })
  }
  return { length, notes: notes.sort((a, b) => a.at - b.at) }
}

// 松間落子 · D pentatonic. The qin leaves space at the end of each couplet
// for a bowed reply. A high dizi joins for the central variation.
const qinTheme = [
  [[0, -7], [.25, 5], [1.5, 7], [2, 9], [3.5, 7], [5, 0], [5.4, 5]],
  [[0, -12], [.5, 2], [2, 5], [3, 2], [4.5, 0], [6, -3]],
  [[0, -7], [1, 5], [1.5, 9], [2.5, 12], [4, 14], [4.5, 12], [6, 9]],
  [[0, -5], [.25, 7], [1.75, 9], [3, 5], [4, 2], [5, 0], [6.5, 2]],
  [[0, -7], [.5, 5], [2, 0], [3, 2], [4.5, 5], [5, 7], [5.75, 9]],
  [[0, -3], [.5, 12], [1.5, 14], [2, 17], [3.5, 14], [5, 9], [6, 7]],
  [[0, -12], [.5, 5], [1, 7], [2.5, 9], [4, 7], [4.75, 5], [6, 2]],
  [[0, -7], [.5, 0], [2, 2], [3.5, 5], [4, -7]],
]
const qinReply: Line[] = [
  [[5.8, 9, 1.5]], [[1, 7, 1.5], [4, 5, 1.8], [6, 2, 1.4]],
  [[0, 5, 2.8], [3, 9, 1], [4, 7, 1.7], [6, 5, 1.9]],
  [[1, 2, 1.6], [3, 0, 2.1], [6, -5, 1.5]],
  [[0, 9, 2.5], [3, 7, .95], [4, 5, 2], [6, 0, 1.8]],
  [[0, 2, 2.3], [2.5, 5, 1.5], [4, 2, 1.3], [5.5, 0, 2]],
  [[0, 0, 3.3], [4, -5, 2.25], [6.5, 0, 1.2]], [[0, 5, 3.3]],
]
// In the second half the qin trades short rising figures with the bamboo
// flute. The opening returns under the final high answer before the D cadence.
const pineVariation = [
  [[0, -7], [.5, 5], [1, 7], [1.5, 9], [2.5, 12], [3, 9], [4, 5], [6, 7]],
  [[0, -10], [1.5, 2], [2, 5], [2.5, 9], [4, 2], [5, 9], [5.5, 12], [6, 14]],
  [[0, -5], [1, 2], [2, 7], [3, 9], [4, 12], [4.5, 9], [5, 7], [6.5, 2]],
  [[0, -12], [.5, 0], [2, 2], [3.5, 5], [4.5, 7], [6, 0], [7.5, 2]],
  qinTheme[0],
  [[0, -3], [.5, 9], [1.5, 12], [2, 14], [3, 17], [4, 14], [5.5, 12], [6, 9]],
  [[0, -12], [.5, 7], [1, 9], [2, 12], [3.5, 7], [4, 5], [5, 2], [6, 0]],
  [[0, -7], [.5, 0], [1, 2], [2.5, 5], [3.5, 9], [4, 5], [4.05, -7]],
]
const pineFlute: Line[] = [
  [[4, 17, .86], [5, 19, .45], [5.5, 21, .45], [6, 19, .93], [7, 17, .7]],
  [[0, 14, 1.84], [2, 17, 1.47], [3.5, 14, .42]],
  [[.5, 14, .46], [1, 19, 1.58], [3, 21, .72], [4, 19, 1.6], [6, 14, 1.15]],
  [[1, 12, .95], [2, 14, .8], [3, 17, 1.82], [5, 19, .62], [6, 12, 1.7]],
  [[0, 17, 1.9], [2, 21, 1.43], [3.5, 19, 1.12], [5, 12, .48], [5.5, 17, 1.45]],
  [[0, 14, .88], [1, 17, .8], [2, 21, 1.22], [3.5, 17, 1.4], [5, 14, 1.86]],
  [[0, 12, 2.75], [4, 19, 1.25], [5.5, 17, .45], [6, 14, .82], [7, 12, .84]],
  [[0, 17, 2.95]],
]
const pine = compose(16, 8, .445, (i, play) => {
  const [bass, fifth, upper] = [
    [-7, 0, 9], [-12, -5, 2], [-7, 0, 9], [-5, 2, 7],
    [-7, 0, 9], [-10, -3, 5], [-12, -5, 2], [-7, 0, 5],
    [-7, 0, 9], [-10, -3, 5], [-5, 2, 7], [-12, -5, 2],
    [-7, 0, 9], [-10, -3, 5], [-12, -5, 2], [-7, 0, 5],
  ][i]
  const full = (i >= 2 && i < 7) || (i >= 10 && i < 15)
  const phrase = i % 8
  for (const [beat, pitch] of (i < 8 ? qinTheme : pineVariation)[phrase]) {
    play('qin', beat, pitch, 2.14, beat === 0 ? 1.12 : 1)
  }
  if (i < 8) {
    for (const [beat, pitch, hold] of qinReply[i]) play('erhu', beat, pitch, hold, i === 0 ? .59 : .86)
  } else {
    for (const [beat, pitch, hold] of pineFlute[phrase]) play('dizi', beat, pitch, hold, .93)
    play('erhu', 0, upper, 2.65, .69)
    if (i < 15) play('erhu', 4, bass + 12, 2.84, .7)
  }
  play('zheng', .03, fifth, 1.8)
  play('zheng', 1.5, bass + 12, 1.2, .71)
  play('zheng', 2.5, upper, 1.25, .72)
  play('zheng', 3.5, fifth + 12, 1.55, .68)
  play('zheng', 4, bass, 2.4, .91)
  play('sheng', 0, bass, 3.82)
  play('sheng', .04, fifth, 3.6, .65)
  if (i === 15) {
    play('yangqin', 4, 17, 3.52, .78)
    play('sheng', 4, 5, 2.8, .67)
    return
  }
  play('zheng', 6.5, fifth + 12, 1.3, .7)
  play('sheng', 4.1, fifth, 3.3, .8)
  if (i > 0) {
    play('drum', 0, 0, .94, full ? .85 : .5)
    play('wood', 3.06, 0, .29, .53)
    play('xiao', phrase === 4 ? 0 : 3.5, phrase === 4 ? 5 : upper, 2.02, .71)
    play('xiao', 6, fifth + 12, 1.52, .62)
  }
  if (!full) return
  play('drum', 4, 3, .7, .56)
  play('wood', 6.5, -2, .28, .5)
  play('pipa', .06, bass + 12, 1)
  play('pipa', 1.5, fifth, .8, .69)
  play('pipa', 4.75, bass + 12, .8, .75)
  for (let n = 0; n < 3; n++) play('pipa', 7 + n * .18, fifth + 12, .47, .64 - n * .11)
  play('yangqin', .034, fifth + 12, 1.78)
  play('yangqin', 2.5, upper + 12, 1.08, .56)
  play('yangqin', 5.5, i >= 8 ? bass + 24 : upper + 12, 1.3, .68)
  if (phrase === 4) play('wood', .06, 2, .36, .72)
  if (i === 4) {
    play('dizi', .02, 17, 1.82)
    play('dizi', 2, 14, .76)
    play('dizi', 3, 12, 1.45)
  } else if (i === 5) {
    play('dizi', 1, 14, .85)
    play('dizi', 2, 21, 1.25)
    play('dizi', 3.45, 17, 1.4)
    play('dizi', 5, 14, 1.82)
  }
})

// 竹影穿霧 · A 6/8 xiao theme in E minor pentatonic. The variation
// establishes G as the tonic, retaining the same pitch collection.
const fluteTheme: Line[] = [
  [[.5, 2, 2.35], [3, 7, 2.95], [6, 10, 1.84], [8, 7, 1.86], [10, 5, 1.6]],
  [[0, 5, 3.85], [4, 2, 1.97], [6, 0, 1.7], [8, 2, 2.6]],
  [[0, 2, 1.9], [2, 5, .95], [3, 10, 3.5], [7, 7, .9], [8, 10, 1], [9, 14, 2.2]],
  [[0, 12, 2], [2, 10, .9], [3, 7, 5.25]],
  [[2, 10, .96], [3, 12, 2.7], [6, 14, 2.88], [9, 17, 2.65]],
  [[0, 19, 3.82], [4, 17, 1.9], [6, 14, 3.05], [10, 10, 1.8]],
  [[0, 12, 2.85], [3, 7, 2.65], [6, 5, 2.9], [9, 2, 1.6]],
  [[0, 0, 3.7], [4, 2, 1.95], [6, 7, 4.1]],
  [[0, 14, 2.98], [3, 19, 2.95], [6, 17, 1.96], [8, 14, 1.7], [10, 12, 1.45]],
  [[0, 10, 2.55], [3, 12, 1.85], [5, 14, .95], [6, 12, 2.94], [9, 5, 2.52]],
  [[0, 10, 2], [2, 12, .95], [3, 14, 3.4], [7, 10, .97], [8, 7, .9], [9, 5, 2.2]],
  [[0, 7, 4.7], [6, 2, 2.56]],
  [[0, 5, 2.6], [3, 7, 2.9], [6, 10, 2.67], [9, 14, 2.12]],
  [[0, 12, 3.84], [4, 10, 1.76], [6, 7, 2.95], [9, 5, 2.18]],
  [[0, 2, 3.8], [4, 0, 1.8], [6, 2, 2.9], [9, 5, 2.61]],
  [[0, 7, 6.9]],
]
// The dizi lifts the opening cell (B E G) up an octave. The xiao answers
// the triplet figures, then takes the lead back for the last eight bars.
const mistVariation: Line[] = [
  [[0, 14, 1.9], [2, 19, .92], [3, 22, 2.8], [6, 19, 1.8], [8, 17, 1], [9, 14, 2.6]],
  [[0, 12, 2.9], [3, 14, 1.75], [5, 17, .94], [6, 19, 2.6]],
  [[3, 14, 1.9], [5, 17, .9], [6, 19, 1.94], [8, 17, .96], [9, 14, 2.72]],
  [[0, 10, 4.62], [6, 14, 1.86], [8, 12, .95], [9, 10, 2.25]],
  [[0, 10, 1.8], [2, 12, .95], [3, 14, 2.75], [6, 17, 2.64], [9, 19, 2.62]],
  [[0, 22, 3.9], [4, 19, 1.75], [6, 17, 3.1]],
  [[0, 14, 1.97], [2, 12, .98], [3, 10, 2.65], [6, 12, 2.9], [9, 14, 2.1]],
  [[0, 17, 4.92]],
  [[0, 14, 2.93], [3, 19, 2.8], [6, 22, 2.93], [9, 19, 1.78], [11, 17, .89]],
  [[0, 17, 2.82], [3, 14, 1.87], [5, 12, .9], [6, 14, 2.75], [9, 10, 2.2]],
  [[0, 10, 1.95], [2, 12, .86], [3, 14, 3.42], [7, 17, 1.89], [9, 19, 2.36]],
  [[0, 22, 4.16], [6, 17, 2.8], [9, 14, 2.36]],
  fluteTheme[0], fluteTheme[1],
  [[0, 2, 2.86], [3, 5, 2.8], [6, 7, 1.92], [8, 10, .94], [9, 14, 2.23]],
  [[0, 10, 6.88]],
]
const mist = compose(32, 12, .16, (i, play) => {
  const [bass, fifth, third] = [
    [-5, 2, 10], [-7, 0, 5], [-14, -7, 2], [-5, 2, 10],
    [-12, -5, 12], [-5, 2, 10], [-7, 0, 5], [-5, 2, 10],
    [-5, 2, 10], [-7, 0, 5], [-14, -7, 2], [-5, 2, 10],
    [-14, -7, 2], [-12, -5, 12], [-10, 2, 5], [-5, 2, 10],
    [-14, -7, 2], [-7, 0, 5], [-5, 2, 10], [-14, -7, 2],
    [-14, -7, 2], [-5, 2, 10], [-12, -5, 12], [-7, 0, 5],
    [-14, -7, 2], [-7, 0, 5], [-5, 2, 10], [-14, -7, 2],
    [-5, 2, 10], [-7, 0, 5], [-14, -7, 2], [-14, -7, 2],
  ][i]
  const full = (i >= 4 && i < 12) || (i >= 20 && i < 28)
  const lead = i >= 16 && i < 28 ? 'dizi' : 'xiao'
  for (const [beat, pitch, hold] of (i < 16 ? fluteTheme : mistVariation)[i % 16]) {
    play(lead, beat, pitch, hold, 1.18)
  }
  play('qin', 0, bass, 5.62)
  play('qin', 6.05, fifth, i === 31 ? 2.83 : 4.73, .65)
  play('zheng', .09, fifth + 12, 3.9, .76)
  if (i === 31) {
    play('zheng', 2, 10, 4.8, .81)
    play('yangqin', 3, 14, 4.1, .68)
    play('zheng', 6, 17, 3.1, .7)
    play('sheng', 0, -2, 7.1, .7)
    return
  }
  play('zheng', 3.08, third, 3.7, .86)
  play('zheng', 6, bass + 12, 3.75, .93)
  play('zheng', 9.03, fifth + 12, 2.91, .73)
  if (i > 0 && i !== 15) {
    play('drum', 0, -2, 2.8, full ? .83 : .65)
    play('wood', 3.05, 3, .85, .48)
    play('wood', 9.03, -3, .85, .54)
    play('erhu', 0, i < 16 ? [2, 0, -2, 2][i % 4] : bass + 12, 5.6, .76)
    play('erhu', 6, i % 2 ? fifth : bass + 12, 5.55, .79)
  }
  if (i >= 2 && i < 30 && i !== 15) {
    play('sheng', 0, bass + 12, 10.62, .73)
    play('sheng', .1, fifth, 8.83, .82)
    play('pipa', .14, fifth, 2)
    play('pipa', 5, third, 1.7, .65)
    play('pipa', 7.95, fifth, 2.42)
    play('pipa', 11, bass + 12, 1.2, .68)
  }
  if (lead === 'dizi') {
    play('xiao', 0, third, 4.91, .79)
    if (i % 2) {
      play('xiao', 7, fifth + 12, 1.85, .72)
      play('xiao', 9, bass + 12, 2.67, .83)
    } else play('xiao', 6, fifth + 12, 4.25, .65)
  }
  if (!full) return
  play('drum', 6, 3, 1.6, .48)
  play('yangqin', .02, third + 12, 3.9, .75)
  play('yangqin', 8.9, fifth + 12, 2.73, .8)
  if (lead === 'dizi') {
    play('yangqin', 5, bass + 24, 1.54, .62)
    play('yangqin', 6.02, fifth + 12, 2.55, .82)
    if (i % 2 === 0) play('wood', .11, 0, .91, .72)
  } else if (i === 8 || i === 10) {
    play('wood', .11, 0, .91, .75)
    play('dizi', 0, i === 8 ? 19 : 17, 3.88)
    play('dizi', 4, i === 8 ? 14 : 19, 1.87)
    play('dizi', 6, i === 8 ? 17 : 14, 2.62)
  } else if (i % 2) {
    play('dizi', 6, i === 5 ? 19 : 14, 2.72)
    play('dizi', 9, i === 5 ? 17 : 12, 1.9)
    play('dizi', 11, i === 5 ? 14 : 10, .89, .68)
  }
})

export const scores = { guqin: pine, bamboo: mist }
