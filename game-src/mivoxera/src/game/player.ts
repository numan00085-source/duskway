import * as THREE from 'three';
import { Avatar, AState } from './avatar';
import { sfx } from '../core/audio';
export interface Solid { min: THREE.Vector3; max: THREE.Vector3; delta: THREE.Vector3 }
export class Player {
  pos = new THREE.Vector3(); vel = new THREE.Vector3(); grounded = false; face = 0; standing: Solid | null = null; coyote = 0; buffer = 0; hs = 0; locked = false; emote: AState | null = null;
  readonly R = 0.3; readonly H = 1.8; speed = 7; jumpV = 9.6; grav = 27;
  constructor(public avatar: Avatar) { avatar.root.rotation.y = 0; }
  teleport(p: THREE.Vector3) { this.pos.copy(p); this.vel.set(0, 0, 0); this.standing = null; this.grounded = false; }
  step(dt: number, ax: number, az: number, camYaw: number, jump: boolean, solids: Solid[], groundFn?: (x: number, z: number) => number | null) {
    dt = Math.min(dt, 1 / 20);
    if (this.locked) { ax = az = 0; jump = false; }
    if (this.standing) this.pos.add(this.standing.delta);
    const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw), rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
    const tx = (rx * ax - fx * az) * this.speed, tz = (rz * ax - fz * az) * this.speed, ac = this.grounded ? 14 : 6;
    this.vel.x += (tx - this.vel.x) * Math.min(1, ac * dt); this.vel.z += (tz - this.vel.z) * Math.min(1, ac * dt);
    const hv = Math.hypot(this.vel.x, this.vel.z); this.hs = hv;
    if (hv > 0.6 && (ax || az)) { const want = Math.atan2(this.vel.x, this.vel.z); let d = want - this.face; while (d > Math.PI) d -= 6.283; while (d < -Math.PI) d += 6.283; this.face += d * Math.min(1, 14 * dt); }
    if (jump) this.buffer = 0.14; this.buffer -= dt; this.coyote -= dt;
    if (this.grounded) this.coyote = 0.12;
    if (this.buffer > 0 && this.coyote > 0) { this.vel.y = this.jumpV; this.grounded = false; this.standing = null; this.buffer = 0; this.coyote = 0; this.emote = null; sfx.jump(); }
    this.vel.y = Math.max(-45, this.vel.y - this.grav * dt);
    const was = this.grounded; this.grounded = false; this.standing = null;
    this.pos.x += this.vel.x * dt; this.hit(solids, 0); this.pos.z += this.vel.z * dt; this.hit(solids, 2);
    const prevY = this.pos.y; this.pos.y += this.vel.y * dt; this.hit(solids, 1);
    if (groundFn) { const h = groundFn(this.pos.x, this.pos.z); if (h !== null && this.vel.y <= 0 && prevY >= h - 0.15 && this.pos.y <= h) { this.pos.y = h; this.vel.y = 0; this.grounded = true; } }
    if (this.grounded && !was && this.vel.y === 0) sfx.land();
    // animation
    const moving = hv > 0.8; let s: AState;
    if (!this.grounded) s = this.vel.y > 0.5 ? 'jump' : 'fall'; else if (moving) { s = hv > 5.6 ? 'run' : 'walk'; this.emote = null; } else s = this.emote ?? 'idle';
    this.avatar.root.position.copy(this.pos); this.avatar.root.rotation.y = this.face; this.avatar.update(dt, s, hv);
  }
  private hit(solids: Solid[], axis: 0 | 1 | 2) {
    const p = this.pos, R = this.R, H = this.H;
    for (const s of solids) {
      if (p.x + R <= s.min.x || p.x - R >= s.max.x || p.z + R <= s.min.z || p.z - R >= s.max.z || p.y + H <= s.min.y || p.y >= s.max.y) continue;
      if (axis === 1) {
        if (this.vel.y <= 0) { p.y = s.max.y; this.vel.y = 0; this.grounded = true; this.standing = s; } else { p.y = s.min.y - H; this.vel.y = 0; }
      } else if (s.max.y - p.y <= 0.32 && this.vel.y <= 0) { p.y = s.max.y; this.grounded = true; this.standing = s; }
      else if (axis === 0) { p.x = this.vel.x > 0 || (this.vel.x === 0 && p.x < (s.min.x + s.max.x) / 2) ? s.min.x - R : s.max.x + R; this.vel.x = 0; }
      else { p.z = this.vel.z > 0 || (this.vel.z === 0 && p.z < (s.min.z + s.max.z) / 2) ? s.min.z - R : s.max.z + R; this.vel.z = 0; }
    }
  }
}
