import * as THREE from 'three';
import { Solid, Player } from './player';
/* Pure course logic (no rendering) so the same code can be simulated headlessly by the solver in tests/. */
export type Diff = 'easy' | 'medium' | 'hard';
export type Theme = 'meadow' | 'canyon' | 'ice' | 'sunset';
export interface Plat { x: number; y: number; z: number; w: number; d: number; k: 'pad' | 'beam' | 'mx' | 'my' | 'stair' | 'bounce' | 'crumble' | 'spin' | 'check' | 'start' | 'fin'; th: Theme; amp?: number; per?: number; ph?: number; ck?: number; dir?: number }
export interface Course { pl: Plat[]; stars: [number, number, number][]; cks: number[]; diff: Diff }
export const TUNE = { easy: { stages: 3, seg: 3, gap: [1.3, 2.1], size: 3.0, beam: 1.5, bar: 1.1, hold: 0.9, xp: 60, cr: 40 }, medium: { stages: 4, seg: 4, gap: [1.8, 2.8], size: 2.5, beam: 1.1, bar: 1.55, hold: 0.7, xp: 120, cr: 80 }, hard: { stages: 5, seg: 5, gap: [2.3, 3.4], size: 2.1, beam: 0.85, bar: 1.95, hold: 0.55, xp: 200, cr: 150 } };
const THEMES: Theme[] = ['meadow', 'canyon', 'ice', 'sunset', 'meadow'];
export function makeCourse(diff: Diff): Course {
  const q = TUNE[diff]; let seed = { easy: 1187, medium: 2393, hard: 3761 }[diff]; const r = (a: number, b: number) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
  const pl: Plat[] = [{ x: 0, y: 0, z: 0, w: 10, d: 10, k: 'start', th: 'meadow' }], stars: Course['stars'] = [], cks = [0]; let cz = -5, cx = 0, cy = 0, th: Theme = 'meadow'; const gap = () => r(q.gap[0], q.gap[1]);
  const put = (k: Plat['k'], w: number, d: number, dx: number, dy: number, g: number, o: Partial<Plat> = {}) => { const z = cz - g - d / 2; cx = Math.max(-9, Math.min(9, cx + dx)); cy += dy; const p: Plat = { x: cx, y: cy, z, w, d, k, th, ...o }; pl.push(p); cz = z - d / 2; return p; };
  const star = (p: Plat, h = 1.15) => stars.push([p.x, p.y + h, p.z]);
  const kinds: string[] = []; const bag = () => { if (!kinds.length) { kinds.push('hop', 'beam', 'mx', 'stair', 'bounce', 'crumble', 'spin', 'my'); for (let i = kinds.length - 1; i > 0; i--) { const j = Math.floor(r(0, i + 0.999)); [kinds[i], kinds[j]] = [kinds[j], kinds[i]]; } } return kinds.pop()!; };
  for (let s = 0; s < q.stages; s++) {
    th = THEMES[s];
    for (let g = 0; g < q.seg; g++) {
      const t = s === 0 && g === 0 ? 'hop' : bag();
      if (t === 'hop') { const n = 4; for (let i = 0; i < n; i++) { const p = put('pad', q.size, q.size, r(-1.9, 1.9), r(-0.25, 0.6), gap()); if (i === 2) star(p); } }
      if (t === 'beam') { const d = r(-1, 1) > 0 ? 1 : -1; const a = put('beam', q.beam, 8, 0, 0.1, gap() * 0.9); put('beam', q.beam, 7, d * 1.5, 0.3, 1.5); star(a); }
      if (t === 'mx') { put('mx', 3, 3, 0, 0, gap(), { amp: 2.6, per: diff === 'hard' ? 3.6 : 4.6, ph: r(0, 6) }); const b = put('mx', 3, 3, 0, 0.3, gap(), { amp: 2.6, per: diff === 'hard' ? 3.2 : 4.2, ph: r(0, 6) }); star(b); put('pad', 3, 3, 0, 0.2, gap()); }
      if (t === 'stair') { let l = put('stair', 2.4, 2, r(-1, 1), 0.7, 1.3); for (let i = 0; i < 3; i++) l = put('stair', 2.4, 2, r(-1.3, 1.3), 0.85, 1.1); star(l); }
      if (t === 'bounce') { put('bounce', 2.6, 2.6, 0, -0.2, gap()); const p = put('pad', 4, 4, 0, 3.1, 2.4); star(p); }
      if (t === 'crumble') { for (let i = 0; i < 4; i++) { const p = put('crumble', q.size, q.size, r(-1.4, 1.4), 0.1, gap() * 0.95); if (i === 1) star(p); } put('pad', 3, 3, 0, 0.1, gap()); }
      if (t === 'spin') { const p = put('spin', 8, 8, 0, 0, gap(), { dir: r(-1, 1) > 0 ? 1 : -1, ph: r(0, 6) }); stars.push([p.x + 2.8, p.y + 1.15, p.z]); }
      if (t === 'my') { const p = put('my', 3, 3, 0, 1.4, gap(), { amp: 1.4, per: diff === 'hard' ? 3.8 : 4.8, ph: 0 }); void p; const e = put('pad', 3.2, 3.2, 0, 1.2, gap() * 0.85); star(e); }
    }
    if (s < q.stages - 1) { const p = put('check', 6, 6, -cx * 0.4, 0, 1.8, { ck: s + 1 }); cks.push(pl.length - 1); void p; }
  }
  th = 'sunset'; put('fin', 11, 11, -cx, 0.2, 2); return { pl, stars, cks, diff };
}
export interface Live { sol: Solid[]; bars: { p: Plat; a: number }[]; fallT: number[]; }
export class CourseSim {
  sol: Solid[]; fallT: number[]; ang: number[]; pos: THREE.Vector3[];
  constructor(public c: Course) { this.sol = c.pl.map((p, i) => ({ min: new THREE.Vector3(p.x - p.w / 2, p.y - 0.6, p.z - p.d / 2), max: new THREE.Vector3(p.x + p.w / 2, p.y, p.z + p.d / 2), delta: new THREE.Vector3(), id: i })); this.fallT = c.pl.map(() => -1); this.ang = c.pl.map(p => p.ph || 0); this.pos = c.pl.map(p => new THREE.Vector3(p.x, p.y, p.z)); }
  /* t = shared clock seconds, dt = step */
  tick(t: number, dt: number) {
    const q = TUNE[this.c.diff]; this.c.pl.forEach((p, i) => { const s = this.sol[i], o = this.pos[i]; s.delta.set(0, 0, 0);
      if (p.k === 'mx' || p.k === 'my') { const v = Math.sin(t * 6.28318 / p.per! + p.ph!) * p.amp!, nx = p.k === 'mx' ? p.x + v : p.x, ny = p.k === 'my' ? p.y + v : p.y; s.delta.set(nx - o.x, ny - o.y, 0); o.set(nx, ny, p.z); s.min.set(nx - p.w / 2, ny - 0.6, p.z - p.d / 2); s.max.set(nx + p.w / 2, ny, p.z + p.d / 2); }
      if (p.k === 'spin') this.ang[i] = (p.ph! + t * q.bar * p.dir!) % 6.28318;
      if (p.k === 'crumble' && this.fallT[i] >= 0) { this.fallT[i] += dt; const f = this.fallT[i]; s.off = f > q.hold && f < 3.2; if (f >= 3.2) this.fallT[i] = -1; } });
  }
  /* returns events for sound/fx */
  touch(pl: Player): string | null {
    let ev: string | null = null; const st = pl.standing; if (st && st.id !== undefined) { const p = this.c.pl[st.id]; if (p.k === 'bounce') { pl.bounce(15.2); ev = 'bounce'; } else if (p.k === 'crumble' && this.fallT[st.id] < 0) { this.fallT[st.id] = 0; ev = 'crumble'; } }
    const P = pl.pos; for (let i = 0; i < this.c.pl.length; i++) { const p = this.c.pl[i]; if (p.k !== 'spin') continue; const dx = P.x - p.x, dz = P.z - p.z, h = P.y - p.y; if (h > 0.62 || h < -0.4 || dx * dx + dz * dz > 17) continue; const a = this.ang[i], ca = Math.cos(a), sa = Math.sin(a), along = dx * ca - dz * sa, off = dx * sa + dz * ca; if (Math.abs(along) < 3.9 && Math.abs(off) < 0.42) { const w = TUNE[this.c.diff].bar * p.dir!, tx = -dz, tz = dx; void tz; const sx = w > 0 ? 1 : -1; const l = Math.hypot(dx, dz) || 1; /* tangential push in rotation direction */ pl.knock.set((dz / l) * sx * 8.5, 0, (-dx / l) * sx * 8.5); void tx; pl.vel.y = Math.max(pl.vel.y, 5); pl.grounded = false; ev = 'hit'; } }
    return ev;
  }
}
