import { $, el, app, showScreen, hideScreen, sleep } from '../core/ui';
import { audio } from '../core/audio';
// SCREEN 1: DUSKWAY publisher intro. Pure black, emblem centered, name underneath.
const EMBLEM = `<svg id="emb" viewBox="-70 -76 140 152"><defs>
<linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#9aa6b8"/><stop offset=".5" stop-color="#f4f8ff"/><stop offset=".7" stop-color="#7a8698"/><stop offset="1" stop-color="#dfe8f6"/></linearGradient>
<linearGradient id="sw" gradientUnits="userSpaceOnUse" x1="-90" y1="-90" x2="-40" y2="-40"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="0 0;190 190" dur="1.6s" begin="2.2s" fill="freeze"/></linearGradient>
<clipPath id="ec"><path id="ep" d="M0-70L58-8 38 6 0-34-38 6-58-8Z M-52 14L-30 24 0 56 30 24 52 14 0 72Z"/></clipPath></defs>
<g fill="url(#mg)"><path d="M0-70L60-6 40 8 0-32-40 8-60-6Z"/><path d="M-54 16L-30 28 0 62 30 28 54 16 0 74Z" opacity=".96"/><path d="M-18 6L0-10 18 6 0 22Z"/></g>
<g clip-path="url(#ec)"><rect x="-80" y="-80" width="160" height="160" fill="url(#sw)"/></g>
<path d="M0-70L60-6 40 8 0-32" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".8"/></svg>`;
export async function runIntro(): Promise<void> {
  const s = el(`<div class="scr" id="intro">${EMBLEM}<div class="nm hd" id="inm">DUSKWAY</div></div>`);
  app().appendChild(s); s.classList.add('on', 'show'); s.style.opacity = '1';
  let skip = false; const skipFn = () => { skip = true; }; addEventListener('keydown', skipFn); s.addEventListener('pointerdown', () => { audio.init(); audio.resume(); });
  audio.init(); // works when the page already received a user gesture (e.g. the portal's Play button)
  const w = async (ms: number) => { const t0 = performance.now(); while (performance.now() - t0 < ms && !skip) await sleep(40); };
  await w(900); $('emb').classList.add('on'); audio.sting();
  await w(2300); $('inm').classList.add('on');
  await w(2600);
  s.style.transition = 'opacity 1s'; s.style.opacity = '0'; await sleep(skip ? 100 : 1100);
  removeEventListener('keydown', skipFn); s.remove();
}
