import { $, el, app, showScreen, hideScreen } from '../core/ui';
import { runTasks, Task } from '../core/loader';
// SCREEN 2: cinematic loading. Progress = real completed tasks. Server status = real connection check.
export async function runLoading(tasks: Task[]): Promise<void> {
  const s = el(`<div class="scr" id="load"><canvas id="lc"></canvas>
  <div class="logoFS hd"><span class="o a">Free</span><span class="o b" style="top:calc(100% - 1em)">Strike</span><span class="a">Free</span><span class="b">Strike</span><span class="tag">DROP IN. FIGHT HARD. OWN THE ZONE.</span></div>
  <div class="lbox"><div class="llab" id="llab">Starting</div><div class="lpct" id="lpct">0%</div><div class="lbar"><i id="lfill"></i></div>
  <div class="lst"><span id="s_assets"><b></b>Game assets</span><span id="s_server"><b></b>Servers</span><span id="s_battlefield"><b></b>Battlefield</span></div></div></div>`);
  app().appendChild(s); showScreen(s);
  const c = $<HTMLCanvasElement>('lc'), x = c.getContext('2d')!; let W = 0, H = 0, run = true, tm = 0;
  const rs = () => { W = c.width = innerWidth; H = c.height = innerHeight; }; rs(); addEventListener('resize', rs);
  const em = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), s: .3 + Math.random() * .9, r: 1 + Math.random() * 2.2 }));
  function draw() {
    if (!run) return; tm += 0.016;
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#050a1e'); g.addColorStop(.55, '#142a58'); g.addColorStop(.78, '#c8692a'); g.addColorStop(1, '#2a1208'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    // vortex storm swirl
    x.save(); x.translate(W * .7, H * .32); for (let k = 0; k < 7; k++) { x.rotate(tm * .12 + k * .9); const rg = x.createRadialGradient(0, 0, 10, 0, 0, H * .5); rg.addColorStop(0, 'rgba(34,228,255,.0)'); rg.addColorStop(.5, 'rgba(34,228,255,.08)'); rg.addColorStop(1, 'rgba(34,228,255,0)'); x.fillStyle = rg; x.beginPath(); x.ellipse(0, 0, H * .55, H * .12, 0, 0, 6.3); x.fill(); } x.restore();
    const sun = x.createRadialGradient(W * .25, H * .66, 5, W * .25, H * .66, H * .38); sun.addColorStop(0, 'rgba(255,200,100,.95)'); sun.addColorStop(.3, 'rgba(255,140,50,.5)'); sun.addColorStop(1, 'rgba(255,100,40,0)'); x.fillStyle = sun; x.fillRect(0, 0, W, H);
    // mountains + island silhouettes
    const mt = (base: number, amp: number, col: string, off: number, f: number) => { x.fillStyle = col; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 12) { const k = i / W; x.lineTo(i, H * base - Math.abs(Math.sin(k * f + off)) * amp - Math.sin(k * f * 2.3 + off * 2) * amp * .35); } x.lineTo(W, H); x.fill(); };
    mt(.7, H * .16, '#1a2a4a', 0.5, 5); mt(.78, H * .12, '#0e1a34', 2, 7); mt(.86, H * .1, '#070e20', 4, 9);
    // base structures
    x.fillStyle = '#050a18'; for (let i = 0; i < 9; i++) { const bx = W * (.08 + i * .105), bh = H * (.05 + ((i * 37) % 7) * .012); x.fillRect(bx, H * .86 - bh, W * .04, bh + H * .2); if (i % 2) { x.fillStyle = '#22e4ff'; x.fillRect(bx + 6, H * .86 - bh + 6, 6, 3); x.fillStyle = '#050a18'; } }
    // embers + parachutes
    em.forEach(e => { e.y -= .0007 * e.s; e.x += Math.sin(tm + e.r) * .0002; if (e.y < -.02) { e.y = 1.02; e.x = Math.random(); } x.fillStyle = `rgba(255,${150 + e.s * 80 | 0},60,${.3 + e.s * .5})`; x.beginPath(); x.arc(e.x * W, e.y * H, e.r, 0, 6.3); x.fill(); });
    for (let p = 0; p < 4; p++) { const px = ((tm * 0.012 + p * .27) % 1.2 - .1) * W, py = H * (.2 + p * .06) + Math.sin(tm + p) * 6; x.fillStyle = p % 2 ? '#22e4ff' : '#ffb02e'; x.beginPath(); x.arc(px, py, 14, Math.PI, 0); x.fill(); x.strokeStyle = '#fff8'; x.lineWidth = 1; x.beginPath(); x.moveTo(px - 14, py); x.lineTo(px, py + 24); x.lineTo(px + 14, py); x.stroke(); x.fillStyle = '#0a1430'; x.fillRect(px - 2, py + 22, 4, 7); }
    // vignette
    const v = x.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .9); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.65)'); x.fillStyle = v; x.fillRect(0, 0, W, H);
    requestAnimationFrame(draw);
  }
  draw();
  const mark = (g: string, cls: string) => { const e = $('s_' + g); if (e) e.className = cls; };
  mark('assets', ''); mark('server', ''); mark('battlefield', '');
  await runTasks(tasks, st => {
    $('lpct').textContent = st.pct + '%'; $('lfill').style.width = st.pct + '%'; $('llab').textContent = st.label.toUpperCase();
    mark(st.group, 'warn');
    for (const g in st.statuses) if (g !== st.group) mark(g, st.statuses[g] === 'ok' ? 'ok' : st.statuses[g] === 'offline' ? 'warn' : 'err');
  });
  await new Promise(r => setTimeout(r, 450));
  await hideScreen(s, 700); run = false; s.remove();
}
