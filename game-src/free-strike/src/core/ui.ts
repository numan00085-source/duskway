export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
export function el(html: string): HTMLElement { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild as HTMLElement; }
export const app = () => $('app');
export function showScreen(s: HTMLElement) { s.classList.add('on'); requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add('show'))); }
export function hideScreen(s: HTMLElement, ms = 600): Promise<void> { s.classList.remove('show'); return new Promise(r => setTimeout(() => { s.classList.remove('on'); r(); }, ms)); }
let toastT = 0;
export function toast(msg: string) { let t = document.querySelector('.toast') as HTMLElement | null; if (!t) { t = el('<div class="toast"></div>'); document.body.appendChild(t); } t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = window.setTimeout(() => t!.classList.remove('on'), 2600); }
export const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));
export const ICON: Record<string, string> = {
  char: '<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="7" r="4" fill="#22e4ff"/><path d="M4 21c0-5 3.5-8 8-8s8 3 8 8z" fill="#2a8aff"/></svg>',
  inv: '<svg width="22" height="22" viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="14" rx="3" fill="#ffb02e"/><path d="M8 7V5a4 4 0 018 0v2" stroke="#fff" stroke-width="2" fill="none"/></svg>',
  col: '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.2l1.5-7L2 9.4l7-.8z" fill="#ffd23a"/></svg>',
  mis: '<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ff4a5a"/><circle cx="12" cy="12" r="6" fill="#fff"/><circle cx="12" cy="12" r="3" fill="#ff4a5a"/></svg>',
  evt: '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M13 1L4 14h6l-1 9 10-14h-6z" fill="#ffe23a"/></svg>',
  fr: '<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="8" cy="8" r="3.5" fill="#22e4ff"/><circle cx="16.5" cy="9" r="3" fill="#8aff4a"/><path d="M1 20c0-4 3-6 7-6s7 2 7 6zM13 20c0-3 2-5 5-5s5 2 5 5z" fill="#2a8aff"/></svg>',
  set: '<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4 4l3 3M17 17l3 3M20 4l-3 3M7 17l-3 3" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
  bell: '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 2a6 6 0 00-6 6v5l-2 3h16l-2-3V8a6 6 0 00-6-6z" fill="#ffb02e"/><circle cx="12" cy="20" r="2.4" fill="#ffb02e"/></svg>',
  coin: '<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:-3px"><circle cx="12" cy="12" r="10" fill="#b8740a"/><circle cx="12" cy="12" r="8.2" fill="#ffd23a"/><circle cx="12" cy="12" r="5.4" fill="none" stroke="#e29a10" stroke-width="1.6"/></svg>'
};
export const AV_COLORS = ['#22e4ff', '#ffb02e', '#ff4a8a', '#8aff4a', '#b08aff', '#ff6a3a'];
export const avatarHTML = (i: number, name: string) => `<div class="pav" style="border-color:${AV_COLORS[i % 6]};background:linear-gradient(#10285a,#07102a);color:${AV_COLORS[i % 6]}">${name.slice(0, 1).toUpperCase()}</div>`;
