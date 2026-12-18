// Run with node scripts/prerender-jade.mjs when the counter profile or material
// changes. The low-power board and replays need no WebGL support at runtime.
import { existsSync, writeFileSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync)
const browser = await chromium.launch({ executablePath, args:['--enable-unsafe-swiftshader'] })
const server = await createServer({ server:{ host:'127.0.0.1', port:0 }, logLevel:'error' })
try {
  await server.listen()
  const page = await browser.newPage()
  const url = server.resolvedUrls.local[0] + 'jade.html'
  const html = await server.transformIndexHtml('/jade.html', `<!doctype html><canvas class="jade-layer"></canvas>
    <script type="module">
      import * as THREE from 'three'
      import * as jade from '/src/ui/jadeMaterial.ts'
      import '/src/ui/jade.css'
      window.model = { THREE, jade }
    </script>`)
  await page.route(url, route => route.fulfill({ body:html, contentType:'text/html' }))
  page.on('pageerror', error => console.error(error))
  await page.goto(url)
  await page.waitForFunction(() => !!window.model)
  const pieces = await page.evaluate(async requested => {
    const { THREE, jade } = window.model
    const canvas = document.querySelector('canvas')
    const atlas = await jade.engravings(canvas)
    // The HTML layer draws live text on these blank counters, including the
    // accessibility fallback when the game font is not available.
    atlas.image.getContext('2d').fillStyle = 'black'
    for (const [x,y] of [[256,1280],[0,768]]) atlas.image.getContext('2d').fillRect(x, y, 256, 256)
    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-.42,.42,.42,-.42,.1,5)
    camera.position.z = 2
    const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true })
    renderer.setSize(768,768)
    renderer.debug.onShaderError = () => { throw Error('Jade shader failed') }
    const mesh = new THREE.InstancedMesh(jade.stoneGeometry(true), jade.jadeMaterial(atlas,true), 1)
    scene.add(mesh)
    const output = document.createElement('canvas')
    const ctx = output.getContext('2d')
    const result = {}
    for (const id of requested.length ? requested : jade.finishIds) {
      jade.setFinish(mesh.material, id)
      const fine = id === 'jade' || id === 'plain'
      const size = fine ? 384 : 256
      output.width = output.height = size
      for (const [side,face] of [['back',0],['red',1],['black',8]]) {
        mesh.setMatrixAt(0, new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(-.365, face ? 0 : Math.PI, 0)))
        mesh.setColorAt(0, new THREE.Color().setRGB(face,0,1))
        mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true
        renderer.render(scene,camera)
        ctx.clearRect(0,0,size,size)
        ctx.drawImage(canvas,0,0,size,size)
        result[id + '-render-' + side] = output.toDataURL('image/webp',fine ? .97 : .92).split(',')[1]
      }
    }
    return result
  }, process.argv.slice(2))
  for (const [side, data] of Object.entries(pieces)) {
    const raw = Buffer.from(data,'base64')
    if (raw.length < 5000 || raw.toString('ascii',8,12) !== 'WEBP') throw Error('Invalid WebP: ' + side + ' (' + raw.length + ' bytes)')
    writeFileSync('public/art/' + side + '.webp', raw)
    console.log(side,raw.length)
  }
} finally {
  await server.close()
  await browser.close()
}
