import type { Ctx } from './ctx';
import type { Avatar } from '../game/avatar';
import type { Player } from '../game/player';
import * as THREE from 'three';
import * as S from '../core/store';
import * as Fr from '../core/friends';
import { icon } from './icons';
import { esc, profileView } from './people';
import { closeBooth } from './booth';
import { sfx, sfx2 } from '../core/audio';
/* Typed chat and meeting people. The server stars bad words before anyone sees them, the sender included. Typing is for players of 13 or older. */
interface Line { n: string; x: string; u: string; id: number; at: number; el?: HTMLElement }
const WHY: Record<string, string> = { slow: 'You are typing very fast. Wait a moment.', same: 'You just said that.', mute: 'Your chat is switched off for a while because of reports or bad words.', break: 'Too many bad words. Your chat is off for 5 minutes.' };
let log: Line[] = [], logRoom = '';
export function mountChat(ctx: Ctx, o: { avatar: Avatar; player: Player; say: () => void }) {
  const net = ctx.net, w = document.createElement('div'); w.className = 'chat'; w.innerHTML = `<div class="chl" role="log" aria-live="polite" aria-label="Chat"></div><form class="chf"><input maxlength="120" autocomplete="off" enterkeyhint="send" aria-label="Message to everyone in this world" placeholder="Say something to everyone here"><button type="submit" aria-label="Send">${icon('play', 17, '#fff', true)}</button></form>`; ctx.ui.appendChild(w);
  const list = w.querySelector('.chl') as HTMLElement, form = w.querySelector('form')!, inp = w.querySelector('input')!; let open = false; const teen = () => !!S.me?.teen, blocked = (u: string, id: number) => Fr.rel(u) === 'b' || !!net.remotes.get(id)?.hidden;
  const draw = (l: Line) => { const d = document.createElement('div'), me = l.u === S.me?.id; d.innerHTML = `<b class="${me ? 'me' : Fr.isFriend(l.u) ? 'fr' : ''}">${esc(l.n)}</b> `; d.appendChild(document.createTextNode(l.x)); if (!me && l.u) (d.firstChild as HTMLElement).onclick = () => person(l.u, l.id); l.el = d; list.appendChild(d); while (list.children.length > 40) list.firstChild!.remove(); list.scrollTop = 1e6; };
  if (logRoom !== net.room) { log = []; logRoom = net.room; } log.forEach(draw);
  const show = (v: boolean) => { if (v && !teen()) { ctx.toast('Typing is for players who are 13 or older. Quick phrases work for everyone.'); o.say(); return; } open = v; w.classList.toggle('open', v); document.body.classList.toggle('chatting', v); if (v) { ctx.input.keys.clear(); if (document.pointerLockElement) document.exitPointerLock(); inp.focus(); list.scrollTop = 1e6; } else { inp.value = ''; inp.blur(); } };
  form.onsubmit = e => { e.preventDefault(); const t = inp.value.trim(); if (t) { if (net.status !== 'online') ctx.toast('You are offline, so nobody would see this.'); else { net.chat(t); sfx.click(); } } inp.value = ''; if (!ctx.input.touch || !t) show(false); };
  inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); show(false); } }; inp.onkeyup = e => e.stopPropagation(); inp.onblur = () => setTimeout(() => { if (open && document.activeElement !== inp && !w.contains(document.activeElement)) show(false); }, 160);
  net.soc = {
    chat: (id, n, x, u) => { if (!teen() || blocked(u, id)) return; if (logRoom !== net.room) { log = []; logRoom = net.room; list.innerHTML = ''; } const l: Line = { n, x, u, id, at: performance.now() }; log.push(l); if (log.length > 40) log.shift(); draw(l); (u === S.me?.id ? o.avatar : net.remotes.get(id)?.av)?.say(x); if (u !== S.me?.id) sfx2.pop(); },
    no: k => ctx.toast(WHY[k] || 'This message was not sent'), fq: () => void Fr.poll()
  };
  /* ---- the player next to you ---- */
  const near = document.createElement('div'); near.className = 'near'; ctx.ui.appendChild(near); let nid = 0, sig = ''; const cur = () => net.remotes.get(nid);
  const add = () => { const r = cur(); if (!r?.uid) return; const k = Fr.rel(r.uid); if (k === 'f' || k === 'o' || k === 'b') return; const p = k === 'i' ? Fr.accept(r.uid) : Fr.add(r.uid); p.then(f => { ctx.toast(f === 'f' ? `${r.name} is your friend now` : `Friend request sent to ${r.name}`); sfx.star(); }).catch(e => ctx.toast((e as Error).message)); };
  const look = () => {
    let b = 0, bd = 5; if (ctx.input.enabled && !ctx.input.aims) net.remotes.forEach(r => { if (!r.uid || r.hidden || !r.av.root.visible || Fr.rel(r.uid) === 'b') return; const p = r.av.root.position, d = Math.hypot(p.x - o.player.pos.x, p.z - o.player.pos.z) + (r.id === nid ? -0.8 : 0); if (d < bd && Math.abs(p.y - o.player.pos.y) < 2.6) { bd = d; b = r.id; } }); nid = b; const r = cur(), k = r ? Fr.rel(r.uid) : '', s = r ? r.id + k + ctx.input.touch : ''; if (s === sig) return; sig = s; near.classList.toggle('on', !!r); if (!r) return;
    const key = ctx.input.touch ? '' : '<kbd>G</kbd> '; near.innerHTML = `<button class="nn" data-p>${icon('avatar', 17)} <b>${esc(r.name)}</b></button>${k === 'f' ? `<span class="nf">${icon('friends', 16)} Friend</span>` : k === 'o' ? '<span class="nf">Request sent</span>' : `<button class="btn sm" data-a>${key}${k === 'i' ? 'Accept friend request' : 'Add friend'}</button>`}`; (near.querySelector('[data-p]') as HTMLElement).onclick = () => person(r.uid, r.id); const a = near.querySelector('[data-a]') as HTMLElement | null; if (a) a.onclick = add;
  }; const iv = window.setInterval(look, 250);
  /* ---- card of one player: add, block, report ---- */
  let sheet: HTMLElement | null = null; const shut = () => { if (!sheet) return; sheet.remove(); sheet = null; ctx.input.enabled = true; closeBooth(); };
  function person(uid: string, id: number) {
    shut(); ctx.input.enabled = false; const d = sheet = document.createElement('div'); d.className = 'pnl'; d.innerHTML = `<div class="glass pb" style="width:min(94vw,560px)"><h2><span>Player</span><button class="btn ghost sm" data-x aria-label="Close">${icon('close', 16)}</button></h2><div data-c class="dim">One moment</div></div>`; (d.querySelector('[data-x]') as HTMLElement).onclick = shut; d.onclick = e => { if (e.target === d) shut(); }; ctx.ui.appendChild(d); const c = d.querySelector('[data-c]') as HTMLElement;
    Fr.find(uid).then(q => { if (sheet !== d) return; const paint = () => { c.className = ''; c.innerHTML = ''; const v = profileView(ctx, q.c, shut, paint); (v.querySelector('[data-bk]') as HTMLElement | null)?.remove(); if (net.remotes.has(id)) { const b = document.createElement('button'); b.className = 'btn ghost sm'; b.style.marginTop = '10px'; b.textContent = 'Report this player'; b.onclick = () => { net.report(id); b.disabled = true; b.textContent = 'Reported'; ctx.toast('Thank you. If several players report the same person, their chat is switched off.'); }; v.appendChild(b); } c.appendChild(v); }; paint(); }).catch(e => { c.textContent = (e as Error).message; });
  }
  /* a tap or click on a player opens the card */
  const cv = ctx.renderer.domElement, v = new THREE.Vector3(); let dn: { x: number; y: number; t: number } | null = null; const pd = (e: PointerEvent) => { dn = ctx.input.aims || document.pointerLockElement ? null : { x: e.clientX, y: e.clientY, t: performance.now() }; }, pu = (e: PointerEvent) => { const q = dn; dn = null; if (!q || !ctx.input.enabled || performance.now() - q.t > 350 || Math.hypot(e.clientX - q.x, e.clientY - q.y) > 9) return; const cam = ctx.cam(); if (!cam) return; let b: { id: number; u: string } | null = null, bd = 1e9; net.remotes.forEach(r => { if (!r.uid || r.hidden || !r.av.root.visible) return; v.copy(r.av.root.position); v.y += 1.1; const dist = v.distanceTo(cam.position); if (dist > 26) return; v.project(cam); if (v.z > 1) return; const px = Math.hypot((v.x * 0.5 + 0.5) * innerWidth - q.x, ((-v.y * 0.5 + 0.5) * innerHeight - q.y) * 0.6), R = Math.max(20, innerHeight / dist * 0.75); if (px < R && dist < bd) { bd = dist; b = { id: r.id, u: r.uid }; } }); const hit = b as { id: number; u: string } | null; if (hit) { person(hit.u, hit.id); if (document.pointerLockElement) document.exitPointerLock(); } };
  cv.addEventListener('pointerdown', pd, true); addEventListener('pointerup', pu);
  const key = (e: KeyboardEvent) => { if (e.target instanceof HTMLInputElement || !ctx.input.enabled || e.repeat) return; if (e.code === 'Enter' || e.code === 'NumpadEnter' || e.code === 'Slash') { e.preventDefault(); show(true); } else if (e.code === 'KeyG') add(); }; addEventListener('keydown', key);
  const fade = window.setInterval(() => { const n = performance.now(); log.forEach(l => l.el?.classList.toggle('old', n - l.at > 12000)); }, 1000);
  return { toggle: () => show(!open), destroy: () => { shut(); document.body.classList.remove('chatting'); clearInterval(iv); clearInterval(fade); net.soc = {}; cv.removeEventListener('pointerdown', pd, true); removeEventListener('pointerup', pu); removeEventListener('keydown', key); w.remove(); near.remove(); } };
}
