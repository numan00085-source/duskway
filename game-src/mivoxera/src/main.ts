import * as THREE from 'three';
import { Input } from './core/input';
import * as S from './core/store';
import { playIntro } from './ui/intro';
import { createLoading } from './ui/loading';
import { authScreen } from './ui/auth';
import { createHub } from './worlds/hub';
import { createObby } from './worlds/obby';
import { Ctx, World } from './ui/ctx';
const canvas = document.getElementById('cv') as HTMLCanvasElement, ui = document.getElementById('ui')!;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const gfx = () => ({ shadows: S.settings.gfx !== 'low', pr: S.settings.gfx === 'low' ? 1 : S.settings.gfx === 'medium' ? Math.min(devicePixelRatio, 1.5) : Math.min(devicePixelRatio, 2) });
function resize() { renderer.setPixelRatio(gfx().pr); renderer.setSize(innerWidth, innerHeight, false); }
addEventListener('resize', resize); resize();
const input = new Input(canvas, ui);
let world: (World & { hud?: unknown }) | null = null; let last = performance.now(); let running = false;
function toast(msg: string) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; ui.appendChild(t); setTimeout(() => t.remove(), 2600); }
const ctx: Ctx = { renderer, input, ui, toast, gfx, go(w, opt) { void load(w, opt); } };
async function load(w: 'hub' | 'obby', opt?: string) {
  world?.exit(); world = null; resize(); renderer.shadowMap.enabled = gfx().shadows;
  const cv = document.createElement('div'); cv.className = 'layer'; cv.style.cssText = 'background:#050a28;z-index:80;display:grid;place-items:center;font-weight:900;letter-spacing:.3em;transition:opacity .4s'; cv.textContent = 'LOADING'; ui.appendChild(cv); await new Promise(r => setTimeout(r, 60));
  world = w === 'hub' ? createHub(ctx) : createObby(ctx, (opt as 'easy' | 'medium' | 'hard') || 'easy'); world.update(0.016); renderer.compile(world.scene, world.camera);
  cv.style.opacity = '0'; setTimeout(() => cv.remove(), 420); (window as unknown as { __mvx: unknown }).__mvx = { ctx, get world() { return world; }, S };
}
function loop() { const n = performance.now(), dt = Math.min(0.05, (n - last) / 1000); last = n; if (world) { world.update(dt); renderer.render(world.scene, world.camera); } requestAnimationFrame(loop); }
async function boot() {
  const q = new URLSearchParams(location.search);
  if (!q.has('nointro')) await playIntro(ui);
  const L = createLoading(ui, renderer); const sleep = (ms: number) => new Promise(r => setTimeout(r, q.has('fast') ? 5 : ms));
  L.step('Starting engine', 8, 'checking'); await sleep(350);
  L.step('Preparing renderer', 22); renderer.compile(L.scene, new THREE.PerspectiveCamera()); await sleep(300);
  L.step('Checking online server', 38); let srv = 'offline (local mode)'; try { const c = new AbortController(); setTimeout(() => c.abort(), 1200); const cfg = (window as unknown as { MIVOXERA_SERVER?: string }).MIVOXERA_SERVER; if (cfg) { const r = await fetch(cfg + '/health', { signal: c.signal }); srv = r.ok ? 'online' : 'offline (local mode)'; } } catch { /* offline */ }
  L.step('Server: ' + srv, 52, srv); await sleep(350);
  L.step('Loading your profile', 68); S.resume(); await sleep(300);
  L.step('Building avatars and materials', 84); await sleep(350);
  L.step('Ready', 100); await L.done();
  if (!S.me) await authScreen(ui);
  S.persist(); await load('hub'); if (!running) { running = true; requestAnimationFrame(loop); }
}
void boot();
