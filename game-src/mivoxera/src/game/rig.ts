import * as THREE from 'three';
import type { Input } from '../core/input';
import { castRay, Solid } from './player';
import { settings } from '../core/store';
import { see } from './kit';
/* shared third-person camera: orbit, zoom, smoothing. It never goes into walls or under the ground. */
export class Rig {
  yaw = 0; pitch = 0.28; dist = 6.5; cam: THREE.PerspectiveCamera; private cur = new THREE.Vector3(); private look = new THREE.Vector3(); private d = 6.5; private first = true; idle = 0; near = false; ground: ((x: number, z: number) => number | null) | null = null; side = 0; low = -0.35;
  constructor(fov = 58) { this.cam = new THREE.PerspectiveCamera(fov, innerWidth / innerHeight, 0.22, 1800); }
  snap() { this.first = true; }
  resize() { const a = innerWidth / innerHeight; if (Math.abs(a - this.cam.aspect) > 1e-4) { this.cam.aspect = a; this.cam.updateProjectionMatrix(); } }
  update(dt: number, input: Input, tx: number, ty: number, tz: number, solids: Solid[] = [], min = 3, max = 13) {
    const l = input.takeLook(), s = settings.sens; this.yaw += l.yaw * s; this.pitch = Math.max(this.low, Math.min(1.35, this.pitch - l.pitch * s)); this.dist = Math.max(min, Math.min(max, this.dist + l.zoom)); this.idle = l.yaw || l.pitch ? 0 : this.idle + dt;
    if (this.side) { tx += Math.cos(this.yaw) * this.side; tz -= Math.sin(this.yaw) * this.side; }
    const k = this.first ? 1 : 1 - Math.exp(-dt * 16); this.look.x += (tx - this.look.x) * k; this.look.z += (tz - this.look.z) * k; this.look.y += (ty - this.look.y) * (this.first ? 1 : 1 - Math.exp(-dt * 9));
    const cp = Math.cos(this.pitch), dx = Math.sin(this.yaw) * cp, dy = Math.sin(this.pitch), dz = Math.cos(this.yaw) * cp, o = this.look; let want = this.dist;
    if (solids.length) want = Math.max(0.7, this.dist * castRay(solids, o.x, o.y, o.z, o.x + dx * this.dist, o.y + dy * this.dist, o.z + dz * this.dist, 0.26) - 0.05);
    if (this.ground) for (let q = 0.6; q < want; q += 0.45) { const g = this.ground(o.x + dx * q, o.z + dz * q); if (g !== null && o.y + dy * q < g + 0.35) { want = Math.max(0.7, q - 0.35); break; } }
    this.d = this.first || want < this.d ? want : this.d + (want - this.d) * (1 - Math.exp(-dt * 3.5)); this.cur.set(o.x + dx * this.d, o.y + dy * this.d, o.z + dz * this.d); if (this.ground) { const g = this.ground(this.cur.x, this.cur.z); if (g !== null && this.cur.y < g + 0.3) this.cur.y = g + 0.3; } this.cam.position.copy(this.cur); this.cam.lookAt(this.look); this.cam.updateMatrixWorld(); see.value.copy(this.look).applyMatrix4(this.cam.matrixWorldInverse); this.first = false; this.resize(); this.near = this.d < 1.15;
  }
}
