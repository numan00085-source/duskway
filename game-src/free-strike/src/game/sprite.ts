import * as THREE from 'three';
import backUrl from '../img/op_back.png';
import frontUrl from '../img/op_front.png';
import droneUrl from '../img/drone.png';
import type { Anim } from './character';
import type { Loadout } from '../core/store';

// The player's own character art (2D image) shown as an upright billboard in the 3D world.
// Front picture when the camera sees the face, back picture when the camera is behind.
const loader = new THREE.TextureLoader();
function load(url: string) { const t = loader.load(url); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }
let TB: THREE.Texture, TF: THREE.Texture, TD: THREE.Texture;
export function preloadSprites() { if (!TB) { TB = load(backUrl); TF = load(frontUrl); TD = load(droneUrl); } }
const H = 1.82, WB = H * 267 / 712, WF = H * 256 / 712;

export class SpriteChar {
  root = new THREE.Group(); body = new THREE.Group(); weapon: THREE.Object3D | null = null; wg = new THREE.Group();
  cam: THREE.Camera | null = null; hideWeapon = false; aiming = false; time = 0; recoil = 0; reloadK = 0;
  private plane: THREE.Mesh; private mB: THREE.MeshBasicMaterial; private mF: THREE.MeshBasicMaterial; private drone: THREE.Mesh; private blob: THREE.Mesh;
  constructor(public lo: Loadout) {
    preloadSprites();
    const mk = (t: THREE.Texture) => new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide, color: 0xe6e8f2, fog: true });
    this.mB = mk(TB); this.mF = mk(TF);
    this.plane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mB); this.plane.position.y = H / 2; this.plane.scale.set(WB, H, 1); this.body.add(this.plane); this.root.add(this.body);
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); this.blob.rotation.x = -Math.PI / 2; this.blob.position.y = 0.03; this.blob.scale.set(1.1, 0.8, 1); this.root.add(this.blob);
    this.drone = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.34), new THREE.MeshBasicMaterial({ map: TD, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide })); this.root.add(this.drone);
    this.wg.rotation.y = Math.PI; this.root.add(this.wg);
  }
  setLoadout(lo: Loadout) { this.lo = lo; }
  setWeapon(w: THREE.Object3D | null) { if (this.weapon) this.wg.remove(this.weapon); this.weapon = w; if (w) this.wg.add(w); }
  shoot() { this.recoil = 1; }
  update(dt: number, anim: Anim = 'idle', speed = 1) {
    this.time += dt; const t = this.time; this.recoil = Math.max(0, this.recoil - dt * 9);
    this.reloadK += ((anim === 'reload' ? 1 : 0) - this.reloadK) * Math.min(1, dt * 10);
    let bob = 0, sway = 0, sy = 1 + Math.sin(t * 2) * 0.004, lean = 0;
    const moveF = anim === 'walk' ? 7 : anim === 'run' ? 10 : anim === 'sprint' ? 13 : anim === 'crouchwalk' ? 6 : 0;
    if (moveF) { const ph = t * moveF * Math.max(0.7, speed * 0.8); bob = Math.abs(Math.sin(ph)) * (anim === 'sprint' ? 0.09 : 0.06); sway = Math.sin(ph) * (anim === 'sprint' ? 0.06 : 0.04); lean = anim === 'sprint' ? 0.1 : anim === 'run' ? 0.05 : 0.02; }
    if (anim === 'crouch' || anim === 'crouchwalk') sy *= 0.74;
    if (anim === 'land') sy *= 0.92;
    if (anim === 'jump') { sy *= 1.04; lean = -0.03; }
    if (anim === 'victory') { bob = Math.abs(Math.sin(t * 6)) * 0.12; sway = Math.sin(t * 3) * 0.05; }
    this.body.position.y = bob; this.body.rotation.z = sway; this.body.scale.set(1 / Math.sqrt(sy), sy, 1);
    this.body.rotation.x = 0; void lean;
    // choose front/back image and face the camera (billboard around Y)
    if (this.cam) {
      const cp = this.cam.position, rp = this.root.position, dx = cp.x - rp.x, dz = cp.z - rp.z, ry = this.root.rotation.y;
      const front = (Math.sin(ry) * dx + Math.cos(ry) * dz) > 0;
      this.plane.material = front ? this.mF : this.mB; this.plane.scale.x = front ? WF : WB;
      this.body.rotation.y = Math.atan2(dx, dz) - ry;
      const dl = Math.hypot(dx, dz) || 1; this.drone.rotation.y = this.body.rotation.y;
      void dl;
    }
    // companion drone floats beside the shoulder
    this.drone.position.set(-0.55, 1.95 + Math.sin(t * 2.2) * 0.07, 0.0);
    // weapon in the right hand, pointing where the character faces
    this.wg.visible = !!this.weapon && !this.hideWeapon;
    const rk = this.recoil * 0.12; this.wg.position.set(-0.3, 1.12 - this.reloadK * 0.3 + bob * 0.5, 0.3 - rk + this.reloadK * 0.08); this.wg.rotation.x = this.reloadK * 0.5;
    this.blob.visible = true;
  }
}
