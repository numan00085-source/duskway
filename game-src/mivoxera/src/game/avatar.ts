import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { AvatarCfg, SKINS, HAIRS, CLOTHES } from '../core/catalog';
export type AState = 'idle' | 'walk' | 'run' | 'jump' | 'fall' | 'land' | 'wave' | 'dance' | 'sit';
const gcache = new Map<string, THREE.BufferGeometry>(), mcache = new Map<string, THREE.Material>();
function rb(w: number, h: number, d: number, r = 0.07) { const k = [w, h, d, r].join(); let g = gcache.get(k); if (!g) { g = new RoundedBoxGeometry(w, h, d, 3, r); gcache.set(k, g); } return g; }
function M(c: number, rough = 0.62, metal = 0, em = 0) { const k = [c, rough, metal, em].join(); let m = mcache.get(k); if (!m) { m = new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: metal, emissive: em ? c : 0x000000, emissiveIntensity: em }); mcache.set(k, m); } return m; }
function mesh(g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, p?: THREE.Object3D) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; if (p) p.add(o); return o; }
const faceCache = new Map<number, THREE.Texture>();
function faceTex(f: number) {
  let t = faceCache.get(f); if (t) return t;
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d')!; g.lineCap = 'round'; g.lineJoin = 'round'; g.fillStyle = g.strokeStyle = '#1b1530'; g.lineWidth = 12;
  const eye = (x: number, y: number, r = 15) => { g.beginPath(); g.ellipse(x, y, r * 0.8, r * 1.15, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 4, y - 7, 5, 0, 7); g.fill(); g.fillStyle = '#1b1530'; };
  if (f === 0) { eye(82, 100); eye(174, 100); g.beginPath(); g.arc(128, 142, 34, 0.2, Math.PI - 0.2); g.stroke(); }
  else if (f === 1) { for (const x of [82, 174]) { g.beginPath(); g.arc(x, 112, 22, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } g.beginPath(); g.moveTo(88, 148); g.quadraticCurveTo(128, 208, 168, 148); g.closePath(); g.fill(); }
  else if (f === 2) { g.fillStyle = '#10142a'; g.beginPath(); g.roundRect(44, 78, 168, 50, 18); g.fill(); g.fillStyle = '#5fe8ff'; g.fillRect(56, 88, 62, 8); g.fillRect(140, 88, 62, 8); g.strokeStyle = '#1b1530'; g.beginPath(); g.moveTo(98, 164); g.lineTo(158, 164); g.stroke(); }
  else if (f === 3) { eye(82, 96, 20); eye(174, 96, 20); g.beginPath(); g.ellipse(128, 156, 17, 24, 0, 0, 7); g.fill(); }
  else { eye(82, 100); g.beginPath(); g.arc(174, 104, 20, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); g.beginPath(); g.arc(128, 144, 34, 0.1, Math.PI - 0.1); g.stroke(); g.fillStyle = 'rgba(255,110,150,.5)'; g.beginPath(); g.arc(46, 140, 16, 0, 7); g.arc(210, 140, 16, 0, 7); g.fill(); }
  t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; faceCache.set(f, t); return t;
}
export function nameSprite(text: string) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 96; const g = c.getContext('2d')!; g.font = '800 44px "Trebuchet MS",sans-serif'; const w = Math.min(480, g.measureText(text).width + 44);
  g.fillStyle = 'rgba(8,12,40,.78)'; g.beginPath(); g.roundRect(256 - w / 2, 14, w, 68, 30); g.fill(); g.strokeStyle = 'rgba(120,170,255,.8)'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 50, 460);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthWrite: false, transparent: true })); s.scale.set(1.5, 0.28, 1); return s;
}
export class Avatar {
  root = new THREE.Group(); body = new THREE.Group(); private hips = new THREE.Group(); private torso = new THREE.Group(); private head = new THREE.Group();
  private armL = new THREE.Group(); private armR = new THREE.Group(); private legL = new THREE.Group(); private legR = new THREE.Group(); private wings: THREE.Object3D[] = []; private cape?: THREE.Object3D; private halo?: THREE.Object3D;
  t = Math.random() * 6; state: AState = 'idle'; private blend = 0; cfg: AvatarCfg; private tag?: THREE.Sprite; name = '';
  constructor(cfg: AvatarCfg, name = '') { this.cfg = { ...cfg }; this.name = name; this.root.add(this.body); this.build(this.cfg); }
  setCfg(cfg: AvatarCfg) { this.cfg = { ...cfg }; this.build(this.cfg); }
  private build(c: AvatarCfg) {
    while (this.body.children.length) this.body.remove(this.body.children[0]); this.wings = []; this.cape = undefined; this.halo = undefined;
    this.hips = new THREE.Group(); this.torso = new THREE.Group(); this.head = new THREE.Group(); this.armL = new THREE.Group(); this.armR = new THREE.Group(); this.legL = new THREE.Group(); this.legR = new THREE.Group();
    const skin = M(SKINS[c.skin], 0.55), top = M(CLOTHES[c.topColor], 0.7), bot = M(CLOTHES[c.bottomColor], 0.75), shoe = M(CLOTHES[c.shoeColor], 0.5), hairM = M(HAIRS[c.hairColor], 0.45);
    this.hips.position.y = 0.64; this.body.add(this.hips); this.body.scale.setScalar(0.82);
    // legs
    for (const [leg, sx] of [[this.legL, -1], [this.legR, 1]] as [THREE.Group, number][]) {
      leg.position.set(sx * 0.19, 0, 0); this.hips.add(leg);
      if (c.bottomStyle === 1) { mesh(rb(0.31, 0.34, 0.33, 0.08), bot, 0, -0.17, 0, leg); mesh(rb(0.27, 0.3, 0.29, 0.08), skin, 0, -0.45, 0, leg); }
      else mesh(rb(0.31, 0.62, 0.33, 0.09), bot, 0, -0.31, 0, leg);
      mesh(rb(0.35, 0.16, 0.45, 0.07), shoe, 0, -0.58, 0.05, leg); mesh(rb(0.36, 0.05, 0.46, 0.02), M(0xf4f6ff, 0.8), 0, -0.655, 0.05, leg);
    }
    // torso
    this.torso.position.y = 0.0; this.hips.add(this.torso);
    mesh(rb(0.82, 0.8, 0.45, 0.13), top, 0, 0.42, 0, this.torso);
    mesh(rb(0.84, 0.16, 0.47, 0.06), bot, 0, 0.02, 0, this.torso);
    if (c.topStyle === 2) { mesh(rb(0.12, 0.74, 0.05, 0.02), M(0xffffff, 0.5), 0, 0.44, 0.235, this.torso); mesh(rb(0.5, 0.1, 0.4, 0.04), top, 0, 0.84, 0, this.torso); mesh(rb(0.84, 0.05, 0.46, 0.02), M(0xffffff, 0.5), 0, 0.2, 0, this.torso); }
    if (c.topStyle === 1) { mesh(rb(0.6, 0.2, 0.3, 0.1), top, 0, 0.82, -0.2, this.torso); mesh(rb(0.5, 0.22, 0.05, 0.03), M(CLOTHES[c.topColor], 0.9), 0, 0.2, 0.235, this.torso); }
    mesh(rb(0.22, 0.12, 0.2, 0.04), skin, 0, 0.86, 0, this.torso);
    // arms
    for (const [arm, sx] of [[this.armL, -1], [this.armR, 1]] as [THREE.Group, number][]) {
      arm.position.set(sx * 0.54, 0.76, 0); this.torso.add(arm);
      const slv = c.topStyle === 0 ? 0.28 : 0.5; mesh(rb(0.27, slv, 0.29, 0.09), top, 0, -slv / 2 + 0.1, 0, arm); mesh(rb(0.25, 0.68 - slv, 0.27, 0.09), skin, 0, -(0.1 + slv) - (0.68 - slv) / 2 + 0.2, 0, arm);
      mesh(new THREE.SphereGeometry(0.15, 14, 12), skin, 0, -0.55, 0, arm);
    }
    // head
    this.head.position.y = 1.2; this.torso.add(this.head);
    mesh(rb(0.8, 0.74, 0.74, 0.24), skin, 0, 0, 0, this.head);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshBasicMaterial({ map: faceTex(c.face), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); face.position.set(0, 0.0, 0.375); this.head.add(face);
    mesh(new THREE.SphereGeometry(0.08, 8, 8), skin, 0, -0.04, 0.38, this.head).scale.set(1, 0.7, 0.6);
    this.hair(c, hairM); this.hat(c); this.backItem(c);
    this.tag?.removeFromParent(); if (this.name) { this.tag = nameSprite(this.name); this.tag.position.y = 2.65; this.root.add(this.tag); }
  }
  setName(n: string) { this.name = n; this.tag?.removeFromParent(); this.tag = undefined; if (n) { this.tag = nameSprite(n); this.tag.position.y = 2.65; this.root.add(this.tag); } }
  private hair(c: AvatarCfg, m: THREE.Material) {
    const h = this.head, s = c.hair; if (s === 0) return;
    if (s === 1 || s === 3 || s === 4 || s === 6) { mesh(rb(0.86, 0.22, 0.8, 0.1), m, 0, 0.36, -0.02, h); mesh(rb(0.84, 0.4, 0.2, 0.08), m, 0, 0.14, -0.38, h); mesh(rb(0.12, 0.3, 0.6, 0.05), m, 0.4, 0.2, -0.05, h); mesh(rb(0.12, 0.3, 0.6, 0.05), m, -0.4, 0.2, -0.05, h); mesh(rb(0.7, 0.1, 0.1, 0.04), m, 0, 0.3, 0.37, h); }
    if (s === 3) mesh(new THREE.SphereGeometry(0.22, 14, 12), m, 0, 0.62, -0.1, h);
    if (s === 4) { mesh(rb(0.86, 0.9, 0.18, 0.08), m, 0, -0.2, -0.4, h); mesh(rb(0.12, 0.7, 0.3, 0.05), m, 0.42, -0.1, -0.2, h); mesh(rb(0.12, 0.7, 0.3, 0.05), m, -0.42, -0.1, -0.2, h); }
    if (s === 6) { for (const sx of [-1, 1]) mesh(new THREE.SphereGeometry(0.2, 12, 10), m, sx * 0.34, 0.5, -0.05, h); }
    if (s === 2) { mesh(rb(0.84, 0.16, 0.78, 0.08), m, 0, 0.34, 0, h); for (let i = 0; i < 7; i++) { const k = mesh(new THREE.ConeGeometry(0.1, 0.34, 6), m, -0.3 + (i % 4) * 0.2, 0.55, (i < 4 ? 0.12 : -0.15), h); k.rotation.z = (i - 3) * 0.1; } mesh(rb(0.84, 0.4, 0.2, 0.08), m, 0, 0.14, -0.38, h); }
    if (s === 5) { mesh(rb(0.84, 0.12, 0.78, 0.05), m, 0, 0.34, 0, h); for (let i = 0; i < 5; i++) { const k = mesh(new THREE.ConeGeometry(0.1, 0.4 - Math.abs(i - 2) * 0.05, 6), m, 0, 0.58, 0.28 - i * 0.14, h); k.rotation.x = (i - 2) * 0.12; } }
  }
  private hat(c: AvatarCfg) {
    const h = this.head, hm = M(CLOTHES[c.hatColor], 0.6), gold = M(0xffcf4a, 0.3, 0.7), s = c.hat; if (s === 0) return;
    if (s === 1) { mesh(rb(0.86, 0.26, 0.82, 0.12), hm, 0, 0.42, -0.01, h); mesh(rb(0.7, 0.07, 0.4, 0.03), hm, 0, 0.33, 0.5, h); }
    if (s === 2) { mesh(new THREE.SphereGeometry(0.46, 18, 12, 0, 7, 0, 1.45), hm, 0, 0.26, 0, h); mesh(new THREE.SphereGeometry(0.1, 10, 8), M(0xffffff), 0, 0.74, 0, h); }
    if (s === 3) { mesh(new THREE.CylinderGeometry(0.4, 0.38, 0.2, 5), gold, 0, 0.46, 0, h); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; mesh(new THREE.ConeGeometry(0.09, 0.22, 4), gold, Math.sin(a) * 0.38, 0.65, Math.cos(a) * 0.38, h); } mesh(new THREE.SphereGeometry(0.07, 8, 8), M(0xff4d6d, 0.3, 0, 0.6), 0, 0.5, 0.4, h); }
    if (s === 4) { const t = mesh(new THREE.TorusGeometry(0.42, 0.055, 8, 22, Math.PI), M(0x2b2f4a, 0.5), 0, 0.02, 0, h); t.rotation.set(0, 0, 0); for (const sx of [-1, 1]) mesh(rb(0.14, 0.34, 0.34, 0.06), hm, sx * 0.44, 0.0, 0, h); }
    if (s === 5) { mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 6), M(0x2b2f4a), 0.15, 0.55, 0, h); mesh(new THREE.SphereGeometry(0.07, 10, 8), M(0x5fe8ff, 0.3, 0, 1.2), 0.15, 0.78, 0, h); }
    if (s === 6) { const t = mesh(new THREE.TorusGeometry(0.34, 0.035, 8, 28), M(0x5fe8ff, 0.3, 0, 1.4), 0, 0.66, 0, h); t.rotation.x = Math.PI / 2; this.halo = t; }
  }
  private backItem(c: AvatarCfg) {
    const t = this.torso, bm = M(CLOTHES[c.backColor], 0.65), s = c.back; if (s === 0) return;
    if (s === 1) { mesh(rb(0.56, 0.62, 0.24, 0.1), bm, 0, 0.46, -0.34, t); mesh(rb(0.4, 0.26, 0.1, 0.05), M(0xffffff, 0.6), 0, 0.34, -0.5, t); }
    if (s === 2) for (const sx of [-1, 1]) { const w = new THREE.Group(); w.position.set(sx * 0.2, 0.62, -0.3); t.add(w); mesh(rb(0.12, 0.9, 0.34, 0.05), M(0xeaf2ff, 0.4, 0.2, 0.15), sx * 0.28, 0.1, 0, w).rotation.z = sx * -0.3; mesh(rb(0.1, 0.6, 0.28, 0.05), M(0x9fc8ff, 0.4, 0.2, 0.3), sx * 0.52, -0.08, 0, w).rotation.z = sx * -0.5; this.wings.push(w); w.userData.sx = sx; }
    if (s === 3) { const cp = new THREE.Group(); cp.position.set(0, 0.84, -0.26); t.add(cp); mesh(rb(0.84, 1.0, 0.06, 0.03), bm, 0, -0.5, -0.02, cp); this.cape = cp; }
  }
  update(dt: number, state: AState, speed = 0) {
    this.t += dt; if (state !== this.state) { this.state = state; this.blend = 0; } this.blend = Math.min(1, this.blend + dt * 8);
    const a = this.cfg.anim, t = this.t, sw = a === 1 ? 1.15 : a === 2 ? 0.7 : 0.95, f = a === 1 ? 1.25 : 1;
    let aL = 0, aR = 0, lL = 0, lR = 0, bob = 0, lean = 0, hy = 0, hipsY = 0, lz = 0, rz = 0, spin = 0, sitX = 0;
    switch (state) {
      case 'walk': case 'run': { const sp = (state === 'run' ? 11 : 8) * f * Math.min(1.3, Math.max(0.6, speed / 6)); const s = Math.sin(t * sp); aL = s * sw; aR = -s * sw; lL = -s * sw * 1.05; lR = s * sw * 1.05; bob = Math.abs(Math.cos(t * sp)) * (a === 1 ? 0.1 : 0.05); lean = state === 'run' ? 0.16 : 0.06; if (a === 2) { hy = Math.sin(t * sp * 0.5) * 0.12; } break; }
      case 'jump': aL = -2.5; aR = -2.5; lL = -0.5; lR = 0.4; lean = -0.05; lz = 0.25; rz = -0.25; break;
      case 'fall': aL = -2.0; aR = -2.0; lz = 0.7; rz = -0.7; lL = 0.3; lR = -0.2; break;
      case 'land': hipsY = -0.12; aL = 0.3; aR = 0.3; lL = -0.3; lR = -0.3; break;
      case 'wave': aR = -Math.PI + 0.2; rz = -0.1 + Math.sin(t * 9) * 0.45; hy = Math.sin(t * 3) * 0.05; break;
      case 'dance': { const s = Math.sin(t * 7); aL = -2.4 + s * 0.6; aR = -2.4 - s * 0.6; lL = s * 0.4; lR = -s * 0.4; bob = Math.abs(Math.sin(t * 7)) * 0.1; spin = Math.sin(t * 3.5) * 0.5; lz = 0.3; rz = -0.3; break; }
      case 'sit': hipsY = -0.34; lL = lR = -1.4; aL = aR = -0.5; sitX = 0.0; break;
      default: { const s = Math.sin(t * 2); lz = 0; aL = s * 0.05; aR = -s * 0.05; bob = s * 0.012; hy = Math.sin(t * 0.8) * 0.04; if (a === 2) { aL += 0.1; aR += 0.1; } }
    }
    const k = (x: number, y: number) => x + (y - x) * 0.4;
    this.armL.rotation.x = k(this.armL.rotation.x, aL); this.armR.rotation.x = k(this.armR.rotation.x, aR); this.armL.rotation.z = k(this.armL.rotation.z, lz + (state === 'idle' ? 0.06 : 0)); this.armR.rotation.z = k(this.armR.rotation.z, state === 'wave' ? rz : rz - (state === 'idle' ? 0.06 : 0));
    this.legL.rotation.x = k(this.legL.rotation.x, lL); this.legR.rotation.x = k(this.legR.rotation.x, lR); this.hips.position.y = k(this.hips.position.y, 0.64 + hipsY + bob); this.torso.rotation.x = k(this.torso.rotation.x, lean + sitX); this.torso.rotation.y = k(this.torso.rotation.y, spin); this.head.rotation.y = k(this.head.rotation.y, hy);
    const fl = Math.sin(t * (state === 'idle' ? 1.6 : 9)) * (state === 'idle' ? 0.1 : 0.4); for (const w of this.wings) w.rotation.y = (w.userData.sx as number) * (0.25 + fl * (state === 'fall' || state === 'jump' ? 1.5 : 1));
    if (this.cape) this.cape.rotation.x = 0.1 + (state === 'run' ? 0.5 : state === 'walk' ? 0.25 : state === 'fall' ? 0.7 : 0) + Math.sin(t * 5) * 0.05;
    if (this.halo) this.halo.rotation.z += dt * 2;
  }
}
