import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
/* Art kit: merges many vertex-coloured props into one mesh per material so scenes stay cheap on Chromebooks and phones. */
const gc = new Map<string, THREE.BufferGeometry>();
const cg = (k: string, f: () => THREE.BufferGeometry) => { let g = gc.get(k); if (!g) { g = f(); gc.set(k, g); } return g; };
/* colour grade used by every world: a filmic curve that keeps colours clean and bright */
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 ACESFilmicToneMapping( vec3 color ) {', `vec3 ACESFilmicToneMapping( vec3 color ) {
	vec3 x = max( vec3( 0. ), color * toneMappingExposure * .72 ); x = ( x * ( 2.51 * x + .03 ) ) / ( x * ( 2.43 * x + .59 ) + .14 );
	float l = dot( x, vec3( .2126, .7152, .0722 ) ); return clamp( mix( vec3( l ), x, 1.05 ), 0., 1. );
}
vec3 ACESFilmicOriginal( vec3 color ) {`);
export const rbox = (w: number, h: number, d: number, r = 0.06, s = r > 0.16 ? 2 : 1) => cg(`rb${w},${h},${d},${r},${s}`, () => new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2.01, h / 2.01, d / 2.01)));
export const box = (w: number, h: number, d: number) => cg(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d));
export const cyl = (a: number, b: number, h: number, n = 16, open = false) => cg(`c${a},${b},${h},${n},${open}`, () => new THREE.CylinderGeometry(a, b, h, n, 1, open));
export const cone = (r: number, h: number, n = 10) => cg(`k${r},${h},${n}`, () => new THREE.ConeGeometry(r, h, n));
export const sph = (r: number, a = 16, b = 12) => cg(`s${r},${a},${b}`, () => new THREE.SphereGeometry(r, a, b));
export const dome = (r: number, a = 20, b = 8, t = Math.PI / 2) => cg(`d${r},${a},${b},${t}`, () => new THREE.SphereGeometry(r, a, b, 0, Math.PI * 2, 0, t));
export const cap = (r: number, l: number, n = 12) => cg(`p${r},${l},${n}`, () => new THREE.CapsuleGeometry(r, l, 5, n));
export const tor = (r: number, t: number, a = 8, b = 28, arc = Math.PI * 2) => cg(`t${r},${t},${a},${b},${arc}`, () => new THREE.TorusGeometry(r, t, a, b, arc));
export interface PutOpt { r?: [number, number, number]; s?: [number, number, number] | number; ao?: number; glow?: boolean; top?: number; m?: THREE.Matrix4 }
export const MAT = {
  std: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0 }),
  soft: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0 }),
  metal: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.65 }),
  rock: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, flatShading: true }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })
};
/* painted lines lie flat on the ground, so they win over every ground layer */
export const LINE = { std: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -40 }) };
export type MatKey = keyof typeof MAT;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color(), _c2 = new THREE.Color();
export class Batch {
  private g: Partial<Record<MatKey, THREE.BufferGeometry[]>> = {};
  put(geo: THREE.BufferGeometry, color: number, x = 0, y = 0, z = 0, o: PutOpt = {}, mat: MatKey = 'std') {
    const g = geo.index ? geo.toNonIndexed() : geo.clone(); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    const p = g.attributes.position, n = p.count, col = new Float32Array(n * 3), ao = o.ao ?? 0.18; geo.computeBoundingBox(); const b = geo.boundingBox!, h = Math.max(1e-4, b.max.y - b.min.y);
    _c.setHex(color); if (o.top !== undefined) _c2.setHex(o.top);
    for (let i = 0; i < n; i++) { const t = (p.getY(i) - b.min.y) / h, k = 1 - ao * (1 - t); if (o.top !== undefined) { col[i * 3] = (_c.r + (_c2.r - _c.r) * t) * k; col[i * 3 + 1] = (_c.g + (_c2.g - _c.g) * t) * k; col[i * 3 + 2] = (_c.b + (_c2.b - _c.b) * t) * k; } else { col[i * 3] = _c.r * k; col[i * 3 + 1] = _c.g * k; col[i * 3 + 2] = _c.b * k; } }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const s = o.s ?? 1; typeof s === 'number' ? _s.set(s, s, s) : _s.set(...s); _e.set(...(o.r ?? [0, 0, 0])); _q.setFromEuler(_e); _m.compose(_p.set(x, y, z), _q, _s); if (o.m) _m.premultiply(o.m); g.applyMatrix4(_m);
    (this.g[o.glow ? 'glow' : mat] ||= []).push(g); return this;
  }
  /* big static batches are cut into tiles so whatever is behind the camera costs nothing */
  build(parent: THREE.Object3D, shadow = true, over: Partial<Record<MatKey, THREE.Material>> = {}, tile = 22) {
    const out: THREE.Mesh[] = []; for (const k of Object.keys(this.g) as MatKey[]) { const all = this.g[k]!, n = all.reduce((a, x) => a + x.attributes.position.count, 0), sets = new Map<string, THREE.BufferGeometry[]>();
      if (n < 45000) sets.set('', all); else for (const x of all) { x.computeBoundingBox(); const c = x.boundingBox!.getCenter(_p), key = Math.round(c.x / tile) + ',' + Math.round(c.z / tile); let l = sets.get(key); if (!l) sets.set(key, l = []); l.push(x); }
      for (const l of sets.values()) { const m = new THREE.Mesh(mergeGeometries(l, false)!, over[k] ?? MAT[k]); if (k !== 'glow') { m.castShadow = shadow; m.receiveShadow = shadow; } parent.add(m); out.push(m); } all.forEach(x => x.dispose()); } this.g = {}; return out;
  }
}
export function rng(seed: number) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return (a = 0, b = 1) => { s = (s * 16807) % 2147483647; return a + (s / 2147483647) * (b - a); }; }
export function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, rep?: [number, number], srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t;
}
const tc = new Map<string, THREE.Texture>();
export function groundTex(kind: 'grass' | 'pave' | 'asphalt' | 'sand' | 'stone' | 'wood' | 'ice') {
  let t = tc.get(kind); if (t) return t; const S = 512, r = rng(kind.length * 991 + 7);
  t = canvasTex(S, S, g => {
    const speck = (n: number, cols: string[], a: number, b: number, len = 0) => { for (let i = 0; i < n; i++) { const x = r(0, S), y = r(0, S), q = r(a, b); g.globalAlpha = r(0.15, 0.6); g.fillStyle = g.strokeStyle = cols[Math.floor(r(0, cols.length - 0.01))]; for (const ox of [0, x < 20 ? S : x > S - 20 ? -S : 0]) for (const oy of [0, y < 20 ? S : y > S - 20 ? -S : 0]) { if (len) { g.lineWidth = q; g.beginPath(); g.moveTo(x + ox, y + oy); g.lineTo(x + ox + r(-3, 3), y + oy - r(len * 0.5, len)); g.stroke(); } else { g.beginPath(); g.arc(x + ox, y + oy, q, 0, 7); g.fill(); } } } g.globalAlpha = 1; };
    if (kind === 'grass') { g.fillStyle = '#c9d6b4'; g.fillRect(0, 0, S, S); speck(160, ['#b4c79a', '#dbe6c2', '#a9bd92'], 14, 44); speck(5200, ['#9fb884', '#e6efcf', '#8fab78', '#d2dfb6'], 1, 2.2, 13); }
    if (kind === 'sand') { g.fillStyle = '#efe6d2'; g.fillRect(0, 0, S, S); speck(3800, ['#d9cbb0', '#fff8e8', '#cbb996'], 0.6, 1.7); }
    if (kind === 'asphalt') { g.fillStyle = '#b9bcc2'; g.fillRect(0, 0, S, S); speck(7000, ['#9da1a8', '#d2d5da', '#8f939a'], 0.6, 1.6); }
    if (kind === 'pave') { g.fillStyle = '#a9a294'; g.fillRect(0, 0, S, S); const n = 8, q = S / n; for (let y = 0; y < n; y++) for (let x = -1; x < n; x++) { const v = Math.floor(r(222, 250)); g.fillStyle = `rgb(${v},${v - 5},${v - 14})`; g.beginPath(); g.roundRect(x * q + (y % 2 ? q / 2 : 0) + 2, y * q + 2, q - 4, q - 4, 6); g.fill(); if (y % 2 && x === n - 1) { g.beginPath(); g.roundRect(-q / 2 + 2, y * q + 2, q - 4, q - 4, 6); g.fill(); } } speck(1500, ['#c8c0b0', '#ffffff'], 0.5, 1.4); }
    if (kind === 'stone') { g.fillStyle = '#dcd8d0'; g.fillRect(0, 0, S, S); speck(90, ['#c8c3b9', '#ece9e2', '#bdb8ae'], 16, 52); speck(2600, ['#b5b0a6', '#f7f4ee'], 0.6, 1.8); }
    if (kind === 'wood') { for (let i = 0; i < 8; i++) { const v = Math.floor(r(205, 240)); g.fillStyle = `rgb(${v},${v - 18},${v - 40})`; g.fillRect(0, i * 64, S, 62); g.fillStyle = '#7a6548'; g.fillRect(0, i * 64 + 62, S, 2); const x = r(0, S); g.fillRect(x, i * 64, 2, 62); } speck(500, ['#a98c62', '#f2e2c2'], 0.5, 1.4, 0); }
    if (kind === 'ice') { g.fillStyle = '#e6f3fa'; g.fillRect(0, 0, S, S); speck(50, ['#cfe6f3', '#ffffff'], 20, 60); g.strokeStyle = '#ffffff'; g.globalAlpha = 0.8; for (let i = 0; i < 26; i++) { g.lineWidth = r(1, 2.5); g.beginPath(); let x = r(0, S), y = r(0, S); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += r(-60, 60); y += r(-60, 60); g.lineTo(x, y); } g.stroke(); } g.globalAlpha = 1; }
  }, [1, 1]); tc.set(kind, t); return t;
}
/* world-space UV ground material so texture density never stretches */
export function groundMat(kind: Parameters<typeof groundTex>[0], color: number, scale = 0.22, rough = 0.95) { const m = new THREE.MeshStandardMaterial({ map: groundTex(kind), color, roughness: rough }); m.userData.sc = scale; return m; }
/* thin ground layers get their own depth bias, so paths and roads never flicker against the ground below them */
const bias = (m: THREE.Material, y: number) => { if (y > 0.004) { const k = y > 0.3 ? 0.04 : y; m.polygonOffset = true; m.polygonOffsetFactor = -1 - k * 12; m.polygonOffsetUnits = -4 - k * 120; } };
export function planarUV(g: THREE.BufferGeometry, sc: number) { const p = g.attributes.position, u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { u[i * 2] = p.getX(i) * sc; u[i * 2 + 1] = p.getZ(i) * sc; } g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); return g; }
export function ground(parent: THREE.Object3D, g: THREE.BufferGeometry, kind: Parameters<typeof groundTex>[0], color: number, y = 0, sc = 0.22) { const m = new THREE.Mesh(planarUV(g, sc), groundMat(kind, color)); bias(m.material as THREE.Material, y); m.position.y = y; m.receiveShadow = true; parent.add(m); return m; }
export const flat = (g: THREE.BufferGeometry) => g.rotateX(-Math.PI / 2);
/* wind-swayed instanced foliage */
const windU = { uT: { value: 0 } }; export function windTick(t: number) { windU.uT.value = t; }
function windMat(rough: number, amt: number, double = false) { const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, side: double ? THREE.DoubleSide : THREE.FrontSide }); m.onBeforeCompile = s => { s.uniforms.uT = windU.uT; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
  #ifdef USE_INSTANCING
  vec4 wp=instanceMatrix*vec4(0.,0.,0.,1.); float ww=sin(uT*1.6+wp.x*.35+wp.z*.27+position.y*.6)*${amt.toFixed(3)}*max(0.,position.y); transformed.x+=ww; transformed.z+=ww*.6;
  #endif`); if (double) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); }; return m; }
