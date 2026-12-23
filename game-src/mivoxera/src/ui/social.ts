import type { Ctx } from './ctx';
import type { Avatar, AState } from '../game/avatar';
import type { Player } from '../game/player';
import type { Mine } from '../game/self';
import * as S from '../core/store';
import { SAYS, EMOTES } from '../core/says';
import { RIDES } from '../core/catalog';
import { icon } from './icons';
import { roomView } from './people';
import { closeBooth } from './booth';
import { mountChat } from './chat';
import { sfx, sfx2 } from '../core/audio';
/* Emotes, quick phrases, rides and the photo camera: the same small bar in every world with players. */
export function mountSocial(ctx: Ctx, o: { avatar: Avatar; player: Player; mine: Mine; ride: boolean; hide?: HTMLElement[]; can?: () => boolean }) {
  const el = document.createElement('div'); el.className = 'soc'; let last = 0, photo = false;
  el.innerHTML = `<div class="socb"><button data-a="chat" aria-label="Chat">${icon('msg', 22)}</button><button data-a="face" aria-label="Emotes and phrases">${icon('smile', 24)}</button>${o.ride ? `<button data-a="ride" aria-label="Ride">${icon('board', 24)}</button>` : ''}<button data-a="cam" aria-label="Take a photo">${icon('camera', 24)}</button><button data-a="mic" aria-label="Microphone">${icon('micoff', 23)}</button><button data-a="ppl" aria-label="Players here">${icon('friends', 23)}</button></div>
  <div class="glass socp"><div class="soct"><button data-t="e" class="on">Emotes</button><button data-t="s">Say</button></div><div class="socg" data-g="e">${EMOTES.map(([k, n]) => `<button data-e="${k}">${n}</button>`).join('')}</div><div class="socg" data-g="s" style="display:none">${SAYS.map((t, i) => `<button data-s="${i}">${t}</button>`).join('')}</div></div>`;
  ctx.ui.appendChild(el); const q = (s: string) => el.querySelector(s) as HTMLElement, pan = q('.socp');
  el.querySelectorAll<HTMLElement>('[data-t]').forEach(b => b.onclick = () => { el.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x === b)); el.querySelectorAll<HTMLElement>('[data-g]').forEach(g => g.style.display = g.dataset.g === b.dataset.t ? '' : 'none'); });
  const emote = (e: AState) => { if (o.can && !o.can()) return; if (o.mine.on) o.mine.ride(false); o.player.emote = e; pan.classList.remove('on'); };
  el.querySelectorAll<HTMLElement>('[data-e]').forEach(b => b.onclick = () => { sfx.click(); emote(b.dataset.e as AState); });
  el.querySelectorAll<HTMLElement>('[data-s]').forEach(b => b.onclick = () => { const n = performance.now(); if (n - last < 1300) return; last = n; const i = +b.dataset.s!; o.avatar.say(SAYS[i]); ctx.net.say(i); sfx2.pop(); S.me!.missions.says++; S.persist(); pan.classList.remove('on'); });
  const ride = () => { if (!o.ride || (o.can && !o.can())) return; o.mine.ride(); sfx2.pop(); q('[data-a=ride]').classList.toggle('on', o.mine.on); if (o.mine.on) ctx.toast(`${RIDES[S.me!.ride].name}. Press R or the button again to hop off.`); };
  const shoot = () => {
    if (photo) return; photo = true; pan.classList.remove('on'); const f = document.createElement('div'); f.className = 'layer phot'; const poses: [string, string][] = [['wave', 'Wave'], ['cheer', 'Cheer'], ['cross', 'Arms crossed'], ['flex', 'Flex'], ['point', 'Point'], ['sit', 'Sit'], ['idle', 'Stand']];
    f.innerHTML = `<i class="pf a"></i><i class="pf b"></i><i class="pf c"></i><i class="pf d"></i><div class="phb glass"><div class="php">${poses.map(([k, n]) => `<button data-p="${k}">${n}</button>`).join('')}</div><div style="display:flex;gap:8px;justify-content:center"><button class="btn ghost sm" data-x>Close</button><button class="btn sm" data-k>${icon('camera', 17)} Save photo</button></div></div>`; ctx.ui.appendChild(f); f.style.pointerEvents = 'none'; el.style.visibility = 'hidden'; (o.hide || []).forEach(h => h.style.visibility = 'hidden'); o.avatar.showName(false);
    const end = () => { f.remove(); photo = false; el.style.visibility = ''; (o.hide || []).forEach(h => h.style.visibility = ''); o.avatar.showName(true); }; (f.querySelector('[data-x]') as HTMLElement).onclick = end; f.querySelectorAll<HTMLElement>('[data-p]').forEach(b => b.onclick = () => { if (o.mine.on) o.mine.ride(false); o.player.emote = b.dataset.p === 'idle' ? null : b.dataset.p as AState; });
    (f.querySelector('[data-k]') as HTMLElement).onclick = () => { sfx2.snap(); ctx.snap().then(u => { const a = document.createElement('a'); a.href = u; a.download = 'mivoxera-photo.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 8000); const w = document.createElement('div'); w.className = 'layer'; w.style.cssText = 'background:#fff;z-index:60;pointer-events:none;transition:opacity .5s'; ctx.ui.appendChild(w); void w.offsetWidth; w.style.opacity = '0'; setTimeout(() => w.remove(), 520); ctx.toast('Photo saved to your downloads'); }).catch(() => ctx.toast('This browser would not save the photo')); };
    cleanup = end;
  }; let cleanup: (() => void) | null = null;
  const mb = q('[data-a=mic]'), mic = () => { const v = ctx.voice; mb.innerHTML = icon(v.on ? 'mic' : 'micoff', 23); mb.classList.toggle('live', v.on); mb.title = v.on ? (v.count ? `Talking with ${v.count} friend${v.count > 1 ? 's' : ''}` : 'Microphone on, no friend connected yet') : 'Microphone off'; }; ctx.voice.onChange = mic; mic(); const lv = window.setInterval(() => { if (ctx.voice.on) mb.style.boxShadow = `0 0 0 ${Math.min(9, ctx.voice.lv * 26).toFixed(1)}px rgba(111,227,160,.45)`; else mb.style.boxShadow = ''; }, 90);
  let sheet: HTMLElement | null = null; const shut = () => { if (!sheet) return; sheet.remove(); sheet = null; ctx.input.enabled = true; closeBooth(); }, people = () => { sheet?.remove(); ctx.input.enabled = false; const d = sheet = document.createElement('div'); d.className = 'pnl'; d.innerHTML = `<div class="glass pb" style="width:min(94vw,520px)"><h2><span>Players here</span><button class="btn ghost sm" data-x aria-label="Close">${icon('close', 16)}</button></h2></div>`; d.firstElementChild!.appendChild(roomView(ctx, people)); (d.querySelector('[data-x]') as HTMLElement).onclick = shut; d.onclick = e => { if (e.target === d) shut(); }; ctx.ui.appendChild(d); };
  const tab = (k: string) => (el.querySelector(`[data-t=${k}]`) as HTMLElement).click(), chat = mountChat(ctx, { avatar: o.avatar, player: o.player, say: () => { pan.classList.add('on'); tab('s'); } });
  const act: Record<string, () => void> = { chat: () => chat.toggle(), face: () => pan.classList.toggle('on'), ride, cam: shoot, mic: () => void ctx.voice.toggle(), ppl: people }; el.querySelectorAll<HTMLElement>('[data-a]').forEach(b => b.onclick = () => act[b.dataset.a!]());
  const key = (e: KeyboardEvent) => { if (e.target instanceof HTMLInputElement || !ctx.input.enabled) return; if (e.code === 'KeyR' && !e.repeat) ride(); if (e.code === 'KeyV' && !e.repeat) void ctx.voice.toggle(); }; addEventListener('keydown', key);
  return { el, emote, refresh: () => { if (o.ride) q('[data-a=ride]').classList.toggle('on', o.mine.on); }, destroy: () => { shut(); chat.destroy(); clearInterval(lv); ctx.voice.onChange = () => undefined; cleanup?.(); removeEventListener('keydown', key); el.remove(); } };
}
