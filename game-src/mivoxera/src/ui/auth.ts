import * as S from '../core/store';
import { sfx } from '../core/audio';
export function authScreen(ui: HTMLElement): Promise<void> {
  return new Promise(res => {
    const d = document.createElement('div'); d.className = 'layer'; d.style.cssText = 'z-index:60;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 30%,rgba(20,30,80,.25),rgba(5,8,28,.7))';
    d.innerHTML = `<style>.af{width:min(92vw,400px);padding:26px 26px 22px}.af input{width:100%;padding:12px 14px;margin:6px 0 10px;border-radius:12px;border:1px solid var(--line);background:rgba(5,10,40,.8);color:#fff;font:inherit;font-size:15px;user-select:text}
    .af label{font-size:13px;opacity:.85;font-weight:600}.tabs{display:flex;gap:6px;margin:14px 0 8px}.tabs button{flex:1;padding:9px;border-radius:10px;background:rgba(255,255,255,.07);font-weight:800;font-size:13px}.tabs button.on{background:linear-gradient(135deg,var(--blue),var(--violet))}
    .err{color:#ff8a9d;font-size:13px;min-height:18px;font-weight:700}.note{font-size:12.5px;opacity:.75;line-height:1.5;margin-top:12px}</style>
    <div class="glass af" style="background:rgba(12,19,56,.92)"><div style="font-size:30px;font-weight:900;letter-spacing:.22em;background:linear-gradient(90deg,#5fe8ff,#8a5cff);-webkit-background-clip:text;color:transparent">MIVOXERA</div>
    <div style="font-size:11px;letter-spacing:.3em;opacity:.7;margin-top:2px">IMAGINE. CREATE. PLAY. EXPLORE.</div>
    <div class="tabs"><button data-t="login" class="on">Login</button><button data-t="reg">Register</button><button data-t="rec">Recover</button></div>
    <div id="form"></div><div class="err" id="err"></div>
    <button class="btn ghost" id="guest" style="width:100%;margin-top:6px">Play as guest</button>
    <div class="note">Accounts are stored on this device only (passwords are hashed with PBKDF2, never saved as text). They do not follow you to another device yet.</div></div>`;
    ui.appendChild(d); const form = d.querySelector('#form') as HTMLElement, err = d.querySelector('#err') as HTMLElement; let tab = 'login';
    const draw = () => {
      const f = (id: string, l: string, t = 'text') => `<label>${l}</label><input id="${id}" type="${t}" autocomplete="off" maxlength="40">`;
      form.innerHTML = (tab === 'reg' ? f('u', 'Username') + f('n', 'Display name (other players see this)') + f('p', 'Password', 'password') : tab === 'rec' ? f('u', 'Username') + f('c', 'Recovery code') + f('p', 'New password', 'password') : f('u', 'Username') + f('p', 'Password', 'password'))
        + `<button class="btn" id="go" style="width:100%">${tab === 'reg' ? 'Create account' : tab === 'rec' ? 'Reset password' : 'Enter MIVOXERA'}</button>`;
      err.textContent = ''; (form.querySelector('#go') as HTMLElement).onclick = go;
      form.querySelectorAll('input').forEach(i => i.addEventListener('keydown', e => { if ((e as KeyboardEvent).key === 'Enter') go(); }));
    };
    const v = (id: string) => (form.querySelector('#' + id) as HTMLInputElement | null)?.value ?? '';
    const finish = () => { d.remove(); res(); };
    const go = async () => {
      sfx.click(); err.textContent = ''; const b = form.querySelector('#go') as HTMLButtonElement; b.disabled = true;
      try {
        if (tab === 'login') { const r = await S.login(v('u'), v('p')); if (r.ok) finish(); else err.textContent = r.err!; }
        else if (tab === 'reg') { const r = await S.register(v('u'), v('n'), v('p')); if (r.ok) { form.innerHTML = `<div style="margin:14px 0;font-size:14px">Account created. Save this recovery code. It is the only way to reset your password on this device and is shown once:</div><div style="font-size:24px;font-weight:900;letter-spacing:.12em;text-align:center;padding:14px;border-radius:12px;background:rgba(95,232,255,.12);border:1px dashed var(--cyan);user-select:text">${r.recovery}</div><button class="btn" id="ok" style="width:100%;margin-top:14px">I saved it</button>`; (form.querySelector('#ok') as HTMLElement).onclick = finish; } else err.textContent = r.err!; }
        else { const r = await S.recover(v('u'), v('c'), v('p')); if (r.ok) { tab = 'login'; draw(); err.style.color = '#7dffb5'; err.textContent = 'Password changed. Log in now.'; } else err.textContent = r.err!; }
      } catch (e) { err.textContent = (e as Error).message; }
      b.disabled = false;
    };
    d.querySelectorAll('.tabs button').forEach(b => (b as HTMLElement).onclick = () => { tab = (b as HTMLElement).dataset.t!; d.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b)); err.style.color = ''; draw(); });
    (d.querySelector('#guest') as HTMLElement).onclick = () => { S.guest(); finish(); }; draw();
  });
}
