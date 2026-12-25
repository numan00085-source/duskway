import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Input } from './core/input';
import * as S from './core/store';
import { music, sfx2 } from './core/audio';
import { icon } from './ui/icons';
import { Sky } from './game/sky';
import { Net } from './game/net';
import { grassLevel, clearLawns } from './game/kit';
import { refreshSurfaces, goLite } from './game/surface';
import { playIntro } from './ui/intro';
import { openGate } from './ui/gate';
import { createLoading } from './ui/loading';
import { authScreen } from './ui/auth';
import { Voice } from './game/voice';
import { WORLDS } from './core/worlds';
import * as Fr from './core/friends';
import * as Goals from './core/goals';
import { createLobby } from './worlds/lobby';
import { Ctx, World, WorldId } from './ui/ctx';
const canvas = document.getElementById('cv') as HTMLCanvasElement, ui = document.getElementById('ui')!, q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
/* Quality ladder. The picture always stays sharp: small windows are drawn above screen resolution, and when a device struggles it first loses grass and shadow updates, then extra pixels, and never drops below one real pixel per screen pixel on laptops. */
interface Lv { px: number; sh: number; gr: number } const LV: Lv[] = [{ px: 3.4, sh: 1, gr: 1 }, { px: 2.3, sh: 1, gr: 1 }, { px: 1.7, sh: 2, gr: 0.7 }, { px: 1.3, sh: 3, gr: 0.45 }, { px: 1.0, sh: 3, gr: 0.2 }, { px: 0.8, sh: 4, gr: 0 }];
const START = { low: 4, medium: 1, high: 0 } as const, QK = () => 'mvx.q.v2.' + S.settings.gfx; let lv = -1; const level = () => { if (lv < 0) { let v = NaN; try { v = parseInt(localStorage.getItem(QK()) || '', 10); } catch { /* ignore */ } lv = v >= 0 && v < LV.length ? v : START[S.settings.gfx]; } return lv; };
const setLevel = (v: number) => { lv = v; try { localStorage.setItem(QK(), String(v)); } catch { /* ignore */ } grassLevel(LV[v].gr); resize(); };
const pixels = () => { const a = Math.max(1, innerWidth * innerHeight), d = devicePixelRatio || 1; return Math.min(d > 1.6 ? d : 2, Math.max(a > 1.5e6 ? 0.85 : 1, Math.sqrt(LV[level()].px * 1e6 / a))); };
const gfx = () => { const l = S.settings.gfx; return { shadows: l !== 'low', pr: pixels(), grass: l === 'low' ? 0 : l === 'medium' ? 13000 : 26000, bloom: l === 'high' }; };
let comp: EffectComposer | null = null; function resize() { renderer.setPixelRatio(gfx().pr); renderer.setSize(innerWidth, innerHeight, false); comp?.setPixelRatio(gfx().pr); comp?.setSize(innerWidth, innerHeight); } addEventListener('resize', resize); resize();
const host = location.hostname, url = q.get('ws') && /^(localhost|127\.0\.0\.1)$/.test(host) ? q.get('ws')! : /^(localhost|127\.0\.0\.1)$/.test(host) ? '' : (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/api/mvx/';
const input = new Input(canvas, ui), net = new Net(url), voice = new Voice(net, toast); let world: World | null = null, last = performance.now(), busy = false, tm = 0;
function toast(msg: string) { ui.querySelectorAll('.toast').forEach(t => t.remove()); const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg; ui.appendChild(t); clearTimeout(tm); tm = window.setTimeout(() => t.remove(), 3000); }
const ctx: Ctx = { renderer, input, ui, net, voice, toast, gfx, go(w, o) { void load(w, o); }, cam: () => world?.camera ?? null,
  /* draws one extra-sharp frame and hands it over as a picture */
  snap() { return new Promise((ok, no) => { if (!world) return no(new Error('no world')); const p = renderer.getPixelRatio(); renderer.setPixelRatio(Math.min(3, Math.max(2, 1600 / innerWidth))); renderer.setSize(innerWidth, innerHeight, false); renderer.shadowMap.needsUpdate = true; renderer.render(world.scene, world.camera); canvas.toBlob(b => { renderer.setPixelRatio(p); renderer.setSize(innerWidth, innerHeight, false); b ? ok(URL.createObjectURL(b)) : no(new Error('blob')); }, 'image/png'); }); } };
const NAME = (w: WorldId) => WORLDS.find(x => x.id === w)?.name || 'Lobby';
/* worlds are downloaded when they are first opened, so the start stays light */
type Mk = (c: Ctx, o?: string) => World; const MAKE: Record<WorldId, () => Promise<Mk>> = { lobby: async () => createLobby, hub: async () => (await import('./worlds/hub')).createHub, obby: async () => { const m = await import('./worlds/obby'); return (c, o) => m.createObby(c, (['easy', 'medium', 'hard'].includes(o || '') ? o : 'easy') as 'easy'); }, city: async () => (await import('./worlds/city')).createCity, build: async () => (await import('./worlds/build')).createBuild, petopia: async () => (await import('./worlds/petopia')).createPetopia, kick: async () => (await import('./worlds/sport')).createKick, hoops: async () => (await import('./worlds/sport')).createHoops, tiles: async () => (await import('./worlds/sport')).createTiles, lava: async () => (await import('./worlds/sport')).createLava, blast: async () => (await import('./worlds/action')).createBlast, race: async () => (await import('./worlds/action')).createRace, frost: async () => (await import('./worlds/nature')).createFrost, coral: async () => (await import('./worlds/nature')).createCoral, pines: async () => (await import('./worlds/nature')).createPines, canyon: async () => (await import('./worlds/nature')).createCanyon, neon: async () => (await import('./worlds/modern')).createNeon, moon: async () => (await import('./worlds/modern')).createMoon, savanna: async () => (await import('./worlds/wild')).createSavanna, temple: async () => (await import('./worlds/wild')).createTemple, dunes: async () => (await import('./worlds/wild')).createDunes, ember: async () => (await import('./worlds/wild')).createEmber, fjord: async () => (await import('./worlds/wild')).createFjord, blossom: async () => (await import('./worlds/towns')).createBlossom, windmill: async () => (await import('./worlds/towns')).createWindmill, castle: async () => (await import('./worlds/towns')).createCastle, harvest: async () => (await import('./worlds/towns')).createHarvest, harbor: async () => (await import('./worlds/towns')).createHarbor, mushroom: async () => (await import('./worlds/wonder')).createMushroom, autumn: async () => (await import('./worlds/wonder')).createAutumn, crystal: async () => (await import('./worlds/wonder')).createCrystal, park: async () => (await import('./worlds/wonder')).createPark, cloud: async () => (await import('./worlds/wonder')).createCloud }; const TUNE: Partial<Record<WorldId, import('./core/audio').Tune>> = { lobby: 'hub', hub: 'hub', petopia: 'hub', obby: 'obby', race: 'obby', lava: 'obby', tiles: 'obby', kick: 'city', blast: 'obby', city: 'city', neon: 'city', hoops: 'city', savanna: 'wild', dunes: 'wild', temple: 'wild', ember: 'cave', fjord: 'cave', crystal: 'cave', mushroom: 'cave', blossom: 'east', autumn: 'east', cloud: 'east', castle: 'hub', harbor: 'city', park: 'fair', windmill: 'hub', harvest: 'wild' };
function dispose(s: THREE.Scene) { s.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh || (o as THREE.Points).isPoints) { m.geometry?.dispose(); (o as THREE.InstancedMesh).isInstancedMesh && (o as THREE.InstancedMesh).dispose(); } }); s.environment?.dispose(); (s.children.filter(c => (c as THREE.DirectionalLight).isDirectionalLight) as THREE.DirectionalLight[]).forEach(l => l.shadow.map?.dispose()); }
async function load(w: WorldId, opt?: string, quiet = false) {
  if (busy) return; busy = true; const gt = openGate(ui, w, NAME(w), quiet || w === 'lobby'); await gt.open();
  try {
    const make = await MAKE[w](); const old = world; world = null; old?.exit(); net.on = {}; input.noJump = false; input.grab = w !== 'lobby' && w !== 'build'; input.tipY = w === 'hub' ? 84 : 18; if (!input.grab && document.pointerLockElement) document.exitPointerLock(); if (old) dispose(old.scene); refreshSurfaces(); lv = -1; clearLawns(); grassLevel(LV[level()].gr); resize(); renderer.shadowMap.enabled = gfx().shadows; Sky.hdr = gfx().bloom; world = make(ctx, opt);
    comp = null; if (gfx().bloom) { comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: 4 })); comp.addPass(new RenderPass(world.scene, world.camera)); comp.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.28, 0.6, 0.95)); comp.addPass(new OutputPass()); resize(); }
    world.room ? net.enter(world.room, world.scene) : net.leave(); world.update(0.016); renderer.shadowMap.needsUpdate = true; renderer.render(world.scene, world.camera); music(TUNE[w] || 'build'); at = w; gst = 0; if (w !== 'lobby') Fr.setAt(w === 'obby' ? 'obby-' + (opt || 'easy') : w); (window as unknown as { __mvx: unknown }).__mvx = { ctx, setLevel, level, net, voice, Fr, get world() { return world; }, S, renderer };
  } catch (e) { console.error(e); gt.fail(); busy = false; return; }
  await new Promise(r => setTimeout(r, 60)); last = performance.now(); slow = 0; frames = 0; warm = performance.now(); void gt.close(); busy = false;
}
addEventListener('mvx-note', e => toast((e as CustomEvent<string>).detail)); addEventListener('mvx-friends', e => { const d = (e as CustomEvent<{ kind: string; card?: Fr.Card }>).detail, n = d.card?.n; if (n && d.kind === 'request') toast(`${n} wants to be your friend`); if (n && d.kind === 'accepted') toast(`${n} accepted your friend request`); if (n && d.kind === 'online') toast(`${n} is online`); });
addEventListener('mvx-avatar', () => { world?.avatar?.setCfg(S.me!.avatar); world?.sync?.(); });
let gst = 0, at = 'lobby', slow = 0, frames = 0, warm = 0, fc = 0, good = 0, top = 0; /* once a level was too heavy it is not tried again in this visit, so the picture does not keep changing */ renderer.shadowMap.autoUpdate = false;
function loop() {
  requestAnimationFrame(loop); if (document.hidden) return; const n = performance.now(), raw = (n - last) / 1000, dt = Math.min(0.1, raw); last = n; if (!world) return; world.update(dt); input.frame(); if ((gst += dt) > 1.2) { gst = 0; const l = Goals.claim(at); if (l.length) { const t = document.createElement('div'), n = Goals.stars(at); t.className = 'star glass'; t.innerHTML = `<span>${[0, 1, 2].map(i => `<i class="${i < n ? 'on' : ''}">${icon('star', 30, i < n ? '#ffd66b' : '#7a68b8', i < n)}</i>`).join('')}</span><b>Star earned</b><p>${l.join(', ')}</p>`; ui.appendChild(t); setTimeout(() => t.remove(), 4600); sfx2.gift(); } } const me2 = world.self ? world.self() : null; net.tick(dt, me2); if (me2) voice.tick(me2.x, me2.z); if (!world) return;
  renderer.shadowMap.needsUpdate = fc++ % LV[level()].sh === 0; comp ? comp.render(dt) : renderer.render(world.scene, world.camera);
  if (n - warm > 2500 && raw < 0.5) { slow += raw; if (++frames === 60) { const f = 60 / slow; if (f < 38 && lv < LV.length - 1) { good = 0; top = Math.max(top, lv + 1); setLevel(lv + (f < 22 && lv < LV.length - 2 ? 2 : 1)); warm = n; if (lv >= 4) goLite(); } else if (f > 56 && lv > top) { if (++good > 12) { good = 0; setLevel(lv - 1); warm = n; } } else good = 0; slow = frames = 0; } }
}
async function boot() {
  if (!q.has('nointro')) await playIntro(ui); const L = createLoading(ui, renderer), nap = (ms: number) => new Promise(r => setTimeout(r, q.has('fast') ? 30 : ms));
  L.step('Starting engine', 12, 'checking'); await nap(300); L.step('Loading your profile', 30); await S.resume(); await nap(150); L.step('Checking the game server', 48); let st = 'solo mode'; if (url) try { const c = new AbortController(), t = setTimeout(() => c.abort(), 3500), r = await fetch(url.replace(/^ws/, 'http').replace(/^http:\/\/localhost/, 'http://localhost'), { signal: c.signal }); clearTimeout(t); if (r.ok && (await r.json()).ok) st = 'online'; } catch { /* solo */ } L.step('Checking the game server', 66, st); await nap(250);
  L.step('Preparing worlds', 84); await Promise.all(['kick', 'blast', 'race', 'city', 'coral', 'frost'].map(n => new Promise<void>(r => { const i = new Image(); i.onload = i.onerror = () => r(); i.src = `./thumbs/${n}.jpg`; }))); L.step('Ready', 100); await L.done(); if (!S.me) await authScreen(ui); try { localStorage.setItem('mvx.had.v2', '1'); } catch { /* ignore */ } S.persist(); L.stop(); Fr.start(); if (S.offline) setTimeout(() => toast('The account server cannot be reached. Your progress is saved on this device for now.'), 1500); await load('lobby', undefined, true); requestAnimationFrame(loop);
}
void boot();
