import * as THREE from 'three';
import { settings } from '../core/store';
/* Real surface detail for everything in the game: small bumps, grain, cracks, bark and leaves. All patterns are drawn by code once,
   repeat without seams and are laid on from three sides, so no object needs its own picture. The low graphics setting leaves them out. */
type Kind = 'plaster' | 'rock' | 'leaf' | 'needle' | 'bark' | 'metal';
let lite = false; export const fine = () => settings.gfx !== 'low' && !lite;
/* a device that struggles even at normal sharpness plays on without the surface detail */
export function goLite() { if (lite) return; lite = true; refreshSurfaces(); }
const hsh = (x: number, y: number, s: number) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/* value noise that repeats every p cells */
const vn = (x: number, y: number, p: number, s: number, py = p) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), m = (a: number, q: number) => ((a % q) + q) % q, a = hsh(m(i, p), m(j, py), s), b = hsh(m(i + 1, p), m(j, py), s), c = hsh(m(i, p), m(j + 1, py), s), d = hsh(m(i + 1, p), m(j + 1, py), s); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const fb = (u: number, v: number, p: number, s: number, o: number) => { let a = 0.5, r = 0, t = 0; for (let i = 0; i < o; i++) { r += a * vn(u * p, v * p, p, s + i); t += a; p *= 2; a *= 0.5; } return r / t; };
/* distance to the nearest and second nearest point of a repeating scatter */
const cell = (u: number, v: number, p: number, s: number): [number, number, number] => { const x = u * p, y = v * p, i = Math.floor(x), j = Math.floor(y); let a = 9, b = 9, id = 0; for (let k = -1; k <= 1; k++) for (let l = -1; l <= 1; l++) { const ci = ((i + k) % p + p) % p, cj = ((j + l) % p + p) % p, dx = i + k + hsh(ci, cj, s) - x, dy = j + l + hsh(ci, cj, s + 9) - y, d = Math.sqrt(dx * dx + dy * dy); if (d < a) { b = a; a = d; id = hsh(ci, cj, s + 5); } else if (d < b) b = d; } return [a, b, id]; };
const N = 256, tex = new Map<Kind, THREE.DataTexture>();
function heights(k: Kind) {
  const h = new Float32Array(N * N), a = new Float32Array(N * N); /* bump and light or dark */
  if (k === 'leaf') { h.fill(0); a.fill(0.18); let q = 7; const r = () => { q = (q * 16807) % 2147483647; return q / 2147483647; }; for (let i = 0; i < 620; i++) { const cx = r() * N, cy = r() * N, an = r() * 6.283, L = 9 + r() * 9, W = L * 0.46, t = 0.25 + i / 620 * 0.75, c = Math.cos(an), s = Math.sin(an), tone = 0.35 + r() * 0.5; for (let y = -L | 0; y <= L; y++) for (let x = -L | 0; x <= L; x++) { const u = (x * c + y * s) / L, v = (-x * s + y * c) / W, d = v * v / Math.max(0.02, 1 - u * u); if (Math.abs(u) < 1 && d < 1) { const p = (((cy + y | 0) % N + N) % N) * N + ((cx + x | 0) % N + N) % N; h[p] = t * 0.75 + (1 - Math.abs(v)) * 0.22 + (Math.abs(v) < 0.09 ? -0.06 : 0) + u * 0.06; a[p] = tone + t * 0.22 - (Math.abs(v) < 0.1 ? 0.08 : 0); } } } return [h, a]; }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N, v = y / N, p = y * N + x; let H = 0.5, A = 0.5;
    if (k === 'plaster') { const n = fb(u, v, 6, 3, 5), g = vn(u * 128, v * 128, 128, 40), w = fb(u, v, 2, 77, 3), [c1, c2] = cell(u, v, 9, 21), cr = Math.max(0, 1 - (c2 - c1) * 26) * (vn(u * 5, v * 5, 5, 91) > 0.66 ? 1 : 0); H = 0.55 * n + 0.14 * g - 0.12 * cr; A = 0.5 + (n - 0.5) * 0.34 + (w - 0.5) * 0.42 + (g - 0.5) * 0.1 - cr * 0.12; }
    if (k === 'rock') { const n = fb(u, v, 4, 5, 6), [c1, c2] = cell(u, v, 6, 31), [d1, d2] = cell(u, v, 15, 32), cr = Math.min(1, (c2 - c1) * 7), c3 = Math.min(1, (d2 - d1) * 6); H = 0.55 * n + 0.3 * cr + 0.12 * c3 + c1 * 0.1; A = 0.28 + n * 0.3 + cr * 0.18 + c3 * 0.06; }
    if (k === 'bark') { const w = fb(u, v, 3, 8, 3), r = Math.abs(Math.sin((u * 14 + (w - 0.5) * 1.5) * Math.PI)), n = vn(u * 40, v * 10, 40, 14, 10); H = Math.pow(r, 0.6) * 0.75 + n * 0.25; A = 0.18 + Math.pow(r, 0.7) * 0.42 + n * 0.16; }
    if (k === 'needle') { const w = fb(u, v, 4, 6, 3), r = Math.abs(Math.sin((u * 30 + (w - 0.5) * 3) * Math.PI)), l = v * 7 + (vn(u * 14, v * 7, 14, 51, 7) - 0.5) * 0.9, s = l - Math.floor(l); H = r * 0.45 + s * 0.55; A = 0.16 + s * 0.46 + r * 0.2; }
    if (k === 'metal') { const g = vn(u * 8, v * 200, 8, 60, 200), n = fb(u, v, 5, 62, 4), sc = Math.pow(vn(u * 3, v * 90, 3, 65, 90), 9); H = 0.5 + g * 0.05 - sc * 0.2 + n * 0.1; A = 0.42 + n * 0.2 + g * 0.05 + sc * 0.2; }
    h[p] = H; a[p] = A; } return [h, a];
}
const BUMP: Record<Kind, number> = { plaster: 5, rock: 7, leaf: 4.5, needle: 4, bark: 4.5, metal: 3 };
function detail(k: Kind) { let t = tex.get(k); if (t) return t; const [h, a] = heights(k), d = new Uint8Array(N * N * 4), at = (x: number, y: number) => h[((y + N) % N) * N + (x + N) % N]; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const p = y * N + x, dx = (at(x + 1, y) - at(x - 1, y)) * BUMP[k], dy = (at(x, y + 1) - at(x, y - 1)) * BUMP[k]; d[p * 4] = Math.max(0, Math.min(255, 128 + dx * 127)); d[p * 4 + 1] = Math.max(0, Math.min(255, 128 + dy * 127)); d[p * 4 + 2] = Math.max(0, Math.min(255, a[p] * 255)); d[p * 4 + 3] = 255; } t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; tex.set(k, t); return t; }
type Shader = Parameters<THREE.Material['onBeforeCompile']>[0];
const all = new Set<THREE.Material>(); let was = fine();
/* after a change of the graphics setting every surface is prepared again */
export function refreshSurfaces() { if (was === fine()) return; was = fine(); all.forEach(m => { m.needsUpdate = true; }); }
/* lays a pattern over a material: scale in repeats per metre, bump strength, light and dark strength */
export function dress<M extends THREE.Material>(m: M, k: Kind, scale: number, bump: number, tone: number, key = ''): M {
  const old = m.onBeforeCompile.bind(m); all.add(m); m.customProgramCacheKey = () => 'sf' + k + scale + ',' + bump + ',' + tone + key + fine();
  m.onBeforeCompile = (s: Shader, r) => { old(s, r); if (!fine()) return; s.uniforms.sfT = { value: detail(k) };
    s.vertexShader = 'varying vec3 sfP;varying vec3 sfN;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nsfP=position;sfN=normal;');
    s.fragmentShader = 'uniform sampler2D sfT;uniform mat3 normalMatrix;varying vec3 sfP;varying vec3 sfN;vec3 sfB;\n' + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
      {vec3 w=abs(sfN);w=w*w*w*w;w/=max(1e-4,w.x+w.y+w.z);vec3 q=sfP*${scale.toFixed(3)};vec3 a=texture2D(sfT,q.zy).xyz,b=texture2D(sfT,q.xz).xyz,c=texture2D(sfT,q.xy).xyz;
      float t=a.z*w.x+b.z*w.y+c.z*w.z;diffuseColor.rgb*=1.+(t-.5)*${tone.toFixed(3)};a.xy-=.502;b.xy-=.502;c.xy-=.502;sfB=(vec3(0.,a.y,a.x)*w.x+vec3(b.x,0.,b.y)*w.y+vec3(c.x,c.y,0.)*w.z)*${(bump * 2).toFixed(3)};}`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(normal-normalMatrix*sfB);'); };
  return m;
}
/* ---- ground: bumps taken from the picture itself, plus large soft patches so the pattern never looks repeated ---- */
const nm = new Map<THREE.Texture, THREE.CanvasTexture>();
function bumpOf(t: THREE.Texture, k: number) { let n = nm.get(t); if (n) return n; const src = t.image as HTMLCanvasElement, W = 512, c = document.createElement('canvas'); c.width = c.height = W; const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(src, 0, 0, W, W); const im = g.getImageData(0, 0, W, W), d = im.data, h = new Float32Array(W * W); for (let i = 0; i < W * W; i++) h[i] = (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.6 + d[i * 4 + 2] * 0.1) / 255; const at = (x: number, y: number) => h[((y + W) % W) * W + (x + W) % W]; for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const p = (y * W + x) * 4, dx = (at(x + 1, y) - at(x - 1, y)) * k + (at(x + 3, y) - at(x - 3, y)) * k * 0.4, dy = (at(x, y + 1) - at(x, y - 1)) * k + (at(x, y + 3) - at(x, y - 3)) * k * 0.4, l = 1 / Math.sqrt(1 + dx * dx + dy * dy); d[p] = 127.5 - dx * l * 127; d[p + 1] = 127.5 + dy * l * 127; d[p + 2] = 127.5 + l * 127; d[p + 3] = 255; } g.putImageData(im, 0, 0); n = new THREE.CanvasTexture(c); n.wrapS = n.wrapT = THREE.RepeatWrapping; n.repeat.copy(t.repeat); n.anisotropy = 8; nm.set(t, n); return n; }
const GB: Record<string, number> = { grass: 2.6, sand: 3.2, asphalt: 3, pave: 3.4, stone: 3, wood: 3, ice: 1.4 };
export function dressGround<M extends THREE.MeshStandardMaterial>(m: M, kind: string): M {
  if (fine() && m.map) { m.normalMap = bumpOf(m.map, GB[kind] ?? 2.5); m.normalScale.set(0.9, 0.9); }
  const old = m.onBeforeCompile.bind(m), soft = kind === 'grass' ? 0.34 : kind === 'sand' ? 0.2 : 0.16; m.customProgramCacheKey = () => 'gd' + kind + m.vertexColors + fine();
  m.onBeforeCompile = (s, r) => { old(s, r); if (!fine()) return; s.uniforms.sfT = { value: detail('plaster') }; s.uniforms.rkT = { value: detail('rock') }; s.vertexShader = 'varying vec3 gdW;varying vec3 gdN;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\ngdW=(modelMatrix*vec4(transformed,1.)).xyz;gdN=normal;');
    s.fragmentShader = 'uniform sampler2D sfT,rkT;uniform mat3 normalMatrix;varying vec3 gdW;varying vec3 gdN;vec3 rkB;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      vec2 gdP=gdW.xz;rkB=vec3(0.);{float a=texture2D(sfT,gdP*.021).z,b=texture2D(sfT,gdP.yx*.0063+.37).z,c=texture2D(sfT,gdP*.19).z;diffuseColor.rgb*=1.+((a-.5)*.9+(b-.5)*1.1+(c-.5)*.5)*${soft.toFixed(2)}*2.;${kind === 'grass' ? 'diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.16,1.05,.72),smoothstep(.5,.72,b)*.55);' : ''}}
      /* steep slopes turn into rock, laid on from the sides so nothing is stretched */
      {vec3 gn=normalize(gdN);float st=smoothstep(.86,.62,gn.y);if(st>0.){vec2 wh=abs(gn.xz);wh/=max(1e-4,wh.x+wh.y);vec3 p1=texture2D(rkT,vec2(gdW.z,gdW.y)*.16).xyz*wh.x+texture2D(rkT,vec2(gdW.x,gdW.y)*.16).xyz*wh.y,p2=texture2D(rkT,vec2(gdW.z,gdW.y)*.045+.3).xyz*wh.x+texture2D(rkT,vec2(gdW.x,gdW.y)*.045+.3).xyz*wh.y;
      float band=texture2D(sfT,vec2(gdW.x+gdW.z,gdW.y*6.)*.011).z;vec3 base=vColorSafe;base*=.62+p1.z*.55+p2.z*.35+(band-.5)*.7;diffuseColor.rgb=mix(diffuseColor.rgb,base,st);vec2 bb=(p1.xy-.502)*2.2+(p2.xy-.502)*1.6;rkB=vec3(bb.x*wh.y,bb.y,bb.x*wh.x)*st;}}`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(normal-normalMatrix*rkB);').replace('vColorSafe', m.vertexColors ? 'vColor.rgb' : 'diffuse'); };
  return m;
}

