import { CanvasTexture, Color, LatheGeometry, ShaderMaterial, Vector2 } from 'three'
import { RANKS, glyph, type Cell } from '../game/rules.ts'

// One cell is one world unit. Both faces share the same low dome, rounded lip,
// chamfer and shallow incisions along the edge. Local +Z carries the character.
export function stoneGeometry(high: boolean, compact = false) {
  const rim = [
    [0, .125], [.16, .119], [.26, .109], [.314, .100], [.327, .099],
    [.336, .103], [.344, .110], [.355, .114], [.368, .113], [.381, .108],
    [.392, .100], [.401, .088], [.409, .072], [.413, .042],
    [.410, .034], [.413, .027], [.414, 0],
  ].filter((_,i) => !compact || ![1,4,6,8,11,13,14].includes(i))
    .map(([r, h]) => new Vector2(r, h))
  const underside = rim.slice(0, -1).map(({x, y}) => new Vector2(x, -y))
  return new LatheGeometry([...underside, ...rim.reverse()], high ? 72 : compact ? 32 : 44).rotateX(Math.PI / 2)
}

export function faceIndex(cell: Cell) {
  return !cell || cell === 'hidden' ? 0 : RANKS.indexOf(cell.rank) + (cell.side === 'red' ? 1 : 8)
}

// Shade, transmitted light, face, two inlays, clear-coat roughness. The
// emerald finish retains its original photographic maps and gold settings.
const finishes = {
  jade:   ['#054429','#11a873','#e7fff2','#ffde8a','#fae5b5',.215],
  neon:   ['#110e37','#452cb8','#caefff','#72fff9','#ff70d8',.16],
  forest: ['#803511','#f49d35','#fff0ce','#fff6c2','#ff9392',.34],
  sky:    ['#632464','#e78ab8','#ffe7f6','#fff3c8','#ffbf63',.255],
  sea:    ['#031a52','#049dbc','#c6fff8','#ffde85','#e2ffff',.2],
  sand:   ['#4a1312','#ce570d','#ffdc9b','#ffeb77','#ff9637',.29],
  snow:   ['#16306d','#658ed6','#e0e7ff','#f9ffff','#90edff',.185],
  // Unpatterned green body, white cap and two ink colours.
  plain:  ['#006235','#079648','#ffffff','#c21914','#151515',.48],
} as const
export type Finish = keyof typeof finishes
export const finishIds = Object.keys(finishes) as Finish[]

export function setFinish(material: ShaderMaterial, finish: Finish) {
  const u = material.uniforms
  const [low, light, face, metal, enamel, roughness] = finishes[finish]
  u.plain.value = finish === 'plain'
  u.badge.value = finish === 'jade' ? 0 : 15 + finishIds.indexOf(finish)
  u.low.value.set(low)
  u.light.value.set(light)
  u.face.value.set(face)
  u.metal.value.set(metal)
  u.enamel.value.set(enamel)
  u.roughness.value = roughness
}

