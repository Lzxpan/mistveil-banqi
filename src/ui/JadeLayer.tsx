import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  Color, InstancedMesh, Object3D, OrthographicCamera, PlaneGeometry,
  Scene, ShaderMaterial, WebGLRenderer, type CanvasTexture,
} from 'three'
import { HEIGHT, WIDTH, type Game } from '../game/rules.ts'
import { engravings, faceIndex, jadeMaterial, stoneGeometry } from './jadeMaterial.ts'

export type Quality = 'auto' | 'high' | 'standard' | 'low'
interface View { game: Game, chosen?: number | null, motion: boolean }
const clamp = (n: number) => Math.min(1, Math.max(0, n))

function sceneFor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, atlas: CanvasTexture, high: boolean) {
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true })
  renderer.debug.onShaderError = () => { throw Error('Jade material unavailable') }
  const scene = new Scene()
  const camera = new OrthographicCamera(-WIDTH/2, WIDTH/2, HEIGHT/2, -HEIGHT/2, .1, 12)
  camera.position.z = 8
  const stones = new InstancedMesh(stoneGeometry(high), jadeMaterial(atlas, high), WIDTH * HEIGHT)
  const shadows = new InstancedMesh(new PlaneGeometry(1.05, 1.05), new ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: `
      varying vec2 coord;
      varying float strength;
      void main() {
        coord = uv * 2. - 1.;
        strength = instanceColor.r;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec2 coord;
      varying float strength;
      void main() {
        float a = (1.-smoothstep(.60,.99,length(coord))) * strength;
        gl_FragColor = vec4(.118,.044,.022,a);
      }`,
  }), WIDTH * HEIGHT)
  stones.renderOrder = 1
  stones.frustumCulled = shadows.frustumCulled = false
  scene.add(shadows, stones)
  const obj = new Object3D()
  const data = new Color()

  function draw({ game, chosen }: View, elapsed: number, selectionTime: number) {
    const last = game.history.at(-1)
    const action = last?.action
    const flip = clamp(elapsed / 495)
    const slide = clamp(elapsed / 380)
    const pick = clamp(selectionTime / 160)
    let count = 0
    game.board.forEach((cell, at) => {
      if (cell === null) return
      const id = faceIndex(cell)
      const chosenHere = at === chosen
      let x = at % WIDTH - (WIDTH - 1) / 2
      let y = (HEIGHT - 1) / 2 - Math.floor(at / WIDTH)
      let lift = chosenHere ? pick : 0
      let depth = lift * .14
      let roll = id ? 0 : Math.PI
      let gleam = chosenHere ? clamp(selectionTime / 610) : 1
      if (action?.type === 'flip' && (at === action.at || at === action.second) && flip < 1) {
        // Parabolic lift, with angular acceleration before the apex. The
        // orthographic camera makes the rim thickness visible at half-turn.
        lift = 4 * flip * (1 - flip)
        depth = .5 * lift
        roll = Math.PI * (.5 + .5 * Math.cos(flip * Math.PI))
      } else if (action?.type === 'move') {
        const swap = action.skill === 'swap' && action.from === at
        if (action.to === at || swap) {
          const start = swap ? action.to : action.from
          const remaining = (1 - slide) ** 2
          x += (start % WIDTH - at % WIDTH) * remaining
          y += (Math.floor(at / WIDTH) - Math.floor(start / WIDTH)) * remaining
          if (slide < 1) {
            lift = Math.sin(slide * Math.PI)
            depth = lift * (swap ? .29 : .63)
          }
          if (!swap && (last?.claimed != null || last?.captured || game.result?.winner != null))
            gleam = clamp((elapsed - 310) / 590)
        }
      }
      obj.position.set(x + .028, y - .065 - .035 * lift, 0)
      obj.scale.setScalar(1 + .1 * lift)
      obj.rotation.set(0, 0, 0)
      obj.updateMatrix()
      shadows.setMatrixAt(count, obj.matrix)
      shadows.setColorAt(count, data.setRGB(.8 - .4 * lift, 0, 0))
      obj.position.set(x, y + .058 * lift, .27 + depth)
      // The same tilt on each piece keeps coordinates square even on phones.
      obj.rotation.set(-.365 + .065 * lift, roll, 0)
      obj.scale.setScalar(1 + .042 * lift)
      obj.updateMatrix()
      stones.setMatrixAt(count, obj.matrix)
      stones.setColorAt(count, data.setRGB(id, chosenHere ? pick : 0, gleam))
      count++
    })
    for (const mesh of [stones, shadows]) {
      mesh.count = count
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
    renderer.render(scene, camera)
  }

  return {
    draw,
    resize() {
      const ratio = Math.max(high ? 1.8 : 1.3, Math.min(window.devicePixelRatio || 1, high ? 2.5 : 1.6))
      const width = Math.min(high ? 2304 : 1360, Math.round(canvas.clientWidth * ratio))
      renderer.setSize(width, Math.round(width * HEIGHT / WIDTH), false)
    },
    dispose() {
      for (const mesh of [stones, shadows]) {
        mesh.geometry.dispose()
        mesh.material.dispose()
        mesh.dispose()
      }
      renderer.dispose()
    },
  }
}

