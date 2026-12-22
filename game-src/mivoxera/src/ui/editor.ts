import { CAT, CatKey, SKINS, HAIRS, CLOTHES, EYES, LOOKS, AvatarCfg } from '../core/catalog';
import * as S from '../core/store';
import { Avatar } from '../game/avatar';
import { Ctx } from './ctx';
import { sfx } from '../core/audio';
import { icon } from './icons';
import { avatarPic, petPic, closeBooth, View } from './booth';
const hexs = (n: number) => '#' + n.toString(16).padStart(6, '0');
export function openEditor(ctx: Ctx, av: Avatar, onClose: () => void, first = false) {
  const me = S.me!; let cfg: AvatarCfg = { ...me.avatar }; const before = JSON.stringify(cfg);
  const d = document.createElement('div'); d.className = 'edw';
  d.innerHTML = `<style>.edw{position:fixed!important;top:0;right:0;bottom:0;width:min(100vw,430px);z-index:40;display:flex;flex-direction:column;padding:10px}.ed{flex:1;display:flex;flex-direction:column;overflow:hidden;padding:12px;min-height:0}
  .tb{display:flex;gap:5px;overflow-x:auto;margin-bottom:8px;scrollbar-width:none;flex:none}.tb button{padding:8px 13px;border-radius:20px;background:rgba(255,255,255,.09);font-weight:800;font-size:13px;white-space:nowrap}.tb button.on{background:linear-gradient(135deg,var(--blue),var(--violet))}
  .eg{overflow:auto;flex:1;padding-right:2px;min-height:0}.og{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px;margin-bottom:12px}.op{border-radius:16px;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.05));border:2.5px solid transparent;font-weight:800;font-size:12.5px;position:relative;line-height:1.15;padding:0 4px 8px;overflow:hidden}.op img,.op .ph{display:block;width:100%;aspect-ratio:1;object-fit:contain;margin-bottom:2px}.op.on{border-color:#ffd66b;background:linear-gradient(180deg,rgba(255,214,107,.3),rgba(195,92,255,.22))}.op small{position:absolute;right:5px;top:5px;opacity:1;font-weight:800;font-size:11.5px;letter-spacing:0;color:#ffe08a;background:rgba(20,10,55,.82);border-radius:12px;padding:3px 7px;display:flex;gap:3px;align-items:center}
  .sw{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.sw button{width:32px;height:32px;border-radius:50%;border:2.5px solid rgba(255,255,255,.4);padding:0}.sw button.on{border-color:#fff;box-shadow:0 0 0 3px var(--violet)}.lb{font-size:13.5px;font-weight:800;margin:6px 0 7px}
  @media(max-width:760px){.edw{top:44vh;width:100vw;padding:6px}.ed{padding:9px}.og{grid-template-columns:repeat(auto-fill,minmax(76px,1fr))}}@media(max-height:480px) and (min-width:560px){.edw{top:0;width:min(56vw,430px);padding:6px}.ed{padding:8px}.tb button{padding:6px 11px}}</style>
  <div class="glass ed"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex:none"><b style="font-size:18px">${first ? 'Pick your look' : 'Your avatar'}</b><span style="color:#ffe08a;font-weight:800;display:flex;gap:5px;align-items:center">${icon('coin', 16, '#ffe08a')}<span id="cr">${me.credits}</span></span></div>
  <div class="tb" id="tb"></div><div class="eg" id="eg"></div>
  <div style="display:flex;gap:6px;margin:8px 0 4px;flex:none" id="pr"></div>
  <div style="display:flex;gap:8px;margin-top:6px;flex:none"><button class="btn ghost sm" id="rnd" style="flex:1">Surprise me</button><button class="btn ghost sm" id="emd" style="flex:.8">Dance</button><button class="btn sm" id="dn" style="flex:1.3">${first ? 'Start playing' : 'Save'}</button></div></div>`;
  ctx.ui.appendChild(d);
  const groups: [string, string][] = [['looks', 'Looks'], ['hair', 'Hair'], ['face', 'Face'], ['top', 'Tops'], ['bottom', 'Bottoms'], ['hat', 'Hats'], ['extra', 'Extras'], ['pet', 'Pets']]; let tab = 'looks', gen = 0;
  const q = (id: string) => d.querySelector('#' + id) as HTMLElement, apply = () => av.setCfg(cfg);
  const colors = (title: string, list: number[], key: keyof AvatarCfg) => { const w = document.createElement('div'); w.innerHTML = `<div class="lb">${title}</div><div class="sw"></div>`; const sw = w.querySelector('.sw')!; list.forEach((c, i) => { const e = document.createElement('button'); e.style.background = hexs(c); e.setAttribute('aria-label', title + ' ' + (i + 1)); if (cfg[key] === i) e.classList.add('on'); e.onclick = () => { cfg = { ...cfg, [key]: i }; apply(); sfx.click(); draw(true); }; sw.appendChild(e); }); return w; };
  const pic = (b: HTMLElement, f: (cb: (u: string) => void) => void) => { const g = gen; f(u => { if (g !== gen || !b.isConnected) return; const p = b.querySelector('.ph'); if (p) { const i = new Image(); i.src = u; i.alt = ''; p.replaceWith(i); } }); };
  const opts = (title: string, cat: CatKey, view: View) => {
    const w = document.createElement('div'); w.innerHTML = (title ? `<div class="lb">${title}</div>` : '') + '<div class="og"></div>'; const g = w.querySelector('.og')!;
    CAT[cat].forEach(o => { const b = document.createElement('button'), owned = S.owns(cat, o.id); b.className = 'op' + (cfg[cat] === o.id ? ' on' : ''); b.innerHTML = `<span class="ph"></span>${o.name}` + (owned ? '' : `<small>${icon('coin', 11, '#ffe08a')}${o.price}</small>`);
      setTimeout(() => pic(b, cb => { if (cat === 'pet') { if (o.id) petPic(o.id, cb); return; } avatarPic({ ...cfg, ...(cat === 'hair' ? { hat: 0 } : {}), ...(view === 'back' && cat !== 'back' ? { back: 0 } : {}), [cat]: o.id }, view, cb); }), 0); let sure = false;
      b.onclick = () => { if (!owned) { if (me.credits < o.price) { cfg = { ...cfg, [cat]: o.id }; apply(); cfg = { ...cfg, [cat]: me.avatar[cat] }; ctx.toast(`Trying on ${o.name}. You need ${o.price - me.credits} more credits to keep it.`); return; } if (!sure) { sure = true; const k = { ...cfg, [cat]: o.id }; av.setCfg(k); b.querySelector('small')!.textContent = 'Buy?'; return; } if (S.buy(cat, o.id)) { sfx.star(); ctx.toast('Unlocked ' + o.name); q('cr').textContent = String(me.credits); } } cfg = { ...cfg, [cat]: o.id }; apply(); sfx.click(); draw(true); }; g.appendChild(b); }); return w;
  };
  const looks = () => { const w = document.createElement('div'); w.innerHTML = '<div class="og"></div>'; const g = w.querySelector('.og')!; LOOKS.forEach(l => { const b = document.createElement('button'); b.className = 'op'; b.innerHTML = `<span class="ph"></span>${l.name}`; setTimeout(() => pic(b, cb => avatarPic(l.cfg, 'full', cb)), 0); b.onclick = () => { cfg = { ...l.cfg, back: cfg.back, trail: cfg.trail, pet: cfg.pet, anim: cfg.anim }; apply(); sfx.click(); av.emoteReq = 'wave'; g.querySelectorAll('.op').forEach(x => x.classList.toggle('on', x === b)); }; g.appendChild(b); }); return w; };
  const draw = (keep = false) => {
    gen++; const tb = q('tb'); tb.innerHTML = ''; groups.forEach(([k, n]) => { const b = document.createElement('button'); b.textContent = n; if (k === tab) b.className = 'on'; b.onclick = () => { tab = k; draw(); }; tb.appendChild(b); if (k === tab) setTimeout(() => b.scrollIntoView({ block: 'nearest', inline: 'nearest' }), 0); });
    const eg = q('eg'), st = eg.scrollTop; eg.innerHTML = '';
    if (tab === 'looks') eg.append(looks());
    if (tab === 'hair') eg.append(colors('Hair color', HAIRS, 'hairColor'), opts('', 'hair', 'head'));
    if (tab === 'face') eg.append(colors('Skin', SKINS, 'skin'), colors('Eyes', EYES, 'eyeColor'), opts('Expression', 'face', 'head'), opts('Glasses', 'glasses', 'head'));
    if (tab === 'top') eg.append(colors('Color', CLOTHES, 'topColor'), opts('Style', 'topStyle', 'top'), opts('Print', 'print', 'top'));
    if (tab === 'bottom') eg.append(colors('Color', CLOTHES, 'bottomColor'), opts('Style', 'bottomStyle', 'legs'), colors('Shoe color', CLOTHES, 'shoeColor'), opts('Shoes', 'shoe', 'feet'));
    if (tab === 'hat') eg.append(colors('Hat color', CLOTHES, 'hatColor'), opts('', 'hat', 'head'));
    if (tab === 'extra') { eg.append(colors('Back item color', CLOTHES, 'backColor'), opts('Back', 'back', 'back')); for (const [t, k] of [['Trail', 'trail'], ['Walk style', 'anim']] as [string, CatKey][]) { const o = opts(t, k, 'full'); o.querySelectorAll('.ph').forEach(p => p.remove()); o.querySelectorAll<HTMLElement>('.op').forEach(b => { b.style.padding = '14px 4px'; }); eg.append(o); } }
    if (tab === 'pet') eg.append(opts('Your companion follows you in every world', 'pet', 'full'));
    if (keep) eg.scrollTop = st;
    const pr = q('pr'); pr.innerHTML = '<span style="font-size:13px;align-self:center;font-weight:800">Outfits</span>';
    for (let i = 0; i < 3; i++) { const has = me.presets[i], b = document.createElement('button'); b.className = 'btn ghost sm'; b.style.flex = '1'; b.textContent = has ? 'Slot ' + (i + 1) : 'Save ' + (i + 1); b.onclick = () => { if (has) { cfg = { ...cfg, ...has }; apply(); draw(true); ctx.toast('Outfit ' + (i + 1) + ' loaded'); } else { me.presets[i] = { ...cfg }; S.persist(); draw(true); ctx.toast('Saved to slot ' + (i + 1)); } }; if (has) { const x = document.createElement('button'); x.className = 'btn ghost sm'; x.style.padding = '8px 9px'; x.setAttribute('aria-label', 'Clear slot ' + (i + 1)); x.innerHTML = icon('close', 12); x.onclick = () => { me.presets[i] = null; S.persist(); draw(true); }; pr.append(b, x); } else pr.appendChild(b); }
  };
  q('emd').onclick = () => { av.emoteReq = 'dance'; };
  q('rnd').onclick = () => { const r = (n: number) => Math.floor(Math.random() * n), own = (k: CatKey) => { const l = CAT[k].filter(o => S.owns(k, o.id)); return l[r(l.length)].id; }; cfg = { ...cfg, skin: r(6), hair: 1 + r(CAT.hair.length - 1), hairColor: r(HAIRS.length), face: own('face'), eyeColor: r(EYES.length), topStyle: own('topStyle'), topColor: r(CLOTHES.length), print: r(CAT.print.length), bottomStyle: own('bottomStyle'), bottomColor: r(CLOTHES.length), shoe: own('shoe'), shoeColor: r(CLOTHES.length), hat: Math.random() < 0.35 ? own('hat') : 0, hatColor: r(CLOTHES.length), glasses: Math.random() < 0.2 ? own('glasses') : 0 }; if (!S.owns('hair', cfg.hair)) cfg.hair = 1; apply(); sfx.star(); av.emoteReq = 'spin'; draw(true); };
  const fin = () => { (Object.keys(CAT) as CatKey[]).forEach(k => { if (!S.owns(k, cfg[k])) cfg[k] = me.avatar[k]; }); me.avatar = { ...cfg }; if (JSON.stringify(cfg) !== before) me.missions.edits++; me.newbie = false; S.persist(); closeBooth(); d.remove(); sfx.click(); onClose(); }; q('dn').onclick = fin;
  draw(); return () => { closeBooth(); d.remove(); };
}
