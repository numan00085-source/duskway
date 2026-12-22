import * as THREE from 'three';
import type { Avatar, AState } from './avatar';
import { sfx } from '../core/audio';
export interface Solid { min: THREE.Vector3; max: THREE.Vector3; delta: THREE.Vector3; off?: boolean; id?: number }
export const mkSolid = (x: number, y0: number, z: number, w: number, h: number, d: number, id?: number): Solid => ({ min: new THREE.Vector3(x - w / 2, y0, z - d / 2), max: new THREE.Vector3(x + w / 2, y0 + h, z + d / 2), delta: new THREE.Vector3(), id });
export class Player {
  pos = new THREE.Vector3(); vel = new THREE.Vector3(); knock = new THREE.Vector3(); grounded = false; face = 0; standing: Solid | null = null; coyote = 0; buffer = 0; hs = 0; locked = false; emote: AState | null = null; state: AState = 'idle'; teleported = false; quiet = false; pose: AState | null = null; lift = 0;
  readonly R = 0.3; readonly H = 1.75; speed = 7; jumpV = 9.6; grav = 27;
  constructor(public avatar: Avatar | null) {}
  teleport(p: THREE.Vector3) { this.pos.copy(p); this.vel.set(0, 0, 0); this.knock.set(0, 0, 0); this.standing = null; this.grounded = false; this.teleported = true; }
  step(dt: number, ax: number, az: number, camYaw: number, jump: boolean, solids: Solid[], groundFn?: (x: number, z: number) => number | null) {
    dt = Math.min(dt, 0.1); if (this.locked) { ax = az = 0; jump = false; } if (jump) this.buffer = 0.14; if (this.standing) this.pos.add(this.standing.delta);
    const n = Math.max(1, Math.ceil(dt * 60 - 0.01)), h = dt / n; for (let i = 0; i < n; i++) this.sub(h, ax, az, camYaw, solids, groundFn);
    const hv = this.hs, moving = hv > 0.8 && (ax !== 0 || az !== 0); if (moving || !this.grounded) this.emote = null;
    this.state = this.pose ? this.pose : !this.grounded && this.coyote <= 0 ? (this.vel.y > 0.5 ? 'jump' : 'fall') : moving ? (hv > 4.6 ? 'run' : 'walk') : this.emote ?? 'idle';
    if (this.avatar) { this.avatar.root.position.copy(this.pos); this.avatar.root.position.y += this.lift; this.avatar.root.rotation.y = this.face; this.avatar.update(dt, this.state, hv); }
  }
  private sub(dt: number, ax: number, az: number, camYaw: number, solids: Solid[], groundFn?: (x: number, z: number) => number | null) {
    const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw), rx = Math.cos(camYaw), rz = -Math.sin(camYaw), tx = (rx * ax - fx * az) * this.speed, tz = (rz * ax - fz * az) * this.speed, ac = this.grounded ? 14 : 6.5;
    this.vel.x += (tx - this.vel.x) * Math.min(1, ac * dt); this.vel.z += (tz - this.vel.z) * Math.min(1, ac * dt); const hv = this.hs = Math.hypot(this.vel.x, this.vel.z);
    if (hv > 0.6 && (ax || az)) { let d = Math.atan2(tx, tz) - this.face; d = Math.atan2(Math.sin(d), Math.cos(d)); this.face += d * Math.min(1, 14 * dt); }
    this.buffer -= dt; this.coyote -= dt; if (this.grounded) this.coyote = 0.12;
    if (this.buffer > 0 && this.coyote > 0) { this.vel.y = this.jumpV; this.grounded = false; this.standing = null; this.buffer = 0; this.coyote = 0; if (this.avatar && !this.quiet) sfx.jump(); }
    this.vel.y = Math.max(-42, this.vel.y - this.grav * dt); this.knock.multiplyScalar(Math.max(0, 1 - 3.2 * dt)); const was = this.grounded, fall = this.vel.y; this.grounded = false; this.standing = null;
    this.pos.x += (this.vel.x + this.knock.x) * dt; this.hit(solids, 0); this.pos.z += (this.vel.z + this.knock.z) * dt; this.hit(solids, 2); const py = this.pos.y; this.pos.y += this.vel.y * dt; this.hit(solids, 1);
    if (groundFn) { const g = groundFn(this.pos.x, this.pos.z); if (g !== null && this.vel.y <= 0 && py >= g - 0.35 && this.pos.y <= g + (was ? 0.12 : 0)) { this.pos.y = g; this.vel.y = 0; this.grounded = true; } }
    if (this.grounded && !was && fall < -4 && this.avatar && !this.quiet) sfx.land();
  }
  bounce(v: number) { this.vel.y = v; this.grounded = false; this.standing = null; this.coyote = 0; }
  private hit(solids: Solid[], axis: 0 | 1 | 2) {
    const p = this.pos, R = this.R, H = this.H;
    for (const s of solids) {
      if (s.off || p.x + R <= s.min.x || p.x - R >= s.max.x || p.z + R <= s.min.z || p.z - R >= s.max.z || p.y + H <= s.min.y || p.y >= s.max.y) continue;
      if (axis === 1) { if (this.vel.y <= 0) { p.y = s.max.y; this.vel.y = 0; this.grounded = true; this.standing = s; } else { p.y = s.min.y - H; this.vel.y = 0; } }
      else if (s.max.y - p.y <= 0.34 && this.vel.y <= 0) { p.y = s.max.y; this.grounded = true; this.standing = s; }
      else { const mid = axis === 0 ? (s.min.x + s.max.x) / 2 : (s.min.z + s.max.z) / 2, k = axis === 0 ? 'x' : 'z'; p[k] = p[k] < mid ? s.min[k] - R : s.max[k] + R; this.vel[k] = 0; }
    }
  }
}
