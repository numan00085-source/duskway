import * as S from '../core/store';
import { CAT, CatKey } from '../core/catalog';
import { WORLDS, thumb } from '../core/worlds';
import { icon } from './icons';
import { Ctx } from './ctx';
import { sfx } from '../core/audio';
export interface Hud { el: HTMLElement; refresh(): void; destroy(): void; panelOpen(): boolean; closePanel(): void }
export function mountHud(ctx: Ctx, h: { openAvatar(): void }): Hud {
  const me = S.me!; const el = document.createElement('div'); el.className = 'layer'; el.style.pointerEvents = 'none';
  el.innerHTML = `<style>
  .tp{position:absolute;top:10px;left:10px;right:10px;display:flex;justify-content:space-between;gap:8px;pointer-events:none}.tp>div{pointer-events:auto}
  .chip{display:flex;align-items:center;gap:10px;padding:7px 14px 7px 8px;border-radius:40px}.lv{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,var(--blue),var(--violet));display:grid;place-items:center;font-weight:900;font-size:16px;box-shadow:0 0 14px rgba(95,150,255,.6)}
  .xp{height:6px;width:110px;border-radius:5px;background:rgba(255,255,255,.15);overflow:hidden;margin-top:4px}.xp i{display:block;height:100%;background:linear-gradient(90deg,var(--cyan),var(--violet))}
  .rg{display:flex;gap:8px;align-items:center}.pill{padding:9px 14px;border-radius:30px;font-weight:800;font-size:14px;display:flex;gap:6px;align-items:center}
  .nv{position:absolute;left:10px;top:70px;display:flex;flex-direction:column;gap:6px;padding:8px;pointer-events:auto}.nv button{display:flex;align-items:center;gap:10px;padding:9px 12px 9px 10px;border-radius:12px;background:transparent;font-weight:800;font-size:13px;text-align:left;min-width:44px}.nv button:hover{background:rgba(95,150,255,.22)}.nv button span{opacity:.95}
  .bn{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:6px;padding:6px;border-radius:40px;pointer-events:auto}.bn button{padding:10px 20px;border-radius:30px;font-weight:900;letter-spacing:.07em;font-size:13px;background:transparent}.bn button.on{background:linear-gradient(135deg,var(--blue),var(--violet))}
  .pnl{position:absolute;inset:0;display:grid;place-items:center;background:rgba(3,6,24,.55);pointer-events:auto;z-index:30}.pb{width:min(94vw,860px);max-height:86vh;overflow:auto;padding:20px}.pb h2{font-size:20px;letter-spacing:.1em;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center}
  .wg{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.wc{border-radius:14px;overflow:hidden;background:rgba(255,255,255,.06);border:1px solid var(--line)}.wc img{width:100%;display:block}.wc div{padding:10px 12px 12px}.wc p{margin:4px 0 8px;font-size:12px;opacity:.78;line-height:1.35}
  .tag{display:inline-block;font-size:10px;padding:2px 8px;border-radius:9px;background:rgba(255,255,255,.12);margin-right:5px;font-weight:800;letter-spacing:.06em}.live{background:rgba(61,220,132,.25);color:#7dffb5}.soon{background:rgba(255,200,80,.18);color:#ffd86a}
  .rw{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.06);margin-bottom:8px;gap:10px;font-size:14px}.sl{width:100%}
  .bar2{height:8px;border-radius:5px;background:rgba(255,255,255,.14);overflow:hidden;margin-top:5px}.bar2 i{display:block;height:100%;background:linear-gradient(90deg,var(--blue),var(--cyan))}
  @media(max-width:640px){.nv button span{display:none}.nv{top:64px}.bn button{padding:9px 12px}.xp{width:70px}}</style>
  <div class="tp"><div class="glass chip"><div class="lv" id="hl"></div><div><div id="hn" style="font-weight:900;font-size:14px"></div><div class="xp"><i id="hx"></i></div></div></div>
  <div class="rg"><div class="glass pill" style="color:#ffd86a">${icon('coin', 18, '#ffd86a')}<span id="hc"></span></div><div class="glass pill" id="onl" style="font-size:12px;opacity:.9"><span style="width:9px;height:9px;border-radius:50%;background:#ff9f1c;display:inline-block"></span> Offline mode</div></div></div>
  <div class="glass nv" id="nv"></div><div class="glass bn" id="bn"></div><div id="pp"></div>`;
  ctx.ui.appendChild(el); const $ = (id: string) => el.querySelector('#' + id) as HTMLElement;
  const nav: [string, string, string][] = [['discover', 'Discover', 'discover'], ['avatar', 'Avatar', 'avatar'], ['inventory', 'Inventory', 'inventory'], ['market', 'Marketplace', 'market'], ['friends', 'Friends', 'friends'], ['msg', 'Messages', 'msg'], ['missions', 'Missions', 'missions'], ['settings', 'Settings', 'settings']];
  $('nv').innerHTML = nav.map(([k, n, i]) => `<button data-k="${k}">${icon(i, 22)}<span>${n}</span></button>`).join('');
  $('bn').innerHTML = ['Home', 'Worlds', 'Create', 'Community'].map(n => `<button data-b="${n}" class="${n === 'Home' ? 'on' : ''}">${n.toUpperCase()}</button>`).join('');
  const pp = $('pp'); const close = () => { pp.innerHTML = ''; el.querySelectorAll('.bn button').forEach(b => b.classList.toggle('on', (b as HTMLElement).dataset.b === 'Home')); };
  const modal = (title: string, body: HTMLElement | string) => { sfx.click(); pp.innerHTML = `<div class="pnl"><div class="glass pb"><h2><span>${title}</span><button class="btn ghost sm" id="xc">${icon('close', 16)}</button></h2><div id="pbd"></div></div></div>`; const b = pp.querySelector('#pbd')!; if (typeof body === 'string') b.innerHTML = body; else b.appendChild(body); (pp.querySelector('#xc') as HTMLElement).onclick = close; (pp.querySelector('.pnl') as HTMLElement).onclick = e => { if (e.target === e.currentTarget) close(); }; return b as HTMLElement; };
  const info = (t: string, msg: string) => modal(t, `<div style="font-size:15px;line-height:1.55;opacity:.92;padding:6px 2px">${msg}</div>`);
  function discover() {
    const w = document.createElement('div'); w.innerHTML = `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><input id="sq" placeholder="Search worlds" style="flex:1;min-width:150px;padding:10px 14px;border-radius:12px;border:1px solid var(--line);background:rgba(5,10,40,.8);color:#fff;font:inherit;user-select:text"><select id="sc" style="padding:10px;border-radius:12px;background:rgba(5,10,40,.9);color:#fff;border:1px solid var(--line);font:inherit"><option>All</option>${[...new Set(WORLDS.map(x => x.cat))].map(c => `<option>${c}</option>`).join('')}</select></div><div class="wg" id="wg"></div>
    <div style="font-size:11.5px;opacity:.65;margin-top:12px;line-height:1.5">Player counts come only from a real server. There is no server connected yet, so every world shows 0 and no popularity is invented.</div>`;
    const render = () => { const q = (w.querySelector('#sq') as HTMLInputElement).value.toLowerCase(), c = (w.querySelector('#sc') as HTMLSelectElement).value; const g = w.querySelector('#wg')!; g.innerHTML = '';
      WORLDS.filter(x => (c === 'All' || x.cat === c) && x.name.toLowerCase().includes(q)).forEach(x => { const fav = me.favorites.includes(x.id); const card = document.createElement('div'); card.className = 'wc';
        card.innerHTML = `<img src="${thumb(x)}"><div><span class="tag ${x.live ? 'live' : 'soon'}">${x.live ? 'PLAYABLE' : 'COMING SOON'}</span><span class="tag">${x.cat}</span><p>${x.desc}</p><div style="padding:0;font-size:11.5px;opacity:.75;margin-bottom:8px">by MIVOXERA Studio &middot; 0 online (no server) &middot; no ratings yet</div><div style="padding:0;display:flex;gap:6px;align-items:center"></div></div>`;
        const row = card.querySelector('div > div:last-child')!; row.innerHTML = '';
        if (x.live) { for (const [d, n] of [['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']]) { const b = document.createElement('button'); b.className = 'btn sm'; b.textContent = n; b.onclick = () => { close(); ctx.go('obby', d); }; row.appendChild(b); } }
        else { const b = document.createElement('button'); b.className = 'btn sm'; b.disabled = true; b.textContent = 'Not built yet'; row.appendChild(b); }
        const f = document.createElement('button'); f.className = 'btn ghost sm'; f.style.marginLeft = 'auto'; f.innerHTML = icon('heart', 16, fav ? '#ff6fb0' : 'currentColor', fav); f.onclick = () => { const i = me.favorites.indexOf(x.id); if (i >= 0) me.favorites.splice(i, 1); else me.favorites.push(x.id); S.persist(); render(); }; row.appendChild(f); g.appendChild(card); }); };
    (w.querySelector('#sq') as HTMLElement).oninput = render; (w.querySelector('#sc') as HTMLElement).onchange = render; modal('DISCOVER WORLDS', w); render();
  }
  function items(owned: boolean) {
    const w = document.createElement('div'); const keys = Object.keys(CAT) as CatKey[]; let n = 0;
    keys.forEach(k => CAT[k].forEach(o => { if (k === 'bottomStyle' && o.price === 0 && owned) { } const has = S.owns(k, o.id); if (owned ? (has && o.price > 0) : !has) { n++; const r = document.createElement('div'); r.className = 'rw'; r.innerHTML = `<span><b>${o.name}</b> <span class="tag">${k.replace('Style', '').toUpperCase()}</span> <span class="tag" style="color:#ffd86a">${o.price >= 300 ? 'RARE' : o.price >= 150 ? 'UNCOMMON' : 'COMMON'}</span></span>`; if (!owned) { const b = document.createElement('button'); b.className = 'btn sm'; b.innerHTML = icon('coin', 15) + ' ' + o.price; b.onclick = () => { if (S.buy(k, o.id)) { sfx.star(); ctx.toast('Purchased ' + o.name + '. Equip it in Avatar.'); refresh(); discoverMarket(); } else ctx.toast('Not enough credits (' + o.price + ' needed)'); }; r.appendChild(b); } w.appendChild(r); } }));
    if (!n) w.innerHTML = `<div style="opacity:.8;padding:8px">${owned ? 'You have not unlocked any special items yet. Free items are always available in the Avatar editor.' : 'You own everything available.'}</div>`;
    return w;
  }
  const discoverMarket = () => modal('MARKETPLACE', (() => { const w = document.createElement('div'); w.innerHTML = '<div style="font-size:12px;opacity:.7;margin-bottom:10px">Items cost earnable credits only. No real-money purchases, no loot boxes, and cosmetics give no gameplay advantage.</div>'; w.appendChild(items(false)); return w; })());
  function missions() {
    const m = me.missions, list: [string, string, number, number][] = [['stars', 'Collect 10 stars in Skybound Obby', m.stars, 10], ['done', 'Finish a Skybound Obby run', m.done, 1], ['edits', 'Change your avatar', m.edits, 1]]; const w = document.createElement('div');
    list.forEach(([k, t, v, goal]) => { const r = document.createElement('div'); r.className = 'rw'; const ok = v >= goal, cl = m.claimed.includes(k); r.innerHTML = `<div style="flex:1"><b>${t}</b><div class="bar2"><i style="width:${Math.min(100, v / goal * 100)}%"></i></div><small style="opacity:.7">${Math.min(v, goal)} / ${goal}</small></div>`; const b = document.createElement('button'); b.className = 'btn sm'; b.disabled = !ok || cl; b.textContent = cl ? 'Claimed' : '+50 XP +50'; b.onclick = () => { m.claimed.push(k); const up = S.addReward(50, 50); ctx.toast(up ? 'Level up!' : 'Reward claimed'); sfx.star(); refresh(); missions(); }; r.appendChild(b); w.appendChild(r); });
    w.insertAdjacentHTML('beforeend', '<div style="font-size:12px;opacity:.65">Daily missions reset each day on this device.</div>'); modal('DAILY MISSIONS', w);
  }
  function settings() {
    const w = document.createElement('div'); w.innerHTML = `<div class="rw"><b>Graphics</b><span id="gq"></span></div><div class="rw"><b>Sound volume</b><input class="sl" id="sv" type="range" min="0" max="1" step="0.05" value="${S.settings.sound}" style="max-width:240px"></div><div class="rw"><b>Camera sensitivity</b><input class="sl" id="ss" type="range" min="0.4" max="2" step="0.1" value="${S.settings.sens}" style="max-width:240px"></div>
    <div class="rw"><span><b>${me.display}</b><br><small style="opacity:.7">Player ID ${me.id}${me.guest ? ' (guest, local only)' : ''}</small></span><button class="btn ghost sm" id="lo">Log out</button></div>
    <div style="font-size:12px;opacity:.75;line-height:1.55;margin-top:10px"><b>Safety foundation:</b> this build has no public chat, no direct messages and no user-published content, so there is nothing to report yet. Report, block, chat filtering and content review will be built before those features are switched on.</div>`;
    const gq = w.querySelector('#gq')!; (['low', 'medium', 'high'] as const).forEach(q => { const b = document.createElement('button'); b.className = 'btn sm' + (S.settings.gfx === q ? '' : ' ghost'); b.style.marginLeft = '6px'; b.textContent = q[0].toUpperCase() + q.slice(1); b.onclick = () => { S.settings.gfx = q; S.saveSettings(); ctx.toast('Graphics: ' + q + ' (applies on next world)'); settings(); }; gq.appendChild(b); });
    (w.querySelector('#sv') as HTMLInputElement).oninput = e => { S.settings.sound = +(e.target as HTMLInputElement).value; S.saveSettings(); }; (w.querySelector('#ss') as HTMLInputElement).oninput = e => { S.settings.sens = +(e.target as HTMLInputElement).value; S.saveSettings(); };
    (w.querySelector('#lo') as HTMLElement).onclick = () => { S.logout(); location.reload(); }; modal('SETTINGS', w);
  }
  const act: Record<string, () => void> = {
    discover, avatar: () => { close(); h.openAvatar(); }, inventory: () => modal('INVENTORY', items(true)), market: discoverMarket, missions, settings,
    friends: () => info('FRIENDS', `Friend requests, online status and invites need a real online server and database. They are <b>not built yet</b>, so nothing here is simulated.<br><br>Your player ID: <b>${me.id}</b>`),
    msg: () => info('MESSAGES', 'Direct messages are switched off on purpose until moderation and age-appropriate privacy controls exist.'),
    Create: () => info('CREATE', 'The Buildverse editor and Creator Studio are planned for a later phase. They will be added only together with content review, so nothing can be published unchecked.'),
    Community: () => info('COMMUNITY', 'Community features (creator profiles, leaderboards across players) need the online server and are not built yet.'),
    Worlds: discover
  };
  el.querySelectorAll('.nv button').forEach(b => (b as HTMLElement).onclick = () => act[(b as HTMLElement).dataset.k!]());
  el.querySelectorAll('.bn button').forEach(b => (b as HTMLElement).onclick = () => { const k = (b as HTMLElement).dataset.b!; if (k === 'Home') { close(); return; } el.querySelectorAll('.bn button').forEach(x => x.classList.toggle('on', x === b)); act[k](); });
  const refresh = () => { $('hl').textContent = String(S.level(me.xp)); $('hn').textContent = me.display; $('hx').style.width = S.levelProgress(me.xp) * 100 + '%'; $('hc').textContent = String(me.credits); };
  refresh(); return { el, refresh, destroy: () => el.remove(), panelOpen: () => !!pp.firstChild, closePanel: close };
}
