import * as THREE from 'three';
import { Pet } from './pets';
import { canvasTex } from './kit';
/* Everything that travels with a player: the pet and the trail. Used for you and for every other player you see. */
const tex = new Map<number, THREE.Texture>();
function trailTex(k: number) {
  let t = tex.get(k); if (t) return t; t = canvasTex(96, 96, g => { g.translate(48, 48); g.fillStyle = '#fff'; g.shadowBlur = 10;
    if (k === 1) { g.shadowColor = '#fff'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 9 : 36; g.lineTo(Math.sin(a) * r, -Math.cos(a) * r); } g.closePath(); g.fill(); }
    if (k === 2) { g.beginPath(); g.moveTo(0, 32); g.bezierCurveTo(-60, -8, -30, -48, 0, -16); g.bezierCurveTo(30, -48, 60, -8, 0, 32); g.fill(); }
    if (k === 3) { g.globalAlpha = 0.35; g.beginPath(); g.arc(0, 0, 32, 0, 7); g.fill(); g.globalAlpha = 1; g.strokeStyle = '#fff'; g.lineWidth = 5; g.stroke(); g.beginPath(); g.ellipse(-12, -13, 8, 5, -0.7, 0, 7); g.fill(); }
    if (k === 4) { g.beginPath(); g.arc(0, 0, 34, 0, 7); g.fill(); }
    if (k === 5) { g.rotate(0.6); g.beginPath(); g.moveTo(0, -38); g.quadraticCurveTo(32, -4, 0, 38); g.quadraticCurveTo(-32, -4, 0, -38); g.fill(); } }); tex.set(k, t); return t;
}
const COL: Record<number, number[]> = { 1: [0xffe27a, 0xffffff, 0xffc0f0], 2: [0xff5a86, 0xff9ab8, 0xff3f6e], 3: [0x9fe8ff, 0xd8f6ff, 0xc8b8ff], 4: [0xff5a6e, 0xffa53f, 0xffe14a, 0x4fd08a, 0x4aa6ff, 0x9a6bff], 5: [0x7fcf5a, 0xffb04a, 0xe86a4a] };
export class Crew {
  pet: Pet | null = null; private pk = 0; private tk = 0; private pts: THREE.Points | null = null; private n = 34; private i = 0; private acc = 0; private lx = 0; private lz = 0; private life = new Float32Array(34); private vel = new Float32Array(102);
  constructor(private scene: THREE.Scene) {}
  set(pet: number, trail: number) {
    if (pet !== this.pk) { this.pet?.dispose(); this.pet = null; this.pk = pet; if (pet > 0) { this.pet = new Pet(pet); this.scene.add(this.pet.root); } }
    if (trail !== this.tk) { this.clearTrail(); this.tk = trail; if (trail > 0) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.n * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(this.n * 3), 3)); g.setAttribute('a', new THREE.BufferAttribute(new Float32Array(this.n), 1)); const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: trailTex(trail) }, h: { value: 600 } }, vertexShader: 'attribute float a;attribute vec3 color;varying float v;varying vec3 c;uniform float h;void main(){v=a;c=color;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=a>0.?h*(.12+.12*(1.-a))/-q.z*min(1.,a*4.):0.;}', fragmentShader: 'uniform sampler2D t;varying float v;varying vec3 c;void main(){vec4 q=texture2D(t,gl_PointCoord);gl_FragColor=vec4(c*q.rgb,q.a*min(1.,v*1.6));\n#include <colorspace_fragment>\n}' }); this.pts = new THREE.Points(g, m); this.pts.frustumCulled = false; this.scene.add(this.pts); this.life.fill(0); } }
  }
  private clearTrail() { if (!this.pts) return; this.pts.geometry.dispose(); (this.pts.material as THREE.Material).dispose(); this.pts.removeFromParent(); this.pts = null; }
  update(dt: number, x: number, y: number, z: number, face: number, moving: boolean, show = true, h = 600) {
    if (this.pet) { this.pet.root.visible = show; if (show) this.pet.follow(dt, x, y, z, face, moving); }
    if (this.pts) { this.pts.visible = show; (this.pts.material as THREE.ShaderMaterial).uniforms.h.value = h; const p = this.pts.geometry.attributes.position as THREE.BufferAttribute, a = this.pts.geometry.attributes.a as THREE.BufferAttribute, c = this.pts.geometry.attributes.color as THREE.BufferAttribute; this.acc += Math.min(1.2, Math.hypot(x - this.lx, z - this.lz)); this.lx = x; this.lz = z;
      while (this.acc > 0.3) { this.acc -= 0.3; const i = this.i = (this.i + 1) % this.n, l = COL[this.tk], q = new THREE.Color(this.tk === 4 ? l[i % 6] : l[Math.floor(Math.random() * l.length)]); this.life[i] = 1; p.setXYZ(i, x - Math.sin(face) * 0.35 + (Math.random() - 0.5) * 0.5, y + 0.15 + Math.random() * 0.55, z - Math.cos(face) * 0.35 + (Math.random() - 0.5) * 0.5); c.setXYZ(i, q.r, q.g, q.b); this.vel.set([(Math.random() - 0.5) * 0.4, this.tk === 5 ? -0.1 : 0.35 + Math.random() * 0.4, (Math.random() - 0.5) * 0.4], i * 3); }
      for (let i = 0; i < this.n; i++) if (this.life[i] > 0) { this.life[i] = Math.max(0, this.life[i] - dt * 0.95); p.setXYZ(i, p.getX(i) + this.vel[i * 3] * dt, p.getY(i) + this.vel[i * 3 + 1] * dt, p.getZ(i) + this.vel[i * 3 + 2] * dt); a.setX(i, this.life[i]); } else a.setX(i, 0); p.needsUpdate = a.needsUpdate = c.needsUpdate = true; }
  }
  dispose() { this.pet?.dispose(); this.pet = null; this.pk = 0; this.clearTrail(); this.tk = 0; }
}
