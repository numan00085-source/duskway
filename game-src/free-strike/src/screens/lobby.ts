import * as THREE from 'three';
import { $, el, app, showScreen, hideScreen, toast, ICON, avatarHTML, AV_COLORS } from '../core/ui';
import * as store from '../core/store';
import { me, settings, saveSettings, xpNeed, MISSION_DEFS } from '../core/store';
import { audio } from '../core/audio';
import { renderer, canvas, skyDome, fbm, Q, applyQuality } from '../core/gfx';
import { tx } from '../core/textures';
import { SpriteChar } from '../game/sprite';
import { OUTFITS, HELMETS, BACKS, GLOVES, BOOTS, ACCENTS } from '../game/character';
import { WEAPONS, W_ORDER, buildWeapon } from '../game/weapons';

const COSTS = { outfit: [0, 300, 300, 350, 400], helmet: [0, 200, 150, 250], back: [0, 150, 300, 0], gloves: [0, 80, 80, 80], boots: [0, 80, 80, 80], accent: [0, 60, 60, 60, 60] } as Record<string, number[]>;
export type Mode = 'training' | 'solo' | 'duo' | 'squad' | 'ranked';
export function startLobby(): Promise<'training'> {
  return new Promise(resolve => {
    const p = me!; let mode: Mode = 'training', running = true, weaponIdx = 2;
    const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0x1a2850, 24, 330);
    const cam = new THREE.PerspectiveCamera(36, innerWidth / innerHeight, 0.1, 2500);
    const cs = () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }; cs(); addEventListener('resize', cs);
    scene.add(skyDome('#050b22', '#27427e', '#e8905a'));
    // lights
    scene.add(new THREE.HemisphereLight(0xa8c4ff, 0x4a3a2a, 1.5));
    const sun = new THREE.DirectionalLight(0xffc890, 2.1); sun.position.set(-4, 6, 9); sun.castShadow = Q().shadow > 0; sun.shadow.mapSize.set(Q().mapSize || 512, Q().mapSize || 512); const sc = sun.shadow.camera; sc.left = -6; sc.right = 6; sc.top = 7; sc.bottom = -3; sc.far = 30; sun.shadow.bias = -0.0005; scene.add(sun);
    const rim = new THREE.PointLight(0x22e4ff, 60, 16); rim.position.set(3.2, 2.2, 3.0); scene.add(rim);
    const rim2 = new THREE.PointLight(0xffb02e, 40, 14); rim2.position.set(-3.2, 2.0, -2.5); scene.add(rim2);
    const spot = new THREE.SpotLight(0xffffff, 140, 16, 0.55, 0.6); spot.position.set(0, 7, 2.5); spot.target.position.set(0, 0.9, 0); spot.castShadow = false; scene.add(spot, spot.target);
    // ---- operations base dais ----
    const hex = tx('hexfloor', 3, 3), metal = tx('metal', 1, 1);
    const dais = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.9, 0.4, 48), new THREE.MeshStandardMaterial({ map: hex, metalness: 0.6, roughness: 0.4, color: 0xaabbdd })); dais.position.y = -0.2; dais.receiveShadow = true; scene.add(dais);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.04, 8, 72), new THREE.MeshBasicMaterial({ color: 0x22e4ff })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.01; scene.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.025, 8, 60), new THREE.MeshBasicMaterial({ color: 0xffb02e })); ring2.rotation.x = Math.PI / 2; ring2.position.y = 0.012; scene.add(ring2);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(18, 0.5, 14), new THREE.MeshStandardMaterial({ map: tx('metal', 8, 6), metalness: 0.5, roughness: 0.55, color: 0x8a96aa })); deck.position.set(0, -0.65, -1); deck.receiveShadow = true; scene.add(deck);
    // pillars + roof beams + window frame
    const mm = new THREE.MeshStandardMaterial({ map: metal, metalness: 0.7, roughness: 0.4, color: 0x7a8aa4 });
    for (const sx of [-6.5, 6.5]) for (const sz of [-5.2, 3.2]) { const pl = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7, 0.5), mm); pl.position.set(sx, 3.2, sz); pl.castShadow = true; scene.add(pl); const st = new THREE.Mesh(new THREE.BoxGeometry(0.06, 6.4, 0.06), new THREE.MeshBasicMaterial({ color: sz < 0 ? 0x22e4ff : 0xffb02e })); st.position.set(sx + (sx > 0 ? -0.28 : 0.28), 3.2, sz); scene.add(st); }
    for (const sz of [-5.2, 3.2]) { const b = new THREE.Mesh(new THREE.BoxGeometry(14, 0.4, 0.5), mm); b.position.set(0, 6.8, sz); scene.add(b); }
    for (const sx of [-6.5, 6.5]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 8.7), mm); b.position.set(sx, 6.8, -1); scene.add(b); }
    for (let i = -3; i <= 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.2, 8.7), mm); b.position.set(i * 2, 6.95, -1); scene.add(b); }
    // railing along front of deck rear
    for (let i = -8; i <= 8; i++) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 8), mm); post.position.set(i * 1.05, 0.2, -6.6); scene.add(post); }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(17.6, 0.06, 0.08), new THREE.MeshBasicMaterial({ color: 0x22e4ff })); rail.position.set(0, 0.7, -6.6); scene.add(rail);
    // consoles
    function console3(x: number, z: number, ry: number, col: number) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.9, 0.7), mm); b.position.y = 0.45; b.castShadow = true; g.add(b); const sc2 = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.7), new THREE.MeshBasicMaterial({ map: screenTex(col), side: THREE.DoubleSide })); sc2.position.set(0, 1.35, 0.1); sc2.rotation.x = -0.15; g.add(sc2); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); return sc2; }
    const screens = [console3(-5, -3.2, 0.5, 0x22e4ff), console3(5, -3.2, -0.5, 0xffb02e), console3(-5.6, 0.2, 1.2, 0x22e4ff)];
    function screenTex(col: number) { const c = document.createElement('canvas'); c.width = 256; c.height = 120; const x = c.getContext('2d')!; x.fillStyle = '#04101e'; x.fillRect(0, 0, 256, 120); x.strokeStyle = '#' + col.toString(16).padStart(6, '0'); x.lineWidth = 2; x.strokeRect(3, 3, 250, 114); for (let i = 0; i < 9; i++) { x.fillStyle = x.strokeStyle; x.globalAlpha = .6; x.fillRect(12, 14 + i * 11, 20 + ((i * 53) % 150), 5); } x.globalAlpha = 1; x.beginPath(); for (let i = 0; i < 12; i++) x.lineTo(150 + i * 8, 80 - Math.sin(i * 1.3) * 30); x.stroke(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
    // crates + holotable
    const crT = tx('crate', 1, 1); for (const [x, z, s] of [[4.6, -0.6, 0.9], [5.3, 0.4, 0.7], [-5.2, -1.6, 0.8]] as number[][]) { const c = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), new THREE.MeshStandardMaterial({ map: crT, roughness: 0.8 })); c.position.set(x, s / 2, z); c.rotation.y = x; c.castShadow = true; scene.add(c); }
    const holo = new THREE.Group(); holo.position.set(-4.2, 1.3, 0.8); scene.add(holo);
    const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.9, 20), mm); tb.position.set(-4.2, 0.45, 0.8); scene.add(tb);
    const hm = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 2), new THREE.MeshBasicMaterial({ color: 0x22e4ff, wireframe: true, transparent: true, opacity: 0.6 })); holo.add(hm);
    const hm2 = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.01, 6, 40), new THREE.MeshBasicMaterial({ color: 0xffb02e })); hm2.rotation.x = 1.2; holo.add(hm2);
    // ---- island vista ----
    const isl = new THREE.PlaneGeometry(420, 420, 150, 150); isl.rotateX(-Math.PI / 2); const pos = isl.attributes.position as THREE.BufferAttribute, col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i), d = Math.hypot(x, z) / 190, n = fbm(x * 0.018 + 5, z * 0.018 + 5, 5); let h = (1 - d * d) * 34 * (0.35 + n) - 6 + n * 8; if (d > 1) h = -6; pos.setY(i, h);
      const c = new THREE.Color(); if (h < 0.8) c.set(0xd8c088); else if (h < 14) c.set(0x3f7a40).lerp(new THREE.Color(0x2c5a30), n); else if (h < 26) c.set(0x7a736c); else c.set(0xeaf0f8); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    isl.setAttribute('color', new THREE.BufferAttribute(col, 3)); isl.computeVertexNormals();
    const island = new THREE.Mesh(isl, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true })); island.position.set(40, -4, -300); scene.add(island);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), new THREE.MeshStandardMaterial({ map: tx('water', 90, 90), color: 0x6ab8d8, roughness: 0.25, metalness: 0.4, transparent: true, opacity: 0.94 })); sea.rotation.x = -Math.PI / 2; sea.position.y = -5.4; scene.add(sea);
    // city lights + vortex storm
    const storm = new THREE.Group(); storm.position.set(40, 60, -300); scene.add(storm);
    for (let i = 0; i < 9; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(30 + i * 9, 3 + i * .5, 8, 60), new THREE.MeshBasicMaterial({ color: i % 2 ? 0x22e4ff : 0x2a6ac8, transparent: true, opacity: 0.12 })); t.rotation.x = Math.PI / 2; t.position.y = i * 8 - 30; t.scale.set(1, 1, 0.6); storm.add(t); }
    const bolt = new THREE.PointLight(0x66ddff, 0, 400); bolt.position.set(40, 80, -280); scene.add(bolt);
    // dust motes
    const dN = 160, dg = new THREE.BufferGeometry(), dp = new Float32Array(dN * 3); for (let i = 0; i < dN; i++) { dp[i * 3] = (Math.random() - .5) * 14; dp[i * 3 + 1] = Math.random() * 6; dp[i * 3 + 2] = (Math.random() - .5) * 10 - 1; } dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
    const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xffe0b0, size: 0.03, transparent: true, opacity: 0.6 })); scene.add(dust);
    // ---- character ----
    const ch = new SpriteChar(p.loadout); ch.cam = cam; ch.hideWeapon = true; scene.add(ch.root); let yaw = 0.25, targetYaw = 0.25, dragging = false, lastX = 0, idleSpin = 0, anim: 'idle' | 'victory' = 'idle';
    function equip(i: number) { weaponIdx = i; ch.setWeapon(buildWeapon(W_ORDER[i])); }
    equip(2);
    // ---- UI ----
    const ui = el(`<div class="scr" id="lobby"></div>`); app().appendChild(ui);
    function xpPct() { return Math.round(p.xp / xpNeed(p.level) * 100); }
    const MODES: [Mode, string, string, boolean][] = [['training', 'Training', 'Practice range - available now', true], ['solo', 'Solo', 'Needs online servers', false], ['duo', 'Duo', 'Needs online servers', false], ['squad', 'Squad', 'Needs online servers', false], ['ranked', 'Ranked', 'Needs online servers', false]];
    function renderUI() {
      const dm = MISSION_DEFS.map(d => ({ ...d, v: Math.min(d.goal, p.missions[d.id] || 0) })), ready = dm.filter(d => d.v >= d.goal && !p.claimedMissions.includes(d.id)).length;
      ui.innerHTML = `<div class="top"><div class="pf" id="bProf">${avatarHTML(p.avatar, p.name)}<div><div class="pn">${p.name}</div><div class="pid">${p.id}</div></div></div>
      <div class="xpw"><div style="font-size:12px;letter-spacing:.12em"><span style="color:#ffb02e">LV ${p.level}</span> <span style="color:#8fb0d8">${p.xp}/${xpNeed(p.level)} XP</span></div><div class="xpb"><i style="width:${xpPct()}%"></i></div></div><div class="sp"></div>
      <div class="chip">${ICON.coin} ${p.credits}</div><button class="ibtn" id="bNote">${ICON.bell}${ready || !p.claimedDay || p.claimedDay !== store.today() ? '<span class="dot"></span>' : ''}</button><button class="ibtn" id="bSet">${ICON.set}</button></div>
      <div class="left">${[['char', 'Character'], ['inv', 'Inventory'], ['col', 'Collection'], ['mis', 'Missions'], ['evt', 'Events'], ['fr', 'Friends']].map(([k, t]) => `<button class="nb" data-k="${k}">${ICON[k]}<span class="t">${t}</span></button>`).join('')}</div>
      <div class="right">${MODES.map(m => `<button class="md ${m[0] === mode ? 'sel' : ''}" data-m="${m[0]}">${m[1]}<small>${m[2]}</small></button>`).join('')}<button class="md" data-m="mm">Matchmaking<small>Server status</small></button></div>
      <div class="hint">DRAG TO ROTATE ${ch.weapon ? '' : ''}</div>
      <button class="btn am play hd" id="bPlay">${mode === 'training' ? 'Play' : 'Play'}</button>
      <div class="bottom"><div class="panel bc"><b>SEASON 1: VORTEX DAWN</b><br>Level ${p.level}<div class="pr"><i style="width:${xpPct()}%"></i></div></div>
      <div class="panel bc" id="bDaily" style="cursor:pointer"><b>DAILY MISSIONS</b><br>${dm.map(d => `${d.v >= d.goal ? 'Done' : d.v + '/' + d.goal} ${d.title}`).slice(0, 2).join('<br>')}</div>
      <div class="panel bc"><b>EVENT</b><br>No live event yet.<br>Online events need the server.</div>
      <div class="panel bc" id="bRew" style="cursor:pointer"><b>REWARDS</b><br>${p.claimedDay === store.today() ? 'Daily reward claimed' : 'Daily reward ready: tap to claim'}<br>${ready ? ready + ' mission reward(s) ready' : ''}</div></div>`;
      ui.querySelectorAll('.nb').forEach(b => b.addEventListener('click', () => { audio.click(); openPanel((b as HTMLElement).dataset.k!); }));
      ui.querySelectorAll('.md').forEach(b => b.addEventListener('click', () => { audio.click(); const m = (b as HTMLElement).dataset.m!; if (m === 'mm') return openPanel('mm'); mode = m as Mode; if (!MODES.find(x => x[0] === m)![3]) { openPanel('server'); } renderUI(); }));
      $('bPlay').addEventListener('click', () => { audio.confirm(); if (mode === 'training') leave(); else openPanel('server'); });
      $('bSet').addEventListener('click', () => { audio.click(); openPanel('set'); }); $('bNote').addEventListener('click', () => { audio.click(); openPanel('note'); }); $('bProf').addEventListener('click', () => { audio.click(); openPanel('prof'); });
      $('bDaily').addEventListener('click', () => { audio.click(); openPanel('mis'); }); $('bRew').addEventListener('click', () => { audio.click(); claimDaily(); });
      ui.querySelectorAll('button').forEach(b => b.addEventListener('mouseenter', () => audio.hover()));
    }
    function claimDaily() { const r = store.claimDaily(); if (r) { audio.confirm(); toast('+' + r + ' credits: daily reward'); renderUI(); } else toast('Daily reward already claimed. Come back tomorrow.'); }
    // modal system
    let modal: HTMLElement | null = null;
    function closeModal() { if (modal) { modal.remove(); modal = null; } }
    function openPanel(k: string) {
      closeModal(); const body = panelHTML(k); modal = el(`<div class="modal on"><div class="mbox panel">${body}<div style="margin-top:14px;text-align:right"><button class="btn gh" id="mcl">Close</button></div></div></div>`); ui.appendChild(modal);
      $('mcl').addEventListener('click', () => { audio.click(); closeModal(); renderUI(); }); modal.addEventListener('pointerdown', e => { if (e.target === modal) { closeModal(); renderUI(); } });
      bindPanel(k);
    }
    function panelHTML(k: string): string {
      if (k === 'server' || k === 'mm') return `<h3 class="hd" style="color:#ffb02e">Online matches</h3><div style="font-weight:600;line-height:1.55">Solo, Duo, Squad and Ranked need the real multiplayer server, which is built in a later stage. It is not running yet, so matchmaking is not available and there are no online players to show. No fake players or counts are used.<br><br><b style="color:#22e4ff">Training</b> is fully playable now: a practice range with all five weapons, targets, loot and a minimap.</div><div class="row" style="margin-top:12px"><div>Server status<small>Not deployed</small></div><div style="color:#ffb02e">OFFLINE</div></div>`;
      if (k === 'set') return `<h3 class="hd">Settings</h3>
        <span class="lbl">GRAPHICS</span><div class="opts" id="gfxo">${(['low', 'medium', 'high'] as const).map(g => `<div class="op ${settings.gfx === g ? 'sel' : ''}" data-g="${g}">${g.toUpperCase()}</div>`).join('')}</div>
        <span class="lbl">MASTER VOLUME</span><input type="range" id="vm" min="0" max="1" step="0.05" value="${settings.master}"><span class="lbl">MUSIC</span><input type="range" id="vmu" min="0" max="1" step="0.05" value="${settings.music}"><span class="lbl">EFFECTS</span><input type="range" id="vs" min="0" max="1" step="0.05" value="${settings.sfx}">
        <span class="lbl">MOUSE / CAMERA SENSITIVITY</span><input type="range" id="sm" min="0.3" max="2.5" step="0.1" value="${settings.mouse}"><span class="lbl">MOBILE CONTROL SENSITIVITY</span><input type="range" id="st" min="0.3" max="2.5" step="0.1" value="${settings.touch}">
        <span class="lbl">CONTROL LAYOUT</span><div class="opts" id="lay">${(['right', 'left'] as const).map(g => `<div class="op ${settings.layout === g ? 'sel' : ''}" data-l="${g}">${g === 'right' ? 'Right-handed' : 'Left-handed'}</div>`).join('')}</div>
        <span class="lbl">LANGUAGE</span><div class="opts"><div class="op sel">English</div></div><div class="note">More languages are planned.</div>
        <span class="lbl">ACCOUNT</span><div class="row"><div>${p.name}<small>${p.id} - ${p.guest ? 'Guest profile' : 'Local account'}</small></div><button class="btn gh" id="lo">Logout</button></div>
        <span class="lbl">PRIVACY</span><div class="note">Your profile and progress are stored only in this browser on this device. Nothing is sent to any server yet.</div><button class="btn gh" id="wipe" style="margin-top:8px">Delete all local data</button>`;
      if (k === 'note') return `<h3 class="hd">Notifications</h3>${p.claimedDay !== store.today() ? '<div class="row"><div>Daily reward is ready<small>Claim 150 credits from Rewards</small></div></div>' : ''}${MISSION_DEFS.filter(d => (p.missions[d.id] || 0) >= d.goal && !p.claimedMissions.includes(d.id)).map(d => `<div class="row"><div>Mission complete: ${d.title}<small>Open Missions to claim ${d.reward} credits</small></div></div>`).join('')}<div class="row"><div>Welcome to Free Strike<small>Training mode is open. Online modes arrive with the server stage.</small></div></div>`;
      if (k === 'prof') { const acc = p.shots ? Math.round(p.hits / p.shots * 100) : 0; return `<h3 class="hd">${p.name}</h3><div class="row"><div>Player ID</div><div>${p.id}</div></div><div class="row"><div>Level</div><div>${p.level}</div></div><div class="row"><div>Targets destroyed</div><div>${p.kills}</div></div><div class="row"><div>Headshots</div><div>${p.headshots}</div></div><div class="row"><div>Accuracy</div><div>${acc}%</div></div><div class="row"><div>Training sessions</div><div>${p.matches}</div></div><div class="row"><div>Wins (online)</div><div>${p.wins}</div></div><span class="lbl">HISTORY</span>${p.history.length ? p.history.slice(-6).reverse().map(h => `<div class="row"><div>${h.mode}<small>${new Date(h.t).toLocaleString()}</small></div><div>${h.kills} kills</div></div>`).join('') : '<div class="note">No sessions yet.</div>'}`; }
      if (k === 'inv') return `<h3 class="hd">Inventory</h3><div class="note" style="margin:0 0 8px">Pick your display weapon. In Training you can pick up every weapon from the lockers.</div>${W_ORDER.map((id, i) => { const w = WEAPONS[id]; return `<div class="row"><div>${w.name}<small>${w.cat} - ${w.blurb}</small><small>DMG ${w.dmg}${w.pellets > 1 ? 'x' + w.pellets : ''} - RATE ${w.rate}/s - MAG ${w.mag} - RELOAD ${w.reload}s - RANGE ${w.range}m</small></div><button class="btn ${i === weaponIdx ? 'am' : 'gh'}" data-w="${i}">${i === weaponIdx ? 'Equipped' : 'Show'}</button></div>`; }).join('')}`;
      if (k === 'char' || k === 'col') return charPanel();
      if (k === 'mis') return `<h3 class="hd">Missions</h3><span class="lbl">DAILY (resets every day)</span>${MISSION_DEFS.map(d => { const v = Math.min(d.goal, p.missions[d.id] || 0), done = v >= d.goal, cl = p.claimedMissions.includes(d.id); return `<div class="row"><div>${d.title}<small>${v}/${d.goal} - reward ${d.reward} credits + 40 XP</small></div><button class="btn ${done && !cl ? 'am' : 'gh'}" data-c="${d.id}" ${done && !cl ? '' : 'disabled'}>${cl ? 'Claimed' : done ? 'Claim' : 'In progress'}</button></div>`; }).join('')}<span class="lbl">WEEKLY</span><div class="note">Weekly challenges will be added with online progression.</div>`;
      if (k === 'evt') return `<h3 class="hd">Events</h3><div style="font-weight:600;line-height:1.55">There are no live events right now. Events will appear here once the online server and live operations are running.</div>`;
      if (k === 'fr') return `<h3 class="hd">Friends</h3><div class="row"><div>Your player ID<small>Share it with friends later</small></div><div style="color:#22e4ff">${p.id}</div></div><div style="font-weight:600;line-height:1.55;margin-top:10px">Friend search, requests, online status and squad invites need the multiplayer server, which is built in a later stage. They are not available yet and no fake friends are shown.</div>`;
      return '';
    }
    function charPanel() {
      const L = p.loadout; const sect = (title: string, key: keyof typeof L, items: string[] | number[], isColor = false) => `<span class="lbl">${title}</span><div class="opts">${(items as (string | number)[]).map((it, i) => { const unlocked = p.unlocked.includes(key + i), cost = COSTS[key][i], lab = isColor ? `<div class="sw ${L[key] === i ? 'sel' : ''}" data-s="${key}:${i}" style="background:#${(it as number).toString(16).padStart(6, '0')}${unlocked ? '' : ';opacity:.45'}" title="${unlocked ? '' : cost + ' credits'}"></div>` : `<div class="op ${L[key] === i ? 'sel' : ''}" data-s="${key}:${i}">${it}${unlocked ? '' : ' - ' + cost}</div>`; return lab; }).join('')}</div>`;
      return `<h3 class="hd">Character</h3><div class="note" style="margin:0 0 4px">The Vortex Operative skin is your character now; extra outfit options are not wired to it yet. Cosmetics never change damage, speed or health. Locked items show their credit price: tap to buy.</div>${sect('OUTFIT', 'outfit', OUTFITS.map(o => o.name))}${sect('HELMET / HEAD', 'helmet', HELMETS)}${sect('BACK ITEM', 'back', BACKS)}${sect('GLOVES', 'gloves', GLOVES, true)}${sect('BOOTS', 'boots', BOOTS, true)}${sect('ACCENT LIGHTS', 'accent', ACCENTS, true)}`;
    }
    function bindPanel(k: string) {
      const m = modal!;
      m.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { const [key, i] = (b as HTMLElement).dataset.s!.split(':'), idx = +i, id = key + idx;
        if (!p.unlocked.includes(id)) { const cost = COSTS[key][idx]; if (p.credits < cost) { audio.deny(); return toast('Not enough credits (' + cost + ' needed)'); } p.credits -= cost; p.unlocked.push(id); audio.confirm(); toast('Unlocked!'); }
        (p.loadout as any)[key] = idx; store.save(); ch.setLoadout(p.loadout); audio.click(); anim = 'victory'; setTimeout(() => anim = 'idle', 900); closeModal(); openPanel(k); }));
      m.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => { equip(+(b as HTMLElement).dataset.w!); audio.click(); closeModal(); openPanel(k); }));
      m.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => { const r = store.claimMission((b as HTMLElement).dataset.c!); if (r) { audio.confirm(); toast('+' + r + ' credits'); } closeModal(); openPanel(k); }));
      m.querySelectorAll('#gfxo .op').forEach(b => b.addEventListener('click', () => { settings.gfx = (b as HTMLElement).dataset.g as any; saveSettings(); applyQuality(); closeModal(); openPanel(k); audio.click(); }));
      m.querySelectorAll('#lay .op').forEach(b => b.addEventListener('click', () => { settings.layout = (b as HTMLElement).dataset.l as any; saveSettings(); closeModal(); openPanel(k); }));
      const bind = (id: string, f: (v: number) => void) => { const e = document.getElementById(id) as HTMLInputElement | null; if (e) e.addEventListener('input', () => { f(+e.value); saveSettings(); }); };
      bind('vm', v => { settings.master = v; audio.setVol('master', v); }); bind('vmu', v => { settings.music = v; audio.setVol('music', v); }); bind('vs', v => { settings.sfx = v; audio.setVol('sfx', v); audio.click(); }); bind('sm', v => settings.mouse = v); bind('st', v => settings.touch = v);
      const lo = document.getElementById('lo'); if (lo) lo.addEventListener('click', () => { store.logout(); location.reload(); });
      const wp = document.getElementById('wipe'); if (wp) wp.addEventListener('click', () => { if (confirm('Delete all Free Strike data on this device?')) { ['fs_profiles_v1', 'fs_current_v1', 'fs_settings_v1'].forEach(k2 => localStorage.removeItem(k2)); location.reload(); } });
    }
    // drag to rotate
    const down = (e: PointerEvent) => { if ((e.target as HTMLElement).closest('.top,.left,.right,.bottom,.play,.modal')) return; dragging = true; lastX = e.clientX; idleSpin = 0; };
    const move = (e: PointerEvent) => { if (dragging) { targetYaw += (e.clientX - lastX) * 0.012; lastX = e.clientX; } }; const up = () => dragging = false;
    addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up);
    function leave() { running = false; removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('resize', cs); hideScreen(ui, 500).then(() => { ui.remove(); scene.traverse(o => { const m = o as THREE.Mesh; if (m.geometry) m.geometry.dispose(); }); resolve('training'); }); }
    renderUI(); showScreen(ui); audio.playMusic('lobby');
    // ---- loop ----
    const clock = new THREE.Clock(); let flash = 0;
    function frame() {
      if (!running) return; requestAnimationFrame(frame); const dt = Math.min(0.05, clock.getDelta()), t = clock.elapsedTime;
      idleSpin += dt; if (!dragging && idleSpin > 6) targetYaw += (Math.sin(t * 0.3) * 0.0015);
      yaw += (targetYaw - yaw) * Math.min(1, dt * 8); ch.root.rotation.y = yaw; ch.update(dt, anim);
      ring.rotation.z += dt * 0.3; ring2.rotation.z -= dt * 0.5; holo.rotation.y += dt * 0.6; hm2.rotation.z += dt; storm.rotation.y += dt * 0.05; storm.children.forEach((c, i) => c.rotation.z = t * (0.1 + i * 0.02));
      flash -= dt; if (Math.random() < 0.004) flash = 0.25; bolt.intensity = flash > 0 ? 8000 * flash : 0;
      const dpA = dust.geometry.attributes.position as THREE.BufferAttribute; for (let i = 0; i < dN; i++) { let y = dpA.getY(i) + dt * 0.05; if (y > 6) y = 0; dpA.setY(i, y); dpA.setX(i, dpA.getX(i) + Math.sin(t + i) * dt * 0.02); } dpA.needsUpdate = true;
      (sea.material as THREE.MeshStandardMaterial).map!.offset.x = t * 0.004; screens.forEach((s, i) => s.scale.setScalar(1 + Math.sin(t * 2 + i) * 0.01));
      const wide = innerWidth / innerHeight, d = wide < 1 ? 7.4 : 5.6; cam.position.set(Math.sin(t * 0.2) * 0.3, 1.35 + Math.sin(t * 0.25) * 0.03, d); cam.lookAt(0, 1.05, 0);
      renderer.render(scene, cam);
    }
    frame();
    (window as any).__fsLobby = { ch, equip, openPanel, scene, cam };
  });
}
