import { CAT, CatKey, SKINS, HAIRS, CLOTHES, AvatarCfg } from '../core/catalog';
import * as S from '../core/store';
import { Avatar } from '../game/avatar';
import { Ctx } from './ctx';
import { sfx } from '../core/audio';
import { icon } from './icons';
const hexs = (n: number) => '#' + n.toString(16).padStart(6, '0');
export function openEditor(ctx: Ctx, av: Avatar, onClose: () => void) {
  const me = S.me!; let cfg: AvatarCfg = { ...me.avatar }; const before = JSON.stringify(cfg);
  const d = document.createElement('div'); d.style.cssText = 'position:fixed;top:0;right:0;bottom:0;width:min(100vw,390px);z-index:40;display:flex;flex-direction:column;padding:12px;pointer-events:auto';
  d.innerHTML = `<style>.ed{flex:1;display:flex;flex-direction:column;overflow:hidden;padding:12px}.tb{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px}.tb button{padding:7px 11px;border-radius:9px;background:rgba(255,255,255,.07);font-weight:800;font-size:12.5px}.tb button.on{background:linear-gradient(135deg,var(--blue),var(--violet))}
  .eg{overflow:auto;flex:1;padding-right:2px}.og{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:10px}.op{padding:9px 4px;border-radius:11px;background:rgba(255,255,255,.07);border:2px solid transparent;font-weight:800;font-size:12.5px;position:relative;line-height:1.2}.op.on{border-color:var(--cyan);background:rgba(95,232,255,.14)}.op small{display:block;opacity:.8;font-weight:700;margin-top:2px;font-size:11px;color:#ffd86a}
  .sw{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px}.sw i{width:30px;height:30px;border-radius:9px;border:2px solid rgba(255,255,255,.25);cursor:pointer}.sw i.on{border-color:#fff;box-shadow:0 0 0 2px var(--blue)}.lb{font-size:11px;letter-spacing:.14em;opacity:.7;font-weight:800;margin:6px 0}</style>
  <div class="glass ed"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:17px;letter-spacing:.06em">AVATAR</b><span style="color:#ffd86a;font-weight:800">${icon('coin', 16, '#ffd86a')} <span id="cr">${me.credits}</span></span></div>
  <div class="tb" id="tb"></div><div class="eg" id="eg"></div>
  <div style="display:flex;gap:6px;margin:8px 0 4px" id="pr"></div>
  <div style="display:flex;gap:8px;margin-top:6px"><button class="btn ghost sm" id="emo" style="flex:1">Wave</button><button class="btn ghost sm" id="emd" style="flex:1">Dance</button><button class="btn sm" id="dn" style="flex:1.2">Save and close</button></div></div>`;
  ctx.ui.appendChild(d);
  const groups: [string, string][] = [['head', 'Head'], ['body', 'Body'], ['extra', 'Extras']]; let tab = 'head';
  const q = (id: string) => d.querySelector('#' + id) as HTMLElement;
  const apply = () => { av.setCfg(cfg); };
  const colors = (title: string, list: number[], key: keyof AvatarCfg, asIndex = true) => { const w = document.createElement('div'); w.innerHTML = `<div class="lb">${title}</div><div class="sw"></div>`; const sw = w.querySelector('.sw')!; list.forEach((c, i) => { const e = document.createElement('i'); e.style.background = hexs(c); if ((cfg[key] as number) === (asIndex ? i : c)) e.classList.add('on'); e.onclick = () => { cfg = { ...cfg, [key]: i }; apply(); sfx.click(); draw(); }; sw.appendChild(e); }); return w; };
  const opts = (title: string, cat: CatKey, key: keyof AvatarCfg) => {
    const w = document.createElement('div'); w.innerHTML = `<div class="lb">${title}</div><div class="og"></div>`; const g = w.querySelector('.og')!;
    CAT[cat].forEach(o => { const b = document.createElement('button'); const owned = S.owns(cat, o.id); b.className = 'op' + (cfg[key] === o.id ? ' on' : ''); b.innerHTML = o.name + (owned ? '' : `<small>${icon('lock', 11, '#ffd86a')} ${o.price}</small>`);
      b.onclick = () => { if (!owned) { if (S.buy(cat, o.id)) { sfx.star(); ctx.toast('Unlocked ' + o.name); q('cr').textContent = String(me.credits); } else { ctx.toast('Need ' + o.price + ' credits. Earn more in worlds.'); return; } } cfg = { ...cfg, [key]: o.id }; apply(); sfx.click(); draw(); }; g.appendChild(b); }); return w;
  };
  const draw = () => {
    const tb = q('tb'); tb.innerHTML = ''; groups.forEach(([k, n]) => { const b = document.createElement('button'); b.textContent = n; if (k === tab) b.className = 'on'; b.onclick = () => { tab = k; draw(); }; tb.appendChild(b); });
    const eg = q('eg'); eg.innerHTML = '';
    if (tab === 'head') { eg.append(opts('HAIR', 'hair', 'hair'), colors('HAIR COLOR', HAIRS, 'hairColor'), opts('FACE', 'face', 'face'), colors('SKIN', SKINS, 'skin'), opts('HAT', 'hat', 'hat'), colors('HAT COLOR', CLOTHES, 'hatColor')); }
    if (tab === 'body') { eg.append(opts('TOP', 'topStyle', 'topStyle'), colors('TOP COLOR', CLOTHES, 'topColor'), opts('BOTTOM', 'bottomStyle', 'bottomStyle'), colors('BOTTOM COLOR', CLOTHES, 'bottomColor'), colors('SHOES', CLOTHES, 'shoeColor')); }
    if (tab === 'extra') { eg.append(opts('BACK', 'back', 'back'), colors('BACK COLOR', CLOTHES, 'backColor'), opts('WALK STYLE', 'anim', 'anim')); }
    const pr = q('pr'); pr.innerHTML = '<span style="font-size:11px;opacity:.7;align-self:center;font-weight:800;letter-spacing:.1em">OUTFITS</span>';
    for (let i = 0; i < 3; i++) { const has = me.presets[i]; const b = document.createElement('button'); b.className = 'btn ghost sm'; b.style.flex = '1'; b.textContent = has ? 'Slot ' + (i + 1) : 'Save ' + (i + 1);
      b.onclick = () => { if (has && !b.dataset.sv) { cfg = { ...has }; apply(); draw(); ctx.toast('Outfit ' + (i + 1) + ' loaded'); } else { me.presets[i] = { ...cfg }; S.persist(); draw(); ctx.toast('Saved to slot ' + (i + 1)); } };
      if (has) b.oncontextmenu = e => { e.preventDefault(); me.presets[i] = { ...cfg }; S.persist(); ctx.toast('Slot ' + (i + 1) + ' overwritten'); }; pr.appendChild(b); }
  };
  q('emo').onclick = () => { (av as Avatar & { emoteReq?: string }).emoteReq = 'wave'; };
  q('emd').onclick = () => { (av as Avatar & { emoteReq?: string }).emoteReq = 'dance'; };
  q('dn').onclick = () => { me.avatar = { ...cfg }; if (JSON.stringify(cfg) !== before) me.missions.edits++; S.persist(); d.remove(); sfx.click(); onClose(); };
  draw(); return () => d.remove();
}
