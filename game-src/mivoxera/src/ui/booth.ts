import * as THREE from 'three';
import { Avatar } from '../game/avatar';
import { Pet, makeRide } from '../game/pets';
import { AvatarCfg } from '../core/catalog';
/* A tiny second studio that draws real pictures of items, pets and rides for the menus. It works one picture at a time in the background and is switched off when the menu closes. */
let r: THREE.WebGLRenderer | null = null, scene: THREE.Scene, cam: THREE.PerspectiveCamera, off = 0; const cache = new Map<string, string>(), queue: { k: string; make: () => { o: THREE.Object3D; free: () => void; y: number; d: number; ry: number }; cb: (u: string) => void }[] = []; let busy = false;
function studio() {
  if (r) return; r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(168, 168, false); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1; scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xffffff, 0xc8b0d8, 2.4)); const l = new THREE.DirectionalLight(0xfff0dc, 2.6); l.position.set(1.2, 2.4, 2.6); scene.add(l); const b = new THREE.DirectionalLight(0xb8a8ff, 1.2); b.position.set(-2, 1, -2); scene.add(b); cam = new THREE.PerspectiveCamera(24, 1, 0.1, 40);
}
function run() {
  if (busy || !queue.length) return; busy = true; const j = queue.shift()!; const hit = cache.get(j.k); if (hit) { j.cb(hit); busy = false; run(); return; }
  setTimeout(() => { try { studio(); const m = j.make(); m.o.rotation.y = m.ry; scene.add(m.o); cam.position.set(0, m.y + 0.12, m.d); cam.lookAt(0, m.y, 0); r!.render(scene, cam); const u = r!.domElement.toDataURL('image/webp', 0.9); m.o.removeFromParent(); m.free(); cache.set(j.k, u); if (cache.size > 260) cache.delete(cache.keys().next().value!); j.cb(u); } catch { /* no picture, the label is enough */ } busy = false; run(); }, 12);
}
const ask = (k: string, make: (typeof queue)[0]['make'], cb: (u: string) => void) => { clearTimeout(off); const h = cache.get(k); if (h) return cb(h); queue.push({ k, make, cb }); run(); };
export type View = 'full' | 'head' | 'top' | 'legs' | 'feet' | 'back';
const V: Record<View, [number, number, number]> = { full: [0.98, 5.6, 0.35], head: [1.62, 3.7, 0.35], top: [0.92, 2.6, 0.3], legs: [0.42, 2.5, 0.35], feet: [0.2, 1.75, 0.6], back: [1.05, 3.7, 2.55] };
export function avatarPic(cfg: AvatarCfg, view: View, cb: (u: string) => void) { ask(view + JSON.stringify(cfg), () => { const a = new Avatar({ ...cfg, pet: 0, trail: 0 }, '', false, 256); a.t = 0.6; for (let i = 0; i < 12; i++) a.update(0.05, 'idle'); const [y, d, ry] = V[view]; return { o: a.root, free: () => a.dispose(), y, d, ry }; }, cb); }
export function petPic(id: number, cb: (u: string) => void) { ask('pet' + id, () => { const p = new Pet(id); p.anim(0.2, 0); return { o: p.root, free: () => p.dispose(), y: 0.42, d: 2.35, ry: 0.4 }; }, cb); }
export function ridePic(id: number, cb: (u: string) => void) { ask('ride' + id, () => { const g = makeRide(id); return { o: g, free: () => undefined, y: id === 5 ? 0.85 : id === 3 ? 0.62 : 0.25, d: id === 5 ? 6 : 4.4, ry: 0.8 }; }, cb); }
export function closeBooth() { queue.length = 0; clearTimeout(off); off = window.setTimeout(() => { if (r) { r.dispose(); r.forceContextLoss(); r = null; } }, 15000); }
