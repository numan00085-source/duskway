import * as THREE from 'three';
import { Avatar, ASTATES, AState } from './avatar';
import { AvatarCfg, AV_KEYS } from '../core/catalog';
import { Crew } from './crew';
import { RIDE } from './pets';
import { SAYS } from '../core/says';
import * as S from '../core/store';
import { token } from '../core/cloud';
const KEYS = AV_KEYS;
export const packAv = (c: AvatarCfg) => KEYS.map(k => c[k]); const unpackAv = (a: number[]) => Object.fromEntries(KEYS.map((k, i) => [k, a[i]])) as unknown as AvatarCfg;
interface Snap { t: number; x: number; y: number; z: number; f: number; a: number; v: number }
export interface Remote { id: number; name: string; av: Avatar; buf: Snap[]; hidden: boolean; veh?: THREE.Object3D; vid: number; cfg: AvatarCfg; gap: number; crew: Crew; uid: string; vc: number; m: number }
export interface SelfState { x: number; y: number; z: number; f: number; a: AState; v: number; tp: boolean; m?: number }
type Ev = { g: (d: number[], from: number) => void; act: (id: number, k: number, d: number[]) => void; sig: (id: number, d: string) => void; vc: (id: number, v: number) => void; join: (id: number) => void; left: (id: number) => void; race: (at: number, by: string) => void; fin: (id: number, n: string, ms: number) => void; change: () => void };
/* Real multiplayer client. If the server cannot be reached everything keeps working solo and the UI says so. */
export class Net {
  status: 'off' | 'connecting' | 'online' = 'off'; reason = ''; id = 0; remotes = new Map<number, Remote>(); counts: Record<string, number> = {}; room = ''; offset = 0; talking = false; on: Partial<Ev> = {}; voice: Partial<Ev> = {}; soc: { chat?: (id: number, n: string, x: string, u: string) => void; no?: (why: string) => void; fq?: () => void } = {}; makeVehicle: ((v: number) => THREE.Object3D) | null = null; private ws: WebSocket | null = null; private scene: THREE.Scene | null = null; private delay = 1200; private acc = 0; private last = ''; private keep = 0; private want = ''; private tm = 0; private idleAt = performance.now(); private blocked = new Set<string>(); private hideAt = 0; private fails = 0; private force = false;
  constructor(private url: string) {
    try { (JSON.parse(localStorage.getItem('mvx.hidden.v1') || '[]') as string[]).forEach(x => this.blocked.add(x)); } catch { /* ignore */ }
    for (const e of ['pointerdown', 'keydown', 'touchstart']) addEventListener(e, () => { this.idleAt = performance.now(); if (this.want && this.status === 'off' && this.reason === 'idle') this.open(); }, { passive: true });
    /* a friend request to someone in this world arrives at once */ addEventListener('mvx-fq', e => { const u = (e as CustomEvent<string>).detail; this.remotes.forEach(r => { if (r.uid === u) this.tx({ t: 'fq', to: r.id }); }); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.hideAt = window.setTimeout(() => this.drop('idle'), 30000); else { clearTimeout(this.hideAt); if (this.want && this.status === 'off') this.open(); } });
  }
  now() { return Date.now() + this.offset; }
  enter(room: string, scene: THREE.Scene) { this.clear(); this.scene = scene; this.want = room; this.room = ''; this.last = ''; if (!this.url || !S.settings.online) { this.status = 'off'; this.reason = S.settings.online ? 'nourl' : 'disabled'; this.on.change?.(); return; } if (this.ws && this.ws.readyState === 1) this.join(); else this.open(); }
  leave() { this.clear(); this.scene = null; this.want = ''; this.room = ''; this.close(); this.status = 'off'; this.reason = ''; this.on = {}; }
  private close() { clearTimeout(this.tm); const w = this.ws; this.ws = null; if (w) { w.onclose = w.onmessage = w.onerror = w.onopen = null; try { w.close(); } catch { /* ignore */ } } }
  drop(reason: string) { this.close(); this.clear(); this.status = 'off'; this.reason = reason; this.on.change?.(); }
  toggle(on: boolean) { S.settings.online = on; S.saveSettings(); if (!on) this.drop('disabled'); else if (this.want) this.open(); }
  private open() {
    this.close(); this.status = 'connecting'; this.on.change?.(); let w: WebSocket; try { w = new WebSocket(this.url); } catch { this.status = 'off'; this.reason = 'error'; return; } this.ws = w; const to = window.setTimeout(() => { if (w.readyState === 0) w.close(); }, 9000);
    w.onopen = () => { clearTimeout(to); this.delay = 1200; this.fails = 0; this.join(); }; w.onmessage = e => { try { this.msg(JSON.parse(e.data)); } catch { /* bad packet */ } };
    w.onclose = e => { clearTimeout(to); if (e.code === 4001) { this.ws = null; this.drop('elsewhere'); return; } this.ws = null; this.clear(); this.room = ''; this.fails++; this.status = 'off'; this.reason = 'unreachable'; this.on.change?.(); if (this.want && !document.hidden && this.fails < 6) { this.tm = window.setTimeout(() => this.open(), this.delay); this.delay = Math.min(30000, this.delay * 2); } };
  }
  private tx(o: unknown) { if (this.ws?.readyState === 1) this.ws.send(JSON.stringify(o)); }
  private join() { if (this.want && S.me) this.tx({ t: 'join', room: this.want, n: S.me.display, k: token, av: packAv(S.me.avatar) }); }
  sendAvatar() { if (S.me) this.tx({ t: 'av', av: packAv(S.me.avatar) }); } race() { this.tx({ t: 'race' }); } go() { this.tx({ t: 'go' }); } fin() { this.tx({ t: 'fin' }); } say(i: number) { this.tx({ t: 'say', i }); } chat(x: string) { this.idleAt = performance.now(); this.tx({ t: 'chat', x }); } report(to: number) { this.tx({ t: 'rep', to }); }
  private add(o: { id: number; n: string; av: number[]; s: number[] | null; u?: string; vc?: number }) { if (!this.scene || o.id === this.id || this.remotes.has(o.id)) return; const cfg = unpackAv(o.av), av = new Avatar(cfg, o.n, false, 512), crew = new Crew(this.scene); crew.set(cfg.pet, cfg.trail); const r: Remote = { id: o.id, name: o.n, av, buf: [], hidden: this.blocked.has(o.n), vid: 0, cfg, gap: 100, crew, uid: o.u || '', vc: o.vc || 0, m: 0 }; av.root.visible = false; this.scene.add(av.root); this.remotes.set(o.id, r); if (o.s) this.push(r, o.s); }
  private push(r: Remote, s: number[]) { const lt = r.buf[r.buf.length - 1]?.t; if (lt) { const d = performance.now() - lt; if (d < 700) r.gap += (d - r.gap) * 0.15; } r.buf.push({ t: performance.now(), x: s[0], y: s[1], z: s[2], f: s[3], a: s[4], v: s[5] }); r.m = s[6] || 0; r.av.aim = !!(r.m & 1); if (r.buf.length > 20) r.buf.shift(); }
  private rm(id: number) { const r = this.remotes.get(id); if (!r) return; r.av.dispose(); r.crew.dispose(); r.veh?.removeFromParent(); this.remotes.delete(id); this.on.left?.(id); this.voice.left?.(id); }
  /* the player with the lowest number runs the ball and the bots for everyone in the room */
  get host() { if (this.status !== 'online') return true; for (const k of this.remotes.keys()) if (k < this.id) return false; return true; }
  sendG(d: number[]) { this.tx({ t: 'g', d }); } act(k: number, d: number[], to = 0) { this.tx(to ? { t: 'act', k, d, to } : { t: 'act', k, d }); } sig(to: number, d: string) { this.tx({ t: 'sig', to, d }); } vc(v: number) { this.tx({ t: 'vc', v }); }
  private clear() { [...this.remotes.keys()].forEach(i => this.rm(i)); }
  hide(id: number) { const r = this.remotes.get(id); if (!r) return; r.hidden = !r.hidden; r.hidden ? this.blocked.add(r.name) : this.blocked.delete(r.name); try { localStorage.setItem('mvx.hidden.v1', JSON.stringify([...this.blocked])); } catch { /* ignore */ } }
  private msg(m: any) {
    if (m.t === 'hi') { this.clear(); this.id = m.id; this.offset = m.now - Date.now(); this.room = m.room; this.counts = m.n; this.counts[m.room] = (this.counts[m.room] || 0) + 1; this.status = 'online'; this.reason = ''; m.list.forEach((o: any) => this.add(o)); this.last = ''; this.on.change?.(); this.voice.change?.(); }
    else if (m.t === 'in') { this.add(m); this.on.change?.(); this.on.join?.(m.id); } else if (m.t === 'out') { this.rm(m.id); this.on.change?.(); }
    else if (m.t === 'w') { for (const q of m.w) { const r = this.remotes.get(q[0]); if (r) this.push(r, q.slice(1)); } }
    else if (m.t === 'av') { const r = this.remotes.get(m.id); if (r) { r.cfg = unpackAv(m.av); r.av.setCfg(r.cfg); r.crew.set(r.cfg.pet, r.cfg.trail); } }
    else if (m.t === 'say') { const r = this.remotes.get(m.id); if (r && !r.hidden && SAYS[m.i]) r.av.say(SAYS[m.i]); }
    else if (m.t === 'chat') this.soc.chat?.(m.id, String(m.n), String(m.x), String(m.u || '')); else if (m.t === 'cno') this.soc.no?.(m.w); else if (m.t === 'fq') this.soc.fq?.();
    else if (m.t === 'g') this.on.g?.(m.d, m.id); else if (m.t === 'act') this.on.act?.(m.id, m.k, m.d); else if (m.t === 'sig') this.voice.sig?.(m.id, m.d); else if (m.t === 'vc') { const r = this.remotes.get(m.id); if (r) r.vc = m.v; this.voice.vc?.(m.id, m.v); }
    else if (m.t === 'fix') { this.force = true; this.last = ''; } else if (m.t === 'race') this.on.race?.(m.at - this.offset, m.by); else if (m.t === 'fin') this.on.fin?.(m.id, m.n, m.ms); else if (m.t === 'pong') { this.counts = m.n; this.on.change?.(); }
  }
  tick(dt: number, self: SelfState | null) {
    if (this.status === 'online' && self) { this.acc += dt; this.keep += dt; if (this.acc > 0.1 || self.tp) { this.acc = 0; if (this.force) { self.tp = true; this.force = false; } const s = [+self.x.toFixed(2), +self.y.toFixed(2), +self.z.toFixed(2), +self.f.toFixed(2), ASTATES.indexOf(self.a), self.v, self.tp ? 1 : 0, self.m || 0], k = s.join(); if (k !== this.last) { this.last = k; this.keep = 0; this.tx({ t: 's', s }); } } if (this.keep > 12) { this.keep = 0; this.tx({ t: 'ping' }); } if (!this.talking && performance.now() - this.idleAt > 300000) this.drop('idle'); }
    /* players relayed from another server copy update less often, so they are drawn a little further in the past to stay smooth */ for (const r of this.remotes.values()) { const at = performance.now() - Math.min(560, Math.max(160, r.gap * 1.6)); const b = r.buf; if (!b.length || r.hidden) { r.av.root.visible = false; if (r.veh) r.veh.visible = false; r.crew.update(dt, 0, 0, 0, 0, false, false); continue; } let i = b.length - 1; while (i > 0 && b[i].t > at) i--; const p = b[i], q = b[Math.min(i + 1, b.length - 1)]; let k = q.t > p.t ? Math.min(1, Math.max(0, (at - p.t) / (q.t - p.t))) : 1; const jump = Math.hypot(q.x - p.x, q.z - p.z) > 9; if (jump) k = 1; const o = r.av.root; o.visible = true; o.position.set(p.x + (q.x - p.x) * k, p.y + (q.y - p.y) * k, p.z + (q.z - p.z) * k); let d = q.f - p.f; d = Math.atan2(Math.sin(d), Math.cos(d)); o.rotation.y = p.f + d * k; const sp = q.t > p.t && !jump ? Math.hypot(q.x - p.x, q.z - p.z) / Math.max(0.08, (q.t - p.t) / 1000) : 0; r.av.update(dt, ASTATES[q.a] || 'idle', Math.min(8, sp));
      if (q.v !== r.vid) { r.veh?.removeFromParent(); r.veh = undefined; r.vid = q.v; if (q.v && this.makeVehicle && this.scene) { r.veh = this.makeVehicle(q.v); this.scene.add(r.veh); } } if (r.veh) { r.veh.visible = true; r.veh.position.copy(o.position); r.veh.rotation.y = o.rotation.y; const rd = RIDE[r.veh.userData.ride as number]; if (rd) o.position.y += rd.y; } r.crew.update(dt, o.position.x, o.position.y, o.position.z, o.rotation.y, sp > 0.6, !r.veh || !!r.veh.userData.ride); }
  }
}
