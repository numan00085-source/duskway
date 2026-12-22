import { $, el, app, showScreen, hideScreen, AV_COLORS } from '../core/ui';
import * as store from '../core/store';
import { audio } from '../core/audio';
// SCREEN 3: login / registration / guest.
export function runAuth(): Promise<void> {
  return new Promise(resolve => {
    const saved = store.currentSaved(); let mode: 'guest' | 'new' | 'login' = saved ? 'login' : 'guest', av = 0;
    const s = el(`<div class="scr" id="auth"><div class="acard panel"><h2 class="hd" style="color:#22e4ff">Free Strike</h2><div style="text-align:center;font-size:11px;letter-spacing:.3em;color:#ffb02e;margin-bottom:14px">DUSKWAY</div>
    <div class="tabs"><button data-m="guest">Guest</button><button data-m="new">Create</button><button data-m="login">Login</button></div><div id="afrm"></div><div class="err" id="aerr"></div>
    <div class="note">Profiles are stored on this device for now. Online cloud accounts arrive with the multiplayer server stage, so there is no password recovery yet.</div></div></div>`);
    app().appendChild(s); showScreen(s);
    function render() {
      s.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('sel', (b as HTMLElement).dataset.m === mode)); $('aerr').textContent = '';
      const f = $('afrm');
      if (mode === 'guest') f.innerHTML = `<span class="lbl">PLAY INSTANTLY</span><div class="note" style="margin:0 0 14px">A guest profile gets a random name and a unique player ID. You can still earn XP and credits on this device.</div><button class="btn am" id="go" style="width:100%;font-size:26px">Play as guest</button>`;
      if (mode === 'new') f.innerHTML = `<span class="lbl">USERNAME</span><input id="u" maxlength="16" autocomplete="off" placeholder="3-16 letters or numbers"><span class="lbl">PASSWORD</span><input id="p" type="password" placeholder="at least 6 characters"><span class="lbl">AVATAR</span><div class="avs">${AV_COLORS.map((c, i) => `<div class="av ${i === av ? 'sel' : ''}" data-a="${i}" style="background:#0a1430;color:${c};border-color:${i === av ? '#fff' : c + '66'}">${'FSTRIKE'[i]}</div>`).join('')}</div><button class="btn" id="go" style="width:100%;margin-top:16px;font-size:24px">Create profile</button>`;
      if (mode === 'login') f.innerHTML = `<span class="lbl">USERNAME</span><input id="u" value="${saved && !saved.guest ? saved.name : ''}" autocomplete="off"><span class="lbl">PASSWORD</span><input id="p" type="password"><button class="btn" id="go" style="width:100%;margin-top:16px;font-size:24px">Login</button>${saved && saved.guest ? `<button class="btn gh" id="rg" style="width:100%;margin-top:10px">Continue as ${saved.name}</button>` : ''}`;
      f.querySelectorAll('.av').forEach(a => a.addEventListener('click', () => { av = +(a as HTMLElement).dataset.a!; audio.click(); render(); }));
      const rg = document.getElementById('rg'); if (rg) rg.addEventListener('click', () => { store.enter(saved!); done(); });
      $('go').addEventListener('click', go);
    }
    async function go() {
      audio.init(); audio.click(); const err = $('aerr');
      if (mode === 'guest') { store.createGuest(); return done(); }
      const u = ($('u') as HTMLInputElement).value, p = ($('p') as HTMLInputElement).value; err.textContent = 'Working...';
      const r = mode === 'new' ? await store.register(u, p, av) : await store.login(u, p);
      if (!r.ok) { err.textContent = r.err || 'Error'; audio.deny(); return; } done();
    }
    s.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => { mode = (b as HTMLElement).dataset.m as typeof mode; audio.click(); render(); }));
    async function done() { audio.confirm(); await hideScreen(s, 500); s.remove(); resolve(); }
    render();
  });
}
