import { CanvasTexture, LatheGeometry, ShaderMaterial, Vector2 } from 'three'
import { RANKS, glyph, type Cell } from '../game/rules.ts'

// One cell is one world unit. Both faces share the same low dome, rounded lip,
// chamfer and shallow incisions along the edge. Local +Z carries the character.
export function stoneGeometry(high: boolean) {
  const rim = [
    [0, .125], [.16, .119], [.26, .109], [.314, .100], [.327, .099],
    [.336, .103], [.344, .110], [.355, .114], [.368, .113], [.381, .108],
    [.392, .100], [.401, .088], [.409, .072], [.413, .042],
    [.410, .034], [.413, .027], [.414, 0],
  ].map(([r, h]) => new Vector2(r, h))
  const underside = rim.slice(0, -1).map(({x, y}) => new Vector2(x, -y))
  return new LatheGeometry([...underside, ...rim.reverse()], high ? 72 : 44).rotateX(Math.PI / 2)
}

export function faceIndex(cell: Cell) {
  return !cell || cell === 'hidden' ? 0 : RANKS.indexOf(cell.rank) + (cell.side === 'red' ? 1 : 8)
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

export async function engravings(canvas: HTMLCanvasElement) {
  const style = getComputedStyle(canvas)
  const [cloud, ice] = await Promise.all([
    textureImage(style, '--cloud-map'), textureImage(style, '--ice-map'),
    document.fonts.load('162px Ink', '帥將'),
  ])
  // Slots 0 and 15 store mineral patterns. The 14 monochrome tiles between
  // them carry precisely the same glyphs as the accessible HTML counters.
  const sheet = document.createElement('canvas')
  sheet.width = sheet.height = 1024
  const ctx = sheet.getContext('2d')!
  ctx.fillRect(0, 0, 1024, 1024)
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
  return new CanvasTexture(sheet)
}

export function jadeMaterial(atlas: CanvasTexture, high: boolean) {
  // A thin mineral is not an empty glass surface. Approximate its transmitted
  // light with thickness-dependent absorption and internal scattering. The
  // cloudy inclusions shift with the refracted ray under a clear polished skin.
  return new ShaderMaterial({
    uniforms: { atlas: { value: atlas } },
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
      varying vec3 p, n, data;
      varying vec2 offset;
      const vec3 view = vec3(0., 0., 1.);

      vec3 tile(float id, vec2 xy) {
        vec2 origin = vec2(mod(id, 4.), floor(id / 4.));
        return texture2D(atlas, (origin + .5 + clamp(xy, -.95, .95) * .5) * .25).rgb;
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
        vec3 stone = tile(front ? 15. : 0., xy * .986);
        float glyph = smoothstep(.12,.84,tile(id, xy).r);
        float aa = max(.004, .5 * fwidth(r));
        float circle = 1. - smoothstep(.017-aa, .017+aa, abs(r - .795));
        float cloud = smoothstep(.33,.78,stone.r) * (1. - smoothstep(.70,.75,r));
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
        jade = mix(bevel,jade,band);
        jade += (1.-band) * vec3(.01,.06,.035) * (.1 + .85 * sin(p.z * 139.));
        vec3 polish = environment(bounce + vec3(offset,0.)) * fresnel;
        polish += vec3(1.,.89,.68)*highlight(N,L,.215) * .84;
        #ifdef FULL_JADE
          polish += vec3(.60,.97,1.)*highlight(N,normalize(vec3(.6,-.42,.32)),.24)*.67;
        #endif
        float sunlight = max(0., dot(N,normalize(vec3(-.329,.56,.764) + vec3(offset,0.))));
        polish += vec3(1.,.93,.68) * (pow(sunlight,64.)*.36 + 1.1*pow(sunlight,350.));
        float rimGlint = smoothstep(.81,.86,r) * (1. - smoothstep(.86,.905,r));
        polish += rimGlint * smoothstep(.48,.89,dot(xy,vec2(-.66,.76))) * vec3(.88,1.14,1.);
        float edgeLight = smoothstep(.72,.935,dot(xy,vec2(.79,-.61)));
        jade += band * edgeLight * vec3(.09,.29,.19);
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
        if (front) {
          float edgeBevel = smoothstep(.19,.81,tile(id,xy + vec2(.008,.021)).r);
          color += vec3(.32,.26,.23) * edgeBevel;
          color = mix(color,ink + min(polish*.04,vec3(.018)) + .022 * (1.-edgeBevel),mark);
        } else {
          float shadeMask = smoothstep(.30,.67,tile(0., xy + vec2(-.016,.029)).r);
          color = mix(color,vec3(.002,.024,.003),shadeMask*.82*(1.-mark)*(1.-smoothstep(.68,.78,r)));
          color = mix(color, gold * (.49 + .84*colorMap) + colorMap * .25, mark);
        }
        float w = max(.003,.52 * fwidth(p.z));
        float line = 1.-smoothstep(.008-w,.008+w,abs(abs(p.z)-.034));
        color = mix(color,gold,line);
        // Selection and a successful claim send one travelling glint across the bevel.
        float sweep = 1.-smoothstep(.0,.18,abs(xy.x + xy.y*.37 + 1.5 - 3.*data.b));
        color += vec3(1.,.59,.12)*(data.g*.23 + sweep*.97)*smoothstep(.79,.94,r);
        float alpha = 1. - .11 * edge * (1.-mark) * (1.-line);
        gl_FragColor = vec4(color,alpha);
        #include <colorspace_fragment>
      }`,
  })
}
