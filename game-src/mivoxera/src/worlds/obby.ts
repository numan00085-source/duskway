import * as THREE from 'three';
import { Avatar } from '../game/avatar';
import { Player, Solid } from '../game/player';
import { makeSky, cloud } from '../game/sky';
import * as S from '../core/store';
import { Ctx, World } from '../ui/ctx';
import { icon } from '../ui/icons';
import { sfx } from '../core/audio';
type Diff = 'easy' | 'medium' | 'hard';
const P = { easy: { segs: 12, gap: [1.5, 2.5], size: 2.7, beam: 1.5, xp: 60, cr: 40 }, medium: { segs: 20, gap: [2.1, 3.3], size: 2.2, beam: 1.15, xp: 120, cr: 80 }, hard: { segs: 28, gap: [2.7, 4.1], size: 1.8, beam: 0.9, xp: 200, cr: 150 } };
interface Plat { x: number; y: number; z: number; w: number; d: number; c: number; mv?: { ax: 'x' | 'y'; amp: number; per: number; ph: number }; ck?: number; fin?: boolean }
const COLS = [0x2f7bff, 0xff4d6d, 0xffb020, 0x2fd08a, 0x8a5cff, 0x22c8e8, 0xff6fb0];
function gen(diff: Diff) {
  const q = P[diff]; let seed = diff === 'easy' ? 11 : diff === 'medium' ? 23 : 37; const r = (a: number, b: number) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
  const pl: Plat[] = [{ x: 0, y: 0, z: 0, w: 8, d: 8, c: 0x5fe8ff }]; let cz = -4, cx = 0, cy = 0, ci = 0, ck = 0; const stars: THREE.Vector3[] = []; const cks: { pos: THREE.Vector3 }[] = [{ pos: new THREE.Vector3(0, 0.1, 0) }];
  const gp = () => r(q.gap[0], q.gap[1]);
  const put = (w: number, d: number, dx: number, dy: number, gap: number, mv?: Plat['mv']) => { const z = cz - gap - d / 2; cx = Math.max(-5, Math.min(5, cx + dx)); cy = Math.max(0, Math.min(14, cy + dy)); const p: Plat = { x: cx, y: cy, z, w, d, c: COLS[ci++ % COLS.length], mv }; pl.push(p); cz = z - d / 2; return p; };
  for (let s = 0; s < q.segs; s++) {
    const t = Math.floor(r(0, 5.99)); const lowBias = cy > 5 ? -0.5 : 0;
    if (t === 0 || t === 5) { const n = 3 + Math.floor(r(0, 3)); for (let i = 0; i < n; i++) { const p = put(q.size, q.size, r(-1.8, 1.8), r(-0.3 + lowBias, 0.55), gp()); if (r(0, 1) < 0.3) stars.push(new THREE.Vector3(p.x, p.y + 1.5, p.z)); } }
    else if (t === 1) { const p = put(q.beam, 9 + r(0, 4), 0, 0, 2.0); if (r(0, 1) < 0.5) stars.push(new THREE.Vector3(p.x, p.y + 1.5, p.z)); }
    else if (t === 2) { const m = put(3, 3, 0, 0, 2.0, { ax: 'x', amp: 3.1, per: 4.4, ph: r(0, 6) }); const p = put(3.2, 3.2, 0, 0, 2.2); cx = m.x; if (r(0, 1) < 0.5) stars.push(new THREE.Vector3(p.x, p.y + 1.5, p.z)); }
    else if (t === 3) { const n = 4; for (let i = 0; i < n; i++) put(2.6, 2.4, r(-0.8, 0.8), 0.7, 1.2 + i * 0.1); stars.push(new THREE.Vector3(cx, cy + 1.5, cz + 1.2)); }
    else { const base = cy; const l = put(3, 3, 0, 0, 2.0, { ax: 'y', amp: 1.9, per: 5, ph: 0 }); l.y = base + 1.5; const p = put(3.2, 3.2, 0, 0, 2.0); p.y = base + 3.0; cy = p.y; }
    if (s % 5 === 4 && s < q.segs - 1) { ck++; const p = put(5, 5, 0, 0, 2.2); p.c = 0xffd23f; p.ck = ck; cks.push({ pos: new THREE.Vector3(p.x, p.y + 0.1, p.z) }); }
  }
  const f = put(10, 10, 0, 0, 2.6); f.c = 0xffd23f; f.fin = true; return { pl, stars, cks, fin: f };
}
export function createObby(ctx: Ctx, diff: Diff): World {
  const me = S.me!, course = gen(diff); const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xbfe4ff, 80, 380); scene.background = new THREE.Color(0xbfe4ff);
  scene.add(makeSky(0x2f7bff, 0x9fd4ff, 0xffe9c8)); scene.add(new THREE.HemisphereLight(0xdff0ff, 0x8a7ad0, 1.35));
  const sun = new THREE.DirectionalLight(0xfff4de, 2.6); sun.castShadow = ctx.gfx().shadows; sun.shadow.mapSize.set(2048, 2048); const sc = sun.shadow.camera; sc.left = -24; sc.right = 24; sc.top = 24; sc.bottom = -24; sc.far = 100; sun.shadow.bias = -0.0005; scene.add(sun, sun.target);
  const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 1500);
  for (let i = 0; i < 14; i++) scene.add(cloud((i % 2 ? 1 : -1) * (40 + i * 8), 10 + (i * 7) % 40, -i * 30 - 20, 1.4));
  const solids: Solid[] = []; const movers: { p: Plat; mesh: THREE.Group; s: Solid; base: THREE.Vector3 }[] = [];
  course.pl.forEach(p => { const g = new THREE.Group(); const col = new THREE.Color(p.c); const body = new THREE.Mesh(new THREE.BoxGeometry(p.w, 0.6, p.d), new THREE.MeshStandardMaterial({ color: col, roughness: 0.55, emissive: col, emissiveIntensity: 0.12 })); body.position.y = -0.3; body.castShadow = body.receiveShadow = true; g.add(body);
    const top = new THREE.Mesh(new THREE.BoxGeometry(p.w - 0.3, 0.06, p.d - 0.3), new THREE.MeshStandardMaterial({ color: col.clone().lerp(new THREE.Color(0xffffff), 0.55), roughness: 0.4 })); top.position.y = 0.01; g.add(top);
    if (p.mv) { const st = new THREE.Mesh(new THREE.BoxGeometry(p.w * 0.5, 0.05, 0.25), new THREE.MeshBasicMaterial({ color: 0xffffff })); st.position.y = 0.06; g.add(st); }
    if (p.ck !== undefined || p.x === 0 && p.z === 0) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 8), new THREE.MeshStandardMaterial({ color: 0xdddddd })); pole.position.set(p.w / 2 - 0.5, 1.2, 0); g.add(pole); const fl = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.7), new THREE.MeshBasicMaterial({ color: p.ck !== undefined ? 0x3ddc84 : 0x5fe8ff, side: THREE.DoubleSide })); fl.position.set(p.w / 2 - 1.05, 2.0, 0); fl.rotation.y = Math.PI / 2; g.add(fl); fl.userData.flag = true; }
    g.position.set(p.x, p.y, p.z); scene.add(g); const s: Solid = { min: new THREE.Vector3(p.x - p.w / 2, p.y - 0.6, p.z - p.d / 2), max: new THREE.Vector3(p.x + p.w / 2, p.y, p.z + p.d / 2), delta: new THREE.Vector3() }; solids.push(s); if (p.mv) movers.push({ p, mesh: g, s, base: new THREE.Vector3(p.x, p.y, p.z) }); });
  // trophy
  const f = course.fin; const trophy = new THREE.Mesh(new THREE.TorusKnotGeometry(0.8, 0.26, 80, 12), new THREE.MeshStandardMaterial({ color: 0xffd23f, metalness: 0.8, roughness: 0.25, emissive: 0xffa500, emissiveIntensity: 0.4 })); trophy.position.set(f.x, f.y + 2.2, f.z); scene.add(trophy);
  const finRing = new THREE.Mesh(new THREE.RingGeometry(2.8, 3.2, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.6 })); finRing.rotation.x = -Math.PI / 2; finRing.position.set(f.x, f.y + 0.1, f.z); scene.add(finRing);
  const starMeshes = course.stars.map(v => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), new THREE.MeshStandardMaterial({ color: 0xffe14a, emissive: 0xffc200, emissiveIntensity: 1, metalness: 0.3, roughness: 0.3 })); m.position.copy(v); m.scale.y = 1.3; scene.add(m); return m; });
  const got = new Set<number>(); let stage = 0;
  const avatar = new Avatar(me.avatar, me.display); scene.add(avatar.root); const player = new Player(avatar); let spawn = course.cks[0].pos.clone(); player.pos.set(0, 0.1, 0); player.face = Math.PI;
  let yaw = 0, pitch = 0.4, dist = 8.5, time = 0, started = false, finished = false, falls = 0; const camPos = new THREE.Vector3(0, 6, 9); let confetti: THREE.Points | null = null; let cvel: Float32Array;
  const maxY = Math.min(...course.pl.map(p => p.y)) - 16; const el = document.createElement('div'); el.className = 'layer'; el.style.pointerEvents = 'none';
  el.innerHTML = `<div style="position:absolute;top:10px;left:10px;right:10px;display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><div class="glass" style="padding:8px 14px;pointer-events:auto;font-weight:800;line-height:1.5;font-size:14px"><div style="font-size:11px;letter-spacing:.14em;opacity:.7">SKYBOUND OBBY &middot; ${diff.toUpperCase()}</div><div>${icon('clock', 16)} <span id="ot">0:00.0</span> &nbsp; ${icon('star', 16, '#ffd23f', true)} <span id="os">0</span>/${course.stars.length} &nbsp; ${icon('flag', 16)} <span id="oc">0</span>/${course.cks.length - 1}</div></div>
  <div style="display:flex;gap:8px"><div class="glass" style="padding:8px 12px;font-size:12px;font-weight:800;pointer-events:auto">Solo run &middot; online races need the server (not built)</div><button class="btn sm" id="om" style="pointer-events:auto">${icon('home', 16)} Hub</button></div></div>
  <div id="orr" style="position:absolute;bottom:90px;left:50%;transform:translateX(-50%)"></div>`;
  ctx.ui.appendChild(el); const $ = (id: string) => el.querySelector('#' + id) as HTMLElement; (el.querySelector('#om') as HTMLElement).onclick = () => ctx.go('hub');
  const fmt = (t: number) => { const m = Math.floor(t / 60); return m + ':' + (t % 60).toFixed(1).padStart(4, '0'); };
  const respawn = () => { falls++; player.teleport(spawn.clone().add(new THREE.Vector3(0, 0.6, 0))); sfx.fall(); };
  function finish() {
    finished = true; player.locked = true; sfx.win(); const best = me.obby.best[diff]; const isBest = !best || time < best; if (isBest) me.obby.best[diff] = time; const runs = (me.obby.runs[diff] ||= []); runs.push(time); runs.sort((a, b) => a - b); me.obby.runs[diff] = runs.slice(0, 5); me.obby.done++; me.missions.done++;
    const sc2 = got.size, xp = P[diff].xp + sc2 * 5, cr = P[diff].cr + sc2 * 2, up = S.addReward(xp, cr); S.persist();
    const pos = new Float32Array(300 * 3); cvel = new Float32Array(300 * 3); const col = new Float32Array(300 * 3); for (let i = 0; i < 300; i++) { pos.set([f.x, f.y + 2, f.z], i * 3); cvel.set([(Math.random() - 0.5) * 9, 6 + Math.random() * 8, (Math.random() - 0.5) * 9], i * 3); new THREE.Color(COLS[i % 7]).toArray(col, i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); confetti = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.25, vertexColors: true })); scene.add(confetti);
    const d = document.createElement('div'); d.className = 'layer'; d.style.cssText = 'display:grid;place-items:center;background:rgba(3,6,24,.5);pointer-events:auto;z-index:30';
    d.innerHTML = `<div class="glass" style="padding:24px;width:min(92vw,400px);text-align:center"><div style="font-size:12px;letter-spacing:.3em;opacity:.7">COURSE COMPLETE</div><div style="font-size:38px;font-weight:900;margin:6px 0">${fmt(time)}</div>${isBest ? '<div style="color:#7dffb5;font-weight:900">NEW PERSONAL BEST</div>' : '<div style="opacity:.75;font-size:13px">Best ' + fmt(me.obby.best[diff]) + '</div>'}
    <div style="margin:14px 0;display:flex;justify-content:center;gap:16px;font-weight:800;font-size:14px"><span>${icon('star', 16, '#ffd23f', true)} ${sc2}/${course.stars.length}</span><span>Falls ${falls}</span><span style="color:#ffd86a">+${xp} XP &nbsp; +${cr} ${icon('coin', 14, '#ffd86a')}</span></div>${up ? '<div style="color:#5fe8ff;font-weight:900;margin-bottom:8px">LEVEL UP</div>' : ''}
    <div style="text-align:left;font-size:12.5px;background:rgba(255,255,255,.06);border-radius:12px;padding:10px 14px;margin-bottom:14px"><b style="letter-spacing:.1em;font-size:11px;opacity:.7">YOUR TOP TIMES (this device)</b>${me.obby.runs[diff].map((x, i) => `<div style="display:flex;justify-content:space-between"><span>${i + 1}.</span><span>${fmt(x)}</span></div>`).join('')}</div>
    <div style="display:flex;gap:8px"><button class="btn ghost" id="ra" style="flex:1">Play again</button><button class="btn" id="rh" style="flex:1">Back to hub</button></div></div>`;
    ctx.ui.appendChild(d); (d.querySelector('#ra') as HTMLElement).onclick = () => { d.remove(); ctx.go('obby', diff); }; (d.querySelector('#rh') as HTMLElement).onclick = () => { d.remove(); ctx.go('hub'); }; (el as HTMLElement & { _d?: HTMLElement })._d = d;
  }
  function update(dt: number) {
    const t = performance.now() / 1000; movers.forEach(m => { const o = m.p.mv!, ph = Math.sin(t * 6.283 / o.per + o.ph) * o.amp, nx = o.ax === 'x' ? m.base.x + ph : m.base.x, ny = o.ax === 'y' ? m.base.y + ph : m.base.y; m.s.delta.set(nx - m.mesh.position.x, ny - m.mesh.position.y, 0); m.mesh.position.set(nx, ny, m.base.z); m.s.min.set(nx - m.p.w / 2, ny - 0.6, m.base.z - m.p.d / 2); m.s.max.set(nx + m.p.w / 2, ny, m.base.z + m.p.d / 2); });
    const look = ctx.input.takeLook(); yaw += look.yaw * S.settings.sens; pitch = Math.max(-0.1, Math.min(1.3, pitch - look.pitch * S.settings.sens)); dist = Math.max(4, Math.min(16, dist + look.zoom));
    const a = ctx.input.axis(); if (!started && (a.x || a.z)) started = true; if (started && !finished) time += dt;
    player.step(dt, a.x, a.z, yaw, ctx.input.takeJump(), solids); movers.forEach(m => m.s.delta.set(0, 0, 0));
    if (player.pos.y < maxY && !finished) respawn();
    course.stars.forEach((v, i) => { const m = starMeshes[i]; if (got.has(i)) return; m.rotation.y += dt * 2.2; m.position.y = v.y + Math.sin(t * 3 + i) * 0.15; if (player.pos.distanceTo(new THREE.Vector3(v.x, v.y - 1.1, v.z)) < 1.3) { got.add(i); m.visible = false; me.obby.stars++; me.missions.stars++; sfx.star(); } });
    for (let i = stage + 1; i < course.cks.length; i++) { const c = course.cks[i].pos; if (Math.hypot(player.pos.x - c.x, player.pos.z - c.z) < 3 && Math.abs(player.pos.y - c.y) < 2) { stage = i; spawn = c.clone(); sfx.check(); ctx.toast('Checkpoint ' + i + ' saved'); } }
    if (!finished && started && stage >= course.cks.length - 1 && Math.hypot(player.pos.x - f.x, player.pos.z - f.z) < 4 && Math.abs(player.pos.y - f.y) < 2) finish();
    trophy.rotation.y += dt; trophy.position.y = f.y + 2.2 + Math.sin(t * 2) * 0.2;
    if (confetti) { const p = confetti.geometry.attributes.position as THREE.BufferAttribute; for (let i = 0; i < 300; i++) { cvel[i * 3 + 1] -= 14 * dt; p.setXYZ(i, p.getX(i) + cvel[i * 3] * dt, p.getY(i) + cvel[i * 3 + 1] * dt, p.getZ(i) + cvel[i * 3 + 2] * dt); } p.needsUpdate = true; }
    $('ot').textContent = fmt(time); $('os').textContent = String(got.size); $('oc').textContent = String(stage);
    const cp = new THREE.Vector3(player.pos.x + Math.sin(yaw) * Math.cos(pitch) * dist, player.pos.y + 1.6 + Math.sin(pitch) * dist, player.pos.z + Math.cos(yaw) * Math.cos(pitch) * dist); camPos.lerp(cp, Math.min(1, dt * 9)); camera.position.copy(camPos); camera.lookAt(player.pos.x, player.pos.y + 1.4, player.pos.z);
    sun.position.set(player.pos.x + 22, player.pos.y + 36, player.pos.z + 16); sun.target.position.copy(player.pos); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  }
  return { scene, camera, update, dbg: { player, fin: f, cks: course.cks }, exit() { el.remove(); (el as HTMLElement & { _d?: HTMLElement })._d?.remove(); S.persist(); } };
}
