// Create a self-contained file for a desktop with no server or network.
// The authoritative multiplayer server remains part of the full package.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { extname } from 'node:path'
import { sayings } from '../src/game/sayings.ts'
import { cast, voicePath } from '../src/game/cast.ts'
const text = name => readFileSync(name, 'utf8')
const mime = { '.js':'text/javascript', '.svg':'image/svg+xml', '.webp':'image/webp', '.woff':'font/woff', '.mp3':'audio/mpeg' }
function embed(path) {
  return 'data:' + mime[extname(path)] + ';base64,' + readFileSync('dist' + path).toString('base64')
}

let html = text('dist/index.html')
const js = html.match(/<script type="module"[^>]*src="([^"]+)"><\/script>/)
const css = html.match(/<link rel="stylesheet"[^>]*href="([^"]+)">/)
if (!js || !css) throw new Error('Build the web game before creating the standalone file.')

const variables = new Map()
const styles = text('dist' + css[1]).replace(/url\((\/art\/[^)]+)\)/g, (_, file) => {
  if (!variables.has(file)) variables.set(file, '--texture-' + variables.size)
  return 'var(' + variables.get(file) + ')'
}).replace(/\/fonts\/kai\.woff/g, embed)
const images = Array.from(variables, ([file, name]) => name + ':url(' + embed(file) + ');').join('')
const script = text('dist' + js[1])
  .replace(/\/assets\/worker-[\w-]+\.js/g, embed)
  .replace(/\/art\/title\.webp/g, embed)
  .replaceAll('</script', '<\\/script')
if (!script.includes('data:text/javascript;base64,')) throw new Error('AI worker not found')

// Store non-executable data blocks so the game can read one line at a time offline.
const voices = Object.entries(sayings).flatMap(([cue, lines]) => lines.map((_, index) => {
  const key = cue + index
  return `<script type="audio/mpeg" id="voice-${key}">${embed('/voice/a3/' + key + '.mp3')}</script>`
})).join('')
// These assets are looked up by validated catalogue ID at runtime, so they
// do not appear as literals in the JS bundle. Keep them individually addressable.
// Derive the list from the dialogue script: a missing clip must fail the build.
// The audition clips are already referenced by the cast, so embed them only once.
const roles = Object.keys(cast).filter(id => id !== 'xuan')
const castFiles = roles.flatMap(speaker => [
  ...['happy', 'sad'].map(mood => 'art/expressions/' + speaker + '-' + mood + '.webp'),
  ...Object.entries(cast[speaker]).flatMap(([cue, lines]) =>
    lines.map((_, index) => voicePath({ speaker, cue, index }))),
])
const assets = ['art/valley.webp', ...castFiles, ...['art/players', 'art/realms'].flatMap(dir =>
  readdirSync('dist/' + dir).filter(f => /\.(?:webp|mp3)$/.test(f)).map(file => dir + '/' + file)
)].map(path => `<script type="${mime[extname(path)]}" id="asset-${path}">${embed('/' + path)}</script>`).join('')
const notices = text('dist/THIRD_PARTY.txt') + '\n' + text('dist/fonts/wenkai-LICENSE.txt')
html = html.replace(/<link rel="(?:preload|manifest|apple-touch-icon)"[^>]+>/g, '')
  .replace('/mark.svg', embed)
  .replace(js[0], () => '<script type="module">' + script + '</script>')
  .replace(css[0], () => '<style>:root{' + images + '}' + styles + '</style>')
  .replace('</body>', () => voices + assets + '<script type="text/plain" id="licenses">' + notices + '</script></body>')
if (process.argv.includes('--preview')) {
  writeFileSync('Mistveil-2.0-preview.html', html.replace('<html ', '<html data-preview="atelier" '))
} else writeFileSync('MistBanqi.html', html)
