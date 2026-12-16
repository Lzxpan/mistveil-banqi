import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  Color, DynamicDrawUsage, InstancedMesh, Matrix4, Object3D, OrthographicCamera, PlaneGeometry,
  Scene, ShaderMaterial, WebGLRenderer, type CanvasTexture,
} from 'three'
import { JadeQuality } from './jadeQuality.ts'
import { HEIGHT, WIDTH, type Game } from '../game/rules.ts'
import { travelTime } from '../game/motion.ts'
import { PieceTheme } from '../appearance.ts'
import { engravings, faceIndex, jadeMaterial, setFinish, stoneGeometry, type Finish } from './jadeMaterial.ts'

export type Quality = 'auto' | 'high' | 'standard' | 'low'
interface View { game: Game, chosen?: number | null, motion: boolean }
interface SceneView extends View { finish: Finish }
const sheen = 185
const clamp = (n: number) => Math.min(1, Math.max(0, n))
const ease = (n: number) => n * n * (3 - 2 * n)
// Shift the pair of exchange arcs inward near an edge. Both counters need
// half a cell of clearance throughout the move, including at maximum lift.
function arc(position: number, offset: number, cells: number) {
  const limit = (cells - 1) / 2 - Math.abs(offset)
  return Math.max(-limit, Math.min(limit, position)) + offset
}

