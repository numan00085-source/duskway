import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Input } from './core/input';
import * as S from './core/store';
import { music } from './core/audio';
import { Sky } from './game/sky';
import { Net } from './game/net';
import { playIntro } from './ui/intro';
import { createLoading } from './ui/loading';
import { authScreen } from './ui/auth';
import { createHub } from './worlds/hub';
import { createObby } from './worlds/obby';
import { createCity } from './worlds/city';
import { createBuild } from './worlds/build';
import { Ctx, World, WorldId } from './ui/ctx';
const canvas = document.getElementById('cv') as HTMLCanvasElement, ui = document.getElementById('ui')!, q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
let auto = 1; const gfx = () => { const l = S.settings.gfx; return { shadows: l !== 'low', pr: Math.min(devicePixelRatio, l === 'low' ? 1 : l === 'medium' ? 1.5 : 2) * auto, grass: l === 'low' ? 0 : l === 'medium' ? 7000 : 18000, bloom: l === 'high' }; };
let comp: EffectComposer | null = null; function resize() { renderer.setPixelRatio(gfx().pr); renderer.setSize(innerWidth, innerHeight, false); comp?.setPixelRatio(gfx().pr); comp?.setSize(innerWidth, innerHeight); } addEventListener('resize', resize); resize();
const host = location.hostname, url = q.get('ws') && /^(localhost|127\.0\.0\.1)$/.test(host) ? q.get('ws')! : /^(localhost|127\.0\.0\.1)$/.test(host) ? '' : (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/api/mvx/';
const input = new Input(canvas, ui), net = new Net(url); let world: World | null = null, last = performance.now(), busy = false, tm = 0;
function toast(msg: string) { ui.querySelectorAll('.toast').forEach(t => t.remove()); const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg; ui.appendChild(t); clearTimeout(tm); tm = window.setTimeout(() => t.remove(), 3000); }
const ctx: Ctx = { renderer, input, ui, net, toast, gfx, go(w, o) { void load(w, o); } };
const NAME: Record<WorldId, string> = { hub: 'MIVOXERA Hub', obby: 'Skybound Obby', city: 'Nova City', build: 'Buildverse' };
function dispose(s: THREE.Scene) { s.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh || (o as THREE.Points).isPoints) { m.geometry?.dispose(); (o as THREE.InstancedMesh).isInstancedMesh && (o as THREE.InstancedMesh).dispose(); } }); s.environment?.dispose(); (s.children.filter(c => (c as THREE.DirectionalLight).isDirectionalLight) as THREE.DirectionalLight[]).forEach(l => l.shadow.map?.dispose()); }
async function load(w: WorldId, opt?: string) {
  if (busy) return; busy = true; const cv = document.createElement('div'); cv.className = 'layer'; cv.style.cssText = 'background:#101a48;z-index:80;display:grid;place-items:center;font-weight:800;font-size:22px;opacity:0;transition:opacity .25s'; cv.innerHTML = `<div style="text-align:center">${NAME[w]}<div style="width:190px;height:6px;border-radius:5px;background:rgba(255,255,255,.16);margin:16px auto 0;overflow:hidden"><i style="display:block;height:100%;width:40%;border-radius:5px;background:linear-gradient(90deg,#2f7bff,#5fe8ff);animation:ldm 1s linear infinite"></i></div></div><style>@keyframes ldm{from{transform:translateX(-100%)}to{transform:translateX(260%)}}</style>`; ui.appendChild(cv); void cv.offsetWidth; cv.style.opacity = '1'; await new Promise(r => setTimeout(r, 280));
  try {
    const old = world; world = null; old?.exit(); net.on = {}; input.noJump = false; if (old) dispose(old.scene); resize(); renderer.shadowMap.enabled = gfx().shadows; Sky.hdr = gfx().bloom; world = w === 'hub' ? createHub(ctx) : w === 'city' ? createCity(ctx) : w === 'build' ? createBuild(ctx) : createObby(ctx, (opt as 'easy') || 'easy');
    comp = null; if (gfx().bloom) { comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: 4 })); comp.addPass(new RenderPass(world.scene, world.camera)); comp.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.28, 0.6, 0.95)); comp.addPass(new OutputPass()); resize(); }
    world.room ? net.enter(world.room, world.scene) : net.leave(); world.update(0.016); music(w === 'hub' ? 'hub' : w); (window as unknown as { __mvx: unknown }).__mvx = { ctx, net, get world() { return world; }, S, renderer };
  } catch (e) { console.error(e); cv.innerHTML = '<div style="text-align:center;padding:20px">This world could not be opened on your device.<br><button class="btn" style="margin-top:16px" onclick="location.reload()">Reload</button></div>'; busy = false; return; }
  last = performance.now(); cv.style.opacity = '0'; setTimeout(() => cv.remove(), 320); busy = false; slow = 0; frames = 0; warm = performance.now();
}
addEventListener('mvx-avatar', () => { world?.avatar?.setCfg(S.me!.avatar); });
let slow = 0, frames = 0, warm = 0; function loop() { requestAnimationFrame(loop); if (document.hidden) return; const n = performance.now(), raw = (n - last) / 1000, dt = Math.min(0.1, raw); last = n; if (!world) return; world.update(dt); input.frame(); net.tick(dt, world.self ? world.self() : null); if (world) comp ? comp.render(dt) : renderer.render(world.scene, world.camera);
  /* adaptive resolution keeps weaker laptops and phones smooth */ if (n - warm > 3000 && raw < 0.5) { slow += raw; if (++frames === 90) { const f = 90 / slow; if (f < 33 && auto > 0.55) { auto = Math.max(0.55, auto - 0.15); resize(); } else if (f > 57 && auto < 1) { auto = Math.min(1, auto + 0.08); resize(); } slow = frames = 0; } } }
async function boot() {
  if (!q.has('nointro')) await playIntro(ui); const L = createLoading(ui, renderer), nap = (ms: number) => new Promise(r => setTimeout(r, q.has('fast') ? 30 : ms));
  L.step('Starting engine', 12, 'checking'); await nap(300); L.step('Loading your profile', 30); S.resume(); await nap(250); L.step('Checking the game server', 48); let st = 'solo mode'; if (url) try { const c = new AbortController(), t = setTimeout(() => c.abort(), 3500), r = await fetch(url.replace(/^ws/, 'http').replace(/^http:\/\/localhost/, 'http://localhost'), { signal: c.signal }); clearTimeout(t); if (r.ok && (await r.json()).ok) st = 'online'; } catch { /* solo */ } L.step('Checking the game server', 66, st); await nap(250);
  L.step('Preparing worlds', 84); await Promise.all(['obby', 'city', 'build'].map(n => new Promise<void>(r => { const i = new Image(); i.onload = i.onerror = () => r(); i.src = `./thumbs/${n}.jpg`; }))); L.step('Ready', 100); await L.done(); if (!S.me) await authScreen(ui); S.persist(); L.stop(); await load('hub'); requestAnimationFrame(loop);
}
void boot();
