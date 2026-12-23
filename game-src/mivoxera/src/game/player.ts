import * as THREE from 'three';
import type { Avatar, AState } from './avatar';
import { sfx } from '../core/audio';
/* A solid is an upright box. ob makes it a turned box, rad makes it a round pillar; min and max always hold its outer limits. */
export interface Solid { min: THREE.Vector3; max: THREE.Vector3; delta: THREE.Vector3; off?: boolean; id?: number; ob?: { x: number; z: number; c: number; s: number; w: number; d: number }; rad?: number; see?: boolean }
export const mkSolid = (x: number, y0: number, z: number, w: number, h: number, d: number, id?: number): Solid => ({ min: new THREE.Vector3(x - w / 2, y0, z - d / 2), max: new THREE.Vector3(x + w / 2, y0 + h, z + d / 2), delta: new THREE.Vector3(), id });
export function placeObb(s: Solid, x: number, z: number, ry: number, y0?: number) { const o = s.ob!, c = Math.cos(ry), n = Math.sin(ry), ex = Math.abs(c) * o.w + Math.abs(n) * o.d, ez = Math.abs(n) * o.w + Math.abs(c) * o.d; o.x = x; o.z = z; o.c = c; o.s = n; s.min.x = x - ex; s.max.x = x + ex; s.min.z = z - ez; s.max.z = z + ez; if (y0 !== undefined) { s.max.y += y0 - s.min.y; s.min.y = y0; } return s; }
export const mkObb = (x: number, y0: number, z: number, w: number, h: number, d: number, ry: number, id?: number): Solid => { const s = mkSolid(x, y0, z, w, h, d, id); s.ob = { x, z, c: 1, s: 0, w: w / 2, d: d / 2 }; return placeObb(s, x, z, ry); };
export const mkCyl = (x: number, y0: number, z: number, r: number, h: number, id?: number): Solid => { const s = mkSolid(x, y0, z, r * 2, h, r * 2, id); s.rad = r; return s; };
/* how far a circle at x,z reaches into a solid: depth and the direction that leads out */
const out = { d: 0, x: 0, z: 0 };
export function overlap(s: Solid, x: number, z: number, R: number) {
  if (x + R <= s.min.x || x - R >= s.max.x || z + R <= s.min.z || z - R >= s.max.z) return false;
  if (s.rad) { const dx = x - (s.min.x + s.max.x) / 2, dz = z - (s.min.z + s.max.z) / 2, d = Math.hypot(dx, dz); if (d >= R + s.rad) return false; out.d = R + s.rad - d; out.x = d > 1e-4 ? dx / d : 1; out.z = d > 1e-4 ? dz / d : 0; return true; }
  const o = s.ob, hw = o ? o.w : (s.max.x - s.min.x) / 2, hd = o ? o.d : (s.max.z - s.min.z) / 2, wx = x - (o ? o.x : (s.min.x + s.max.x) / 2), wz = z - (o ? o.z : (s.min.z + s.max.z) / 2), lx = o ? wx * o.c - wz * o.s : wx, lz = o ? wx * o.s + wz * o.c : wz;
  const qx = Math.max(-hw, Math.min(hw, lx)), qz = Math.max(-hd, Math.min(hd, lz)); let nx = lx - qx, nz = lz - qz; const d = Math.hypot(nx, nz); if (d >= R) return false;
  if (d > 1e-5) { nx /= d; nz /= d; out.d = R - d; } else { const ax = hw - Math.abs(lx), az = hd - Math.abs(lz); if (ax < az) { nx = lx < 0 ? -1 : 1; nz = 0; out.d = ax + R; } else { nx = 0; nz = lz < 0 ? -1 : 1; out.d = az + R; } }
  out.x = o ? nx * o.c + nz * o.s : nx; out.z = o ? -nx * o.s + nz * o.c : nz; return true;
}
export const push = out;
type Ground = (x: number, z: number) => number | null;
export class Player {
  pos = new THREE.Vector3(); vel = new THREE.Vector3(); knock = new THREE.Vector3(); grounded = false; face = 0; standing: Solid | null = null; coyote = 0; buffer = 0; hs = 0; locked = false; emote: AState | null = null; state: AState = 'idle'; teleported = false; quiet = false; pose: AState | null = null; lift = 0;
  /* earth: the ground is solid from every side and too steep slopes cannot be climbed */
  earth = false; strafe: number | null = null; float = 0; readonly R = 0.34; readonly H = 1.8; speed = 7; jumpV = 9.6; grav = 27; private good = new THREE.Vector3(); private near: Solid[] = [];
  constructor(public avatar: Avatar | null) {}
  teleport(p: THREE.Vector3) { this.pos.copy(p); this.vel.set(0, 0, 0); this.knock.set(0, 0, 0); this.standing = null; this.grounded = false; this.teleported = true; }
  step(dt: number, ax: number, az: number, camYaw: number, jump: boolean, solids: Solid[], groundFn?: Ground) {
    dt = Math.min(dt, 0.1); if (this.locked) { ax = az = 0; jump = false; } if (jump) this.buffer = 0.14; if (this.standing) this.pos.add(this.standing.delta);
    const v = Math.hypot(this.vel.x + this.knock.x, this.vel.z + this.knock.z), n = Math.max(1, Math.ceil(Math.max(dt * 60 - 0.01, v * dt / 0.16))), h = dt / n, p = this.pos, m = 2.5 + v * dt; this.near.length = 0; for (const s of solids) if (!s.off && p.x + m > s.min.x && p.x - m < s.max.x && p.z + m > s.min.z && p.z - m < s.max.z) this.near.push(s);
    for (let i = 0; i < n; i++) this.sub(h, ax, az, camYaw, this.near, groundFn);
    const hv = this.hs, moving = hv > 0.8 && (ax !== 0 || az !== 0); if (moving || !this.grounded) this.emote = null;
    this.state = this.pose ? this.pose : !this.grounded && this.coyote <= 0 ? (this.vel.y > 0.5 ? 'jump' : 'fall') : moving ? (hv > 4.6 ? 'run' : 'walk') : this.emote ?? 'idle';
    if (this.avatar) { this.avatar.root.position.copy(this.pos); this.avatar.root.position.y += this.lift; this.avatar.root.rotation.y = this.face; this.avatar.update(dt, this.state, hv); }
  }
  private sub(dt: number, ax: number, az: number, camYaw: number, solids: Solid[], groundFn?: Ground) {
    const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw), rx = Math.cos(camYaw), rz = -Math.sin(camYaw), tx = (rx * ax - fx * az) * this.speed, tz = (rz * ax - fz * az) * this.speed, ac = this.grounded ? 14 : 6.5;
    this.vel.x += (tx - this.vel.x) * Math.min(1, ac * dt); this.vel.z += (tz - this.vel.z) * Math.min(1, ac * dt); const hv = this.hs = Math.hypot(this.vel.x, this.vel.z);
    if (this.strafe !== null) { let d = this.strafe - this.face; d = Math.atan2(Math.sin(d), Math.cos(d)); this.face += d * Math.min(1, 20 * dt); } else if (hv > 0.6 && (ax || az)) { let d = Math.atan2(tx, tz) - this.face; d = Math.atan2(Math.sin(d), Math.cos(d)); this.face += d * Math.min(1, 14 * dt); }
    this.buffer -= dt; this.coyote -= dt; if (this.grounded) this.coyote = 0.12;
    if (this.buffer > 0 && this.coyote > 0) { this.vel.y = this.jumpV; this.grounded = false; this.standing = null; this.buffer = 0; this.coyote = 0; if (this.avatar && !this.quiet) sfx.jump(); }
    this.vel.y = Math.max(-42, this.vel.y - this.grav * dt); this.knock.multiplyScalar(Math.max(0, 1 - 3.2 * dt)); const was = this.grounded, fall = this.vel.y, p = this.pos; this.good.copy(p); this.grounded = false; this.standing = null;
    p.x += (this.vel.x + this.knock.x) * dt; p.z += (this.vel.z + this.knock.z) * dt;
    if (this.earth && groundFn && was) { const a = groundFn(this.good.x, this.good.z), b = groundFn(p.x, p.z), d = Math.hypot(p.x - this.good.x, p.z - this.good.z); if (a !== null && b !== null && b - a > d * 1.25 && b - a > 0.015) { const e = 0.2, gx = (groundFn(p.x + e, p.z) ?? b) - b, gz = (groundFn(p.x, p.z + e) ?? b) - b, l = Math.hypot(gx, gz) || 1, nx = gx / l, nz = gz / l, mx = p.x - this.good.x, mz = p.z - this.good.z, k = Math.max(0, mx * nx + mz * nz); p.x = this.good.x + mx - nx * k * 1.02; p.z = this.good.z + mz - nz * k * 1.02; } }
    this.walls(solids); const py = p.y; p.y += this.vel.y * dt; this.floor(solids, py);
    if (groundFn) { const g = groundFn(p.x, p.z); if (g !== null && (this.earth ? p.y < g || (was && this.vel.y <= 0 && p.y <= g + 0.32) : this.vel.y <= 0 && py >= g - 0.35 && p.y <= g + (was ? 0.12 : 0))) { p.y = g; if (this.vel.y < 0) this.vel.y = 0; this.grounded = this.vel.y <= 0.01; } }
    if (this.grounded && !was && fall < -4 && this.avatar && !this.quiet) sfx.land();
  }
  bounce(v: number) { this.vel.y = v; this.grounded = false; this.standing = null; this.coyote = 0; }
  /* walls: slide along them; if there is no way out, stay where the last free spot was */
  private walls(solids: Solid[]) {
    const p = this.pos, R = this.R; let deep = 0; for (let k = 0; k < 4; k++) { deep = 0; for (const s of solids) {
      if (s.off || p.y + this.H <= s.min.y + 0.02 || p.y >= s.max.y - 0.001 || !overlap(s, p.x, p.z, R)) continue; const up = s.max.y - p.y;
      if (up <= 0.36 && this.vel.y <= 0.01) { if (overlap(s, p.x, p.z, R * 0.6)) { p.y = s.max.y; this.grounded = true; this.standing = s; } continue; }
      p.x += out.x * (out.d + 0.0005); p.z += out.z * (out.d + 0.0005); deep = Math.max(deep, out.d); const v = this.vel.x * out.x + this.vel.z * out.z; if (v < 0) { this.vel.x -= out.x * v; this.vel.z -= out.z * v; } const q = this.knock.x * out.x + this.knock.z * out.z; if (q < 0) { this.knock.x -= out.x * q; this.knock.z -= out.z * q; }
    } if (deep < 0.004) return; }
    if (deep > 0.05) { p.x = this.good.x; p.z = this.good.z; }
  }
  private floor(solids: Solid[], py: number) {
    const p = this.pos, H = this.H; for (const s of solids) { if (s.off || p.y + H <= s.min.y || p.y >= s.max.y || !overlap(s, p.x, p.z, this.R * 0.94)) continue;
      if (this.vel.y <= 0 && py >= s.max.y - 0.3 - Math.abs(s.delta.y)) { p.y = s.max.y; this.vel.y = 0; this.grounded = true; this.standing = s; } else if (this.vel.y > 0 && py + H <= s.min.y + 0.12) { p.y = s.min.y - H; this.vel.y = 0; } }
  }
}
/* where a line from a to b first meets a solid, 0 to 1, or 1 when the way is free */
export function castRay(solids: Solid[], ax: number, ay: number, az: number, bx: number, by: number, bz: number, pad = 0, skip?: Solid) {
  let best = 1; const dx = bx - ax, dy = by - ay, dz = bz - az, lx = Math.min(ax, bx) - pad, hx = Math.max(ax, bx) + pad, lz = Math.min(az, bz) - pad, hz = Math.max(az, bz) + pad;
  for (const s of solids) { if (s.off || s.see || s === skip || hx < s.min.x || lx > s.max.x || hz < s.min.z || lz > s.max.z) continue; const o = s.ob, cx = (s.min.x + s.max.x) / 2, cz = (s.min.z + s.max.z) / 2, wx = ax - (o ? o.x : cx), wz = az - (o ? o.z : cz), c = o ? o.c : 1, n = o ? o.s : 0, px = wx * c - wz * n, pz = wx * n + wz * c, qx = dx * c - dz * n, qz = dx * n + dz * c, w = (s.rad ?? (o ? o.w : (s.max.x - s.min.x) / 2)) + pad, d = (s.rad ?? (o ? o.d : (s.max.z - s.min.z) / 2)) + pad, y0 = s.min.y - pad - ay, y1 = s.max.y + pad - ay;
    let t0 = 0, t1 = best, ok = true; for (const [q, v, a, b] of [[px, qx, -w, w], [0, dy, y0, y1], [pz, qz, -d, d]]) { if (Math.abs(v) < 1e-7) { if (q < a || q > b) { ok = false; break; } continue; } let u = (a - q) / v, e = (b - q) / v; if (u > e) { const t = u; u = e; e = t; } if (u > t0) t0 = u; if (e < t1) t1 = e; if (t0 > t1) { ok = false; break; } } if (ok && t0 < best && t0 > 0) best = t0; }
  return best;
}
