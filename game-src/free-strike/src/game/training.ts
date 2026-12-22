import * as THREE from 'three';
import { $, el, app, showScreen, hideScreen, toast, ICON } from '../core/ui';
import * as store from '../core/store';
import { me, settings, saveSettings } from '../core/store';
import { audio } from '../core/audio';
import { renderer, canvas, skyDome, fbm, Q } from '../core/gfx';
import { tx } from '../core/textures';
import { SpriteChar } from './sprite';
import type { Anim } from './character';
import { WEAPONS, W_ORDER, WId, WDef, buildWeapon } from './weapons';

// ---------- world data ----------
interface Box { x0: number; x1: number; z0: number; z1: number; y0: number; y1: number }
interface Tgt { kind: 'dummy' | 'pop' | 'rail' | 'turret'; g: THREE.Group; hp: number; max: number; head: THREE.Vector3; r: number; hr: number; alive: boolean; respawn: number; base: THREE.Vector3; ph: number; down: number; pts: number; nextShot: number; lane: number }
interface Pick { kind: 'weapon' | 'ammo' | 'health' | 'armor'; w?: WId; g: THREE.Group; x: number; z: number; taken: number }
const HALF = 95;
const hillH = (x: number, z: number) => { const d = Math.hypot(x + 58, z - 12); return Math.max(0, 1 - d / 30) ** 1.4 * 9; };
export const terrainH = (x: number, z: number) => hillH(x, z) + (fbm(x * 0.04, z * 0.04, 3) - 0.5) * 1.3 * Math.min(1, Math.hypot(x, z) / 18);
let built: { scene: THREE.Scene; boxes: Box[]; tg: Tgt[]; picks: Pick[]; sun: THREE.DirectionalLight; dyn: THREE.Group; zones: { n: string; x: number; z: number; r: number }[] } | null = null;
export function prepareTraining() { if (!built) built = buildWorld(); }
function mat(map: string, rx: number, ry: number, c = 0xffffff, rough = 0.85, metal = 0) { return new THREE.MeshStandardMaterial({ map: tx(map, rx, ry), color: c, roughness: rough, metalness: metal }); }
function buildWorld() {
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0x9a8fa6, 60, Q().far * 1.4); scene.add(skyDome('#101f4a', '#5a74b0', '#f0a468'));
  scene.add(new THREE.HemisphereLight(0xb8ccff, 0x5a4a38, 1.35));
  const sun = new THREE.DirectionalLight(0xffd8a8, 2.6); sun.position.set(-60, 70, 40); sun.castShadow = Q().shadow > 0; sun.shadow.mapSize.set(Q().mapSize || 512, Q().mapSize || 512); const sc = sun.shadow.camera; sc.left = -42; sc.right = 42; sc.top = 42; sc.bottom = -42; sc.near = 10; sc.far = 220; sun.shadow.bias = -0.0004; scene.add(sun, sun.target);
  const boxes: Box[] = [], tg: Tgt[] = [], picks: Pick[] = [], dyn = new THREE.Group(); scene.add(dyn);
  // ground
  const gg = new THREE.PlaneGeometry(HALF * 2, HALF * 2, 120, 120); gg.rotateX(-Math.PI / 2); const gp = gg.attributes.position as THREE.BufferAttribute, gc = new Float32Array(gp.count * 3);
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i), h = terrainH(x, z); gp.setY(i, h); const n = fbm(x * 0.09, z * 0.09, 2), c = new THREE.Color(h > 6 ? 0x8a8478 : h > 3 ? 0x6a8a4a : 0x4c7d3e).multiplyScalar(0.75 + n * 0.5); gc[i * 3] = c.r; gc[i * 3 + 1] = c.g; gc[i * 3 + 2] = c.b; }
  gg.setAttribute('color', new THREE.BufferAttribute(gc, 3)); gg.computeVertexNormals();
  const gmat = new THREE.MeshStandardMaterial({ map: tx('grass', 60, 60), vertexColors: true, roughness: 1 }); const ground = new THREE.Mesh(gg, gmat); ground.receiveShadow = true; scene.add(ground);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshStandardMaterial({ map: tx('water', 100, 100), color: 0x5aa8c8, roughness: 0.3, metalness: 0.3 })); sea.rotation.x = -Math.PI / 2; sea.position.y = -3; scene.add(sea);
  // perimeter cliffs
  for (let i = 0; i < 70; i++) { const a = i / 70 * 6.283, r = HALF + 3 + Math.random() * 4, s = 5 + Math.random() * 8, m = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), mat('rock', 2, 2, 0x9a9490)); m.position.set(Math.cos(a) * r, s * 0.35 - 1, Math.sin(a) * r); m.rotation.set(Math.random() * 3, Math.random() * 3, 0); m.castShadow = true; scene.add(m); }
  // pads & roads
  const pad = (x: number, z: number, w: number, d: number, map: string, rep: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: tx(map, w / rep, d / rep), roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.rotation.x = -Math.PI / 2; m.position.set(x, terrainH(x, z) + 0.03, z); m.receiveShadow = true; scene.add(m); };
  pad(0, 0, 24, 24, 'concrete', 6); pad(0, -36, 34, 44, 'concrete', 6); pad(55, 0, 44, 52, 'asphalt', 6); pad(0, 22, 6, 40, 'asphalt', 6); pad(28, 0, 40, 6, 'asphalt', 6);
  const add = (m: THREE.Mesh, collide = true, cast = true) => { m.castShadow = cast; m.receiveShadow = true; scene.add(m); if (collide) { m.updateMatrixWorld(); const b = new THREE.Box3().setFromObject(m); boxes.push({ x0: b.min.x, x1: b.max.x, z0: b.min.z, z1: b.max.z, y0: b.min.y, y1: b.max.y }); } return m; };
  const box = (x: number, y: number, z: number, w: number, h: number, d: number, m: THREE.Material, ry = 0, collide = true) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y + h / 2, z); o.rotation.y = ry; return add(o, collide); };
  // ---- Zone A: spawn plaza ----
  const concrete = mat('concrete', 1, 1);
  for (const [x, z] of [[-7, -4], [7, -4], [-8, 6], [8, 7]]) box(x, 0, z, 3, 1, 0.6, concrete, 0.2 * x);
  for (const [x, z, c] of [[-4, 8, 0x22e4ff], [4, 8, 0xffb02e]] as number[][]) { const p = box(x, 0, z, 0.5, 2.8, 0.5, mat('metal', 1, 1), 0); const l = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.15, 0.5), new THREE.MeshBasicMaterial({ color: c })); l.position.set(x, 2.9, z); scene.add(l); void p; }
  // ---- Zone B: firing range ----
  const rangeZ = -62; box(0, 0, -24, 34, 1.1, 0.8, concrete); // firing line counter
  for (const x of [-12, -4, 4, 12]) box(x, 0, -22, 0.4, 2.2, 3.2, concrete);
  box(0, 0, rangeZ - 20, 60, 9, 1.4, mat('concrete', 8, 2, 0x6a7080)); // backstop wall
  for (const lane of [-12, -4, 4, 12]) { for (const [dz, kind] of [[-14, 'pop'], [-26, 'dummy'], [-38, 'pop'], [-52, 'dummy']] as [number, string][]) addTarget(kind as any, lane + (Math.random() - 0.5) * 1.2, -24 + dz, 0); }
  const rail = (z: number, x0: number) => { addTarget('rail', x0, z, 0); }; rail(-30, -8); rail(-44, 8);
  // ---- Zone C: warehouse yard ----
  const cm = mat('container', 1, 1), wm = mat('metal', 4, 3, 0x8a96a8);
  const contCol = [0xb8601e, 0x2a6aa8, 0x3a8a4a, 0xa8302a, 0xc8a02a];
  const cont = (x: number, z: number, ry: number, lv = 0, ci = 0) => { const m = new THREE.MeshStandardMaterial({ map: tx('container', 2, 1), color: contCol[ci % 5], roughness: 0.7, metalness: 0.2 }); const o = new THREE.Mesh(new THREE.BoxGeometry(6.1, 2.6, 2.4), m); o.position.set(x, lv * 2.6 + 1.3, z); o.rotation.y = ry; add(o); void cm; };
  [[38, -14, 0, 0, 0], [38, -14, 0, 1, 1], [46, -18, 1.57, 0, 2], [60, -16, 0, 0, 3], [66, 8, 1.57, 0, 4], [66, 8, 1.57, 1, 0], [42, 20, 0.3, 0, 1], [74, -4, 0, 0, 2]].forEach(a => cont(a[0], a[1], a[2], a[3], a[4]));
  // warehouse building with door gaps
  const wx = 54, wz = 24, ww = 22, wd = 14, wh = 6;
  const wall = (x: number, z: number, w: number, d: number) => box(x, 0, z, w, wh, d, wm);
  wall(wx, wz - wd / 2, ww, 0.5); wall(wx - ww / 2, wz, 0.5, wd); wall(wx + ww / 2, wz, 0.5, wd);
  wall(wx - 7, wz + wd / 2, 8, 0.5); wall(wx + 7, wz + wd / 2, 8, 0.5); box(wx, 4.2, wz + wd / 2, 6, 1.8, 0.5, wm);
  box(wx, wh, wz, ww + 1, 0.4, wd + 1, mat('metal', 6, 4, 0x5a6678));
  for (const [x, z] of [[-6, 0], [4, -2], [8, 2]]) box(wx + x, 0, wz + z, 2, 1.4, 2, mat('crate', 1, 1));
  // ---- Zone D: sniper hill + tower ----
  const hx = -58, hz = 12, hy = terrainH(hx, hz) + 0.2;
  for (const [dx, dz] of [[-2.5, -2.5], [2.5, -2.5], [-2.5, 2.5], [2.5, 2.5]]) box(hx + dx, hy, hz + dz, 0.4, 7, 0.4, mat('metal', 1, 3));
  box(hx, hy + 7, hz, 6.5, 0.3, 6.5, mat('metal', 2, 2)); for (const [dx, dz, w, d] of [[0, -3.1, 6.5, 0.2], [0, 3.1, 6.5, 0.2], [-3.1, 0, 0.2, 6.5]] as number[][]) box(hx + dx, hy + 7.3, hz + dz, w, 1.0, d, mat('metal', 2, 1, 0x7a8698));
  { const top0 = hy + 7.3; for (let i = 0; i < 40; i++) { const sx = hx + 3.5 + i * 0.5, top = top0 - 0.42 * (i + 1), gh = terrainH(sx, hz); if (top <= gh + 0.45) { box(sx, gh - 1, hz, 0.5, Math.max(0.2, top - gh + 1), 1.8, mat('metal', 1, 1, 0x6a768a)); break; } box(sx, gh - 1, hz, 0.5, top - gh + 1, 1.8, mat('metal', 1, 1, 0x6a768a)); } }
  // trees & rocks
  const trunk = mat('crate', 1, 1, 0x6a4a2a), leaf = new THREE.MeshStandardMaterial({ map: tx('grass', 2, 2), color: 0x2c6a34, roughness: 1 });
  let tn = Math.floor(70 * Q().props), guard = 0; while (tn > 0 && guard++ < 600) { const x = (Math.random() * 2 - 1) * (HALF - 6), z = (Math.random() * 2 - 1) * (HALF - 6); if (Math.hypot(x, z) < 20 || (x > 25 && x < 90 && Math.abs(z) < 40) || (Math.abs(x) < 40 && z < -20 && z > -88) || Math.hypot(x + 58, z - 12) < 12) continue; tn--;
    const g = new THREE.Group(), h = 3 + Math.random() * 3; const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, h, 7), trunk); tr.position.y = h / 2; tr.castShadow = true; g.add(tr); for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(2.2 - k * 0.5, 2.6, 8), leaf); c.position.y = h + k * 1.4 - 0.6; c.castShadow = true; g.add(c); } g.position.set(x, terrainH(x, z), z); scene.add(g); boxes.push({ x0: x - 0.4, x1: x + 0.4, z0: z - 0.4, z1: z + 0.4, y0: 0, y1: 99 }); }
  for (let i = 0; i < 22 * Q().props; i++) { const x = (Math.random() * 2 - 1) * (HALF - 8), z = (Math.random() * 2 - 1) * (HALF - 8); if (Math.hypot(x, z) < 18) continue; const s = 0.8 + Math.random() * 1.6, m = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), mat('rock', 1, 1)); m.position.set(x, terrainH(x, z) + s * 0.3, z); m.castShadow = true; scene.add(m); boxes.push({ x0: x - s * 0.8, x1: x + s * 0.8, z0: z - s * 0.8, z1: z + s * 0.8, y0: 0, y1: terrainH(x, z) + s * 1.1 }); }
  // barrels
  for (const [x, z] of [[8, 14], [10, 15], [-12, 20], [36, -4], [34, 2]]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.1, 14), new THREE.MeshStandardMaterial({ color: 0xa83a2a, roughness: 0.5, metalness: 0.5 })); b.position.set(x, terrainH(x, z) + 0.55, z); add(b); }
  // ---- loot ----
  const lootG = (c: number) => { const g = new THREE.Group(), p = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.15, 16), new THREE.MeshStandardMaterial({ color: 0x1a2438, metalness: 0.7, roughness: 0.4 })); p.position.y = 0.08; g.add(p); const r = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.03, 6, 24), new THREE.MeshBasicMaterial({ color: c })); r.rotation.x = Math.PI / 2; r.position.y = 0.17; g.add(r); return g; };
  const addPick = (kind: Pick['kind'], x: number, z: number, w?: WId) => { const col = kind === 'weapon' ? 0xffb02e : kind === 'ammo' ? 0xffe23a : kind === 'health' ? 0x3aff7a : 0x4a9aff; const g = lootG(col); const it = new THREE.Group(); it.name = 'it';
    if (kind === 'weapon') { const wm2 = buildWeapon(w!); wm2.scale.setScalar(0.9); wm2.position.y = 0; it.add(wm2); it.position.y = 0.9; }
    else if (kind === 'ammo') { const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.3), new THREE.MeshStandardMaterial({ color: 0x5a4a2a, roughness: 0.7 })); const s = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.06, 0.32), new THREE.MeshBasicMaterial({ color: 0xffe23a })); s.position.y = 0.05; it.add(b, s); it.position.y = 0.7; }
    else if (kind === 'health') { const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.36, 0.34), new THREE.MeshStandardMaterial({ color: 0xf2f5fa })); const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.36), new THREE.MeshBasicMaterial({ color: 0xff3a4a })), c2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.34, 0.36), new THREE.MeshBasicMaterial({ color: 0xff3a4a })); it.add(b, c1, c2); it.position.y = 0.75; }
    else { const b = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.5, 0.2), new THREE.MeshStandardMaterial({ color: 0x2a5aa8, metalness: 0.5, roughness: 0.4, emissive: 0x0a2a6a })); it.add(b); it.position.y = 0.8; }
    g.add(it); g.position.set(x, terrainH(x, z), z); scene.add(g); picks.push({ kind, w, g, x, z, taken: 0 }); };
  W_ORDER.forEach((w, i) => { if (w !== 'pistol') addPick('weapon', -8 + i * 4.5, 12, w); });
  addPick('weapon', 0, -18, 'rifle'); addPick('weapon', 46, 10, 'shotgun'); addPick('weapon', hx + 3, hz + 3, 'sniper'); addPick('weapon', 54, 24, 'smg');
  for (const [x, z] of [[-3, 4], [3, 4], [30, 6], [-40, 14], [-10, -26], [10, -26], [50, 22], [58, 28]]) addPick('ammo', x, z);
  for (const [x, z] of [[-6, -2], [32, -8], [-52, 8], [56, 22], [0, -30]]) addPick('health', x, z);
  for (const [x, z] of [[6, -2], [35, 8], [-56, 16], [50, 26], [0, -34]]) addPick('armor', x, z);
  // ---- turrets ----
  for (const [x, z] of [[20, -26], [-26, -10], [70, 24]] as number[][]) addTarget('turret', x, z, 0);
  function addTarget(kind: Tgt['kind'], x: number, z: number, lane: number) {
    const g = new THREE.Group(), y = terrainH(x, z); g.position.set(x, y, z);
    const red = new THREE.MeshStandardMaterial({ color: 0xd8342a, roughness: 0.6 }), white = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.6 }), dk = new THREE.MeshStandardMaterial({ color: 0x2a3140, metalness: 0.5, roughness: 0.5 });
    let hp = 60, head = new THREE.Vector3(0, 1.62, 0), r = 0.38, hr = 0.2, pts = 10;
    if (kind === 'dummy') { const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.7, 6, 12), red); body.position.y = 1.0; const hd = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), white); hd.position.y = 1.62; const st = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.6, 6), dk); st.position.y = 0.3; const base = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.1, 14), dk); base.position.y = 0.05; [body, hd, st, base].forEach(m => { m.castShadow = true; g.add(m); }); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 6, 16), new THREE.MeshBasicMaterial({ color: 0xffffff })); ring.position.set(0, 1.05, 0.28); g.add(ring); }
    if (kind === 'pop' || kind === 'rail') { hp = 40; head.set(0, 1.45, 0); r = 0.45; hr = 0.16; const board = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.5, 0.08), white); board.position.y = 0.95; board.castShadow = true; g.add(board); for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.CircleGeometry(0.4 - i * 0.1, 20), i % 2 ? white : red); c.position.set(0, 1.0, 0.045 + i * 0.002); g.add(c); } const hc = new THREE.Mesh(new THREE.CircleGeometry(0.1, 14), new THREE.MeshBasicMaterial({ color: 0xffb02e })); hc.position.set(0, 1.45, 0.06); g.add(hc); const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 6), dk); post.position.y = 0.2; g.add(post); pts = kind === 'rail' ? 20 : 10; }
    if (kind === 'turret') { hp = 150; head.set(0, 1.5, 0); r = 0.6; hr = 0.25; pts = 40; const b = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.7, 0.9, 10), dk); b.position.y = 0.45; const h = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), new THREE.MeshStandardMaterial({ color: 0x4a5870, metalness: 0.7, roughness: 0.3 })); h.position.y = 1.25; const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.9, 8), dk); barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 1.25, 0.6); const eye = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff3a4a })); eye.position.set(0, 1.35, 0.38); [b, h, barrel, eye].forEach(m => { m.castShadow = true; g.add(m); }); g.userData.pivot = h; }
    scene.add(g); tg.push({ kind, g, hp, max: hp, head, r, hr, alive: true, respawn: 0, base: g.position.clone(), ph: Math.random() * 6, down: 0, pts, nextShot: 2 + Math.random() * 2, lane });
  }
  const zones = [{ n: 'Spawn Plaza', x: 0, z: 0, r: 16 }, { n: 'Firing Range', x: 0, z: -45, r: 26 }, { n: 'Warehouse Yard', x: 55, z: 10, r: 30 }, { n: 'Sniper Hill', x: -58, z: 12, r: 20 }];
  return { scene, boxes, tg, picks, sun, dyn, zones };
}
// ---------- gameplay ----------
interface Slot { id: WId | 'knife' | null; mag: number; res: number }
export function runTraining(): Promise<void> {
  return new Promise(resolve => {
    prepareTraining(); const W = built!, p = me!, scene = W.scene; W.tg.forEach(t => { t.alive = true; t.hp = t.max; t.g.visible = true; t.g.position.copy(t.base); t.down = 0; });
    W.picks.forEach(k => { k.taken = 0; k.g.visible = true; });
    const cam = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.08, 2500); const cs = () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }; addEventListener('resize', cs); scene.add(cam);
    const ch = new SpriteChar(p.loadout); ch.cam = cam; scene.add(ch.root);
    const st = { pos: new THREE.Vector3(0, terrainH(0, 6), 6), vel: new THREE.Vector3(), yaw: 0, pitch: 0.12, face: Math.PI, grounded: true, crouch: false, hp: 100, armor: 0, kills: 0, heads: 0, shots: 0, hits: 0, t: 0, xp: 0, aim: false, fire: false, sprint: false, slot: 2, recoilKick: 0, spread: 0, reloadT: 0, reloadN: 0, swapT: 0, fireCd: 0, step: 0, hurt: 0, dead: 0, loot: 0, visited: new Set<string>(), landT: 0, shootAnim: 0, paused: false, over: false };
    const slots: Slot[] = [{ id: null, mag: 0, res: 0 }, { id: null, mag: 0, res: 0 }, { id: 'pistol', mag: 12, res: 36 }, { id: 'knife', mag: 0, res: 0 }];
    const keys: Record<string, boolean> = {}; const touch = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || ('ontouchstart' in window && innerWidth < 1100);
    const hud = el(`<div class="scr" id="hud" style="pointer-events:none">
      <canvas id="mm" width="160" height="160" style="position:absolute;right:12px;top:12px;width:136px;height:136px;border-radius:50%;border:3px solid #22e4ff88;background:#07102acc"></canvas>
      <div id="cmp" class="hd" style="position:absolute;left:50%;top:10px;transform:translateX(-50%);font-size:15px;letter-spacing:.3em;color:#cfeaff;text-shadow:0 2px 6px #000">N</div>
      <div id="tc" style="position:absolute;left:50%;top:38px;transform:translateX(-50%);font-size:14px;letter-spacing:.14em;background:#0a1430cc;border:2px solid #ffffff2a;border-radius:16px;padding:5px 16px;white-space:nowrap"></div>
      <div id="zn" style="position:absolute;left:50%;top:78px;transform:translateX(-50%);font-size:12px;letter-spacing:.3em;color:#ffb02e;text-shadow:0 2px 6px #000"></div>
      <div id="xh" style="position:absolute;left:50%;top:50%;width:0;height:0"><i class="xl" style="left:-14px;top:-1px;width:9px;height:2px"></i><i class="xl" style="left:5px;top:-1px;width:9px;height:2px"></i><i class="xl" style="top:-14px;left:-1px;width:2px;height:9px"></i><i class="xl" style="top:5px;left:-1px;width:2px;height:9px"></i><i id="hm" style="position:absolute;left:-12px;top:-12px;width:24px;height:24px;opacity:0;border:2px solid #fff;transform:rotate(45deg)"></i></div>
      <div id="dn" class="hd" style="position:absolute;left:50%;top:44%;transform:translateX(-50%);font-size:26px;color:#fff;text-shadow:0 2px 0 #000;opacity:0"></div>
      <div id="sc" style="position:absolute;inset:0;display:none;background:radial-gradient(circle,#0000 0,#0000 24%,#000e 25%)"><div style="position:absolute;left:0;right:0;top:50%;height:1px;background:#000"></div><div style="position:absolute;top:0;bottom:0;left:50%;width:1px;background:#000"></div></div>
      <div id="pr" style="position:absolute;left:50%;top:62%;transform:translateX(-50%);font-size:14px;letter-spacing:.14em;background:#0a1430dd;border:2px solid #ffb02e;border-radius:12px;padding:7px 16px;display:none"></div>
      <div id="nf" style="position:absolute;left:12px;top:12px;font-size:13px;line-height:1.5"></div>
      <div style="position:absolute;left:14px;bottom:14px;width:min(40vw,300px)"><div style="font-size:12px;letter-spacing:.14em;margin-bottom:3px">HEALTH <b id="hpn">100</b></div><div class="hb"><i id="hpb" style="background:linear-gradient(90deg,#2aff7a,#9aff5a)"></i></div><div style="font-size:12px;letter-spacing:.14em;margin:6px 0 3px">ARMOR <b id="arn">0</b></div><div class="hb"><i id="arb" style="background:linear-gradient(90deg,#2a8aff,#22e4ff)"></i></div></div>
      <div id="wp" style="position:absolute;right:14px;bottom:14px;text-align:right"><div id="wn" class="hd" style="font-size:22px;color:#ffb02e"></div><div id="am" class="hd" style="font-size:48px;line-height:1;text-shadow:0 3px 0 #000"></div><div id="sl" style="display:flex;gap:6px;justify-content:flex-end;margin-top:6px"></div></div>
      <div id="dmg" style="position:absolute;inset:0;background:radial-gradient(circle,#0000 40%,#ff1a2acc 100%);opacity:0;transition:opacity .25s"></div>
      <div id="dead" class="hd" style="position:absolute;inset:0;display:none;align-items:center;justify-content:center;font-size:60px;color:#ff4a5a;background:#0008;text-shadow:0 4px 0 #000">Eliminated</div>
      <button id="pbtn" class="ibtn" style="position:absolute;left:50%;top:78px;margin-left:120px;pointer-events:auto;display:none">${ICON.set}</button>
      <div id="tcn" style="display:none"></div></div>`);
    app().appendChild(hud); const style = el(`<style>.xl{position:absolute;background:#fff;box-shadow:0 0 3px #000}.hb{height:12px;border-radius:7px;background:#0009;border:2px solid #ffffff44;overflow:hidden}.hb i{display:block;height:100%;width:100%;transition:width .15s}.sk{background:#0a1430cc;border:2px solid #ffffff33;border-radius:8px;padding:3px 9px;font-size:12px;min-width:34px;text-align:center}.sk.sel{border-color:#ffb02e;color:#ffb02e}
      .tb{position:absolute;pointer-events:auto;border-radius:50%;background:#0a143099;border:3px solid #ffffff55;display:flex;align-items:center;justify-content:center;font-family:Lilita;font-size:15px;color:#fff;touch-action:none}.tb:active{background:#22e4ff88}</style>`); document.head.appendChild(style);
    showScreen(hud); audio.playMusic('none');
    // pause overlay
    const pause = el(`<div class="modal"><div class="mbox panel"><h3 class="hd">Paused</h3><span class="lbl">MOUSE / CAMERA SENSITIVITY</span><input type="range" id="psm" min="0.3" max="2.5" step="0.1" value="${settings.mouse}"><span class="lbl">MOBILE CONTROL SENSITIVITY</span><input type="range" id="pst" min="0.3" max="2.5" step="0.1" value="${settings.touch}"><span class="lbl">MASTER VOLUME</span><input type="range" id="pvm" min="0" max="1" step="0.05" value="${settings.master}"><span class="lbl">EFFECTS</span><input type="range" id="pvs" min="0" max="1" step="0.05" value="${settings.sfx}"><div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end"><button class="btn gh" id="pEx">Exit to lobby</button><button class="btn am" id="pRe">Resume</button></div></div></div>`);
    hud.appendChild(pause); pause.style.pointerEvents = 'auto';
    ($('psm') as HTMLInputElement).oninput = e => { settings.mouse = +(e.target as HTMLInputElement).value; saveSettings(); }; ($('pst') as HTMLInputElement).oninput = e => { settings.touch = +(e.target as HTMLInputElement).value; saveSettings(); };
    ($('pvm') as HTMLInputElement).oninput = e => { settings.master = +(e.target as HTMLInputElement).value; audio.setVol('master', settings.master); saveSettings(); }; ($('pvs') as HTMLInputElement).oninput = e => { settings.sfx = +(e.target as HTMLInputElement).value; audio.setVol('sfx', settings.sfx); saveSettings(); };
    const setPause = (v: boolean) => { if (st.over) return; st.paused = v; pause.classList.toggle('on', v); if (v && document.pointerLockElement) document.exitPointerLock(); }; $('pRe').onclick = () => { setPause(false); lock(); }; $('pEx').onclick = () => finish();
    // input
    const kd = (e: KeyboardEvent) => { if (st.over) return; keys[e.code] = true; if (e.code === 'Escape') { setPause(!st.paused); return; } if (st.paused) return;
      if (e.code === 'KeyR') reload(); if (e.code === 'KeyE') interact(); if (e.code === 'Digit1') swap(0); if (e.code === 'Digit2') swap(1); if (e.code === 'Digit3') swap(2); if (e.code === 'Digit4') swap(3);
      if (e.code === 'Space') jump(); if (e.code === 'KeyC' || e.code === 'ControlLeft') st.crouch = !st.crouch; if (e.code === 'KeyM') { /* mute toggle */ audio.setVol('master', audio.vol.master > 0 ? 0 : settings.master); } };
    const ku = (e: KeyboardEvent) => { keys[e.code] = false; };
    const mm2 = (e: MouseEvent) => { if (st.paused || st.over) return; if (document.pointerLockElement === canvas) look(e.movementX * 0.0022 * settings.mouse, e.movementY * 0.0022 * settings.mouse); };
    const md = (e: MouseEvent) => { if (st.paused || st.over || touch) return; if (document.pointerLockElement !== canvas) { lock(); return; } if (e.button === 0) st.fire = true; if (e.button === 2) st.aim = true; };
    const mu = (e: MouseEvent) => { if (e.button === 0) st.fire = false; if (e.button === 2) st.aim = false; };
    const wh = (e: WheelEvent) => { if (st.paused || st.over) return; swap((st.slot + (e.deltaY > 0 ? 1 : 3)) % 4); };
    const ctx = (e: Event) => e.preventDefault(); const plc = () => { if (!document.pointerLockElement && !st.paused && !st.over && !touch) setPause(true); };
    addEventListener('keydown', kd); addEventListener('keyup', ku); addEventListener('mousemove', mm2); addEventListener('mousedown', md); addEventListener('mouseup', mu); addEventListener('wheel', wh); addEventListener('contextmenu', ctx); document.addEventListener('pointerlockchange', plc);
    function lock() { if (!touch) { try { (canvas.requestPointerLock() as any)?.catch?.(() => 0); } catch { /* ignore */ } } }
    function look(dx: number, dy: number) { st.yaw -= dx; st.pitch = Math.max(-0.9, Math.min(1.1, st.pitch + dy)); }
    // touch controls
    let joy = { x: 0, y: 0, id: -1, ox: 0, oy: 0 }, lookId = -1, lx = 0, ly = 0; const tcs: HTMLElement[] = [];
    if (touch) {
      const left = settings.layout === 'left';
      const mk = (txt: string, r: number, b: number, sz: number, down: () => void, up?: () => void) => { const e = el(`<div class="tb" style="${left ? 'left' : 'right'}:${r}px;bottom:${b}px;width:${sz}px;height:${sz}px">${txt}</div>`); e.addEventListener('pointerdown', ev => { ev.stopPropagation(); down(); }); if (up) { e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up); e.addEventListener('pointerleave', up); } hud.appendChild(e); tcs.push(e); return e; };
      mk('FIRE', 24, 70, 86, () => st.fire = true, () => st.fire = false); mk('JUMP', 120, 40, 62, () => jump()); mk('CROUCH', 120, 114, 58, () => st.crouch = !st.crouch); mk('RELOAD', 24, 170, 56, () => reload()); mk('USE', 90, 186, 50, () => interact()); mk('AIM', 30, 236, 52, () => st.aim = !st.aim); mk('SWAP', 150, 180, 52, () => swap(st.slot === 2 ? 0 : st.slot + 1 > 3 ? 0 : st.slot + 1)); $('pbtn').style.display = 'flex';
      $('pbtn').onclick = () => setPause(true);
      const jz = el(`<div style="position:absolute;left:${left ? 'auto' : '0'};right:${left ? '0' : 'auto'};bottom:0;width:46vw;height:56vh;pointer-events:auto;touch-action:none"></div>`); const jk = el(`<div style="position:absolute;width:110px;height:110px;border-radius:50%;border:3px solid #ffffff55;background:#ffffff14;display:none"><i style="position:absolute;left:35px;top:35px;width:40px;height:40px;border-radius:50%;background:#22e4ffcc"></i></div>`); hud.appendChild(jz); jz.appendChild(jk);
      jz.addEventListener('pointerdown', e => { joy.id = e.pointerId; const r = jz.getBoundingClientRect(); joy.ox = e.clientX; joy.oy = e.clientY; jk.style.display = 'block'; jk.style.left = (e.clientX - r.left - 55) + 'px'; jk.style.top = (e.clientY - r.top - 55) + 'px'; jz.setPointerCapture(e.pointerId); });
      jz.addEventListener('pointermove', e => { if (e.pointerId !== joy.id) return; let dx = (e.clientX - joy.ox) / 50, dy = (e.clientY - joy.oy) / 50; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; } joy.x = dx; joy.y = dy; (jk.firstElementChild as HTMLElement).style.transform = `translate(${dx * 30}px,${dy * 30}px)`; st.sprint = l > 1.25; });
      const je = (e: PointerEvent) => { if (e.pointerId === joy.id) { joy.id = -1; joy.x = joy.y = 0; jk.style.display = 'none'; st.sprint = false; } }; jz.addEventListener('pointerup', je); jz.addEventListener('pointercancel', je);
      const lz = el(`<div style="position:absolute;${left ? 'left' : 'right'}:0;top:0;width:55vw;height:70vh;pointer-events:auto;touch-action:none"></div>`); hud.insertBefore(lz, hud.firstChild);
      lz.addEventListener('pointerdown', e => { lookId = e.pointerId; lx = e.clientX; ly = e.clientY; lz.setPointerCapture(e.pointerId); }); lz.addEventListener('pointermove', e => { if (e.pointerId === lookId) { look((e.clientX - lx) * 0.0055 * settings.touch, (e.clientY - ly) * 0.0055 * settings.touch); lx = e.clientX; ly = e.clientY; } }); lz.addEventListener('pointerup', () => lookId = -1);
    } else { const hintE = el('<div style="position:absolute;left:50%;bottom:12px;transform:translateX(-50%);font-size:11px;letter-spacing:.12em;color:#9fb4d4;text-shadow:0 1px 4px #000;white-space:nowrap">WASD MOVE  -  SHIFT SPRINT  -  C CROUCH  -  SPACE JUMP  -  LMB FIRE  -  RMB AIM  -  R RELOAD  -  E USE  -  1-4 WEAPONS  -  ESC PAUSE</div>'); hud.appendChild(hintE); }
    // ---- helpers ----
    const cur = () => slots[st.slot];
    function weaponDef(): WDef | null { const c = cur(); return c.id && c.id !== 'knife' ? WEAPONS[c.id] : null; }
    function rebuildWeapon() { const c = cur(); ch.setWeapon(c.id === 'knife' ? knifeModel() : c.id ? buildWeapon(c.id) : null); }
    function knifeModel() { const g = new THREE.Group(), b = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.26), new THREE.MeshStandardMaterial({ color: 0xcfd6e2, metalness: 0.9, roughness: 0.2 })); b.position.z = -0.2; const h = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.12), new THREE.MeshStandardMaterial({ color: 0x1a1e28 })); g.add(b, h); return g; }
    function swap(i: number) { if (i === st.slot || !slots[i].id) { if (!slots[i].id) notify('Slot ' + (i + 1) + ' is empty'); return; } st.slot = i; st.reloadT = 0; st.swapT = 0.35; rebuildWeapon(); audio.reload(0); updateHUD(); }
    function notify(t: string) { const n = $('nf'); const d = document.createElement('div'); d.textContent = t; d.style.cssText = 'background:#0a1430cc;border-left:4px solid #22e4ff;padding:4px 10px;margin-bottom:4px;border-radius:6px'; n.appendChild(d); setTimeout(() => d.remove(), 3500); while (n.children.length > 5) n.firstChild!.remove(); }
    function reload() { const c = cur(), d = weaponDef(); if (!d || st.reloadT > 0 || c.mag >= d.mag || c.res <= 0) return; st.reloadT = d.reload; st.reloadN = 0; audio.reload(0); }
    function jump() { if (st.grounded && !st.dead) { st.vel.y = 6.4; st.grounded = false; audio.jump(); } }
    function interact() { const k = nearPick(); if (!k) return; take(k); }
    function nearPick(): Pick | null { let best: Pick | null = null, bd = 2.6; for (const k of W.picks) { if (k.taken > 0) continue; const d = Math.hypot(k.x - st.pos.x, k.z - st.pos.z); if (d < bd) { bd = d; best = k; } } return best; }
    function take(k: Pick) {
      if (k.kind === 'weapon') { const id = k.w!, d = WEAPONS[id]; let slot = slots.findIndex((s, i) => i < 2 && s.id === id); if (slot >= 0) { slots[slot].res += d.mag * 2; notify('Ammo: ' + d.name); } else { slot = slots[0].id ? (slots[1].id ? (st.slot < 2 ? st.slot : 0) : 1) : 0; slots[slot] = { id, mag: d.mag, res: d.mag * 2 }; st.slot = slot; rebuildWeapon(); notify('Picked up ' + d.name); } }
      else if (k.kind === 'ammo') { slots.forEach(s => { if (s.id && s.id !== 'knife') s.res += WEAPONS[s.id].mag; }); notify('Ammo restocked'); }
      else if (k.kind === 'health') { if (st.hp >= 100) { notify('Health is full'); return; } st.hp = Math.min(100, st.hp + 50); notify('+50 health'); }
      else { if (st.armor >= 100) { notify('Armor is full'); return; } st.armor = Math.min(100, st.armor + 50); notify('+50 armor'); }
      k.taken = 18; k.g.visible = false; audio.pickup(); st.loot++; store.missionProgress('loot3'); updateHUD();
    }
    function hurt(n: number) { if (st.dead || st.over) return; const a = Math.min(st.armor, n * 0.6); st.armor -= a; st.hp -= n - a; st.hurt = 0.5; $('dmg').style.opacity = '1'; setTimeout(() => $('dmg').style.opacity = '0', 160); if (st.hp <= 0) { st.hp = 0; st.dead = 3; $('dead').style.display = 'flex'; st.fire = false; } updateHUD(); }
    // ---- hit scanning ----
    const ray = new THREE.Raycaster(), tmpV = new THREE.Vector3();
    function rayBox(o: THREE.Vector3, d: THREE.Vector3, b: Box, max: number): number { let t0 = 0, t1 = max; const O = [o.x, o.y, o.z], D = [d.x, d.y, d.z], mn = [b.x0, b.y0, b.z0], mx = [b.x1, b.y1, b.z1]; for (let i = 0; i < 3; i++) { if (Math.abs(D[i]) < 1e-8) { if (O[i] < mn[i] || O[i] > mx[i]) return Infinity; } else { let a = (mn[i] - O[i]) / D[i], c = (mx[i] - O[i]) / D[i]; if (a > c) { const x = a; a = c; c = x; } t0 = Math.max(t0, a); t1 = Math.min(t1, c); if (t0 > t1) return Infinity; } } return t0; }
    function raySphere(o: THREE.Vector3, d: THREE.Vector3, c: THREE.Vector3, r: number): number { const oc = tmpV.copy(o).sub(c), b = oc.dot(d), cc = oc.dot(oc) - r * r, disc = b * b - cc; if (disc < 0) return Infinity; const t = -b - Math.sqrt(disc); return t > 0 ? t : Infinity; }
    function castRay(o: THREE.Vector3, d: THREE.Vector3, max: number, ignoreTg = false) {
      let bestT = max, kind: 'none' | 'world' | 'tgt' = 'none', tgt: Tgt | null = null, head = false;
      for (const b of W.boxes) { const t = rayBox(o, d, b, bestT); if (t < bestT) { bestT = t; kind = 'world'; } }
      for (let s = 0.5; s < bestT; s += 0.5) { const x = o.x + d.x * s, y = o.y + d.y * s, z = o.z + d.z * s; if (y < terrainH(x, z)) { bestT = s; kind = 'world'; break; } }
      if (!ignoreTg) for (const t of W.tg) { if (!t.alive || t.down > 0) continue; const wp = t.g.position; const hc = new THREE.Vector3(wp.x, wp.y + t.head.y, wp.z), bc = new THREE.Vector3(wp.x, wp.y + (t.kind === 'turret' ? 1.0 : t.kind === 'dummy' ? 0.95 : 0.95), wp.z);
        const th = raySphere(o, d, hc, t.hr); if (th < bestT) { bestT = th; kind = 'tgt'; tgt = t; head = true; continue; }
        // body: vertical capsule approx by 3 spheres
        for (let k = 0; k < 4; k++) { const c = new THREE.Vector3(bc.x, wp.y + 0.45 + k * 0.38, bc.z); const tb = raySphere(o, d, c, t.r); if (tb < bestT) { bestT = tb; kind = 'tgt'; tgt = t; head = false; } } }
      return { t: bestT, kind, tgt, head };
    }
    const tracers: { m: THREE.Mesh; l: number }[] = [], sparks: { m: THREE.Mesh; v: THREE.Vector3; l: number }[] = [], pops: { e: HTMLElement; l: number }[] = [];
    const trMat = new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.9 }), spG = new THREE.BoxGeometry(0.04, 0.04, 0.04), spM = new THREE.MeshBasicMaterial({ color: 0xffd070 });
    function tracer(a: THREE.Vector3, b: THREE.Vector3, col = 0xffe9a8, w = 0.012) { const d = b.clone().sub(a), l = d.length(); const m = new THREE.Mesh(new THREE.CylinderGeometry(w, w, l, 5), col === 0xffe9a8 ? trMat : new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9 })); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); scene.add(m); tracers.push({ m, l: 0.07 }); }
    function burst(p0: THREE.Vector3, n: number, col = 0xffd070) { for (let i = 0; i < n; i++) { const m = new THREE.Mesh(spG, col === 0xffd070 ? spM : new THREE.MeshBasicMaterial({ color: col })); m.position.copy(p0); scene.add(m); sparks.push({ m, v: new THREE.Vector3((Math.random() - 0.5) * 4, Math.random() * 3, (Math.random() - 0.5) * 4), l: 0.4 }); } }
    const flash = new THREE.PointLight(0xffc870, 0, 12); scene.add(flash); let flashT = 0;
    function muzzlePos(out: THREE.Vector3) { const m = ch.weapon?.getObjectByName('muzzle'); if (m) m.getWorldPosition(out); else out.copy(st.pos).add(new THREE.Vector3(0, 1.4, 0)); return out; }
    function damageTarget(t: Tgt, dmg: number, head: boolean) {
      const d = head ? dmg * 2 : dmg; t.hp -= d; st.hits++; showHit(head, d, t.hp <= 0); audio.hit(head);
      if (t.kind !== 'turret') { t.g.rotation.x = -0.15; setTimeout(() => t.g.rotation.x = 0, 90); }
      if (t.hp <= 0) { t.alive = false; t.respawn = t.kind === 'turret' ? 14 : 8; st.kills++; if (head) st.heads++; st.xp += t.pts + (head ? 5 : 0); store.missionProgress('kills10'); if (head) store.missionProgress('head3'); notify((head ? 'Headshot! ' : 'Target down. ') + '+' + (t.pts + (head ? 5 : 0)) + ' XP'); burst(t.g.position.clone().add(new THREE.Vector3(0, 1, 0)), 14, t.kind === 'turret' ? 0xff6a2a : 0xffffff); if (t.kind === 'turret') audio.explode(); t.down = 1; updateHUD(); }
    }
    function showHit(head: boolean, d: number, kill: boolean) { const h = $('hm'); h.style.opacity = '1'; h.style.borderColor = kill ? '#ff4a5a' : head ? '#ffb02e' : '#fff'; setTimeout(() => h.style.opacity = '0', 110); const n = $('dn'); n.textContent = String(Math.round(d)); n.style.color = head ? '#ffb02e' : '#fff'; n.style.opacity = '1'; n.style.transform = 'translate(-50%,0)'; setTimeout(() => { n.style.opacity = '0'; }, 380); }
    const camPos = new THREE.Vector3(), camDir = new THREE.Vector3(), mz = new THREE.Vector3();
    function fire(dt: number) {
      const c = cur(), d = weaponDef(); if (st.fireCd > 0 || st.reloadT > 0 || st.swapT > 0 || st.dead) return;
      if (c.id === 'knife') { st.fireCd = 0.55; ch.shoot(); st.shootAnim = 0.3; audio.jump(); camDir.set(-Math.sin(st.yaw), 0, -Math.cos(st.yaw)); for (const t of W.tg) { if (!t.alive || t.down > 0) continue; const dx = t.g.position.x - st.pos.x, dz = t.g.position.z - st.pos.z; if (Math.hypot(dx, dz) < 2.2 && (dx * camDir.x + dz * camDir.z) > 0.5) { damageTarget(t, 40, false); break; } } return; }
      if (!d) return; if (c.mag <= 0) { audio.empty(); st.fireCd = 0.25; if (c.res > 0) reload(); return; }
      c.mag--; st.fireCd = 1 / d.rate; st.shots++; st.shootAnim = 0.25; ch.shoot(); audio.shot(d.sound); flashT = 0.05; st.recoilKick += d.recoil * 0.006 * (st.aim ? 0.6 : 1); st.spread = Math.min(0.06, st.spread + d.spread * 0.4);
      const spread = d.spread * (st.aim ? 0.45 : 1) * (st.crouch ? 0.7 : 1) * (1 + Math.min(1, Math.hypot(st.vel.x, st.vel.z) / 6) * 1.2) + st.spread * 0.4;
      cam.getWorldPosition(camPos); const base = new THREE.Vector3(); cam.getWorldDirection(base); muzzlePos(mz);
      for (let i = 0; i < d.pellets; i++) { const dir = base.clone(); dir.x += (Math.random() - 0.5) * 2 * spread; dir.y += (Math.random() - 0.5) * 2 * spread; dir.z += (Math.random() - 0.5) * 2 * spread; dir.normalize(); const r = castRay(camPos.clone().addScaledVector(dir, 0.6), dir, d.range); const hit = camPos.clone().addScaledVector(dir, r.t + 0.6);
        tracer(mz, hit); if (r.kind === 'tgt' && r.tgt) { damageTarget(r.tgt, d.dmg * Math.max(0.4, 1 - r.t / d.range * 0.5), r.head); burst(hit, 4, 0xff7a5a); } else if (r.kind === 'world') burst(hit, 5); }
      if (c.mag === 0 && c.res > 0) setTimeout(() => reload(), 250); updateHUD();
    }
    // ---- movement / collision ----
    function ground(x: number, z: number, y: number, r: number): number { let h = terrainH(x, z); for (const b of W.boxes) { if (b.y1 > 50) continue; if (x > b.x0 - r * 0.5 && x < b.x1 + r * 0.5 && z > b.z0 - r * 0.5 && z < b.z1 + r * 0.5 && y >= b.y1 - 0.5) h = Math.max(h, b.y1); } return h; }
    function collide(pos: THREE.Vector3, r: number) { for (let it = 0; it < 2; it++) for (const b of W.boxes) { if (pos.y >= b.y1 - 0.46 || pos.y + 1.7 <= b.y0) continue; const cx = Math.max(b.x0, Math.min(pos.x, b.x1)), cz = Math.max(b.z0, Math.min(pos.z, b.z1)), dx = pos.x - cx, dz = pos.z - cz, d2 = dx * dx + dz * dz; if (d2 < r * r) { if (d2 > 1e-8) { const d = Math.sqrt(d2), k = (r - d) / d; pos.x += dx * k; pos.z += dz * k; } else { const m1 = pos.x - b.x0, m2 = b.x1 - pos.x, m3 = pos.z - b.z0, m4 = b.z1 - pos.z, mn = Math.min(m1, m2, m3, m4); if (mn === m1) pos.x = b.x0 - r; else if (mn === m2) pos.x = b.x1 + r; else if (mn === m3) pos.z = b.z0 - r; else pos.z = b.z1 + r; } } } pos.x = Math.max(-HALF + 1, Math.min(HALF - 1, pos.x)); pos.z = Math.max(-HALF + 1, Math.min(HALF - 1, pos.z)); }
    let moving = false, speedNow = 0, lastStepT = 0; const wishV = new THREE.Vector3();
    function updatePlayer(dt: number) {
      if (st.dead > 0) { st.dead -= dt; if (st.dead <= 0) { st.hp = 100; st.armor = 0; st.pos.set(0, terrainH(0, 6), 6); st.vel.set(0, 0, 0); $('dead').style.display = 'none'; updateHUD(); } return; }
      let fx = 0, fz = 0; if (keys.KeyW || keys.ArrowUp) fz += 1; if (keys.KeyS || keys.ArrowDown) fz -= 1; if (keys.KeyD || keys.ArrowRight) fx += 1; if (keys.KeyA || keys.ArrowLeft) fx -= 1; if (joy.id >= 0) { fx += joy.x; fz -= joy.y; }
      const l = Math.hypot(fx, fz); if (l > 1) { fx /= l; fz /= l; } const sprint = (keys.ShiftLeft || keys.ShiftRight || st.sprint) && fz > 0.3 && !st.aim && !st.crouch && st.reloadT <= 0;
      const spd = st.crouch ? 2.3 : sprint ? 8.2 : st.aim ? 3 : 5.4; const sinY = Math.sin(st.yaw), cosY = Math.cos(st.yaw);
      wishV.set((-sinY * fz + cosY * fx) * spd, 0, (-cosY * fz - sinY * fx) * spd);
      const acc = st.grounded ? 14 : 4; st.vel.x += (wishV.x - st.vel.x) * Math.min(1, acc * dt); st.vel.z += (wishV.z - st.vel.z) * Math.min(1, acc * dt);
      st.vel.y -= 18 * dt; st.pos.x += st.vel.x * dt; st.pos.z += st.vel.z * dt; st.pos.y += st.vel.y * dt; collide(st.pos, 0.42);
      const g = ground(st.pos.x, st.pos.z, st.pos.y + 0.46, 0.42); const was = st.grounded;
      if (st.pos.y <= g + 0.001 && st.vel.y <= 0) { if (!was && st.vel.y < -4) { audio.land(); st.landT = 0.25; } st.pos.y = g; st.vel.y = 0; st.grounded = true; } else if (st.pos.y > g + 0.15) st.grounded = false; else if (st.grounded && st.vel.y <= 0) st.pos.y += (g - st.pos.y) * Math.min(1, 14 * dt);
      moving = l > 0.1; speedNow = Math.hypot(st.vel.x, st.vel.z);
      if (moving && st.grounded) { st.step += speedNow * dt; if (st.step > (sprint ? 2.2 : 1.8)) { st.step = 0; audio.step(speedNow); } }
      // face direction
      const tgtFace = (st.aim || st.fire || st.shootAnim > 0 || !moving) ? st.yaw + Math.PI : Math.atan2(st.vel.x, st.vel.z); if (moving || st.aim || st.fire) { let df = tgtFace - st.face; df = Math.atan2(Math.sin(df), Math.cos(df)); st.face += df * Math.min(1, 12 * dt); }
      // regen
      st.t += dt; ch.aiming = st.aim || st.fire; (ch as any)._sp = sprint; st.sprint = !!sprint && (keys.ShiftLeft || keys.ShiftRight || st.sprint);
    }
    function updateCamera(dt: number) {
      const d = weaponDef(), zoom = st.aim && d ? d.zoom : 1; cam.fov += ((62 / zoom) - cam.fov) * Math.min(1, dt * 12); cam.updateProjectionMatrix();
      const eye = st.pos.clone(); eye.y += st.crouch ? 1.15 : 1.58; const back = st.aim ? (d && d.id === 'sniper' ? 0.6 : 1.9) : 3.4, side = st.aim ? 0.45 : 0.6, up = 0.1;
      const cosP = Math.cos(st.pitch), dirX = Math.sin(st.yaw) * cosP, dirZ = Math.cos(st.yaw) * cosP, dirY = Math.sin(st.pitch);
      const rx = Math.cos(st.yaw), rz = -Math.sin(st.yaw); let want = new THREE.Vector3(eye.x + dirX * back + rx * side, eye.y + dirY * back + up, eye.z + dirZ * back + rz * side);
      // camera collision: march from eye to want
      const dirv = want.clone().sub(eye), len = dirv.length(); dirv.normalize(); let tmax = len; for (const b of W.boxes) { const t = rayBox(eye, dirv, b, len); if (t < tmax) tmax = Math.max(0.4, t - 0.25); } want = eye.clone().addScaledVector(dirv, tmax); const gh = terrainH(want.x, want.z) + 0.3; if (want.y < gh) want.y = gh;
      cam.position.lerp(want, Math.min(1, dt * 20)); const look = new THREE.Vector3(eye.x - dirX * 20 + rx * side, eye.y - dirY * 20, eye.z - dirZ * 20 + rz * side); cam.lookAt(look);
      ($('sc') as HTMLElement).style.display = st.aim && d && d.id === 'sniper' ? 'block' : 'none'; $('xh').style.opacity = (st.aim && d && d.id === 'sniper') ? '0' : '1';
      const sp = 6 + st.spread * 220 + Math.min(10, speedNow * 1.2); document.querySelectorAll('.xl').forEach((e, i) => { const s = (e as HTMLElement).style; if (i === 0) s.left = -(sp + 8) + 'px'; if (i === 1) s.left = sp - 1 + 'px'; if (i === 2) s.top = -(sp + 8) + 'px'; if (i === 3) s.top = sp - 1 + 'px'; });
    }
    function updateTargets(dt: number) {
      for (const t of W.tg) {
        if (!t.alive) { if (t.down > 0) { t.down -= dt * 2; t.g.rotation.x = -Math.min(1.5, (1 - t.down) * 1.5 * 2); if (t.down <= 0) { t.g.visible = false; } } t.respawn -= dt; if (t.respawn <= 0) { t.alive = true; t.hp = t.max; t.g.visible = true; t.g.rotation.x = 0; t.g.position.copy(t.base); t.down = 0; } continue; }
        t.ph += dt;
        if (t.kind === 'rail') { t.g.position.x = t.base.x + Math.sin(t.ph * 0.9) * 8; }
        if (t.kind === 'pop') { const up = Math.sin(t.ph * 0.5 + t.base.x) > -0.3; t.g.position.y = t.base.y + (up ? 0 : -1.6); if (!up) { t.g.visible = true; } }
        if (t.kind === 'turret') { const dx = st.pos.x - t.g.position.x, dz = st.pos.z - t.g.position.z, dist = Math.hypot(dx, dz); const pv = t.g.userData.pivot as THREE.Object3D; if (dist < 38 && !st.dead) { t.g.rotation.y = Math.atan2(dx, dz); t.nextShot -= dt; if (t.nextShot <= 0) { t.nextShot = 1.6; const o = new THREE.Vector3(t.g.position.x, t.g.position.y + 1.3, t.g.position.z), tp = new THREE.Vector3(st.pos.x, st.pos.y + 1.1, st.pos.z), dv = tp.clone().sub(o), L = dv.length(); dv.normalize(); const rr = castRay(o, dv, L, true); if (rr.kind === 'none') { tracer(o, tp.clone().add(new THREE.Vector3((Math.random() - 0.5) * 1.5, (Math.random() - 0.5), (Math.random() - 0.5) * 1.5)), 0xff3a4a, 0.02); audio.shot('smg'); if (Math.random() < 0.55) hurt(6); } } } void pv; }
      }
    }
    function updateEffects(dt: number) {
      for (let i = tracers.length - 1; i >= 0; i--) { const t = tracers[i]; t.l -= dt; if (t.l <= 0) { scene.remove(t.m); t.m.geometry.dispose(); tracers.splice(i, 1); } }
      for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.l -= dt; s.v.y -= 12 * dt; s.m.position.addScaledVector(s.v, dt); if (s.l <= 0) { scene.remove(s.m); sparks.splice(i, 1); } }
      flashT -= dt; flash.intensity = flashT > 0 ? 60 : 0; if (flashT > 0) { muzzlePos(mz); flash.position.copy(mz); }
      for (const k of W.picks) { if (k.taken > 0) { k.taken -= dt; if (k.taken <= 0) k.g.visible = true; } else { const it = k.g.getObjectByName('it'); if (it) it.rotation.y += dt * 1.6; } }
    }
    const mmC = $<HTMLCanvasElement>('mm'), mx = mmC.getContext('2d')!;
    function minimap() {
      mx.clearRect(0, 0, 160, 160); mx.save(); mx.translate(80, 80); mx.rotate(st.yaw); const sc = 80 / 55; mx.fillStyle = '#16284a'; mx.fillRect(-80, -80, 160, 160);
      mx.strokeStyle = '#ffffff22'; mx.lineWidth = 1; mx.strokeRect((-HALF - st.pos.x) * sc, (-HALF - st.pos.z) * sc, HALF * 2 * sc, HALF * 2 * sc);
      mx.fillStyle = '#3a4a3a'; for (const b of W.boxes) { if (b.y1 > 50) continue; mx.fillRect((b.x0 - st.pos.x) * sc, (b.z0 - st.pos.z) * sc, Math.max(2, (b.x1 - b.x0) * sc), Math.max(2, (b.z1 - b.z0) * sc)); }
      for (const t of W.tg) if (t.alive) { mx.fillStyle = t.kind === 'turret' ? '#ff9a2a' : '#ff4a5a'; mx.beginPath(); mx.arc((t.g.position.x - st.pos.x) * sc, (t.g.position.z - st.pos.z) * sc, 2.5, 0, 6.3); mx.fill(); }
      for (const k of W.picks) if (k.taken <= 0) { mx.fillStyle = k.kind === 'health' ? '#3aff7a' : k.kind === 'armor' ? '#4a9aff' : '#ffe23a'; mx.fillRect((k.x - st.pos.x) * sc - 2, (k.z - st.pos.z) * sc - 2, 4, 4); }
      mx.restore(); mx.fillStyle = '#fff'; mx.beginPath(); mx.moveTo(80, 72); mx.lineTo(86, 88); mx.lineTo(80, 84); mx.lineTo(74, 88); mx.closePath(); mx.fill();
    }
    function updateHUD() {
      $('hpn').textContent = String(Math.round(st.hp)); $('hpb').style.width = st.hp + '%'; $('arn').textContent = String(Math.round(st.armor)); $('arb').style.width = st.armor + '%';
      const c = cur(), d = weaponDef(); $('wn').textContent = c.id === 'knife' ? 'Combat Knife' : d ? d.name : ''; $('am').textContent = d ? c.mag + ' / ' + c.res : '-';
      $('sl').innerHTML = slots.map((s, i) => `<div class="sk ${i === st.slot ? 'sel' : ''}">${i + 1} ${s.id ? (s.id === 'knife' ? 'KNIFE' : WEAPONS[s.id].name.split(' ')[0].toUpperCase()) : '-'}</div>`).join('');
      const left = W.tg.filter(t => t.alive && t.kind !== 'turret').length; $('tc').innerHTML = `TARGETS DESTROYED <b style="color:#ffb02e">${st.kills}</b> &nbsp;|&nbsp; TARGETS REMAINING <b style="color:#22e4ff">${left}</b>`;
    }
    function compass() { const deg = ((-st.yaw * 180 / Math.PI) % 360 + 360) % 360; const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']; const cur2 = dirs[Math.round(deg / 45) % 8]; $('cmp').textContent = cur2 + ' ' + Math.round(deg) + '\u00b0'; }
    // ---- finish ----
    function finish() {
      if (st.over) return; st.over = true; running = false; setPause(false); st.over = true; document.exitPointerLock?.();
      const acc = st.shots ? Math.round(st.hits / st.shots * 100) : 0, xp = st.xp + 10, credits = 20 + st.kills * 5; const ups = store.addXP(xp); p.credits += credits; p.kills += st.kills; p.headshots += st.heads; p.shots += st.shots; p.hits += st.hits; p.matches++; p.history.push({ t: Date.now(), mode: 'Training', kills: st.kills, place: 0, xp, time: Math.round(st.t) }); store.save();
      const r = el(`<div class="modal on" style="z-index:50"><div class="mbox panel"><h3 class="hd" style="color:#22e4ff">Session results</h3>
        <div class="row"><div>Mode</div><div>Training</div></div><div class="row"><div>Survival time</div><div>${Math.floor(st.t / 60)}:${String(Math.floor(st.t % 60)).padStart(2, '0')}</div></div><div class="row"><div>Targets destroyed</div><div>${st.kills}</div></div><div class="row"><div>Headshots</div><div>${st.heads}</div></div><div class="row"><div>Shots fired / accuracy</div><div>${st.shots} / ${acc}%</div></div><div class="row"><div>Items collected</div><div>${st.loot}</div></div>
        <div class="row"><div>XP earned</div><div style="color:#ffb02e">+${xp}${ups ? ' (LEVEL UP x' + ups + ')' : ''}</div></div><div class="row"><div>Credits earned</div><div style="color:#ffb02e">+${credits}</div></div><div class="row"><div>Placement</div><div>Not ranked in Training</div></div>
        <div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap"><button class="btn gh" id="rSt">View statistics</button><button class="btn" id="rAg">Play again</button><button class="btn am" id="rLb">Return to lobby</button></div></div></div>`); hud.appendChild(r); r.style.pointerEvents = 'auto'; audio.confirm();
      const cleanup = () => { removeEventListener('keydown', kd); removeEventListener('keyup', ku); removeEventListener('mousemove', mm2); removeEventListener('mousedown', md); removeEventListener('mouseup', mu); removeEventListener('wheel', wh); removeEventListener('contextmenu', ctx); removeEventListener('resize', cs); document.removeEventListener('pointerlockchange', plc); style.remove(); scene.remove(ch.root, cam, flash); tracers.forEach(t => scene.remove(t.m)); sparks.forEach(s => scene.remove(s.m)); };
      $('rLb').onclick = async () => { cleanup(); await hideScreen(hud, 400); hud.remove(); resolve(); };
      $('rAg').onclick = async () => { cleanup(); await hideScreen(hud, 300); hud.remove(); await runTraining(); resolve(); };
      $('rSt').onclick = () => { toast('Lifetime: ' + p.kills + ' targets, ' + p.headshots + ' headshots, ' + (p.shots ? Math.round(p.hits / p.shots * 100) : 0) + '% accuracy'); };
    }
    // ---- loop ----
    let running = true; const clock = new THREE.Clock(); let lastZone = ''; slots[2].id = 'pistol'; st.slot = 2; rebuildWeapon(); updateHUD(); toast(touch ? 'Left stick moves, right side looks' : 'Click the screen to capture the mouse'); notify('Training range: shoot targets, pick up loot');
    (window as any).__fs = { st, slots, W, hurt, finish, cam, ch, castRay, take, swap };
    function frame() {
      if (!running) return; requestAnimationFrame(frame); const dt = Math.min(0.05, clock.getDelta());
      if (!st.paused) {
        st.fireCd = Math.max(0, st.fireCd - dt); st.swapT = Math.max(0, st.swapT - dt); st.shootAnim = Math.max(0, st.shootAnim - dt); st.landT = Math.max(0, st.landT - dt); st.spread = Math.max(0, st.spread - dt * 0.08); st.recoilKick *= Math.pow(0.001, dt);
        if (st.recoilKick > 0.0005) { st.pitch += st.recoilKick * dt * 18; } if (st.reloadT > 0) { const d = weaponDef(); st.reloadT -= dt; if (d && st.reloadN === 0 && st.reloadT < d.reload * 0.5) { st.reloadN = 1; audio.reload(1); } if (st.reloadT <= 0) { const c = cur(); if (d) { const need = d.mag - c.mag, take2 = Math.min(need, c.res); c.mag += take2; c.res -= take2; } updateHUD(); } }
        updatePlayer(dt); const d0 = weaponDef(); if (st.fire && (d0 ? (d0.auto || st.fireCd <= 0) : cur().id === 'knife')) fire(dt); else if (!st.fire && d0 && !d0.auto) { /* semi: handled by fireCd */ }
        updateTargets(dt); updateEffects(dt);
        // anim state
        let a: Anim = 'idle'; const sprint = (ch as any)._sp; if (!st.grounded) a = 'jump'; else if (st.landT > 0) a = 'land'; else if (st.reloadT > 0) a = 'reload'; else if (st.shootAnim > 0) a = 'shoot'; else if (st.crouch) a = moving ? 'crouchwalk' : 'crouch'; else if (moving) a = sprint ? 'sprint' : speedNow > 4.8 ? 'run' : 'walk'; if (st.dead > 0) a = 'victory';
        ch.root.position.copy(st.pos); ch.root.rotation.y = st.face; ch.update(dt, a, a === 'walk' || a === 'run' || a === 'sprint' ? Math.max(0.6, speedNow / 5.4) : 1);
        // pickups prompt
        const np = nearPick(); const pr = $('pr'); if (np) { pr.style.display = 'block'; pr.textContent = (touch ? 'USE' : 'E') + ' - ' + (np.kind === 'weapon' ? 'Pick up ' + WEAPONS[np.w!].name : np.kind === 'ammo' ? 'Take ammo' : np.kind === 'health' ? 'Use medkit' : 'Equip armor plate'); } else pr.style.display = 'none';
        for (const z of W.zones) { if (Math.hypot(st.pos.x - z.x, st.pos.z - z.z) < z.r) { if (lastZone !== z.n) { lastZone = z.n; $('zn').textContent = z.n.toUpperCase(); if (!st.visited.has(z.n)) { st.visited.add(z.n); store.missionProgress('explore2'); notify('Discovered: ' + z.n); } } } }
        if (st.hurt > 0) st.hurt -= dt; W.sun.position.set(st.pos.x - 60, 70, st.pos.z + 40); W.sun.target.position.copy(st.pos); W.sun.target.updateMatrixWorld();
        updateCamera(dt); minimap(); compass();
      }
      renderer.render(scene, cam);
    }
    frame();
  });
}