const leafM = windMat(0.85, 0.012), grassM = windMat(0.95, 0.35, true);
function colorize(g: THREE.BufferGeometry, lo: number, hi: number) { const p = g.attributes.position, c = new Float32Array(p.count * 3); g.computeBoundingBox(); const b = g.boundingBox!; _c.setHex(lo); _c2.setHex(hi); for (let i = 0; i < p.count; i++) { const t = Math.pow((p.getY(i) - b.min.y) / (b.max.y - b.min.y), 0.9); c[i * 3] = _c.r + (_c2.r - _c.r) * t; c[i * 3 + 1] = _c.g + (_c2.g - _c.g) * t; c[i * 3 + 2] = _c.b + (_c2.b - _c.b) * t; } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; }
function blob(r: number, sx: number, sy: number, sz: number, x: number, y: number, z: number, seed: number) {
  const g = new THREE.IcosahedronGeometry(r, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { _p.fromBufferAttribute(p, i); const n = Math.sin(_p.x * 5.1 + seed) * Math.cos(_p.y * 4.7 + seed * 2) * Math.sin(_p.z * 5.3 + seed * 3); _p.multiplyScalar(1 + n * 0.16); p.setXYZ(i, _p.x * sx + x, _p.y * sy + y, _p.z * sz + z); }
  g.deleteAttribute('uv'); return g;
}
export type TreeKind = 'oak' | 'pine' | 'blossom' | 'palm' | 'bush';
export interface TreeSpot { k: TreeKind; x: number; y: number; z: number; s: number }
function treeGeo(k: TreeKind): { leaf: THREE.BufferGeometry; trunk: THREE.BufferGeometry | null } {
  const smooth = (gs: THREE.BufferGeometry[], lo: number, hi: number) => { const g = mergeGeometries(gs.map(x => { const n = x.index ? x.toNonIndexed() : x; n.deleteAttribute('normal'); if (n.attributes.uv) n.deleteAttribute('uv'); const p = n.attributes.position, nn = new Float32Array(p.count * 3); x.computeBoundingSphere(); const c = (x.boundingSphere as THREE.Sphere).center; for (let i = 0; i < p.count; i++) { _p.fromBufferAttribute(p, i).sub(c).normalize(); nn.set([_p.x, _p.y, _p.z], i * 3); } n.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); return n; }))!; return colorize(g, lo, hi); };
  const trunk = (h: number, a: number, b: number) => { const g = new THREE.CylinderGeometry(a, b, h, 8, 4); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getY(i) / h + 0.5; p.setX(i, p.getX(i) * (1 + Math.pow(1 - t, 4) * 0.9) + Math.sin(t * 3) * 0.08); p.setZ(i, p.getZ(i) * (1 + Math.pow(1 - t, 4) * 0.9)); } g.translate(0, h / 2, 0); g.computeVertexNormals(); g.deleteAttribute('uv'); return colorize(g, 0x5a4030, 0x8a6a4c); };
  if (k === 'oak' || k === 'blossom') { const b = [blob(1.15, 1.1, 0.95, 1.1, 0, 3.3, 0, 1), blob(0.85, 1, 0.9, 1, 0.85, 2.75, 0.3, 2), blob(0.8, 1, 0.9, 1, -0.8, 2.85, -0.25, 3), blob(0.75, 1, 0.9, 1, 0.1, 2.7, -0.85, 4), blob(0.72, 1, 0.9, 1, -0.2, 2.75, 0.85, 5), blob(0.7, 1, 0.85, 1, 0.25, 4.1, 0.1, 6)]; return { leaf: k === 'oak' ? smooth(b, 0x2f5a2c, 0x8db650) : smooth(b, 0xb8627c, 0xffd3dc), trunk: trunk(2.6, 0.14, 0.24) }; }
  if (k === 'pine') { const b: THREE.BufferGeometry[] = []; for (let i = 0; i < 4; i++) { const g = new THREE.ConeGeometry(1.25 - i * 0.27, 1.5, 14, 3); const p = g.attributes.position; for (let j = 0; j < p.count; j++) { const a = Math.atan2(p.getZ(j), p.getX(j)); if (p.getY(j) < 0) p.setY(j, p.getY(j) + Math.sin(a * 7) * 0.1); } g.translate(0, 1.6 + i * 0.85, 0); b.push(g); } return { leaf: smooth(b, 0x1f4634, 0x6f9c66), trunk: trunk(1.4, 0.13, 0.2) }; }
  if (k === 'palm') { const b: THREE.BufferGeometry[] = []; for (let i = 0; i < 9; i++) { const g = new THREE.PlaneGeometry(0.5, 2.1, 2, 6); g.translate(0, 1.05, 0); const p = g.attributes.position; for (let j = 0; j < p.count; j++) { const t = p.getY(j) / 2.1, x = p.getX(j) * Math.sin(Math.min(1, t * 1.15 + 0.12) * 3.1); p.setXYZ(j, x, 0.55 * t - 1.5 * t * t - Math.abs(x) * 0.5, t * 1.9); } g.rotateY(i / 9 * 6.283); g.translate(0.08, 4.35, 0); const h = g.toNonIndexed(); const rev = h.clone(); const rp = rev.attributes.position; for (let j = 0; j < rp.count; j += 3) { const a = [rp.getX(j), rp.getY(j), rp.getZ(j)]; rp.setXYZ(j, rp.getX(j + 1), rp.getY(j + 1), rp.getZ(j + 1)); rp.setXYZ(j + 1, a[0], a[1], a[2]); } b.push(h, rev); } return { leaf: smooth(b, 0x3f6e34, 0x9cc25a), trunk: trunk(4.4, 0.1, 0.18) }; }
  return { leaf: smooth([blob(0.55, 1.2, 0.8, 1.1, 0, 0.35, 0, 7), blob(0.4, 1, 0.8, 1, 0.5, 0.26, 0.15, 8), blob(0.42, 1, 0.8, 1, -0.45, 0.28, -0.1, 9)], 0x33602f, 0x86ad54), trunk: null };
}
const treeC = new Map<TreeKind, ReturnType<typeof treeGeo>>(); const barkM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
export function plantTrees(parent: THREE.Object3D, spots: TreeSpot[], shadow = true) {
  const r = rng(77); (['oak', 'pine', 'blossom', 'palm', 'bush'] as TreeKind[]).forEach(k => { const l = spots.filter(s => s.k === k); if (!l.length) return; let g = treeC.get(k); if (!g) { g = treeGeo(k); treeC.set(k, g); }
    const leaf = new THREE.InstancedMesh(g.leaf, leafM, l.length), tr = g.trunk && new THREE.InstancedMesh(g.trunk, barkM, l.length); l.forEach((s, i) => { _m.compose(_p.set(s.x, s.y, s.z), _q.setFromEuler(_e.set(0, r(0, 6.28), 0)), _s.set(s.s, s.s * r(0.92, 1.12), s.s)); leaf.setMatrixAt(i, _m); tr?.setMatrixAt(i, _m); leaf.setColorAt(i, _c.setHSL(0, 0, r(0.82, 1)).multiply(_c2.setRGB(r(0.92, 1.08), 1, r(0.88, 1)))); });
    leaf.castShadow = shadow; leaf.receiveShadow = shadow; leaf.computeBoundingSphere(); parent.add(leaf); if (tr) { tr.castShadow = shadow; tr.receiveShadow = shadow; tr.computeBoundingSphere(); parent.add(tr); } });
}
/* the quality ladder thins the grass out before it ever touches sharpness */
const lawns: THREE.InstancedMesh[] = []; let lawnK = 1; export function grassLevel(k: number) { lawnK = k; for (const m of lawns) m.count = Math.floor(m.userData.full * k); }
export function clearLawns() { lawns.length = 0; }
export function plantGrass(parent: THREE.Object3D, n: number, spot: (r: ReturnType<typeof rng>) => [number, number, number] | null, lo = 0x5f8a3c, hi = 0xa9c766) {
  if (!n) return; const b: THREE.BufferGeometry[] = []; for (let i = 0; i < 4; i++) { const g = new THREE.BufferGeometry(); const a = i * 1.7, w = 0.028, h = 0.13 + i * 0.035, dx = Math.cos(a), dz = Math.sin(a), ox = dx * 0.05, oz = dz * 0.05; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([ox - dz * w, 0, oz + dx * w, ox + dz * w, 0, oz - dx * w, ox * 2.4, h, oz * 2.4]), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0]), 3)); b.push(g); }
  const g = colorize(mergeGeometries(b)!, lo, hi), m = new THREE.InstancedMesh(g, grassM, n), r = rng(4242); let c = 0; for (let i = 0; i < n * 2 && c < n; i++) { const p = spot(r); if (!p) continue; _m.compose(_p.set(...p), _q.setFromEuler(_e.set(0, r(0, 6.28), 0)), _s.setScalar(r(0.7, 1.5))); m.setMatrixAt(c, _m); m.setColorAt(c, _c.setHSL(0, 0, r(0.8, 1))); c++; } m.userData.full = c; m.count = Math.floor(c * lawnK); lawns.push(m); m.receiveShadow = true; m.computeBoundingSphere(); parent.add(m); return m;
}
/* water + waterfall shaders */
const NOISE = `float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`;
export const FOGV = { value: 0 };
export function waterMat(deep: number, shallow: number, op = 0.92, scale = 0.6) {
  return new THREE.ShaderMaterial({ transparent: true, fog: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uT: { value: 0 }, a: { value: new THREE.Color(deep) }, b: { value: new THREE.Color(shallow) }, op: { value: op }, sc: { value: scale }, day: { value: 1 } }]),
    vertexShader: `varying vec3 w;varying vec3 v;\n#include <fog_pars_vertex>\nvoid main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;v=cameraPosition-q.xyz;vec4 mvPosition=viewMatrix*q;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}`,
    fragmentShader: `uniform float uT,op,sc,day;uniform vec3 a,b;varying vec3 w;varying vec3 v;${NOISE}\n#include <fog_pars_fragment>\nvoid main(){vec2 p=w.xz*sc;float n=vn(p+uT*.35)+vn(p*2.1-uT*.5)*.5;float n2=vn(p+vec2(.08,0.)+uT*.35)+vn((p+vec2(.08,0.))*2.1-uT*.5)*.5;vec3 N=normalize(vec3((n-n2)*3.,1.,(n2-n)*2.));float f=pow(1.-max(0.,dot(normalize(v),N)),3.);vec3 c=mix(a,b,smoothstep(.5,1.3,n));c=mix(c,vec3(.86,.94,1.),f*.65);float s=smoothstep(1.24,1.34,n);c+=s*.35;gl_FragColor=vec4(c*day,op);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n#include <fog_fragment>\n}` });
}
export function fallMat() { return new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, uniforms: { uT: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform float uT;varying vec2 u;${NOISE}void main(){float n=vn(vec2(u.x*16.,u.y*7.+uT*3.2))*.6+vn(vec2(u.x*34.,u.y*15.+uT*5.))*.4;float e=smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x);float a=e*(.35+n*.65)*smoothstep(0.,.55,u.y);gl_FragColor=vec4(mix(vec3(.45,.72,.86),vec3(1.),smoothstep(.35,.75,n)),a);\n#include <colorspace_fragment>\n}` }); }
export function portalMat(c1: number, c2: number, on: number) { return new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, uniforms: { uT: { value: 0 }, a: { value: new THREE.Color(c1) }, b: { value: new THREE.Color(c2) }, on: { value: on } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform float uT,on;uniform vec3 a,b;varying vec2 u;${NOISE}void main(){vec2 p=(u-.5)*2.;float r=length(p),t=atan(p.y,p.x);float n=vn(vec2(t*1.6+r*5.-uT*1.2,r*4.-uT*.8))*.6+vn(vec2(-t*2.+r*9.+uT,r*7.))*.4;vec3 c=mix(a,b,n);c+=smoothstep(.62,.9,n)*.5;c+=smoothstep(.55,0.,r)*.35*b;float al=(.55+n*.4)*smoothstep(1.02,.9,r);gl_FragColor=vec4(c,al*on);\n#include <colorspace_fragment>\n}` }); }
let glowT: THREE.Texture | null = null;
export function glow(color: number, size: number, op = 0.7) { glowT ||= canvasTex(128, 128, g => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.3, 'rgba(255,255,255,.35)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); s.scale.setScalar(size); return s; }
export function sign(text: string, bg: string, fg = '#fff', w = 512, h = 128) { return canvasTex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 5; g.strokeRect(9, 9, w - 18, h - 18); g.fillStyle = fg; g.font = `800 ${Math.floor(h * 0.5)}px "Trebuchet MS",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 4, w - 50); }); }
export function signMesh(text: string, bg: string, w: number, h: number, fg = '#fff') { return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: sign(text, bg, fg, 512, Math.round(512 * h / w)), roughness: 0.6, emissive: 0xffffff, emissiveMap: sign(text, bg, fg, 512, Math.round(512 * h / w)), emissiveIntensity: 0.25 })); }
/* floating island: grass cap, soil lip, layered rock underside */
export function island(parent: THREE.Object3D, R: number, depth: number, seed: number, grass = 0x8fb35c, rockC = 0x8a7a68) {
  const r = rng(seed), n = Math.max(20, Math.round(R * 3)), off: number[] = []; for (let i = 0; i <= n; i++) { const a = i / n * 6.283; off.push(1 + Math.sin(a * 3 + seed) * 0.035 + Math.sin(a * 7 + seed * 2) * 0.02); } off[n] = off[0];
  const top = new THREE.CircleGeometry(R, n); { const p = top.attributes.position; for (let i = 1; i < p.count; i++) { p.setXY(i, p.getX(i) * off[i - 1], p.getY(i) * off[i - 1]); } } flat(top); const g = new THREE.Group(); ground(g, top, 'grass', grass);
  const rings = 9, pos: number[] = [], col: number[] = [], idx: number[] = []; for (let k = 0; k <= rings; k++) { const t = k / rings, y = k === 0 ? 0 : -0.5 - Math.pow(t, 1.25) * depth, rad = k === 0 ? 1 : k === 1 ? 1.012 : Math.pow(1 - t, 0.72) * (0.98 + r(-0.03, 0.03)); for (let i = 0; i <= n; i++) { const a = i / n * 6.283, jit = k > 1 && k < rings ? 1 + Math.sin(a * 11 + k * 2.3 + seed) * 0.07 + Math.sin(a * 5 - k * 1.7) * 0.06 : 1; pos.push(Math.cos(a) * R * off[i] * rad * jit, y, -Math.sin(a) * R * off[i] * rad * jit); _c.setHex(k === 0 ? 0x6f8f44 : k === 1 ? 0x7a5c3e : rockC).multiplyScalar(k > 1 ? 0.78 + 0.25 * Math.sin(k * 2.1 + Math.sin(a * 4)) * 0.5 + 0.12 : 1); col.push(_c.r, _c.g, _c.b); } }
  for (let k = 0; k < rings; k++) for (let i = 0; i < n; i++) { const a = k * (n + 1) + i, b = a + n + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); rg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); rg.setIndex(idx); rg.computeVertexNormals(); const rm = new THREE.Mesh(rg, MAT.rock); rm.receiveShadow = true; rm.castShadow = false; g.add(rm); parent.add(g); return g;
}
export function lamp(b: Batch, x: number, y: number, z: number, h = 3.4) { b.put(cyl(0.16, 0.22, 0.3, 12), 0x3a4048, x, y + 0.15, z, {}, 'metal').put(cyl(0.05, 0.07, h, 10), 0x3f454e, x, y + h / 2, z, {}, 'metal').put(cyl(0.2, 0.12, 0.14, 12), 0x3a4048, x, y + h, z, {}, 'metal').put(sph(0.19, 14, 10), 0xffe9bd, x, y + h + 0.22, z, { glow: true, ao: 0 }).put(cone(0.24, 0.16, 12), 0x3a4048, x, y + h + 0.44, z, {}, 'metal'); }
export function bench(b: Batch, x: number, y: number, z: number, ry: number) { const m = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z); for (let i = 0; i < 3; i++) b.put(rbox(1.8, 0.06, 0.14, 0.02), 0xa9764a, 0, 0.46, -0.16 + i * 0.17, { m }); for (let i = 0; i < 2; i++) b.put(rbox(1.8, 0.14, 0.05, 0.02), 0xa9764a, 0, 0.68 + i * 0.19, -0.29, { m, r: [-0.15, 0, 0] }); for (const s of [-0.75, 0.75]) { b.put(box(0.07, 0.46, 0.42), 0x3a4048, s, 0.23, 0, { m }); b.put(box(0.07, 0.5, 0.06), 0x3a4048, s, 0.7, -0.27, { m }); } }
export function flowers(b: Batch, x: number, y: number, z: number, r: number, n: number, seed: number, cols = [0xe8a33a, 0xf4e9dc, 0xc9556a]) { const q = rng(seed); for (let i = 0; i < n; i++) { const a = q(0, 6.28), d = Math.sqrt(q()) * r, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d, h = q(0.16, 0.34); b.put(cyl(0.012, 0.016, h, 4), 0x5a8a3a, px, y + h / 2, pz, { ao: 0 }); b.put(sph(0.065, 6, 4), cols[i % cols.length], px, y + h, pz, { s: [1, 0.6, 1], ao: 0.1 }); } }
