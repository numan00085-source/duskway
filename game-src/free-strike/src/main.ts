import './style.css';
import * as THREE from 'three';
import { runIntro } from './screens/intro';
import { runLoading } from './screens/loading';
import { runAuth } from './screens/auth';
import { startLobby } from './screens/lobby';
import { audio } from './core/audio';
import { settings, me } from './core/store';
import { TEX_NAMES, makeTexture } from './core/textures';
import { initRenderer, renderer } from './core/gfx';
import { Task } from './core/loader';
import { Character } from './game/character';
import { WEAPONS, W_ORDER, buildWeapon } from './game/weapons';
import { runTraining, prepareTraining } from './game/training';

const SERVER_URL = '' as string; // set when the multiplayer server exists (Stage 13)
async function main() {
  const q = location.search, fast = /[?&]fast=/.test(q), skipIntro = /[?&]nointro=/.test(q);
  if (!skipIntro) await runIntro();
  initRenderer();
  const tasks: Task[] = [
    { label: 'Loading game fonts', group: 'assets', weight: 2, run: async () => { await Promise.all([document.fonts.load('28px Lilita'), document.fonts.load('800 16px Exo')]); } },
    ...TEX_NAMES.map(n => ({ label: 'Generating texture: ' + n, group: 'assets' as const, weight: 1, run: () => { makeTexture(n); } })),
    { label: 'Starting audio engine', group: 'assets', weight: 1, run: () => { audio.init(); audio.setVol('master', settings.master); audio.setVol('music', settings.music); audio.setVol('sfx', settings.sfx); } },
    { label: 'Connecting to servers', group: 'server', weight: 2, run: async () => { if (!SERVER_URL) { await new Promise(r => setTimeout(r, fast ? 10 : 500)); return 'offline'; } const c = new AbortController(); setTimeout(() => c.abort(), 4000); const r = await fetch(SERVER_URL + '/health', { signal: c.signal }); if (!r.ok) throw new Error('bad'); } },
    { label: 'Building characters and weapons', group: 'battlefield', weight: 3, run: () => { const sc = new THREE.Scene(); const c = new Character({ outfit: 0, helmet: 0, back: 0, gloves: 0, boots: 0, accent: 0 }); sc.add(c.root); W_ORDER.forEach(w => sc.add(buildWeapon(w))); sc.add(new THREE.HemisphereLight(0xffffff, 0x444444, 1)); renderer.compile(sc, new THREE.PerspectiveCamera()); } },
    { label: 'Preparing training battlefield', group: 'battlefield', weight: 5, run: () => { prepareTraining(); } }
  ];
  await runLoading(tasks);
  await runAuth();
  for (;;) { await startLobby(); await runTraining(); }
}
main().catch(e => { console.error(e); document.body.insertAdjacentHTML('beforeend', '<pre style="position:fixed;z-index:99;color:#f66;top:0;left:0;padding:10px">' + String(e) + '</pre>'); });
void me; void WEAPONS;
