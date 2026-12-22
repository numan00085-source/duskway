import * as THREE from 'three';
import { settings } from './store';
export const canvas = document.getElementById('gl') as HTMLCanvasElement;
export let renderer: THREE.WebGLRenderer;
export function initRenderer() {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: settings.gfx !== 'low', powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  applyQuality(); addEventListener('resize', applyQuality);
}
export const Q = () => ({ low: { pr: 0.75, shadow: 0, mapSize: 0, far: 90, props: 0.5 }, medium: { pr: 1, shadow: 1, mapSize: 1024, far: 150, props: 0.8 }, high: { pr: Math.min(2, devicePixelRatio || 1), shadow: 2, mapSize: 2048, far: 240, props: 1 } }[settings.gfx]);
export function applyQuality() { const q = Q(); renderer.setPixelRatio(Math.min(q.pr, devicePixelRatio || 1)); renderer.setSize(innerWidth, innerHeight, false); renderer.shadowMap.enabled = q.shadow > 0; renderer.shadowMap.type = THREE.PCFSoftShadowMap; }
export function skyTexture(top: string, mid: string, bot: string): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 8; c.height = 256; const x = c.getContext('2d')!; const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, top); g.addColorStop(.55, mid); g.addColorStop(1, bot); x.fillStyle = g; x.fillRect(0, 0, 8, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function skyDome(top: string, mid: string, bot: string, r = 900): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshBasicMaterial({ map: skyTexture(top, mid, bot), side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -10; return m;
}
// Smooth value-noise heightfield used for islands/terrain
function h2(x: number, y: number) { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }
export function vnoise(x: number, y: number) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return (h2(xi, yi) * (1 - u) + h2(xi + 1, yi) * u) * (1 - v) + (h2(xi, yi + 1) * (1 - u) + h2(xi + 1, yi + 1) * u) * v; }
export function fbm(x: number, y: number, o = 4) { let a = 0.5, f = 1, s = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); f *= 2; a *= 0.5; } return s; }