// Draw six two-channel engraving masks into the spare rows above the type.
// Red is raised metal, green is coloured enamel. No per-theme image requests,
// shader recompilation or texture allocation when changing pieces in play.
function inlays(ctx: CanvasRenderingContext2D) {
  const metal = '#f00', enamel = '#0f0', cut = '#000'
  const paint = (outline: string, color = metal, pen = 0) => {
    const shape = new Path2D(outline)
    if (!pen) { ctx.fillStyle = color; ctx.fill(shape); return }
    ctx.strokeStyle = color
    ctx.lineWidth = pen
    ctx.stroke(shape)
  }
  function repeat(n: number, outline: string, color = metal, pen = 0) {
    ctx.save()
    for (let i = 0; i < n; i++) {
      paint(outline, color, pen)
      ctx.rotate(2 * Math.PI / n)
    }
    ctx.restore()
  }
  function dot(x: number, y: number, r: number, color = metal) {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, 2 * Math.PI)
    ctx.fillStyle = color
    ctx.fill()
  }
  for (const [index, name] of finishIds.entries()) {
    if (!index || name === 'plain') continue
    const tile = 15 + index
    ctx.save()
    ctx.translate((tile % 4 + .5) * 256, (5.5 - Math.floor(tile / 4)) * 256)
    ctx.scale(2.56, 2.56)
    ctx.lineCap = ctx.lineJoin = 'round'
    switch (name) {
      case 'neon':
        repeat(4, 'M-6 -20H6L20 -6M0 -20V-29M7 -20L13 -26H18', metal, 2.8)
        repeat(4, 'M0 -34L4 -30L0 -26L-4 -30Z', enamel)
        paint('M0 -14L14 0L0 14L-14 0Z', metal, 3.5)
        paint('M0 -8L8 0L0 8L-8 0Z', enamel)
        break
      case 'forest':
        for (const dir of [-1, 1]) {
          ctx.save()
          ctx.scale(dir, 1)
          paint('M4 -18C3 -30 16 -32 16 -20C17 -8 4 -5 4 -18M17 -7C20 -19 33 -15 28 -4C23 6 14 4 17 -7')
          ctx.restore()
        }
        paint('M0 -5C-10 -5 -11 2 -18 9C-27 20 -17 28 -7 25Q0 22 7 25C17 28 27 20 18 9C11 2 10 -5 0 -5')
        paint('M0 19C-3 16 -12 11 -8 6Q-5 2 0 6Q5 2 8 6C12 11 3 16 0 19', enamel)
        break
      case 'sky':
        paint('M0 -31Q-18 -11 0 7Q18 -11 0 -31', enamel)
        for (const dir of [-1, 1]) {
          ctx.save()
          ctx.scale(dir, 1)
          paint('M6 8Q12 -11 25 -17Q24 1 6 8M1 14Q14 4 33 3Q21 21 1 14')
          paint('M16 -29L18 -25L22 -23L18 -21L16 -17L14 -21L10 -23L14 -25Z')
          ctx.restore()
        }
        paint('M-19 19Q0 25 19 19Q0 35 -19 19', enamel)
        dot(0, 15, 3)
        break
      case 'sea':
        paint('M0 22L-27 3Q-34 -7 -25 -12Q-26 -23 -14 -22Q-10 -29 0 -26Q10 -29 14 -22Q26 -23 25 -12Q34 -7 27 3Z', metal, 3.5)
        paint('M-23 -10L-7 10M-13 -20L-3 10M0 -25V10M13 -20L3 10M23 -10L7 10', metal, 2.4)
        paint('M-9 17Q-16 20 -17 26Q0 23 17 26Q16 20 9 17')
        dot(0, 12, 13, cut)
        dot(0, 12, 9, enamel)
        break
      case 'sand':
        repeat(8, 'M0 -34L5 -19L0 -15L-5 -19Z')
        ctx.rotate(Math.PI / 8)
        repeat(8, 'M0 -26L2.6 -18L0 -14L-2.6 -18Z', enamel)
        dot(0, 0, 12)
        dot(0, 0, 8, cut)
        dot(0, 0, 5, enamel)
        break
      case 'snow':
        repeat(6, 'M0 -32V-9L8 -4.62M-7 -26L0 -19L7 -26', metal, 3.4)
        repeat(6, 'M-13 -22L-7 -17L-5 -9L-11 -14Z', enamel)
        dot(0, 0, 4, enamel)
        break
    }
    ctx.restore()
  }
}