// The HTML pieces stay in place until a complete frame succeeds. Never put
// gameplay, hit testing, board coordinates or the unseen deck in the renderer.
export function JadeLayer({ quality, game, motion, chosen }: View & { quality: Quality }) {
  const element = useRef<HTMLCanvasElement>(null)
  const state = useRef<View>({ game, chosen, motion })
  const refresh = useRef<(previous: View) => void>(undefined)
  const [fallback, setFallback] = useState(false)
  useLayoutEffect(() => {
    const previous = state.current
    state.current = { game, chosen, motion }
    refresh.current?.(previous)
  }, [game, chosen, motion])
  useEffect(() => {
    const canvas = element.current
    if (!canvas) return
    let gl: WebGL2RenderingContext | null = null
    let scene: ReturnType<typeof sceneFor> | undefined
    let atlas: CanvasTexture | undefined
    let disposed = false
    let frame = 0
    let moveAt = -Infinity, selectedAt = -Infinity
    let prevFrame = 0, slow = 0
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    function fail() {
      if (!disposed) setFallback(true)
    }
    function render(now: number) {
      frame = 0
      if (!scene || disposed || document.hidden || !canvas!.clientWidth) return
      const current = state.current
      const animate = current.motion && !reduced.matches
      const step = animate ? now - moveAt : Infinity
      const selection = animate ? now - selectedAt : Infinity
      try {
        scene.draw(current, step, selection)
        canvas!.dataset.ready = 'true'
      } catch { fail(); return }
      if (quality === 'auto' && prevFrame) {
        // Count consecutive slow frames only during an animation, never
        // think time, a resize, shader warmup or a suspended tab.
        slow = now - prevFrame > 44 ? slow + 1 : 0
        if (slow >= 8) { fail(); return }
      }
      const last = current.game.history.at(-1)
      const duration = last?.claimed != null || last?.captured || current.game.result ? 900 : 500
      prevFrame = (step < duration || selection < 610) ? now : 0
      if (prevFrame) frame = requestAnimationFrame(render)
    }
    function invalidate() {
      prevFrame = 0
      if (!frame) frame = requestAnimationFrame(render)
    }
    const resize = new ResizeObserver(() => {
      scene?.resize()
      invalidate()
    })
    async function mount() {
      if (!canvas) return
      gl = canvas.getContext('webgl2', { alpha:true, antialias:true })
      if (!gl) return fail()
      const debug = gl.getExtension('WEBGL_debug_renderer_info')
      if (quality === 'auto' && debug && /swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))) return fail()
      atlas = await engravings(canvas)
      if (disposed) { atlas.dispose(); return }
      const high = quality === 'high' || (quality === 'auto' && !matchMedia('(pointer:coarse)').matches)
      scene = sceneFor(canvas, gl, atlas, high)
      canvas.dataset.quality = high ? 'high' : 'standard'
      refresh.current = previous => {
        const next = state.current
        if (previous.game.history.length !== next.game.history.length) {
          moveAt = next.game.history.length === previous.game.history.length + 1 ? performance.now() : -Infinity
        }
        if (next.chosen !== previous.chosen) selectedAt = next.chosen == null ? -Infinity : performance.now()
        invalidate()
      }
      scene.resize()
      resize.observe(canvas)
      reduced.addEventListener('change', invalidate)
      document.addEventListener('visibilitychange', invalidate)
      invalidate()
    }
    canvas.addEventListener('webglcontextlost', fail)
    mount().catch(fail)
    return () => {
      disposed = true
      refresh.current = undefined
      resize.disconnect()
      cancelAnimationFrame(frame)
      canvas.removeEventListener('webglcontextlost', fail)
      document.removeEventListener('visibilitychange', invalidate)
      reduced.removeEventListener('change', invalidate)
      scene?.dispose()
      atlas?.dispose()
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [quality, fallback])
  return fallback ? null : <canvas ref={element} className="jade-layer" aria-hidden="true"/>
}
