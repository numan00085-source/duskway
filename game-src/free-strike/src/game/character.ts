import * as THREE from 'three';
import { tx } from '../core/textures';
import type { Loadout } from '../core/store';
import jacketUrl from '../img/jacket.jpg';
import coatUrl from '../img/coat.jpg';
export const OUTFITS = [
  { name: 'Midnight Ops', main: 0x2f4a82, sec: 0x1b2a4c, accent: 0x22e4ff },
  { name: 'Desert Fox', main: 0x8a6c3c, sec: 0x5a4624, accent: 0xffb02e },
  { name: 'Forest Ranger', main: 0x3a5a36, sec: 0x26391f, accent: 0xb8ff6a },
  { name: 'Crimson Edge', main: 0x4a1a22, sec: 0x1c0a0e, accent: 0xff4a5a },
  { name: 'Arctic Wolf', main: 0xcfd8e4, sec: 0x8a96a8, accent: 0x5ab0ff },
  { name: 'Vortex Operative', main: 0xb02a2a, sec: 0x1a1c22, accent: 0x3aff7a },
  { name: 'Shadow Enforcer', main: 0x2b3140, sec: 0x14161b, accent: 0xa05aff }
];
export const HELMETS = ['Tactical Visor', 'Headset Beanie', 'Field Cap', 'Hooded Mask'];
export const BACKS = ['Assault Pack', 'Radio Pack', 'Jet Frame', 'None'];
export const GLOVES = [0x1a1e28, 0xffb02e, 0x22e4ff, 0xe8edf5];
export const BOOTS = [0x14161d, 0x5a4220, 0x2a3a2a, 0xc0c8d4];
export const ACCENTS = [0x22e4ff, 0xffb02e, 0xff4a8a, 0x8aff4a, 0xb08aff];
export type Anim = 'idle' | 'walk' | 'run' | 'sprint' | 'jump' | 'land' | 'crouch' | 'crouchwalk' | 'shoot' | 'reload' | 'victory';
const skin = new THREE.MeshStandardMaterial({ color: 0xd9a77e, roughness: 0.7 });
export class Character {
  root = new THREE.Group(); hips = new THREE.Group(); torso = new THREE.Group(); head = new THREE.Group();
  shL = new THREE.Group(); shR = new THREE.Group(); elL = new THREE.Group(); elR = new THREE.Group();
  hipL = new THREE.Group(); hipR = new THREE.Group(); knL = new THREE.Group(); knR = new THREE.Group();
  hand = new THREE.Group(); gear = new THREE.Group(); weapon: THREE.Object3D | null = null; accentMats: THREE.MeshStandardMaterial[] = [];
  time = 0; recoil = 0; aiming = false; moveSpeed = 0; drone = new THREE.Group(); glow: THREE.MeshStandardMaterial[] = [];
  constructor(public lo: Loadout) { this.root.add(this.hips); this.build(lo); }
  private mat(c: number, tex = 'fabric', rough = 0.78, repeat = 1) { const m = new THREE.MeshStandardMaterial({ color: c, roughness: rough, map: tx(tex, repeat) }); return m; }
  private add(p: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; p.add(o); return o; }
  setLoadout(lo: Loadout) { this.lo = lo; this.build(lo); }
  build(lo: Loadout) {
    const keepW = this.weapon; if (keepW) keepW.parent?.remove(keepW);
    while (this.hips.children.length) this.hips.remove(this.hips.children[0]);
    this.accentMats = [];
    if (lo.outfit === 6) { this.buildEnforcer(lo); if (keepW) this.hand.add(keepW); return; }
    if (lo.outfit === 5) { this.buildOperative(lo); if (keepW) this.hand.add(keepW); return; }
    const O = OUTFITS[lo.outfit % OUTFITS.length], acc = ACCENTS[lo.accent % ACCENTS.length];
    const main = this.mat(O.main), sec = this.mat(O.sec), glove = this.mat(GLOVES[lo.gloves % 4], 'fabric', 0.6), boot = this.mat(BOOTS[lo.boots % 4], 'fabric', 0.55);
    const am = new THREE.MeshStandardMaterial({ color: acc, emissive: acc, emissiveIntensity: 1.1, roughness: 0.35 }); this.accentMats.push(am);
    const vest = new THREE.MeshStandardMaterial({ color: new THREE.Color(O.sec).multiplyScalar(1.15), roughness: 0.6, metalness: 0.15, map: tx('camo', 1) });
    this.hips.position.y = 0.96; this.hips.rotation.set(0, 0, 0);
    // pelvis
    this.add(this.hips, new THREE.CapsuleGeometry(0.17, 0.12, 6, 14), sec, 0, 0, 0).scale.set(1.15, 0.9, 0.85);
    // torso
    this.torso = new THREE.Group(); this.torso.position.y = 0.1; this.hips.add(this.torso);
    this.add(this.torso, new THREE.CapsuleGeometry(0.19, 0.3, 8, 18), main, 0, 0.3, 0).scale.set(1.15, 1, 0.78);
    // tactical vest, plates, pouches
    this.add(this.torso, new THREE.BoxGeometry(0.46, 0.4, 0.27), vest, 0, 0.36, 0.0);
    this.add(this.torso, new THREE.BoxGeometry(0.3, 0.3, 0.05), sec, 0, 0.4, 0.15);
    this.add(this.torso, new THREE.BoxGeometry(0.28, 0.02, 0.06), am, 0, 0.5, 0.17);
    for (const sx of [-1, 1]) this.add(this.torso, new THREE.BoxGeometry(0.1, 0.12, 0.07), sec, sx * 0.12, 0.2, 0.15);
    this.add(this.torso, new THREE.BoxGeometry(0.5, 0.06, 0.3), sec, 0, 0.1, 0);
    this.add(this.torso, new THREE.BoxGeometry(0.06, 0.06, 0.06), am, 0, 0.1, 0.17);
    // neck + head
    this.add(this.torso, new THREE.CylinderGeometry(0.06, 0.07, 0.1, 10), skin, 0, 0.62, 0);
    this.head = new THREE.Group(); this.head.position.set(0, 0.76, 0); this.torso.add(this.head);
    this.add(this.head, new THREE.SphereGeometry(0.115, 20, 16), skin, 0, 0, 0).scale.set(0.95, 1.08, 1);
    for (const sx of [-1, 1]) { this.add(this.head, new THREE.SphereGeometry(0.014, 8, 6), new THREE.MeshBasicMaterial({ color: 0x111111 }), sx * 0.04, 0.015, 0.108); }
    this.add(this.head, new THREE.BoxGeometry(0.05, 0.012, 0.01), new THREE.MeshBasicMaterial({ color: 0x7a3a2a }), 0, -0.05, 0.108);
    this.buildHelmet(lo.helmet % 4, main, sec, am);
    // arms
    const arm = (side: number) => {
      const sh = side < 0 ? this.shL : this.shR, el = side < 0 ? this.elL : this.elR;
      while (sh.children.length) sh.remove(sh.children[0]); while (el.children.length) el.remove(el.children[0]);
      sh.position.set(side * 0.27, 0.5, 0); this.torso.add(sh);
      this.add(sh, new THREE.SphereGeometry(0.075, 12, 10), vest, 0, 0, 0);
      this.add(sh, new THREE.CapsuleGeometry(0.052, 0.2, 6, 10), main, 0, -0.14, 0);
      el.position.set(0, -0.29, 0); sh.add(el);
      this.add(el, new THREE.CapsuleGeometry(0.046, 0.2, 6, 10), main, 0, -0.13, 0);
      this.add(el, new THREE.BoxGeometry(0.1, 0.02, 0.1), am, 0, -0.04, 0);
      this.add(el, new THREE.SphereGeometry(0.058, 10, 8), glove, 0, -0.29, 0);
      return el;
    };
    arm(-1); const er = arm(1);
    this.hand = new THREE.Group(); this.hand.position.set(0, -0.3, 0); er.add(this.hand);
    // legs
    const leg = (side: number) => {
      const hp = side < 0 ? this.hipL : this.hipR, kn = side < 0 ? this.knL : this.knR;
      while (hp.children.length) hp.remove(hp.children[0]); while (kn.children.length) kn.remove(kn.children[0]);
      hp.position.set(side * 0.1, -0.05, 0); this.hips.add(hp);
      this.add(hp, new THREE.CapsuleGeometry(0.075, 0.3, 6, 12), sec, 0, -0.2, 0);
      this.add(hp, new THREE.BoxGeometry(0.17, 0.12, 0.17), main, 0, -0.14, 0.0);
      kn.position.set(0, -0.44, 0); hp.add(kn);
      this.add(kn, new THREE.CapsuleGeometry(0.062, 0.3, 6, 12), sec, 0, -0.2, 0);
      this.add(kn, new THREE.SphereGeometry(0.07, 10, 8), vest, 0, 0.01, 0.025);
      this.add(kn, new THREE.BoxGeometry(0.15, 0.1, 0.2), boot, 0, -0.43, 0.04);
      this.add(kn, new THREE.BoxGeometry(0.14, 0.17, 0.14), boot, 0, -0.35, -0.01);
      this.add(kn, new THREE.BoxGeometry(0.152, 0.015, 0.2), am, 0, -0.395, 0.04);
    };
    leg(-1); leg(1);
    this.buildBack(lo.back % 4, sec, main, am);
    this.root.traverse(o => { if ((o as THREE.Mesh).isMesh) { o.castShadow = true; } });
    if (keepW) this.hand.add(keepW);
  }
  private buildOperative(lo: Loadout) {
    const jt = new THREE.TextureLoader().load(jacketUrl); jt.colorSpace = THREE.SRGBColorSpace; jt.wrapS = jt.wrapT = THREE.MirroredRepeatWrapping; jt.repeat.set(1.3, 1.3);
    const red = new THREE.MeshStandardMaterial({ map: jt, color: 0xffffff, roughness: 0.42, metalness: 0.08 });
    const dark = this.mat(0x1c1e24, 'fabric', 0.7, 2), black = new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.55, metalness: 0.25, map: tx('metal', 1) });
    const pants = this.mat(0x23262c, 'fabric', 0.85, 3), strap = this.mat(0x101216, 'fabric', 0.6, 1), redA = new THREE.MeshStandardMaterial({ color: 0xb8262a, roughness: 0.5 });
    const green = new THREE.MeshStandardMaterial({ color: 0x3aff7a, emissive: 0x16c850, emissiveIntensity: 0.9, roughness: 0.3 }); this.glow = [green];
    const skin2 = new THREE.MeshStandardMaterial({ color: 0xd9a47e, roughness: 0.65 }), hair = new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.9 });
    this.hips.position.y = 0.96; this.hips.rotation.set(0, 0, 0);
    this.add(this.hips, new THREE.CapsuleGeometry(0.17, 0.1, 6, 14), pants, 0, 0, 0).scale.set(1.15, 0.9, 0.85);
    // torso: red leather bomber with ribbed hem
    this.torso = new THREE.Group(); this.torso.position.y = 0.1; this.hips.add(this.torso);
    this.add(this.torso, new THREE.CapsuleGeometry(0.19, 0.3, 8, 18), red, 0, 0.3, 0).scale.set(1.18, 1, 0.8);
    this.add(this.torso, new THREE.CylinderGeometry(0.205, 0.2, 0.07, 18), dark, 0, 0.04, 0).scale.set(1.18, 1, 0.82);
    // black diagonal harness with ring
    const hs = this.add(this.torso, new THREE.BoxGeometry(0.055, 0.5, 0.03), black, 0.02, 0.34, 0.152); hs.rotation.z = 0.62;
    const hp = this.add(this.torso, new THREE.BoxGeometry(0.14, 0.1, 0.04), black, 0.14, 0.5, 0.12); hp.rotation.z = -0.2;
    this.add(this.torso, new THREE.TorusGeometry(0.025, 0.006, 6, 12), black, -0.04, 0.24, 0.17);
    for (const sx of [-1, 1]) { this.add(this.torso, new THREE.BoxGeometry(0.035, 0.34, 0.03), strap, sx * 0.1, 0.0, 0.15); }
    // hood bunched at the neck
    this.add(this.torso, new THREE.TorusGeometry(0.1, 0.045, 10, 18), red, 0, 0.6, -0.03).rotation.x = Math.PI / 2 - 0.35;
    this.add(this.torso, new THREE.SphereGeometry(0.115, 14, 10), red, 0, 0.58, -0.1).scale.set(1.05, 0.85, 0.9);
    this.add(this.torso, new THREE.CylinderGeometry(0.06, 0.07, 0.1, 10), skin2, 0, 0.64, 0.01);
    // head, curly hair, glasses
    this.head = new THREE.Group(); this.head.position.set(0, 0.78, 0.01); this.torso.add(this.head);
    this.add(this.head, new THREE.SphereGeometry(0.113, 20, 16), skin2, 0, 0, 0).scale.set(0.93, 1.1, 1);
    for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28, b = Math.random() * 1.1, r = 0.115; this.add(this.head, new THREE.SphereGeometry(0.036 + Math.random() * 0.016, 8, 6), hair, Math.cos(a) * Math.sin(b) * r, 0.03 + Math.cos(b) * r * 1.05, Math.sin(a) * Math.sin(b) * r - 0.02); }
    for (let i = 0; i < 9; i++) { const a = -0.5 + i / 8 * 4.1 + Math.PI * 0.5 - 0.2; this.add(this.head, new THREE.SphereGeometry(0.034, 8, 6), hair, Math.cos(a) * 0.1, 0.0 - Math.abs(Math.sin(i)) * 0.0, -Math.abs(Math.sin(a)) * 0.07 - 0.03); }
    for (let i = 0; i < 16; i++) { const a = Math.PI * 0.55 + i / 15 * Math.PI * 0.9 + Math.PI * 0.0; for (const y of [-0.01, 0.045]) this.add(this.head, new THREE.SphereGeometry(0.04, 8, 6), hair, Math.cos(a) * 0.095, y, Math.sin(a) * 0.1); }
    this.add(this.head, new THREE.SphereGeometry(0.045, 8, 6), hair, 0.0, 0.1, 0.07);
    for (const sx of [-1, 1]) this.add(this.head, new THREE.SphereGeometry(0.013, 8, 6), new THREE.MeshBasicMaterial({ color: 0x1a0f0a }), sx * 0.04, 0.012, 0.104);
    const lens = new THREE.MeshStandardMaterial({ color: 0x9fe6ff, transparent: true, opacity: 0.45, emissive: 0x3ac8ff, emissiveIntensity: 0.55, roughness: 0.1, metalness: 0.4 });
    for (const sx of [-1, 1]) this.add(this.head, new THREE.BoxGeometry(0.075, 0.045, 0.012), lens, sx * 0.045, 0.014, 0.112);
    this.add(this.head, new THREE.BoxGeometry(0.03, 0.01, 0.012), black, 0, 0.022, 0.114); for (const sx of [-1, 1]) this.add(this.head, new THREE.BoxGeometry(0.008, 0.01, 0.2), black, sx * 0.1, 0.026, 0.0);
    this.add(this.head, new THREE.BoxGeometry(0.045, 0.01, 0.008), new THREE.MeshBasicMaterial({ color: 0x8a3f30 }), 0, -0.052, 0.106);
    // arms: sleeves with black shoulder / elbow patches, ribbed cuffs, fingerless gloves
    const arm = (side: number) => {
      const sh = side < 0 ? this.shL : this.shR, el = side < 0 ? this.elL : this.elR;
      while (sh.children.length) sh.remove(sh.children[0]); while (el.children.length) el.remove(el.children[0]);
      sh.position.set(side * 0.28, 0.5, 0); this.torso.add(sh);
      this.add(sh, new THREE.SphereGeometry(0.082, 12, 10), black, 0, 0, 0);
      this.add(sh, new THREE.CapsuleGeometry(0.058, 0.2, 6, 10), red, 0, -0.14, 0);
      this.add(sh, new THREE.BoxGeometry(0.03, 0.09, 0.08), black, side * 0.055, -0.08, 0);
      el.position.set(0, -0.29, 0); sh.add(el);
      this.add(el, new THREE.CapsuleGeometry(0.052, 0.19, 6, 10), red, 0, -0.12, 0);
      this.add(el, new THREE.SphereGeometry(0.056, 10, 8), black, 0, 0.0, -0.025);
      this.add(el, new THREE.CylinderGeometry(0.055, 0.052, 0.045, 12), dark, 0, -0.23, 0);
      if (side < 0) { this.add(el, new THREE.BoxGeometry(0.075, 0.04, 0.075), black, 0, -0.27, 0); this.add(el, new THREE.BoxGeometry(0.05, 0.01, 0.05), lens, 0, -0.27, 0.04); }
      this.add(el, new THREE.SphereGeometry(0.06, 10, 8), black, 0, -0.31, 0).scale.set(1, 1.1, 1);
      return el;
    };
    arm(-1); const er = arm(1); this.hand = new THREE.Group(); this.hand.position.set(0, -0.32, 0); er.add(this.hand);
    // legs: black cargo pants, thigh pouch + straps, knee armour, shin guards, boots with red accents
    const leg = (side: number) => {
      const hp2 = side < 0 ? this.hipL : this.hipR, kn = side < 0 ? this.knL : this.knR;
      while (hp2.children.length) hp2.remove(hp2.children[0]); while (kn.children.length) kn.remove(kn.children[0]);
      hp2.position.set(side * 0.1, -0.05, 0); this.hips.add(hp2);
      this.add(hp2, new THREE.CapsuleGeometry(0.082, 0.3, 6, 12), pants, 0, -0.2, 0);
      this.add(hp2, new THREE.BoxGeometry(0.035, 0.38, 0.19), strap, side * 0.0, -0.2, 0.0).scale.set(1, 1, 1.0);
      this.add(hp2, new THREE.BoxGeometry(0.06, 0.16, 0.1), dark, side * 0.098, -0.24, 0.0);
      this.add(hp2, new THREE.BoxGeometry(0.19, 0.03, 0.2), strap, 0, -0.28, 0);
      kn.position.set(0, -0.44, 0); hp2.add(kn);
      this.add(kn, new THREE.CapsuleGeometry(0.066, 0.3, 6, 12), pants, 0, -0.2, 0);
      this.add(kn, new THREE.BoxGeometry(0.15, 0.14, 0.07), black, 0, 0.0, 0.07);
      this.add(kn, new THREE.BoxGeometry(0.12, 0.02, 0.075), redA, 0, -0.085, 0.072);
      this.add(kn, new THREE.BoxGeometry(0.13, 0.26, 0.05), black, 0, -0.22, 0.065);
      this.add(kn, new THREE.BoxGeometry(0.1, 0.02, 0.055), redA, 0, -0.17, 0.068);
      this.add(kn, new THREE.BoxGeometry(0.16, 0.1, 0.22), black, 0, -0.43, 0.04);
      this.add(kn, new THREE.BoxGeometry(0.155, 0.2, 0.15), black, 0, -0.34, -0.005);
      this.add(kn, new THREE.BoxGeometry(0.162, 0.03, 0.16), redA, 0, -0.34, -0.005);
      this.add(kn, new THREE.BoxGeometry(0.1, 0.03, 0.04), redA, 0, -0.455, 0.145);
      this.add(kn, new THREE.BoxGeometry(0.164, 0.02, 0.23), strap, 0, -0.485, 0.04);
    };
    leg(-1); leg(1);
    // back: hex tech pack with glowing green core and antennas
    const T = this.torso, pk = this.add(T, new THREE.CylinderGeometry(0.17, 0.17, 0.09, 6), black, 0, 0.42, -0.2); pk.rotation.x = Math.PI / 2;
    this.add(T, new THREE.CylinderGeometry(0.1, 0.1, 0.05, 6), dark, 0, 0.42, -0.25).rotation.x = Math.PI / 2;
    this.add(T, new THREE.CylinderGeometry(0.045, 0.045, 0.04, 16), green, 0, 0.42, -0.28).rotation.x = Math.PI / 2;
    for (const sx of [-1, 1]) { this.add(T, new THREE.CylinderGeometry(0.004, 0.004, 0.34, 5), black, sx * 0.13, 0.7, -0.2); this.add(T, new THREE.BoxGeometry(0.09, 0.07, 0.1), black, sx * 0.14, 0.3, -0.2); }
    // companion drone
    this.root.add(this.drone); while (this.drone.children.length) this.drone.remove(this.drone.children[0]);
    const grey = new THREE.MeshStandardMaterial({ color: 0x59636b, roughness: 0.4, metalness: 0.7 });
    this.add(this.drone, new THREE.SphereGeometry(0.11, 14, 10), grey, 0, 0, 0).scale.set(1.2, 0.8, 1.1);
    this.add(this.drone, new THREE.SphereGeometry(0.05, 12, 10), green, 0, 0, 0.1);
    for (const sx of [-1, 1]) { this.add(this.drone, new THREE.CylinderGeometry(0.03, 0.035, 0.1, 10), black, sx * 0.16, 0.02, 0).rotation.z = Math.PI / 2; const w = this.add(this.drone, new THREE.BoxGeometry(0.1, 0.01, 0.07), grey, sx * 0.09, 0.07, -0.02); w.rotation.z = sx * 0.4; }
    this.add(this.drone, new THREE.BoxGeometry(0.02, 0.07, 0.03), black, 0, 0.1, -0.07);
    this.drone.position.set(-0.6, 1.95, 0.1); if (!this.root.children.includes(this.drone)) this.root.add(this.drone);
    this.root.traverse(o => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
  }
  private buildEnforcer(lo: Loadout) {
    void lo; if (this.drone.parent) this.drone.parent.remove(this.drone);
    const ct = new THREE.TextureLoader().load(coatUrl); ct.colorSpace = THREE.SRGBColorSpace; ct.wrapS = ct.wrapT = THREE.MirroredRepeatWrapping; ct.repeat.set(1.2, 1.5);
    const coat = new THREE.MeshStandardMaterial({ map: ct, color: 0xffffff, roughness: 0.55, metalness: 0.05, emissive: 0x1a2030, emissiveIntensity: 1 });
    const black = new THREE.MeshStandardMaterial({ color: 0x14161a, roughness: 0.6, metalness: 0.2, map: tx('metal', 1) }), knit = this.mat(0x23262d, 'fabric', 0.85, 3), pants = this.mat(0x1d1f24, 'fabric', 0.85, 3), strap = this.mat(0x0e0f12, 'fabric', 0.6, 1);
    const glow = new THREE.MeshStandardMaterial({ color: 0x8a4aff, emissive: 0x7a3aff, emissiveIntensity: 2.2, roughness: 0.3 }); this.glow = [glow];
    const pad = new THREE.MeshStandardMaterial({ color: 0x2a2c36, roughness: 0.4, metalness: 0.6 });
    const skin2 = new THREE.MeshStandardMaterial({ color: 0xd2a07e, roughness: 0.6 });
    this.hips.position.y = 0.96; this.hips.rotation.set(0, 0, 0);
    this.add(this.hips, new THREE.CapsuleGeometry(0.17, 0.1, 6, 14), pants, 0, 0, 0).scale.set(1.2, 0.9, 0.88);
    this.add(this.hips, new THREE.CylinderGeometry(0.2, 0.2, 0.05, 18), strap, 0, 0.07, 0).scale.set(1.2, 1, 0.9);
    for (const sx of [-1, 1]) this.add(this.hips, new THREE.BoxGeometry(0.07, 0.11, 0.07), black, sx * 0.22, 0.0, 0.0);
    this.torso = new THREE.Group(); this.torso.position.y = 0.1; this.hips.add(this.torso);
    // broad chest: black turtleneck + open coat + chest rig
    this.add(this.torso, new THREE.CapsuleGeometry(0.2, 0.3, 8, 18), knit, 0, 0.3, 0).scale.set(1.25, 1, 0.82);
    for (const sx of [-1, 1]) { this.add(this.torso, new THREE.BoxGeometry(0.15, 0.5, 0.06), coat, sx * 0.17, 0.3, 0.14); }
    this.add(this.torso, new THREE.BoxGeometry(0.4, 0.42, 0.08), coat, 0, 0.3, -0.13);
    this.add(this.torso, new THREE.BoxGeometry(0.17, 0.32, 0.03), black, 0, 0.36, 0.17);
    for (let i = 0; i < 3; i++) for (const sx of [-1, 1]) this.add(this.torso, new THREE.BoxGeometry(0.075, 0.02, 0.03), strap, sx * 0.125, 0.36 + i * 0.045, 0.17);
    this.add(this.torso, new THREE.BoxGeometry(0.34, 0.025, 0.04), strap, 0, 0.5, 0.17); this.add(this.torso, new THREE.BoxGeometry(0.05, 0.04, 0.045), black, 0, 0.5, 0.185);
    this.add(this.torso, new THREE.BoxGeometry(0.54, 0.055, 0.31), strap, 0, 0.04, 0).scale.set(1, 1, 0.97);
    for (const sx of [-1, 1]) { this.add(this.torso, new THREE.BoxGeometry(0.075, 0.1, 0.07), black, sx * 0.25, 0.02, 0.05); this.add(this.torso, new THREE.BoxGeometry(0.03, 0.46, 0.08), strap, sx * 0.1, 0.38, -0.13); }
    this.add(this.torso, new THREE.BoxGeometry(0.3, 0.3, 0.05), black, 0, 0.4, -0.2);
    for (let i = 0; i < 4; i++) this.add(this.torso, new THREE.BoxGeometry(0.28, 0.02, 0.03), strap, 0, 0.28 + i * 0.07, -0.23);
    // high collar + neck + bald head
    this.add(this.torso, new THREE.CylinderGeometry(0.095, 0.105, 0.12, 14, 1, true), coat, 0, 0.64, 0).material.side = THREE.DoubleSide;
    this.add(this.torso, new THREE.CylinderGeometry(0.07, 0.08, 0.1, 10), knit, 0, 0.62, 0);
    this.head = new THREE.Group(); this.head.position.set(0, 0.78, 0.01); this.torso.add(this.head);
    this.add(this.head, new THREE.SphereGeometry(0.115, 22, 16), skin2, 0, 0, 0).scale.set(0.92, 1.13, 1.02);
    this.add(this.head, new THREE.BoxGeometry(0.1, 0.07, 0.07), skin2, 0, -0.07, 0.07);
    for (const sx of [-1, 1]) { this.add(this.head, new THREE.SphereGeometry(0.03, 8, 6), skin2, sx * 0.108, -0.005, 0).scale.set(0.5, 1, 0.8); this.add(this.head, new THREE.SphereGeometry(0.012, 8, 6), new THREE.MeshBasicMaterial({ color: 0x1b1b1b }), sx * 0.038, 0.012, 0.107); const br = this.add(this.head, new THREE.BoxGeometry(0.05, 0.01, 0.012), new THREE.MeshBasicMaterial({ color: 0x3a2a20 }), sx * 0.04, 0.04, 0.108); br.rotation.z = sx * 0.2; }
    this.add(this.head, new THREE.BoxGeometry(0.05, 0.009, 0.008), new THREE.MeshBasicMaterial({ color: 0x7a4034 }), 0, -0.055, 0.108);
    // arms: tight dark sleeves, glowing purple shoulder armour, wrist straps, black fingerless gloves
    const arm = (side: number) => {
      const sh = side < 0 ? this.shL : this.shR, el = side < 0 ? this.elL : this.elR;
      while (sh.children.length) sh.remove(sh.children[0]); while (el.children.length) el.remove(el.children[0]);
      sh.position.set(side * 0.3, 0.5, 0); this.torso.add(sh);
      this.add(sh, new THREE.SphereGeometry(0.075, 12, 10), coat, 0, 0, 0);
      const pd = this.add(sh, new THREE.SphereGeometry(0.1, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), pad, side * 0.02, 0.025, 0); pd.scale.set(1.05, 0.85, 1.1); pd.rotation.z = side * 0.35;
      this.add(sh, new THREE.BoxGeometry(0.03, 0.1, 0.1), glow, side * 0.09, 0.03, 0.0).rotation.z = side * 0.4; this.add(sh, new THREE.SphereGeometry(0.03, 8, 6), glow, 0, 0.1, side * 0 - 0.06);
      this.add(sh, new THREE.CapsuleGeometry(0.058, 0.2, 6, 10), knit, 0, -0.14, 0);
      el.position.set(0, -0.29, 0); sh.add(el);
      this.add(el, new THREE.CapsuleGeometry(0.052, 0.19, 6, 10), knit, 0, -0.12, 0);
      this.add(el, new THREE.CylinderGeometry(0.056, 0.054, 0.04, 12), strap, 0, -0.24, 0);
      this.add(el, new THREE.SphereGeometry(0.06, 10, 8), black, 0, -0.31, 0).scale.set(1, 1.1, 1);
      return el;
    };
    arm(-1); const er = arm(1); this.hand = new THREE.Group(); this.hand.position.set(0, -0.32, 0); er.add(this.hand);
    // legs: black cargo + long coat skirts that swing with each leg + knee pads + laced combat boots
    const leg = (side: number) => {
      const hp2 = side < 0 ? this.hipL : this.hipR, kn = side < 0 ? this.knL : this.knR;
      while (hp2.children.length) hp2.remove(hp2.children[0]); while (kn.children.length) kn.remove(kn.children[0]);
      hp2.position.set(side * 0.1, -0.05, 0); this.hips.add(hp2);
      this.add(hp2, new THREE.CapsuleGeometry(0.085, 0.3, 6, 12), pants, 0, -0.2, 0);
      this.add(hp2, new THREE.BoxGeometry(0.2, 0.46, 0.21), coat, side * 0.015, -0.17, 0.0);
      this.add(hp2, new THREE.BoxGeometry(0.19, 0.03, 0.22), strap, 0, -0.2, 0);
      kn.position.set(0, -0.44, 0); hp2.add(kn);
      this.add(kn, new THREE.CapsuleGeometry(0.068, 0.3, 6, 12), pants, 0, -0.2, 0);
      this.add(kn, new THREE.BoxGeometry(0.15, 0.15, 0.07), black, 0, 0.0, 0.07);
      this.add(kn, new THREE.BoxGeometry(0.15, 0.26, 0.04), pants, 0, -0.2, 0.06);
      this.add(kn, new THREE.BoxGeometry(0.15, 0.1, 0.22), black, 0, -0.43, 0.04);
      this.add(kn, new THREE.BoxGeometry(0.15, 0.2, 0.15), black, 0, -0.33, -0.005);
      for (let i = 0; i < 3; i++) this.add(kn, new THREE.BoxGeometry(0.152, 0.012, 0.152), strap, 0, -0.27 - i * 0.05, -0.005);
      this.add(kn, new THREE.BoxGeometry(0.164, 0.02, 0.23), strap, 0, -0.485, 0.04);
    };
    leg(-1); leg(1);
    this.root.traverse(o => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
  }
  private buildHelmet(k: number, main: THREE.Material, sec: THREE.Material, am: THREE.Material) {
    const H = this.head, shell = new THREE.MeshStandardMaterial({ color: new THREE.Color(OUTFITS[this.lo.outfit % 5].sec).multiplyScalar(1.3), roughness: 0.4, metalness: 0.3 });
    const visor = new THREE.MeshStandardMaterial({ color: 0x0a1424, roughness: 0.1, metalness: 0.9, emissive: ACCENTS[this.lo.accent % 5], emissiveIntensity: 0.35 });
    if (k === 0) { const s = this.add(H, new THREE.SphereGeometry(0.142, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), shell, 0, 0.02, -0.005); s.scale.set(1, 1, 1.05);
      this.add(H, new THREE.BoxGeometry(0.2, 0.05, 0.05), visor, 0, 0.0, 0.1); this.add(H, new THREE.BoxGeometry(0.21, 0.012, 0.052), am, 0, 0.032, 0.103);
      this.add(H, new THREE.BoxGeometry(0.03, 0.06, 0.1), sec, -0.14, -0.01, 0.0); this.add(H, new THREE.BoxGeometry(0.03, 0.06, 0.1), sec, 0.14, -0.01, 0.0); this.add(H, new THREE.BoxGeometry(0.02, 0.02, 0.22), am, 0, 0.14, 0.0); }
    if (k === 1) { this.add(H, new THREE.SphereGeometry(0.128, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), main, 0, 0.03, 0); this.add(H, new THREE.TorusGeometry(0.12, 0.012, 8, 24, Math.PI), sec, 0, 0.04, 0).rotation.set(0, 0, 0);
      for (const sx of [-1, 1]) { this.add(H, new THREE.CylinderGeometry(0.04, 0.04, 0.045, 14), sec, sx * 0.125, 0.0, 0).rotation.z = Math.PI / 2; this.add(H, new THREE.SphereGeometry(0.014, 8, 6), am, sx * 0.152, 0.0, 0); }
      this.add(H, new THREE.CylinderGeometry(0.004, 0.004, 0.1, 6), sec, -0.12, -0.05, 0.05).rotation.x = 0.8; }
    if (k === 2) { this.add(H, new THREE.SphereGeometry(0.128, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), shell, 0, 0.03, 0); this.add(H, new THREE.BoxGeometry(0.2, 0.014, 0.12), shell, 0, 0.03, 0.12); this.add(H, new THREE.BoxGeometry(0.06, 0.02, 0.03), am, 0, 0.06, 0.13);
      for (let i = 0; i < 14; i++) this.add(H, new THREE.SphereGeometry(0.04, 8, 6), new THREE.MeshStandardMaterial({ color: 0x3a2a1a, roughness: 1 }), Math.cos(i / 14 * 6.3) * 0.1, -0.04 + Math.random() * 0.03, -0.09 - Math.abs(Math.sin(i / 14 * 6.3)) * 0.02); }
    if (k === 3) { this.add(H, new THREE.SphereGeometry(0.14, 20, 14), main, 0, 0.0, -0.008).scale.set(1, 1.08, 1.05); this.add(H, new THREE.BoxGeometry(0.21, 0.07, 0.04), new THREE.MeshStandardMaterial({ color: 0x050a12, emissive: ACCENTS[this.lo.accent % 5], emissiveIntensity: 0.9 }), 0, 0.01, 0.12); this.add(H, new THREE.ConeGeometry(0.08, 0.18, 10), main, 0, 0.0, -0.17).rotation.x = -Math.PI / 2 + 0.5; this.add(H, new THREE.BoxGeometry(0.17, 0.09, 0.05), sec, 0, -0.07, 0.115); }
  }
  private buildBack(k: number, sec: THREE.Material, main: THREE.Material, am: THREE.Material) {
    const T = this.torso; if (k === 3) return;
    if (k === 0) { this.add(T, new THREE.BoxGeometry(0.34, 0.44, 0.18), sec, 0, 0.36, -0.22); this.add(T, new THREE.BoxGeometry(0.3, 0.1, 0.14), main, 0, 0.62, -0.22); this.add(T, new THREE.BoxGeometry(0.22, 0.012, 0.19), am, 0, 0.36, -0.22); for (const sx of [-1, 1]) this.add(T, new THREE.BoxGeometry(0.07, 0.18, 0.06), main, sx * 0.2, 0.3, -0.22); }
    if (k === 1) { this.add(T, new THREE.BoxGeometry(0.26, 0.36, 0.14), sec, 0, 0.36, -0.2); this.add(T, new THREE.CylinderGeometry(0.008, 0.008, 0.55, 6), am, 0.1, 0.8, -0.2); this.add(T, new THREE.SphereGeometry(0.02, 8, 6), am, 0.1, 1.07, -0.2); this.add(T, new THREE.BoxGeometry(0.2, 0.08, 0.02), am, 0, 0.42, -0.275); }
    if (k === 2) { this.add(T, new THREE.BoxGeometry(0.36, 0.4, 0.14), sec, 0, 0.38, -0.2); for (const sx of [-1, 1]) { this.add(T, new THREE.CylinderGeometry(0.06, 0.07, 0.5, 14), main, sx * 0.14, 0.3, -0.3); this.add(T, new THREE.CylinderGeometry(0.045, 0.05, 0.05, 14), am, sx * 0.14, 0.03, -0.3); this.add(T, new THREE.ConeGeometry(0.05, 0.12, 12), new THREE.MeshBasicMaterial({ color: 0x66ccff, transparent: true, opacity: 0.55 }), sx * 0.14, -0.05, -0.3).rotation.x = Math.PI; } }
  }
  setWeapon(w: THREE.Object3D | null) { if (this.weapon) this.weapon.parent?.remove(this.weapon); if (w) { w.rotation.y = Math.PI; const pv = new THREE.Group(); pv.add(w); pv.position.set(0, -0.04, -0.02); pv.rotation.set(Math.PI / 2, 0, 0); this.hand.add(pv); this.weapon = pv; } else this.weapon = null; }
  shoot() { this.recoil = 1; }
  // Procedural animation. t = seconds since last call is applied internally.
  update(dt: number, anim: Anim, speed = 1) {
    this.time += dt * speed; const t = this.time; if (this.drone.parent) { this.drone.position.y = 1.95 + Math.sin(this.time * 2.2) * 0.06; this.drone.rotation.y = Math.sin(this.time * 0.8) * 0.5; this.glow.forEach(g => g.emissiveIntensity = 0.8 + Math.sin(this.time * 3) * 0.25); } this.recoil = Math.max(0, this.recoil - dt * 8);
    const sin = Math.sin, hs = this.hips, hasW = !!this.weapon, aim = (this.aiming || anim === 'shoot' || anim === 'reload') && hasW;
    let by = 0.96, hipsZ = 0, lean = 0, hipL = 0, hipR = 0, knL = 0, knR = 0, shLx = 0, shRx = 0, shLz = 0.08, shRz = -0.08, elLx = -0.3, elRx = -0.3, torsoY = 0;
    if (anim === 'idle') { by += sin(t * 1.6) * 0.006; shLx = sin(t * 1.6) * 0.03; shRx = -sin(t * 1.6) * 0.03; hipL = -0.03; hipR = 0.03; torsoY = sin(t * 0.7) * 0.03; elLx = -0.25; elRx = -0.25; }
    else if (anim === 'walk' || anim === 'run' || anim === 'sprint' || anim === 'crouchwalk') {
      const f = anim === 'walk' ? 7 : anim === 'run' ? 10 : anim === 'sprint' ? 13 : 6, amp = anim === 'walk' ? 0.55 : anim === 'run' ? 0.85 : anim === 'sprint' ? 1.1 : 0.5, p = t * f;
      hipL = sin(p) * amp; hipR = -sin(p) * amp; knL = Math.max(0, -sin(p + 0.9)) * amp * 1.3; knR = Math.max(0, sin(p + 0.9)) * amp * 1.3; by += Math.abs(sin(p)) * 0.03 * amp - 0.01; shLx = -sin(p) * amp * 0.9; shRx = sin(p) * amp * 0.9; elLx = -0.4 - amp * 0.5; elRx = -0.4 - amp * 0.5; lean = anim === 'sprint' ? 0.28 : anim === 'run' ? 0.12 : 0.04; torsoY = sin(p) * 0.12;
      if (anim === 'crouchwalk') { by -= 0.28; hipL -= 0.5; hipR -= 0.5; knL += 0.9; knR += 0.9; lean = 0.2; }
    } else if (anim === 'jump') { hipL = -0.7; hipR = 0.25; knL = 1.0; knR = 0.4; shLx = -1.0; shRx = -1.0; shLz = 0.6; shRz = -0.6; by += 0.0; lean = 0.05; }
    else if (anim === 'land') { by -= 0.16; hipL = -0.6; hipR = -0.6; knL = 1.1; knR = 1.1; lean = 0.25; }
    else if (anim === 'crouch') { by -= 0.3; hipL = -0.95; hipR = -0.8; knL = 1.7; knR = 1.55; lean = 0.2; shLx = -0.2; shRx = -0.2; }
    else if (anim === 'victory') { by += Math.abs(sin(t * 5)) * 0.07; shRx = -2.9 + sin(t * 8) * 0.15; shRz = -0.25; elRx = -0.25; shLx = -0.2 + sin(t * 5) * 0.25; shLz = 0.4; hipL = sin(t * 5) * 0.15; hipR = -sin(t * 5) * 0.15; torsoY = sin(t * 2.5) * 0.35; }
    if (anim === 'reload') { shLx = -0.9; shLz = -0.4; elLx = -1.5; }
    hs.position.y = by; hs.rotation.x = lean; this.torso.rotation.y = torsoY; this.torso.rotation.x = -lean * 0.6;
    this.hipL.rotation.x = hipL; this.hipR.rotation.x = hipR; this.knL.rotation.x = knL; this.knR.rotation.x = knR;
    this.shL.rotation.set(shLx, 0, shLz); this.shR.rotation.set(shRx, 0, shRz); this.elL.rotation.x = elLx; this.elR.rotation.x = elRx;
    if (aim) { // two-handed aiming stance
      const rc = this.recoil * 0.12;
      this.shR.rotation.set(-1.38 + rc, -0.22, -0.1); this.elR.rotation.x = -0.15; this.shL.rotation.set(-1.4 + rc, 0.55, 0.3); this.elL.rotation.x = -0.6;
      this.torso.rotation.y = -0.18; this.torso.rotation.x -= 0.02 + this.recoil * 0.05;
      if (anim === 'reload') { this.shL.rotation.set(-0.9 + sin(t * 9) * 0.2, 0.2, 0.55); this.elL.rotation.x = -1.4; if (this.weapon) this.weapon.rotation.set(Math.PI / 2 + 0.5, 0, 0.35); }
      else if (this.weapon) this.weapon.rotation.set(Math.PI / 2, 0, 0);
    } else if (hasW) { // low-ready
      this.shR.rotation.set(-0.7, -0.15, -0.1); this.elR.rotation.x = -0.9; this.shL.rotation.x = Math.min(this.shL.rotation.x, -0.6) ; this.shL.rotation.z = 0.35; this.elL.rotation.x = -1.0;
      if (this.weapon) this.weapon.rotation.set(Math.PI / 2 - 0.35, 0, 0);
    }
  }
}
