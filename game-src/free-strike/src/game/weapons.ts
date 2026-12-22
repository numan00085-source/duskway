import * as THREE from 'three';
export type WId = 'pistol' | 'smg' | 'rifle' | 'shotgun' | 'sniper';
export interface WDef { id: WId; name: string; cat: string; dmg: number; pellets: number; rate: number; mag: number; reload: number; range: number; spread: number; recoil: number; auto: boolean; zoom: number; sound: string; blurb: string }
export const WEAPONS: Record<WId, WDef> = {
  pistol: { id: 'pistol', name: 'Rook P-9', cat: 'Pistol', dmg: 26, pellets: 1, rate: 4.5, mag: 12, reload: 1.4, range: 70, spread: 0.008, recoil: 0.9, auto: false, zoom: 1.15, sound: 'pistol', blurb: 'Reliable sidearm. Accurate and quick to draw.' },
  smg: { id: 'smg', name: 'Ember-9', cat: 'Submachine gun', dmg: 13, pellets: 1, rate: 14, mag: 32, reload: 1.9, range: 55, spread: 0.022, recoil: 0.7, auto: true, zoom: 1.2, sound: 'smg', blurb: 'Very high fire rate for close fights.' },
  rifle: { id: 'rifle', name: 'VX-7 Vanguard', cat: 'Assault rifle', dmg: 21, pellets: 1, rate: 9, mag: 30, reload: 2.2, range: 110, spread: 0.014, recoil: 1.0, auto: true, zoom: 1.35, sound: 'rifle', blurb: 'All-round automatic rifle. Balanced damage and range.' },
  shotgun: { id: 'shotgun', name: 'Thunder-12', cat: 'Shotgun', dmg: 11, pellets: 9, rate: 1.3, mag: 6, reload: 2.8, range: 28, spread: 0.07, recoil: 2.4, auto: false, zoom: 1.15, sound: 'shotgun', blurb: 'Devastating up close, weak at range.' },
  sniper: { id: 'sniper', name: 'Longwatch X', cat: 'Sniper rifle', dmg: 95, pellets: 1, rate: 0.85, mag: 5, reload: 3.2, range: 260, spread: 0.002, recoil: 3.2, auto: false, zoom: 3.4, sound: 'sniper', blurb: 'One-shot power at extreme range. Hold aim to zoom.' }
};
export const W_ORDER: WId[] = ['pistol', 'smg', 'rifle', 'shotgun', 'sniper'];
const dark = new THREE.MeshStandardMaterial({ color: 0x1c2130, metalness: 0.7, roughness: 0.38 });
const mid = new THREE.MeshStandardMaterial({ color: 0x3a4254, metalness: 0.6, roughness: 0.45 });
const amber = new THREE.MeshStandardMaterial({ color: 0xffb02e, metalness: 0.4, roughness: 0.35, emissive: 0x6a3a00 });
const cyan = new THREE.MeshStandardMaterial({ color: 0x22e4ff, emissive: 0x22e4ff, emissiveIntensity: 1.2, roughness: 0.3 });
function box(w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = true; return o; }
function cyl(r: number, l: number, m: THREE.Material, x = 0, y = 0, z = 0, seg = 12) { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, seg), m); o.rotation.x = Math.PI / 2; o.position.set(x, y, z); o.castShadow = true; return o; }
// Weapons are modelled along -Z (muzzle points to -Z), grip near origin.
export function buildWeapon(id: WId): THREE.Group {
  const g = new THREE.Group(); const mz = new THREE.Object3D(); mz.name = 'muzzle';
  if (id === 'pistol') { g.add(box(0.05, 0.07, 0.26, mid, 0, 0.02, -0.1), box(0.045, 0.1, 0.06, dark, 0, -0.06, 0.0), box(0.052, 0.012, 0.2, cyan, 0, 0.058, -0.1), cyl(0.014, 0.1, dark, 0, 0.02, -0.28)); mz.position.set(0, 0.02, -0.34); }
  if (id === 'smg') { g.add(box(0.06, 0.1, 0.38, dark, 0, 0.02, -0.15), box(0.04, 0.2, 0.06, mid, 0, -0.14, -0.12), box(0.05, 0.12, 0.06, dark, 0, -0.08, 0.04), cyl(0.016, 0.22, mid, 0, 0.03, -0.45), box(0.062, 0.014, 0.3, amber, 0, 0.075, -0.15), box(0.04, 0.05, 0.16, mid, 0, 0.0, 0.22)); mz.position.set(0, 0.03, -0.57); }
  if (id === 'rifle') { g.add(box(0.07, 0.11, 0.55, dark, 0, 0.02, -0.2), box(0.06, 0.09, 0.3, mid, 0, 0.0, -0.6), cyl(0.018, 0.34, dark, 0, 0.03, -0.9), box(0.045, 0.2, 0.08, mid, 0.0, -0.15, -0.12), box(0.05, 0.14, 0.07, dark, 0, -0.1, 0.06), box(0.07, 0.1, 0.3, mid, 0, -0.01, 0.38), box(0.05, 0.05, 0.14, dark, 0, 0.1, -0.22), box(0.072, 0.014, 0.4, cyan, 0, 0.078, -0.2), box(0.062, 0.012, 0.28, amber, 0, 0.0, -0.6)); mz.position.set(0, 0.03, -1.08); }
  if (id === 'shotgun') { g.add(box(0.07, 0.1, 0.4, mid, 0, 0.02, -0.1), cyl(0.026, 0.8, dark, 0, 0.04, -0.7), cyl(0.022, 0.55, mid, 0, -0.02, -0.55), box(0.06, 0.07, 0.24, amber, 0, -0.02, -0.5), box(0.05, 0.14, 0.07, dark, 0, -0.1, 0.06), box(0.07, 0.11, 0.34, dark, 0, -0.01, 0.34)); mz.position.set(0, 0.04, -1.1); }
  if (id === 'sniper') { g.add(box(0.065, 0.1, 0.6, dark, 0, 0.02, -0.15), cyl(0.016, 0.8, mid, 0, 0.03, -0.95), cyl(0.036, 0.36, dark, 0, 0.12, -0.2), cyl(0.045, 0.06, cyan, 0, 0.12, -0.4), box(0.05, 0.16, 0.06, dark, 0, -0.12, 0.04), box(0.06, 0.1, 0.4, mid, 0, -0.01, 0.42), box(0.05, 0.14, 0.05, mid, 0.0, -0.12, -0.3), box(0.1, 0.01, 0.1, amber, 0, 0.0, -1.3)); mz.position.set(0, 0.03, -1.4); }
  g.add(mz); return g;
}
