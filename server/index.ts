import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { extname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { WebSocketServer } from 'ws'
import { mobile } from './mobile.ts'
import { appOrigin, sandbox } from './wallet.ts'
import { attachRooms } from './rooms.ts'

const port = Number(process.env.PORT || 3000)
const publicOrigin = process.env.PUBLIC_ORIGIN ? new URL(process.env.PUBLIC_ORIGIN).origin : null
const pagesOrigin = process.env.PAGES_ORIGIN ? new URL(process.env.PAGES_ORIGIN).origin : null
const dev = process.argv.includes('--dev')
const root = fileURLToPath(new URL('../dist/', import.meta.url))
const media: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.woff': 'font/woff', '.txt': 'text/plain; charset=utf-8',
  '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json',
}
const server = createServer()
const wss = new WebSocketServer({ noServer: true, maxPayload: 4096, perMessageDeflate: false })
const activity = attachRooms(wss)
if (!dev) {
  let previous = ''
  const monitor = setInterval(() => {
    const counts = JSON.stringify(activity())
    if (counts !== previous) console.log('Room activity', counts)
    previous = counts
  }, 2000).unref()
  wss.once('close', () => clearInterval(monitor))
}
server.on('upgrade', (req, socket, head) => {
  if (dev && req.headers['sec-websocket-protocol'] === 'vite-hmr') return
  const origin = req.headers.origin
  const host = req.headers.host
  const allowed = origin === appOrigin || !origin || origin === publicOrigin || origin === pagesOrigin ||
    origin === 'https://' + host || origin === 'http://' + host
  if (req.url !== '/ws' || !host || !allowed) {
    socket.end('HTTP/1.1 403 Forbidden\r\n\r\n')
    return
  }
  wss.handleUpgrade(req, socket, head, ws => wss.emit('connection', ws, req))
})
if (dev) {
  const { createServer: vite } = await import('vite')
  const development = await vite({
    server: { middlewareMode: true, hmr: { server }, allowedHosts: ['.preview.chatgpt.site'] },
  })
  server.on('request', (req,res) => {
    if(req.url?.startsWith('/mobile/')) void mobile(req,res)
    else development.middlewares(req,res)
  })
} else {
  if (!statSync(root + 'index.html', { throwIfNoEntry: false })) throw new Error('請先執行 npm run build')
  server.on('request', (req, res) => {
    if(req.url?.startsWith('/mobile/')) { void mobile(req,res); return }
    const path = req.url?.split('?')[0] || '/'
    // The mirror hosts the Pages bundle under its original directory as well.
    const file = resolve(root, '.' + path + (path.endsWith('/') ? 'index.html' : ''))
    const type = media[extname(file)]
    if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405).end()
    if (!file.startsWith(root) || !type || !statSync(file, { throwIfNoEntry: false })?.isFile()) {
      return res.writeHead(404).end()
    }
    res.setHeader('Content-Type', type)
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Cache-Control', file.startsWith(root + 'assets' + sep) ? 'public,max-age=31536000,immutable' : 'no-cache')
    if (req.method === 'HEAD') return res.end()
    createReadStream(file).on('error', () => res.destroy()).pipe(res)
  })
}
server.listen(port, sandbox ? '127.0.0.1' : '0.0.0.0', () => console.log('霧隱暗棋 · http://localhost:' + port))
