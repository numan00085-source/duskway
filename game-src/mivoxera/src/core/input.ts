import { settings } from './store';
export class Input {
  /* true in worlds where one click captures the mouse, so that moving it turns the camera */
  grab = false; tipY = 18; private el!: HTMLElement; private tip!: HTMLElement; private shown = 0; private wasL = false; private mouse = matchMedia('(any-pointer: fine)').matches;
  keys = new Set<string>(); mx = 0; mz = 0; jump = false; interact = false; yawD = 0; pitchD = 0; fire = false; private aiming = false; enabled = true; touch = false;
  private joy: { id: number; ox: number; oy: number } | null = null; private cam: { id: number; x: number; y: number } | null = null; private drag = false; private lx = 0; private ly = 0;
  constructor(el: HTMLElement, private ui: HTMLElement) {
    this.el = el; el.addEventListener('contextmenu', e => e.preventDefault()); el.addEventListener('mousedown', e => { e.preventDefault(); window.focus(); (document.activeElement as HTMLElement | null)?.blur?.(); });
    addEventListener('keydown', e => { if (e.target instanceof HTMLInputElement) return; this.keys.add(e.code); if (e.code === 'Space') { this.jump = true; e.preventDefault(); } if (e.code === 'KeyE') this.interact = true; if (e.code === 'KeyC' && !e.repeat && !e.ctrlKey && !e.metaKey) { if (this.held) document.exitPointerLock(); else if (this.enabled && (this.grab || this.aiming)) this.lock(); } });
    addEventListener('keyup', e => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear()); document.addEventListener('pointerlockchange', () => { this.lockAt = performance.now(); });
    el.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch') { this.touch = true; document.body.classList.add('touched'); if (e.clientX < innerWidth * 0.45 && !this.joy) { this.joy = { id: e.pointerId, ox: e.clientX, oy: e.clientY }; this.showJoy(e.clientX, e.clientY); } else if (!this.cam) this.cam = { id: e.pointerId, x: e.clientX, y: e.clientY }; }
      else if (this.aiming) { if (this.held) { if (e.button === 0) this.fire = true; } else { this.lock(); this.drag = true; this.lx = e.clientX; this.ly = e.clientY; this.fire = e.button === 0; } }
      else if (!this.held) { if (this.grab && settings.grab && this.enabled && e.button === 0) this.lock(); this.drag = true; this.lx = e.clientX; this.ly = e.clientY; }
    });
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') {
        if (this.joy && e.pointerId === this.joy.id) { let dx = (e.clientX - this.joy.ox) / 55, dy = (e.clientY - this.joy.oy) / 55; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; } this.mx = dx; this.mz = dy; this.moveJoy(dx, dy); }
        if (this.cam && e.pointerId === this.cam.id) { this.yawD -= (e.clientX - this.cam.x) * 0.006; this.pitchD -= (e.clientY - this.cam.y) * 0.005; this.cam.x = e.clientX; this.cam.y = e.clientY; }
      } else if (this.held) { /* browsers send a false jump when the mouse is captured, so the first moment and impossible steps are skipped */ this.lx = e.clientX; this.ly = e.clientY; if (performance.now() - this.lockAt > 140 && Math.abs(e.movementX) < 260 && Math.abs(e.movementY) < 260) { this.yawD -= e.movementX * 0.0028; this.pitchD -= e.movementY * 0.0024; } } else if (this.drag && performance.now() - this.lockAt > 60) { this.yawD -= (e.clientX - this.lx) * 0.005; this.pitchD -= (e.clientY - this.ly) * 0.004; this.lx = e.clientX; this.ly = e.clientY; }
    });
    const up = (e: PointerEvent) => { this.drag = false; if (e.pointerType !== 'touch') this.fire = false; if (this.joy && e.pointerId === this.joy.id) { this.joy = null; this.mx = this.mz = 0; this.hideJoy(); } if (this.cam && e.pointerId === this.cam.id) this.cam = null; };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    addEventListener('wheel', e => { this.zoomD += e.deltaY * 0.01; }, { passive: true });
    this.mkTouchUI(); this.tip = document.createElement('div'); this.tip.className = 'mtip'; ui.appendChild(this.tip);
  }
  get held() { return document.pointerLockElement === this.el; }
  private lockAt = 0; private lock() { this.lockAt = performance.now(); try { void (this.el.requestPointerLock() as unknown as Promise<void> | undefined)?.catch?.(() => undefined); } catch { /* no pointer lock here: holding and dragging still works */ } }
  /* a short line at the bottom that says how the mouse works right now */
  private hint() { const h = this.held, now = performance.now(); if (h && !this.enabled) document.exitPointerLock(); if (h !== this.wasL) { this.wasL = h; if (h) { this.shown = now; this.drag = false; } } const on = this.mouse && !this.touch && this.enabled && this.grab && !this.aiming, t = !on ? '' : h ? (now - this.shown < 3500 ? 'Press <b>C</b> to get the cursor back' : '') : settings.grab || this.aiming ? '<b>Click</b> the world, then move the mouse to look around' : '<b>Hold</b> the mouse button and drag to look around'; if (this.tip.dataset.t !== t) { this.tip.dataset.t = t; if (t) { this.tip.innerHTML = t; this.tip.style.bottom = this.tipY + 'px'; } this.tip.classList.toggle('on', !!t); } }
  zoomD = 0; private jb!: HTMLElement; private ib!: HTMLElement; private jr!: HTMLElement; private jk!: HTMLElement;
  private mkTouchUI() {
    const d = document.createElement('div'); d.id = 'touchui'; d.style.cssText = 'display:none;position:fixed;inset:0;pointer-events:none;z-index:5';
    d.innerHTML = '<div id="jr" style="position:absolute;width:110px;height:110px;border-radius:50%;border:2px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);display:none"><div id="jk" style="position:absolute;left:35px;top:35px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.5)"></div></div>'
      + '<button id="jb" style="position:absolute;right:22px;bottom:92px;width:84px;height:84px;border-radius:50%;background:rgba(20,34,90,.6);border:2px solid rgba(255,255,255,.6);pointer-events:auto;font-weight:900;font-size:15px;letter-spacing:0">Jump</button>'
      + '<button id="ib" style="position:absolute;right:118px;bottom:122px;width:66px;height:66px;border-radius:50%;background:rgba(90,70,180,.75);border:2px solid rgba(255,255,255,.6);pointer-events:auto;font-weight:900;font-size:14px;display:none">Use</button>';
    this.ui.appendChild(d); this.jb = d.querySelector('#jb')!; this.ib = d.querySelector('#ib')!; this.jr = d.querySelector('#jr')!; this.jk = d.querySelector('#jk')!;
    this.jb.addEventListener('pointerdown', e => { e.stopPropagation(); this.jump = true; }); this.ib.addEventListener('pointerdown', e => { e.stopPropagation(); this.interact = true; });
    addEventListener('pointerdown', e => { if (e.pointerType === 'touch') d.style.display = 'block'; }, { once: false });
  }
  noJump = false; frame() { this.hint(); const h = !this.enabled || this.noJump; const v = h ? 'none' : 'block'; if (this.jb.style.display !== v) this.jb.style.display = v; }
  setUseVisible(v: boolean) { this.ib.style.display = v && this.touch ? 'block' : 'none'; }
  private showJoy(x: number, y: number) { this.jr.style.display = 'block'; this.jr.style.left = x - 55 + 'px'; this.jr.style.top = y - 55 + 'px'; this.jk.style.left = '35px'; this.jk.style.top = '35px'; }
  private moveJoy(dx: number, dy: number) { this.jk.style.left = 35 + dx * 35 + 'px'; this.jk.style.top = 35 + dy * 35 + 'px'; }
  private hideJoy() { this.jr.style.display = 'none'; }
  /* shooter controls: the mouse is captured and the left button fires */
  get aims() { return this.aiming; }
  aim(on: boolean) { this.aiming = on; this.fire = false; if (!on && !this.grab && document.pointerLockElement) document.exitPointerLock(); }
  axis() {
    if (!this.enabled) return { x: 0, z: 0 };
    const k = this.keys; let x = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0), z = (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0) - (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0);
    x += this.mx; z += this.mz; const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; } return { x, z };
  }
  takeJump() { const j = this.jump && this.enabled; this.jump = false; return j; }
  takeUse() { const j = this.interact && this.enabled; this.interact = false; return j; }
  takeLook() { const r = { yaw: this.yawD, pitch: this.pitchD, zoom: this.zoomD }; this.yawD = this.pitchD = this.zoomD = 0; return r; }
  get holdJump() { return this.keys.has('Space'); }
}