function sceneFor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, atlas: CanvasTexture, high: boolean, software: boolean) {
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true })
  renderer.debug.onShaderError = () => { throw Error('Jade material unavailable') }
  const scene = new Scene()
  const camera = new OrthographicCamera(-WIDTH/2, WIDTH/2, HEIGHT/2, -HEIGHT/2, .1, 12)
  camera.position.z = 8
  const stones = new InstancedMesh(stoneGeometry(high, software && !high), jadeMaterial(atlas, high), WIDTH * HEIGHT)
  const shadowRadius = .525
  const shadows = new InstancedMesh(new PlaneGeometry(2 * shadowRadius, 2 * shadowRadius), new ShaderMaterial({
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
  // Keep each square's transforms across frames. The two draw calls below
  // compact only the instances overlapping the part of the canvas we clear.
  const poses = Array.from({ length: WIDTH * HEIGHT }, () => ({
    stoneRadius: 0, shadowRadius: 0, id: -1, active: false, picked: false, changed: false,
    stone: new Matrix4(), shadow: new Matrix4(), face: new Color(), shade: new Color(),
  }))
  type Pose = typeof poses[number]
  // A neighbouring shadow can touch the scissor without its much denser mesh.
  const stoneSlots = new Int8Array(poses.length).fill(-1)
  const shadowSlots = new Int8Array(poses.length).fill(-1)
  stones.geometry.computeBoundingSphere()
  const stoneRadius = stones.geometry.boundingSphere!.radius
  for (const mesh of [stones, shadows]) {
    mesh.setColorAt(0, poses[0].face)
    mesh.instanceMatrix.setUsage(DynamicDrawUsage)
    mesh.instanceColor!.setUsage(DynamicDrawUsage)
  }
  const retained = !!gl.getContextAttributes()?.preserveDrawingBuffer
  let repaint = true
  let applied: Finish | undefined
  let width = 0, height = 0

  // One world unit per cell. The orthographic camera preserves XY distances.
  const areas = Array.from({ length: 2 }, () => ({ left: 0, bottom: 0, right: 0, top: 0 }))
  type Area = typeof areas[number]
  function overlaps(area: Area, matrix: Matrix4, radius: number) {
    const x = matrix.elements[12], y = matrix.elements[13]
    const dx = Math.max(area.left - x, 0, x - area.right)
    const dy = Math.max(area.bottom - y, 0, y - area.top)
    return dx * dx + dy * dy <= radius * radius
  }

  function compact(mesh: InstancedMesh, slots: Int8Array, area?: Area) {
    const shadow = mesh === shadows
    let count = 0, first = poses.length, end = 0
    for (let at = 0; at < poses.length; at++) {
      const pose = poses[at]
      if (pose.id === -1) continue
      const matrix = shadow ? pose.shadow : pose.stone
      if (area && !overlaps(area, matrix, shadow ? pose.shadowRadius : pose.stoneRadius)) continue
      if (pose.changed || slots[count] !== at) {
        slots[count] = at
        mesh.setMatrixAt(count, matrix)
        mesh.setColorAt(count, shadow ? pose.shade : pose.face)
        first = Math.min(first, count)
        end = count + 1
      }
      count++
    }
    // A later, wider redraw may assign this piece back to an old slot.
    // Invalidate unused slots so it cannot regain a stale transform there.
    slots.fill(-1, count)
    mesh.count = count
    if (end > first) {
      for (const attr of [mesh.instanceMatrix, mesh.instanceColor!]) {
        attr.clearUpdateRanges()
        attr.addUpdateRange(first * attr.itemSize, (end - first) * attr.itemSize)
        attr.needsUpdate = true
      }
    }
  }

  function paint(area?: Area) {
    renderer.setScissorTest(!!area)
    if (area) {
      // Round out to whole pixels before culling neighbours. Otherwise a
      // fractional edge can erase samples from the next counter's silhouette.
      const x = Math.floor((area.left / WIDTH + .5) * width)
      const y = Math.floor((area.bottom / HEIGHT + .5) * height)
      const right = Math.ceil((area.right / WIDTH + .5) * width)
      const top = Math.ceil((area.top / HEIGHT + .5) * height)
      renderer.setScissor(x, y, right - x, top - y)
      area.left = (x / width - .5) * WIDTH
      area.bottom = (y / height - .5) * HEIGHT
      area.right = (right / width - .5) * WIDTH
      area.top = (top / height - .5) * HEIGHT
    }
    compact(shadows, shadowSlots, area)
    compact(stones, stoneSlots, area)
    renderer.render(scene, camera)
  }

  function draw({ game, chosen, finish }: SceneView, elapsed: number, selectionTime: number) {
    if (applied !== finish) {
      // All designs share one program, mesh and atlas. Redraw stationary
      // stones exactly once when a different inlay is selected.
      setFinish(stones.material, finish)
      applied = finish
      repaint = true
    }
    const last = game.history.at(-1)
    const action = last?.action
    const duration = travelTime(last)
    const t = duration ? clamp(elapsed / duration) : 1
    const slide = ease(t)
    const pick = ease(clamp(selectionTime / 78))
    const reward = last?.claimed != null || last?.captured || game.result?.winner != null
    const gleamEnd = duration + (reward ? sheen : 0)
    let animating = false

    // Double reveals and swaps can affect opposite corners. Keep two small
    // paint areas, falling back to a full redraw for a larger state change.
    let count = 0
    function include(pose: Pose) {
      if (repaint) return
      if (!retained) { repaint = true; return }
      const s = pose.stone.elements, h = pose.shadow.elements
      const left = Math.min(s[12] - pose.stoneRadius, h[12] - pose.shadowRadius)
      const bottom = Math.min(s[13] - pose.stoneRadius, h[13] - pose.shadowRadius)
      const right = Math.max(s[12] + pose.stoneRadius, h[12] + pose.shadowRadius)
      const top = Math.max(s[13] + pose.stoneRadius, h[13] + pose.shadowRadius)
      let index = 0
      while (index < count) {
        const a = areas[index]
        if (left <= a.right && right >= a.left && bottom <= a.top && top >= a.bottom) break
        index++
      }
      const area = areas[index]
      if (!area) { repaint = true; return }
      area.left = index === count ? left : Math.min(area.left, left)
      area.bottom = index === count ? bottom : Math.min(area.bottom, bottom)
      area.right = index === count ? right : Math.max(area.right, right)
      area.top = index === count ? top : Math.max(area.top, top)
      if (index === count) count++
    }

    for (let at = 0; at < poses.length; at++) {
      const pose = poses[at]
      const cell = game.board[at]
      const id = cell === null ? -1 : faceIndex(cell)
      const chosenHere = at === chosen
      const flip = action?.type === 'flip' && (at === action.at || at === action.second)
      const swap = action?.type === 'move' && action.skill === 'swap' && at === action.from
      const moving = action?.type === 'move' && at === action.to
      const active = (chosenHere && selectionTime < sheen) || ((flip || swap) && t < 1) || (moving && elapsed < gleamEnd)
      pose.changed = active || pose.active || pose.id !== id || pose.picked !== chosenHere
      if (!pose.changed) continue
      if (pose.id !== -1) include(pose)
      pose.id = id
      pose.picked = chosenHere
      pose.active = active
      if (id === -1) continue
      animating ||= active
      let x = at % WIDTH - (WIDTH - 1) / 2
      let y = (HEIGHT - 1) / 2 - Math.floor(at / WIDTH)
      let lift = chosenHere ? pick : 0
      let depth = lift * .14
      let roll = id ? 0 : Math.PI
      let gleam = chosenHere ? clamp(selectionTime / sheen) : 1
      if (flip && t < 1) {
        lift = 4 * t * (1 - t)
        depth = .5 * lift
        roll = Math.PI * (1 - slide)
      } else if (moving || swap) {
        const start = swap ? action.to : action.from
        x += (start % WIDTH - at % WIDTH) * (1 - slide)
        y += (Math.floor(at / WIDTH) - Math.floor(start / WIDTH)) * (1 - slide)
        if (t < 1) {
          lift = Math.sin(t * Math.PI)
          depth = lift * (swap ? .29 : .63)
          // Exchange along opposite arcs so the two counters stay distinct.
          if (action.skill === 'swap') {
            const dx = at % WIDTH - start % WIDTH
            const dy = Math.floor(start / WIDTH) - Math.floor(at / WIDTH)
            const bend = .29 * lift / Math.hypot(dx, dy)
            x = arc(x, -dy * bend, WIDTH)
            y = arc(y, dx * bend, HEIGHT)
          }
        }
        if (moving && reward && !chosenHere) gleam = clamp((elapsed - duration) / sheen)
      }
      obj.position.set(x + .028, y - .065 - .035 * lift, 0)
      obj.scale.setScalar(1 + .1 * lift)
      pose.shadowRadius = shadowRadius * obj.scale.x
      obj.rotation.set(0, 0, 0)
      obj.updateMatrix()
      pose.shadow.copy(obj.matrix)
      pose.shade.setRGB(.8 - .4 * lift, 0, 0)
      obj.position.set(x, y + .058 * lift, .27 + depth)
      // The same tilt on each piece keeps coordinates square even on phones.
      obj.rotation.set(-.365 + .065 * lift, roll, 0)
      obj.scale.setScalar(1 + .042 * lift)
      pose.stoneRadius = stoneRadius * obj.scale.x
      obj.updateMatrix()
      pose.stone.copy(obj.matrix)
      pose.face.setRGB(id, chosenHere ? pick : 0, gleam)
      include(pose)
    }

    if (repaint) paint()
    else for (let index = 0; index < count; index++) paint(areas[index])
    repaint = false
    return animating
  }

  return {
    draw,
    warm() {
      renderer.compile(scene, camera)
      renderer.initTexture(atlas)
    },
    resize(cssWidth: number, scale: number) {
      // Software rasterizers already multisample the board. Avoid an extra
      // supersampling pass if the user explicitly forces standard 3D.
      const ratio = software && !high ? 1 : Math.max(high ? 1.8 : 1.3, Math.min(window.devicePixelRatio || 1, high ? 2.5 : 1.6))
      const limit = high ? 2304 : 1360
      const base = Math.min(limit, cssWidth * ratio)
      const next = Math.round(Math.max(Math.min(cssWidth, limit), base * scale))
      if (next === width || next === 0) return
      width = next
      height = Math.round(width * HEIGHT / WIDTH)
      renderer.setSize(width, height, false)
      repaint = true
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
  const finish = useContext(PieceTheme)
  const element = useRef<HTMLCanvasElement>(null)
  const state = useRef<SceneView>({ game, chosen, motion, finish })
  const refresh = useRef<(previous: SceneView) => void>(undefined)
  const [fallback, setFallback] = useState(false)
  useLayoutEffect(() => {
    const previous = state.current
    state.current = { game, chosen, motion, finish }
    refresh.current?.(previous)
  }, [game, chosen, motion, finish])
  useEffect(() => {
    const canvas = element.current
    if (!canvas) return
    let gl: WebGL2RenderingContext | null = null
    let scene: ReturnType<typeof sceneFor> | undefined
    let atlas: CanvasTexture | undefined
    let disposed = false
    let frame = 0
    let moveAt = -Infinity, selectedAt = -Infinity
    const app = canvas.closest<HTMLElement>('.app')
    const policy = quality === 'auto' ? new JadeQuality() : null
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let prevFrame = 0
    let needsResize = true, cssWidth = 0
    function fail() {
      if (!disposed) setFallback(true)
    }
    function render(now: number) {
      frame = 0
      if (!scene || disposed || document.hidden) return
      const current = state.current
      const animate = current.motion && !reduced.matches
      const step = animate ? now - moveAt : Infinity
      const selection = animate ? now - selectedAt : Infinity
      try {
        if (needsResize) {
          needsResize = false
          cssWidth = canvas!.clientWidth
          scene.resize(cssWidth, policy?.scale ?? 1)
        }
        if (!cssWidth) return
        const active = scene.draw(current, step, selection)
        if (canvas!.dataset.finish !== current.finish) canvas!.dataset.finish = current.finish
        if (!canvas!.dataset.ready) canvas!.dataset.ready = 'true'
        if (policy && prevFrame && animate) policy.sample(now - prevFrame)
        prevFrame = active ? now : 0
        if (active) frame = requestAnimationFrame(render)
        else if (policy?.finish()) {
          if (app) {
            if (policy.effects) app.dataset.jadeFx = String(policy.effects)
            else delete app.dataset.jadeFx
          }
          queueResize()
        }
      } catch { fail() }
    }
    function invalidate() {
      prevFrame = 0
      policy?.cancel()
      if (!frame && !document.hidden) frame = requestAnimationFrame(render)
    }
    function queueResize() {
      needsResize = true
      invalidate()
    }
    const resize = new ResizeObserver(queueResize)
    async function mount() {
      if (!canvas) return
      // Keep previously drawn pixels so scissored updates never erase stationary pieces.
      gl = canvas.getContext('webgl2', { alpha:true, antialias:true, preserveDrawingBuffer:true })
      if (!gl) return fail()
      const debug = gl.getExtension('WEBGL_debug_renderer_info')
      const software = !!debug && /swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
      if (quality === 'auto' && software) return fail()
      atlas = await engravings(canvas)
      if (disposed) { atlas.dispose(); return }
      const high = quality === 'high' || (quality === 'auto' && !matchMedia('(pointer:coarse)').matches)
      scene = sceneFor(canvas, gl, atlas, high, software)
      canvas.dataset.quality = high ? 'high' : 'standard'
      refresh.current = previous => {
        const next = state.current
        if (previous.game.history.length !== next.game.history.length) {
          moveAt = next.game.history.length === previous.game.history.length + 1 ? performance.now() : -Infinity
        }
        if (next.chosen !== previous.chosen) selectedAt = next.chosen == null ? -Infinity : performance.now()
        invalidate()
      }
      scene.warm()
      resize.observe(canvas)
      window.addEventListener('resize', queueResize)
      reduced.addEventListener('change', invalidate)
      document.addEventListener('visibilitychange', queueResize)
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
      document.removeEventListener('visibilitychange', queueResize)
      window.removeEventListener('resize', queueResize)
      if (app) delete app.dataset.jadeFx
      reduced.removeEventListener('change', invalidate)
      scene?.dispose()
      atlas?.dispose()
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [quality, fallback])
  return fallback ? null : <canvas ref={element} className="jade-layer" aria-hidden="true"/>
}
