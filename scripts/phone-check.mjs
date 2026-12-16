// node scripts/phone-check.mjs [before/dist] [after/dist]
// Defaults to loopback. For a trusted Wi-Fi network set PHONE_HOST to the
// computer's private LAN address. Stop with Ctrl+C. No upload or write routes.
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { isIPv4 } from 'node:net'
import { fixture } from '../tests/touch-fixture.mjs'

const host = process.env.PHONE_HOST || '127.0.0.1'
assert(isIPv4(host) && /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host),
  'PHONE_HOST 請指定本機的私人 IPv4 位址。')
const [before = 'scratch/perf202/before/dist', after = 'dist'] = process.argv.slice(2)

// Both local Vite builds have content-hashed assets and identical artwork.
// Only expose that small allowlist. Never resolve a path from the request.
const files = new Map()
const mime = { js: 'text/javascript', css: 'text/css', woff: 'font/woff', webp: 'image/webp', svg: 'image/svg+xml' }
function build(root, id) {
  for (const dir of ['assets', 'art', 'fonts']) {
    for (const entry of readdirSync(join(root, dir), { withFileTypes: true, recursive: true })) {
      const ext = entry.name.split('.').pop()
      if (!entry.isFile() || !Object.hasOwn(mime, ext) || entry.name.startsWith('.')) continue
      const path = join(entry.parentPath, entry.name)
      const url = '/' + relative(root, path).replaceAll('\\', '/')
      const data = readFileSync(path)
      if (files.has(url)) assert(files.get(url).data.equals(data), '兩版素材不相同 ' + url)
      files.set(url, { type: mime[ext], data })
    }
  }
  const html = readFileSync(join(root, 'index.html'), 'utf8')
  const tag = html.match(/<script type="module"[^>]+src="(\/assets\/index-[\w-]+\.js)"><\/script>/)
  assert(tag && files.has(tag[1]), '請使用 npm run build 產出的 dist。')
  // The parent starts the entry module only after isolating storage.
  files.set('/' + id, { type: 'text/html', data: html.replace(tag[0], '') })
  const version = files.get(tag[1]).data.toString().match(/const \w+="(\d+\.\d+\.\d+)"/)?.[1]
  return { version: version ?? '版本待核對', src: tag[1] }
}

const builds = { A: build(before, 'A'), B: build(after, 'B') }
assert.notEqual(builds.A.src, builds.B.src, '兩份前端完全相同，請先建置新版。')
const template = readFileSync(new URL('phone-check.html', import.meta.url), 'utf8')
files.set('/', { type: 'text/html', data: template.replace('/*DATA*/', JSON.stringify({ game: fixture(), builds })) })
files.set('/mark.svg', { type: mime.svg, data: readFileSync(join(before, 'mark.svg')) })
const server = createServer((req, res) => {
  const file = req.method === 'GET' && files.get(req.url)
  if (!file) return res.writeHead(404).end()
  res.writeHead(200, {
    'Content-Type': file.type,
    'Content-Security-Policy': "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'none'; frame-ancestors 'self'",
    'Cache-Control': file.type === 'text/html' ? 'no-store' : 'private, max-age=600',
  })
  res.end(file.data)
})
server.listen(Number(process.env.PORT || 3718), host, () => {
  console.log('http://' + host + ':' + server.address().port, builds)
})
