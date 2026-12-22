import * as THREE from 'three';
import { makeCourse, CourseSim, Diff, TUNE } from '../src/game/course';
import { Player } from '../src/game/player';
/* Walks the course like a player: waits on each platform, tries simple run-and-jump plans, and only uses real physics. */
const DT = 1 / 60;
interface St { t: number; pos: THREE.Vector3; vel: THREE.Vector3; fall: number[] }
function run(d: Diff) {
  const c = makeCourse(d), sim = new CourseSim(c), pl = new Player(null); pl.quiet = true; let st: St = { t: 0, pos: new THREE.Vector3(0, 0, 0), vel: new THREE.Vector3(), fall: sim.fallT.slice() }; const hist: number[] = []; let worst = 0;
  const attempt = (i: number, wait: number, lead: number, aimx: number, second: number): St | null => {
    sim.fallT = st.fall.slice(); sim.sol.forEach(s => s.off = false); pl.teleport(st.pos); pl.vel.copy(st.vel); pl.grounded = c.pl[i].k !== 'bounce'; let t = st.t; const A = c.pl[i], B = c.pl[i + 1]; let jumped = 0, air = false; const lim = wait + 6;
    for (let e = 0; e < lim; e += DT) { t += DT; sim.tick(t, DT); let ax = 0, az = 0, j = false; const T = sim.pos[i + 1], a = sim.pos[i];
      if (e >= wait) { const edge = a.z - A.d / 2; const gx = T.x + aimx - pl.pos.x, gz = T.z - pl.pos.z; const near = Math.abs(gx) < 0.25 && Math.abs(gz) < Math.min(0.4, B.d / 4); if (!near) { const l = Math.hypot(gx, gz) || 1, sp = Math.min(1, l / 0.8); ax = gx / l * sp; az = gz / l * sp; } if (jumped === 0 && pl.pos.z < edge + lead) { j = true; jumped++; } if (second && A.k === 'spin' && jumped < 3) { /* hop over bar */ const g = sim.ang[i], dx = pl.pos.x - A.x, dz = pl.pos.z - A.z, off = Math.abs(dx * Math.sin(g) + dz * Math.cos(g)); if (off < 1.5 && pl.grounded && pl.pos.z > edge + lead) j = true; } }
      else if (A.k === 'spin') { const g = sim.ang[i], dx = pl.pos.x - A.x, dz = pl.pos.z - A.z; if (Math.abs(dx * Math.sin(g) + dz * Math.cos(g)) < 1.2 && pl.grounded) j = true; }
      pl.step(DT, ax, az, 0, j, sim.sol); const ev = sim.touch(pl); if (!pl.grounded) air = true; if (ev === 'bounce' && B.k === 'bounce' && Math.abs(pl.pos.z - B.z) < B.d / 2 + 0.3) return { t, pos: pl.pos.clone(), vel: pl.vel.clone(), fall: sim.fallT.slice() };
      if (pl.pos.y < Math.min(A.y, B.y) - 6) return null; const id = pl.standing?.id;
      if (id === i + 1 && air) { if (B.k === 'bounce') return { t, pos: pl.pos.clone(), vel: pl.vel.clone(), fall: sim.fallT.slice() }; if (Math.abs(pl.pos.z - (sim.pos[i + 1].z)) < B.d / 2 - 0.05) return { t, pos: pl.pos.clone(), vel: pl.vel.clone(), fall: sim.fallT.slice() }; }
    } return null; };
  for (let i = 0; i < c.pl.length - 1; i++) { let ok: St | null = null; const A = c.pl[i]; const maxW = A.k === 'crumble' ? TUNE[d].hold - 0.3 : A.k === 'bounce' ? 0 : 5; let w = 0, tries = 0, good = 0;
    outer: for (w = 0; w <= maxW; w += 0.12) for (const lead of [0.35, 0.7, 0.1, 1.2]) for (const ax of [0, 0.5, -0.5]) for (const sec of [1, 0]) { tries++; ok = attempt(i, w, lead, ax, sec); if (ok) { good++; break outer; } }
    if (!ok) { console.log(`${d}: STUCK at ${i} ${A.k} -> ${c.pl[i + 1].k}`, JSON.stringify(A), JSON.stringify(c.pl[i + 1])); return false; } worst = Math.max(worst, w); hist.push(tries); st = ok; }
  console.log(`${d}: finished, ${c.pl.length} platforms, ${c.stars.length} stars, ${c.cks.length - 1} checkpoints, bot time ${st.t.toFixed(1)}s, longest wait ${worst.toFixed(1)}s, hops needing >1 try ${hist.filter(x => x > 1).length}`); return st.t; }
const res = (['easy', 'medium', 'hard'] as Diff[]).map(run); if (res.some(r => !r)) process.exit(1);