/* far buildings: rows of windows on the walls, some of them lit; k = how many are lit */
export function windows<M extends THREE.MeshStandardMaterial>(m: M, lit: number): M {
  const old = m.onBeforeCompile.bind(m), ok = m.customProgramCacheKey; m.customProgramCacheKey = () => ok.call(m) + 'win' + lit;
  m.onBeforeCompile = (s, r) => { old(s, r); const has = s.vertexShader.includes('sfP'); if (!has) { s.vertexShader = 'varying vec3 sfP;varying vec3 sfN;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nsfP=position;sfN=normal;'); s.fragmentShader = 'varying vec3 sfP;varying vec3 sfN;\n' + s.fragmentShader; }
    s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
    if(abs(sfN.y)<.4){vec2 g=vec2(abs(sfN.x)>abs(sfN.z)?sfP.z:sfP.x,sfP.y)*vec2(.46,.36),c=floor(g),f=fract(g);vec2 e=fwidth(g);float soft=clamp(1.-max(e.x,e.y)*1.3,0.,1.);vec2 k=smoothstep(vec2(.2,.24)-e,vec2(.2,.24)+e,f)*(1.-smoothstep(vec2(.8,.78)-e,vec2(.8,.78)+e,f));float w=k.x*k.y,h=fract(sin(dot(c,vec2(12.99,78.23)))*43758.5),fr=(1.-smoothstep(.0,.045,abs(f.x-.5)))*w;
    vec3 gl=mix(vec3(.2,.28,.36),vec3(.42,.55,.66),fract(h*7.));float on=step(1.-${lit.toFixed(2)},h);w*=mix(.55,1.,soft);diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.12*step(f.y,.08)),gl,w*(1.-fr*.8));roughnessFactor=mix(roughnessFactor,.18,w);totalEmissiveRadiance+=vec3(1.,.74,.4)*on*w*.8;}`); };
  return m;
}
