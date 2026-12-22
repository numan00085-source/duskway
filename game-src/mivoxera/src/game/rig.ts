import * as THREE from 'three';
import type { Input } from '../core/input';
import type { Solid } from './player';
import { settings } from '../core/store';
/* shared third-person camera: orbit, zoom, smoothing, wall avoidance */
export class Rig {
  yaw = 0; pitch = 0.28; dist = 6.5; cam: THREE.PerspectiveCamera; private cur = new THREE.Vector3(); private look = new THREE.Vector3(); private d = 6.5; private first = true; idle = 0; near = false;
  constructor(fov = 58) { this.cam = new THREE.PerspectiveCamera(fov, innerWidth / innerHeight, 0.15, 1800); }
  snap() { this.first = true; }
  resize() { const a = innerWidth / innerHeight; if (Math.abs(a - this.cam.aspect) > 1e-4) { this.cam.aspect = a; this.cam.updateProjectionMatrix(); } }
  update(dt: number, input: Input, tx: number, ty: number, tz: number, solids: Solid[] = [], min = 3, max = 13) {
    const l = input.takeLook(), s = settings.sens; this.yaw += l.yaw * s; this.pitch = Math.max(-0.35, Math.min(1.35, this.pitch - l.pitch * s)); this.dist = Math.max(min, Math.min(max, this.dist + l.zoom)); this.idle = l.yaw || l.pitch ? 0 : this.idle + dt;
    const k = this.first ? 1 : 1 - Math.exp(-dt * 16); this.look.x += (tx - this.look.x) * k; this.look.z += (tz - this.look.z) * k; this.look.y += (ty - this.look.y) * (this.first ? 1 : 1 - Math.exp(-dt * 9));
    const cp = Math.cos(this.pitch), dx = Math.sin(this.yaw) * cp, dy = Math.sin(this.pitch), dz = Math.cos(this.yaw) * cp; let want = this.dist;
    if (solids.length) for (let q = 0.8; q < this.dist; q += 0.3) { const x = this.look.x + dx * q, y = this.look.y + dy * q, z = this.look.z + dz * q; let h = false; for (const o of solids) if (!o.off && x > o.min.x - 0.2 && x < o.max.x + 0.2 && y > o.min.y - 0.1 && y < o.max.y + 0.2 && z > o.min.z - 0.2 && z < o.max.z + 0.2) { h = true; break; } if (h) { want = Math.max(0.9, q - 0.35); break; } }
    this.d = this.first || want < this.d ? want : this.d + (want - this.d) * (1 - Math.exp(-dt * 4)); this.cur.set(this.look.x + dx * this.d, this.look.y + dy * this.d, this.look.z + dz * this.d); this.cam.position.copy(this.cur); this.cam.lookAt(this.look); this.first = false; this.resize(); this.near = this.d < 1.5;
  }
}
