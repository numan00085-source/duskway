import * as THREE from 'three';
import type { Avatar } from './avatar';
import type { Player } from './player';
import { Crew } from './crew';
import { makeRide, RIDE } from './pets';
import * as S from '../core/store';
/* your own pet, trail and ride, shared by every world */
export class Mine {
  crew: Crew; on = false; private obj: THREE.Group | null = null; private kind = 0; private t = 0;
  constructor(private scene: THREE.Scene, private av: Avatar, private pl: Player, private speed = 7) { this.crew = new Crew(scene); this.sync(); }
  sync() { const a = S.me!.avatar; this.crew.set(a.pet, a.trail); if (this.on && this.kind !== S.me!.ride) this.ride(S.me!.ride > 0); }
  get ridden() { return this.on ? this.kind : 0; }
  ride(v = !this.on) {
    const id = S.me!.ride || 1; this.obj?.removeFromParent(); this.obj = null; this.on = v; this.kind = v ? id : 0; const r = RIDE[this.kind]; this.pl.speed = this.speed * r.k; this.pl.lift = r.y; this.pl.pose = v ? r.pose : null; if (v) { S.me!.ride = id; S.persist(); this.obj = makeRide(id); this.scene.add(this.obj); }
  }
  update(dt: number, show = true, h = 600) {
    this.t += dt; const p = this.pl.pos, mv = this.pl.hs > 0.6; if (this.obj) { this.obj.visible = show; this.obj.position.set(p.x, p.y + (this.kind === 3 || this.kind === 5 ? 0 : Math.sin(this.t * 3) * 0.03), p.z); this.obj.rotation.y = this.pl.face; this.obj.rotation.x = this.kind === 3 || this.kind === 5 ? 0 : -Math.min(0.12, this.pl.hs * 0.01); this.av.root.position.y += this.kind === 3 || this.kind === 5 ? 0 : Math.sin(this.t * 3) * 0.03; }
    this.crew.update(dt, p.x, p.y, p.z, this.pl.face, mv, true, h);
  }
  dispose() { this.crew.dispose(); this.obj?.removeFromParent(); this.pl.pose = null; this.pl.lift = 0; }
}
