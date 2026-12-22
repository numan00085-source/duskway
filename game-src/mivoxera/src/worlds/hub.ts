import * as THREE from 'three';
import { Avatar, nameSprite } from '../game/avatar';
import { Player, Solid } from '../game/player';
import { makeSky, stars, cloud } from '../game/sky';
import * as S from '../core/store';
import { Ctx, World } from '../ui/ctx';
import { mountHud, Hud } from '../ui/hud';
import { openEditor } from '../ui/editor';
import { WORLDS } from '../core/worlds';
import { sfx } from '../core/audio';
const R = 26;
export function createHub(ctx: Ctx): World & { hud: Hud } {
  const me = S.me!; const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0x2a3a8a, 70, 330);
  scene.add(makeSky(0x0b1450, 0x5a5ad0, 0xffb59a), stars(500));
  scene.add(new THREE.HemisphereLight(0xcfdcff, 0x5a4a9a, 1.25));
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.6); sun.position.set(30, 44, 22); const g = ctx.gfx(); sun.castShadow = g.shadows; sun.shadow.mapSize.set(2048, 2048); const sc = sun.shadow.camera; sc.left = -40; sc.right = 40; sc.top = 40; sc.bottom = -40; sc.far = 140; sun.shadow.bias = -0.0004; scene.add(sun);
  const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 1500);
  const solids: Solid[] = []; const zero = new THREE.Vector3(); const wmat = (c: number, r = 0.8) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const add = <T extends THREE.Object3D>(o: T) => { scene.add(o); return o; };
  const mk = (geo: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, cast = true, recv = true) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = recv; scene.add(o); return o; };
  const solid = (x: number, y0: number, z: number, w: number, h: number, d: number) => solids.push({ min: new THREE.Vector3(x - w / 2, y0, z - d / 2), max: new THREE.Vector3(x + w / 2, y0 + h, z + d / 2), delta: zero });
  // island
  mk(new THREE.CylinderGeometry(R, R - 1.2, 1.6, 64), wmat(0x58d27a, 0.95), 0, -0.8, 0); mk(new THREE.CylinderGeometry(R + 0.4, R + 0.4, 0.5, 64, 1, true), wmat(0xe8d9a0), 0, -0.25, 0, false);
  const rock = mk(new THREE.ConeGeometry(R - 1, 22, 24), new THREE.MeshStandardMaterial({ color: 0x6a5aa0, roughness: 1, flatShading: true }), 0, -12.6, 0); rock.rotation.x = Math.PI;
  mk(new THREE.CylinderGeometry(7.6, 7.6, 0.12, 48), wmat(0xf2ecff, 0.6), 0, 0.03, 0, false); mk(new THREE.RingGeometry(7.6, 8.1, 48), new THREE.MeshStandardMaterial({ color: 0x5fe8ff, emissive: 0x5fe8ff, emissiveIntensity: 0.8 }), 0, 0.1, 0, false).rotation.x = -Math.PI / 2;
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; const s = mk(new THREE.CircleGeometry(0.5, 12), new THREE.MeshStandardMaterial({ color: i % 2 ? 0xff9f1c : 0x8a5cff, emissive: i % 2 ? 0xff9f1c : 0x8a5cff, emissiveIntensity: 0.6 }), Math.sin(a) * 6.2, 0.11, Math.cos(a) * 6.2, false); s.rotation.x = -Math.PI / 2; }
  // fountain
  mk(new THREE.CylinderGeometry(2.6, 2.8, 0.7, 32), wmat(0xc9c2ff, 0.5), 0, 0.35, 0); mk(new THREE.CylinderGeometry(2.25, 2.25, 0.72, 32), new THREE.MeshStandardMaterial({ color: 0x4fc8ff, emissive: 0x2a88ff, emissiveIntensity: 0.6, roughness: 0.1 }), 0, 0.36, 0, false); mk(new THREE.CylinderGeometry(0.4, 0.55, 2.2, 14), wmat(0xe8e4ff, 0.5), 0, 1.4, 0); solid(0, 0, 0, 5.4, 0.7, 5.4);
  const jets: THREE.Mesh[] = []; for (let i = 0; i < 14; i++) { const j = mk(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshBasicMaterial({ color: 0x9fe8ff }), 0, 2.5, 0, false, false); j.userData.p = i / 14; jets.push(j); }
  // buildings
  const bld: [number, number, number, number, number, number][] = [[-15, -12, 7, 5, 6, 0xff6fb0], [14, -13, 8, 5.5, 7, 0xffc24a], [-18, 8, 6, 4.5, 6, 0x5fe8ff], [18, 9, 7, 4, 6, 0x9a7bff]];
  const names = ['SHOP', 'STUDIO', 'ARCADE', 'LOUNGE'];
  bld.forEach(([x, z, w, h, d, c], i) => { mk(new THREE.BoxGeometry(w, h, d), wmat(c, 0.7), x, h / 2, z); const roof = mk(new THREE.ConeGeometry(Math.max(w, d) * 0.78, 2.6, 4), wmat(0x3a3f8a, 0.7), x, h + 1.3, z); roof.rotation.y = Math.PI / 4; mk(new THREE.BoxGeometry(w * 0.3, h * 0.55, 0.15), wmat(0x1a2050, 0.5), x, h * 0.28, z + d / 2 + 0.05, false); const win = new THREE.MeshStandardMaterial({ color: 0xfff3b0, emissive: 0xffe08a, emissiveIntensity: 0.9 }); mk(new THREE.BoxGeometry(1.2, 1.2, 0.12), win, x - w * 0.3, h * 0.65, z + d / 2 + 0.05, false); mk(new THREE.BoxGeometry(1.2, 1.2, 0.12), win, x + w * 0.3, h * 0.65, z + d / 2 + 0.05, false); const lab = nameSprite(names[i]); lab.position.set(x, h + 3.9, z); lab.scale.set(3.2, 0.6, 1); scene.add(lab); solid(x, 0, z, w, h, d); });
  // trees
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const tcols = [0x2fb86a, 0x45cf7a, 0xff8fb8, 0x6fd8c8];
  for (let i = 0; i < 30; i++) { const a = rnd() * 6.283, r = 10.5 + rnd() * (R - 12); const x = Math.sin(a) * r, z = Math.cos(a) * r; if (bld.some(b => Math.abs(x - b[0]) < b[2] / 2 + 2 && Math.abs(z - b[1]) < b[4] / 2 + 2)) continue; if (Math.hypot(x + 12, z - 6) < 6) continue;
    const s = 0.8 + rnd() * 0.7; mk(new THREE.CylinderGeometry(0.2 * s, 0.3 * s, 1.6 * s, 7), wmat(0x7a4a2a), x, 0.8 * s, z); mk(new THREE.IcosahedronGeometry(1.3 * s, 0), wmat(tcols[i % 4], 0.8), x, 2.4 * s, z); solid(x, 0, z, 0.6, 3, 0.6); }
  // pond
  mk(new THREE.CylinderGeometry(4.6, 4.6, 0.12, 32), new THREE.MeshStandardMaterial({ color: 0x3ab8ff, emissive: 0x1a78d8, emissiveIntensity: 0.5, roughness: 0.1, transparent: true, opacity: 0.9 }), -12, 0.06, 6, false);
  // floating rocks + clouds
  const rocks: THREE.Mesh[] = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + 0.3, r = 40 + rnd() * 22; const o = mk(new THREE.DodecahedronGeometry(2 + rnd() * 3, 0), new THREE.MeshStandardMaterial({ color: 0x7a6ab8, roughness: 1, flatShading: true }), Math.sin(a) * r, -4 + rnd() * 18, Math.cos(a) * r); const t = mk(new THREE.CylinderGeometry(1.3, 1.5, 0.4, 12), wmat(0x58d27a), o.position.x, o.position.y + 1.8, o.position.z, false); t.userData.rock = o; rocks.push(o); }
  const clouds: THREE.Group[] = []; for (let i = 0; i < 9; i++) { const c = cloud(rnd() * 360 - 180, 30 + rnd() * 40, rnd() * 360 - 180, 1 + rnd()); scene.add(c); clouds.push(c); }
  // portals
  const portals: { x: number; z: number; w: typeof WORLDS[0]; ring: THREE.Mesh; core: THREE.Mesh }[] = [];
  WORLDS.forEach((w, i) => { const a = (i / WORLDS.length) * 6.283 + 0.52, x = Math.sin(a) * 17.5, z = Math.cos(a) * 17.5, col = parseInt(w.c[1].slice(1), 16), off = w.live ? 1 : 0.18;
    mk(new THREE.CylinderGeometry(2.1, 2.4, 0.5, 20), wmat(0x2b2f6a, 0.6), x, 0.25, z); const ring = mk(new THREE.TorusGeometry(1.9, 0.18, 12, 40), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.5 * off + 0.2 }), x, 2.7, z, false); ring.lookAt(0, 2.7, 0);
    const core = mk(new THREE.CircleGeometry(1.75, 32), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: w.live ? 0.5 : 0.1, side: THREE.DoubleSide, depthWrite: false }), x, 2.7, z, false); core.lookAt(0, 2.7, 0);
    const lab = nameSprite(w.name + (w.live ? '' : ' (soon)')); lab.position.set(x, 5.4, z); lab.scale.set(3.6, 0.68, 1); scene.add(lab); portals.push({ x, z, w, ring, core }); });
  // player
  const avatar = new Avatar(me.avatar, me.display); scene.add(avatar.root); avatar.root.traverse(o => { o.castShadow = true; });
  const player = new Player(avatar); player.pos.set(0, 0, 11); player.face = Math.PI;
  // hub HUD
  let editing = false; let closeEd: (() => void) | null = null;
  const hud = mountHud(ctx, { openAvatar() { if (editing) return; editing = true; ctx.input.enabled = false; closeEd = openEditor(ctx, avatar, () => { editing = false; ctx.input.enabled = true; closeEd = null; avatar.setCfg(me.avatar); hud.refresh(); }); } });
  const prompt = document.createElement('div'); prompt.style.cssText = 'position:fixed;left:50%;bottom:78px;transform:translateX(-50%);padding:10px 20px;border-radius:30px;font-weight:900;display:none;pointer-events:auto;cursor:pointer;z-index:12'; prompt.className = 'glass'; ctx.ui.appendChild(prompt);
  let near: typeof portals[0] | null = null; let yaw = 0, pitch = 0.32, dist = 7.5, orbit = 0; const camPos = new THREE.Vector3(0, 6, 20);
  const chooser = () => { hud.el.querySelector('.bn button[data-b="Worlds"]')?.dispatchEvent(new Event('click')); };
  const interact = () => { if (!near) return; sfx.click(); if (near.w.live) chooser(); else ctx.toast(near.w.name + ' is not built yet. It is planned for a later phase.'); };
  prompt.onclick = interact;
  let t = 0;
  function update(dt: number) {
    t += dt; const look = ctx.input.takeLook(); const sens = S.settings.sens;
    if (editing) { orbit += dt * 0.5 + look.yaw * 0.8; const req = (avatar as Avatar & { emoteReq?: string }).emoteReq; if (req) { player.emote = req as 'wave' | 'dance'; (avatar as Avatar & { emoteReq?: string }).emoteReq = undefined; }
      player.step(dt, 0, 0, 0, false, solids, () => 0); player.face = Math.sin(orbit) * 0.7; avatar.root.rotation.y = player.face; const target = new THREE.Vector3(player.pos.x + 0.9, 1.4, player.pos.z); camPos.lerp(new THREE.Vector3(player.pos.x + 0.9, 1.9, player.pos.z + 4.6), 0.08); camera.position.copy(camPos); camera.lookAt(target); }
    else {
      yaw += look.yaw * sens; pitch = Math.max(-0.2, Math.min(1.2, pitch + look.pitch * -sens * -1)); dist = Math.max(3.5, Math.min(14, dist + look.zoom));
      const a = ctx.input.axis(); player.step(dt, a.x, a.z, yaw, ctx.input.takeJump(), solids, (x, z) => Math.hypot(x, z) <= R ? 0 : null);
      if (player.pos.y < -25) { player.teleport(new THREE.Vector3(0, 1, 11)); ctx.toast('You fell off the island. Back to the plaza.'); sfx.fall(); }
      const cp = new THREE.Vector3(player.pos.x + Math.sin(yaw) * Math.cos(pitch) * dist, player.pos.y + 1.7 + Math.sin(pitch) * dist, player.pos.z + Math.cos(yaw) * Math.cos(pitch) * dist); camPos.lerp(cp, Math.min(1, dt * 10)); camera.position.copy(camPos); camera.lookAt(player.pos.x, player.pos.y + 1.5, player.pos.z);
    }
    near = null; if (!editing && !hud.panelOpen()) for (const p of portals) if (Math.hypot(p.x - player.pos.x, p.z - player.pos.z) < 3.8) near = p;
    prompt.style.display = near ? 'block' : 'none'; if (near) prompt.textContent = ctx.input.touch ? (near.w.live ? 'Tap USE: ' : 'Not built yet: ') + near.w.name : (near.w.live ? 'Press E: Enter ' : 'Not built yet: ') + near.w.name; ctx.input.setUseVisible(!!near);
    if (ctx.input.takeUse()) interact();
    portals.forEach((p, i) => { p.core.rotation.z += dt * (p.w.live ? 1.2 : 0.2); p.ring.rotation.z -= dt * 0.4; (p.core.material as THREE.MeshBasicMaterial).opacity = (p.w.live ? 0.4 : 0.08) + Math.sin(t * 2 + i) * (p.w.live ? 0.12 : 0.02); });
    jets.forEach(j => { j.userData.p = (j.userData.p + dt * 0.7) % 1; const p = j.userData.p as number, a = j.id * 1.7; j.position.set(Math.sin(a) * p * 1.6, 2.4 + Math.sin(p * 3.14) * 1.6 - p * 0.8, Math.cos(a) * p * 1.6); });
    rocks.forEach((r, i) => { r.position.y += Math.sin(t + i) * dt * 0.4; r.rotation.y += dt * 0.05; }); scene.children.forEach(o => { if (o.userData.rock) o.position.y = (o.userData.rock as THREE.Mesh).position.y + 1.8; });
    clouds.forEach((c, i) => { c.position.x += dt * (0.8 + i * 0.1); if (c.position.x > 190) c.position.x = -190; });
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  }
  return { scene, camera, update, hud, exit() { hud.destroy(); prompt.remove(); closeEd?.(); ctx.input.setUseVisible(false); ctx.input.enabled = true; } };
}