// Reuse the same WebP textures as the CSS fallback, including their inlined
// data URLs in the offline edition. No remote environment map or font service.
async function textureImage(style: CSSStyleDeclaration, property: string) {
  const url = style.getPropertyValue(property).trim().match(/^url\(["']?(.*?)["']?\)$/)?.[1]
  if (!url) throw Error('Missing jade texture')
  const image = new Image()
  image.src = url
  await image.decode()
  return image
}

// Reuse the immutable CPU-side artwork on rematches and quality changes;
// each renderer still owns and disposes its own GPU texture.
let artwork: Promise<HTMLCanvasElement> | undefined
export async function engravings(canvas: HTMLCanvasElement) {
  artwork ??= makeAtlas(canvas).catch(error => {
    artwork = undefined
    throw error
  })
  return new CanvasTexture(await artwork)
}

async function makeAtlas(canvas: HTMLCanvasElement) {
  const style = getComputedStyle(canvas)
  const [cloud, ice] = await Promise.all([
    textureImage(style, '--cloud-map'), textureImage(style, '--ice-map'),
    document.fonts.load('162px Ink', '帥將'),
  ])
  // Slots 0 and 15 store mineral patterns. The 14 monochrome tiles between
  // them carry precisely the same glyphs as the accessible HTML counters.
  const sheet = document.createElement('canvas')
  sheet.width = 1024
  sheet.height = 1536
  const ctx = sheet.getContext('2d')!
  ctx.fillRect(0, 0, sheet.width, sheet.height)
  inlays(ctx)
  ctx.translate(0, 512)
  ctx.drawImage(cloud, 0, 768, 256, 256)
  ctx.drawImage(ice, 768, 0, 256, 256)
  ctx.fillStyle = ctx.strokeStyle = 'white'
  ctx.lineWidth = 3.5
  ctx.lineJoin = 'round'
  ctx.font = '168px Ink, "BiauKai", "KaiTi", serif'
  for (const side of ['red', 'black'] as const) for (const rank of RANKS) {
    const index = faceIndex({ side, rank })
    const text = glyph({ side, rank })
    const bounds = ctx.measureText(text)
    const x = (index % 4 + .5) * 256 + (bounds.actualBoundingBoxLeft - bounds.actualBoundingBoxRight) / 2
    const y = (3.5 - Math.floor(index / 4)) * 256 + (bounds.actualBoundingBoxAscent - bounds.actualBoundingBoxDescent) / 2
    ctx.fillText(text, x, y)
    ctx.strokeText(text, x, y)
  }
  ctx.resetTransform()
  return sheet
}

export function jadeMaterial(atlas: CanvasTexture, high: boolean) {
  // A thin mineral is not an empty glass surface. Approximate its transmitted
  // light with thickness-dependent absorption and internal scattering. The
  // cloudy inclusions shift with the refracted ray under a clear polished skin.
  return new ShaderMaterial({
    uniforms: {
      atlas: { value: atlas }, plain: { value: false }, badge: { value: 0 }, roughness: { value: .215 },
      low: { value: new Color() }, light: { value: new Color() }, face: { value: new Color() },
      metal: { value: new Color() }, enamel: { value: new Color() },
    },
    defines: high ? { FULL_JADE: 1 } : {},
    transparent: true,
    vertexShader: `
      varying vec3 p, n, data;
      varying vec2 offset;
      void main() {
        p = position;
        n = normalMatrix * mat3(instanceMatrix) * normal;
        data = instanceColor;
        offset = instanceMatrix[3].xy * .014;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      uniform sampler2D atlas;
      uniform bool plain;
      uniform float badge, roughness;
      uniform vec3 low, light, face, metal, enamel;
      varying vec3 p, n, data;
      varying vec2 offset;
      const vec3 view = vec3(0., 0., 1.);

      vec3 tile(float id, vec2 xy) {
        vec2 origin = vec2(mod(id, 4.), floor(id / 4.));
        return texture2D(atlas, (origin + .5 + clamp(xy, -.95, .95) * .5) / vec2(4., 6.)).rgb;
      }

      // GGX distribution with Schlick Fresnel and Smith masking.
      float highlight(vec3 N, vec3 L, float roughness) {
        vec3 H = normalize(view + L);
        float a2 = pow(roughness, 4.);
        float ndl = max(dot(N,L), 0.);
        float ndv = max(dot(N,view), .001);
        float ndh = max(dot(N,H), 0.);
        float d = ndh*ndh*(a2 - 1.) + 1.;
        float k = .125 * (roughness + 1.)*(roughness + 1.);
        float g = ndl / (mix(ndl,1.,k) * mix(ndv,1.,k));
        float f = .059 + .941 * pow(1. - clamp(dot(H,view), 0., 1.), 5.);
        return f * a2 * g / (12.56637 * d * d);
      }

      // Soft studio windows, distant sky and the warm sunrise reflected in jade.
      vec3 environment(vec3 ray) {
        vec2 w = mat2(.88,.47,-.47,.88) * ray.xy;
        float window = smoothstep(.02, .09, w.y) * (1. - smoothstep(.09, .24, w.y));
        window *= 1. - smoothstep(.23, .49, abs(w.x + .52));
        float rim = smoothstep(.70,.89,w.x) * (1. - smoothstep(.08,.28,abs(w.y)));
        return mix(vec3(.18,.09,.035),vec3(.8,1.,1.35),smoothstep(.04,.64,ray.y))
          + vec3(4.2,4.8,4.6)*window + vec3(2.7,2.1,1.25)*rim;
      }

      void main() {
        float id = floor(data.r + .5);
        bool front = p.z > 0.;
        vec2 xy = p.xy * vec2(front ? 1. : -1.,1.) / .414;
        float r = length(xy);
        float band = smoothstep(.05,.092,abs(p.z));
        vec3 N = normalize(n);
        vec3 L = normalize(vec3(-.56 + offset.x, .77 + offset.y, .65));
        float aa = max(.004, .5 * fwidth(r));
        float circle = 1. - smoothstep(.017-aa, .017+aa, abs(r - .795));
        float sweep = 1.-smoothstep(.0,.18,abs(xy.x + xy.y*.37 + 1.5 - 3.*data.b));
        vec3 selection = vec3(1.,.59,.12)*(data.g*.23 + sweep*.97)*smoothstep(.79,.94,r);

        // Opaque moulded counters. The white cap stops at the shoulder,
        // leaving the green base visible even with the board's shallow tilt.
        if (plain) {
          float lit = max(dot(N,L), 0.);
          float cap = smoothstep(.069,.089,p.z);
          vec3 green = mix(low,light,.25 + .75*lit);
          vec3 plastic = mix(green,face*(.83 + .20*lit),cap);
          plastic += vec3(.09)*highlight(N,L,roughness);
          float printed = max(circle, smoothstep(.12,.84,tile(id,xy).r)) * cap;
          vec3 ink = id <= 7. ? metal : enamel;
          gl_FragColor = vec4(mix(plastic,ink,printed) + selection, 1.);
          #include <colorspace_fragment>
          return;
        }

        bool custom = badge > 0.;
        vec3 stone = tile(front || custom ? 15. : 0., xy * .986);
        vec2 mask = tile(front ? id : badge, xy).rg;
        float glyph = smoothstep(.12,.84,mask.r);
        float cloud = smoothstep(.33,.78,custom ? max(mask.r,mask.g) : stone.r) * (1. - smoothstep(.70,.75,r));
        float mark = max(circle,front ? glyph : cloud) * band;
        vec2 relief = vec2(dFdx(mark), dFdy(mark));
        N = normalize(N + vec3(relief * (front ? .33 : -.48), 0.));
        float fresnel = .024 + .976 * pow(1. - clamp(N.z,0.,1.), 5.);
        vec3 bounce = reflect(-view, N);
        vec3 transmitted = refract(-view, N, .602);
        float thickness = .24 + .76 * (1. - smoothstep(.68,1.,r));
        float haze = stone.g;
        #ifdef FULL_JADE
          // A second layer of cloudy veins under the polish, displaced by refraction.
          haze += (tile(15.,xy * .77 + transmitted.xy * .32 + offset).g - .89) * .6;
        #endif
        float edge = 1. - thickness;
        vec3 absorption = exp(-(front ? vec3(.38,.02,.13) : vec3(4.7,1.3,2.38)) * thickness);
        vec3 colorMap = pow(stone, vec3(2.2));
        float diffuse = .65 + .39 * max(dot(N,L),0.);
        vec3 jade = colorMap * diffuse * (front ? .97 : .95);
        jade += absorption * vec3(.04,.21,.15) * (.16 + edge) * haze;
        jade *= .43 + .57 * haze;
        float shade = .53 + .35 * N.y + .35 * N.x;
        vec3 bevel = mix(vec3(.001,.028,.009),vec3(.022,.42,.16),clamp(shade,0.,1.));
        if (custom) {
          // The red channel of the unengraved face is the mineral's grain.
          // Accentuate veins at the rim while keeping the centre legible.
          float vein = (1.-stone.r) * smoothstep(.27,.92,r);
          float clarity = clamp(.16 + .22*xy.x - .28*xy.y + .4*(haze-.9) + vein*.93, .02, 1.);
          jade = front ? face * (1.02 - .29*vein + .19*(haze-.85)) : mix(low,light,clarity);
          jade *= diffuse;
          jade += light * edge * (.23 + .14*haze) + metal * (.13 * vein);
          bevel = mix(low*.42, light, clamp(shade,0.,1.));
        }
        jade = mix(bevel,jade,band);
        jade += (1.-band) * (custom ? .19*light : vec3(.01,.06,.035)) * (.1 + .85 * sin(p.z * 139.));
        vec3 polish = environment(bounce + vec3(offset,0.)) * fresnel;
        polish += vec3(1.,.89,.68)*highlight(N,L,roughness) * .84;
        #ifdef FULL_JADE
          polish += vec3(.60,.97,1.)*highlight(N,normalize(vec3(.6,-.42,.32)),.24)*.67;
        #endif
        float sunlight = max(0., dot(N,normalize(vec3(-.329,.56,.764) + vec3(offset,0.))));
        polish += vec3(1.,.93,.68) * (pow(sunlight,64.)*.36 + 1.1*pow(sunlight,350.));
        float rimGlint = smoothstep(.81,.86,r) * (1. - smoothstep(.86,.905,r));
        polish += rimGlint * smoothstep(.48,.89,dot(xy,vec2(-.66,.76))) * vec3(.88,1.14,1.);
        float edgeLight = smoothstep(.72,.935,dot(xy,vec2(.79,-.61)));
        jade += band * edgeLight * (custom ? .38*light : vec3(.09,.29,.19));
        // Fine white return on the far edge and a cat's-eye reflection in the lip.
        float lip = pow(max(0., 1. - abs(r - .87) * 18.), 2.);
        float corner = dot(xy,normalize(vec2(-.74,.67) + offset));
        polish += vec3(.95,1.,.84) * lip * (.10 + .87 * smoothstep(.6,.88,abs(corner))) * band;
        polish += vec3(.82,1.,.9) * smoothstep(.93,.98,r) * smoothstep(.01,.14,N.y) * .26;
        vec3 color = jade + polish;

        // Inlaid lacquer remains dark even facing a window. Keep the gold
        // cloud and the hairline gold ring around the waist reflective.
        vec3 ink = id <= 7. ? vec3(.23,.001,.006) : vec3(.003,.016,.023);
        vec3 gold = mix(vec3(.36,.107,.012), vec3(1.,.82,.38), clamp(.33 + .87*N.y - .68*N.x,0.,1.));
        gold += polish * vec3(1.,.86,.38);
        float lustre = .0;
        if (custom) {
          float arc = dot(xy,vec2(.55,.8)) - .22*N.y + .1*N.x;
          lustre = 1.-smoothstep(.0,.20,abs(arc-.14));
          gold = metal * clamp(.69+.55*N.y-.37*N.x+.54*lustre, .36,1.15) + polish * .67 + .13*lustre;
        }
        if (front) {
          float edgeBevel = smoothstep(.19,.81,tile(id,xy + vec2(.008,.021)).r);
          color += vec3(.32,.26,.23) * edgeBevel;
          color = mix(color,ink + min(polish*.04,vec3(.018)) + .022 * (1.-edgeBevel),mark);
        } else {
          vec2 shadow = tile(badge, xy + vec2(-.016,.029)).rg;
          float shadeMask = smoothstep(.30,.67,custom ? max(shadow.r,shadow.g) : shadow.r);
          color = mix(color,custom ? .15*low : vec3(.002,.024,.003),shadeMask*.82*(1.-mark)*(1.-smoothstep(.68,.78,r)));
          vec3 inlay = custom ? mix(gold,enamel*(.74+.32*lustre)+polish*.25+.12*lustre,smoothstep(.1,.8,mask.g))
            : gold * (.49 + .84*colorMap) + colorMap * .25;
          color = mix(color, inlay, mark);
        }
        float w = max(.003,.52 * fwidth(p.z));
        float line = 1.-smoothstep(.008-w,.008+w,abs(abs(p.z)-.034));
        color = mix(color,gold,line);
        // Selection and a successful claim send one travelling glint across the bevel.
        color += selection;
        float alpha = 1. - .11 * edge * (1.-mark) * (1.-line);
        gl_FragColor = vec4(color,alpha);
        #include <colorspace_fragment>
      }`,
  })
}
