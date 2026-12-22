import { sfx } from '../core/audio';
export const EMBLEM = `<svg viewBox="0 0 120 120" width="100%" height="100%"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#aeb6c8"/><stop offset=".6" stop-color="#f4f6fb"/><stop offset="1" stop-color="#7d869b"/></linearGradient></defs>
<path d="M60 6 L108 34 V86 L60 114 L12 86 V34 Z" fill="none" stroke="url(#mg)" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M60 22 L94 42 V78 L60 98 L26 78 V42 Z" fill="none" stroke="url(#mg)" stroke-width="1.6" opacity=".7"/>
<path d="M30 78 L60 28 L90 78 Z" fill="url(#mg)" opacity=".95"/><path d="M60 28 L60 78 L30 78 Z" fill="#fff" opacity=".35"/><path d="M44 78 L60 52 L76 78" fill="none" stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M18 90 H102" stroke="url(#mg)" stroke-width="2.4"/></svg>`;
export function playIntro(ui: HTMLElement): Promise<void> {
  return new Promise(res => {
    const d = document.createElement('div'); d.className = 'layer'; d.style.cssText = 'background:#000;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer';
    d.innerHTML = `<style>
    @keyframes ei{0%{opacity:0;transform:scale(.88)}100%{opacity:1;transform:scale(1)}}@keyframes ti{0%{opacity:0;letter-spacing:.9em}100%{opacity:1;letter-spacing:.55em}}
    @keyframes sh{0%{transform:translateX(-160%) skewX(-20deg)}100%{transform:translateX(260%) skewX(-20deg)}}@keyframes fo{to{opacity:0}}
    #iw{position:relative;width:min(34vw,190px);aspect-ratio:1;opacity:0;animation:ei 1.3s ease .5s forwards;filter:drop-shadow(0 0 22px rgba(190,205,255,.25));overflow:hidden}
    #iw i{position:absolute;top:0;bottom:0;width:36%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.85),transparent);mix-blend-mode:overlay;animation:sh 1.5s ease 1.5s forwards;transform:translateX(-160%)}
    #it{margin-top:26px;font-weight:300;font-size:min(5.4vw,26px);color:#d9deea;opacity:0;animation:ti 1.4s ease 2.0s forwards;padding-left:.55em}</style>
    <div id="iw">${EMBLEM}<i></i></div><div id="it">DUSKWAY</div>`;
    ui.appendChild(d); let done = false; const end = () => { if (done) return; done = true; d.style.animation = 'fo .7s forwards'; setTimeout(() => { d.remove(); res(); }, 720); };
    try { sfx.intro(); } catch { /* audio locked */ } setTimeout(end, 4800); d.addEventListener('pointerdown', end);
  });
}
