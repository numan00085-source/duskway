// Synth audio engine: everything is generated live (no audio files, no licensing).
export type Bus = 'master' | 'music' | 'sfx';
class AudioEngine {
  ctx: AudioContext | null = null;
  master!: GainNode; musicG!: GainNode; sfxG!: GainNode; noiseB!: AudioBuffer;
  vol = { master: 0.8, music: 0.5, sfx: 0.8 };
  private musicTimer = 0; private musicStep = 0; private musicNext = 0; private musicOn = false; private musicKind: 'lobby' | 'victory' | 'none' = 'none';
  init() {
    if (this.ctx) { this.resume(); return; }
    const AC = (window.AudioContext || (window as any).webkitAudioContext);
    if (!AC) return;
    this.ctx = new AC();
    const c = this.ctx;
    this.master = c.createGain(); this.musicG = c.createGain(); this.sfxG = c.createGain();
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6;
    this.musicG.connect(this.master); this.sfxG.connect(this.master); this.master.connect(comp); comp.connect(c.destination);
    const n = c.sampleRate; this.noiseB = c.createBuffer(1, n, c.sampleRate);
    const d = this.noiseB.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    this.applyVol();
  }
  resume() { try { this.ctx && this.ctx.state !== 'running' && this.ctx.resume(); } catch { /* ignore */ } }
  get ready() { return !!this.ctx && this.ctx.state === 'running'; }
  setVol(b: Bus, v: number) { this.vol[b] = v; this.applyVol(); }
  applyVol() { if (!this.ctx) return; this.master.gain.value = this.vol.master; this.musicG.gain.value = this.vol.music; this.sfxG.gain.value = this.vol.sfx; }
  private osc(type: OscillatorType, f: number, t: number, dur: number, vol: number, dest: AudioNode, f2?: number, cut?: number) {
    const c = this.ctx!, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur * 0.85);
    let last: AudioNode = o;
    if (cut) { const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.setValueAtTime(cut, t); fl.frequency.exponentialRampToValueAtTime(Math.max(180, cut * 0.15), t + dur); o.connect(fl); last = fl; }
    last.connect(g); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
  }
  private noise(t: number, dur: number, vol: number, type: BiquadFilterType, f: number, dest: AudioNode, q = 0.7) {
    const c = this.ctx!, s = c.createBufferSource(), g = c.createGain(), fl = c.createBiquadFilter(); s.buffer = this.noiseB; fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    s.connect(fl); fl.connect(g); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); g.connect(dest); s.start(t, Math.random() * 0.4); s.stop(t + dur + 0.05);
  }
  now() { return this.ctx ? this.ctx.currentTime : 0; }
  // ---------- one-shots ----------
  sting() { if (!this.ready) return; const c = this.ctx!, t = c.currentTime + 0.05, d = this.sfxG;
    this.osc('sine', 55, t, 3.6, 0.5, d, 48); this.osc('sine', 110, t + 0.1, 3.4, 0.25, d);
    [220, 330, 440, 660, 880].forEach((f, i) => this.osc('triangle', f, t + 0.9 + i * 0.07, 2.6, 0.09, d));
    this.noise(t + 1.9, 1.4, 0.12, 'highpass', 6000, d); this.osc('sawtooth', 880, t + 1.9, 0.9, 0.05, d, 1760, 4000); }
  click() { if (!this.ready) return; const t = this.ctx!.currentTime; this.osc('square', 880, t, 0.06, 0.07, this.sfxG, 1200); }
  hover() { if (!this.ready) return; const t = this.ctx!.currentTime; this.osc('sine', 1400, t, 0.04, 0.03, this.sfxG); }
  confirm() { if (!this.ready) return; const t = this.ctx!.currentTime; [0, 4, 7].forEach((n, i) => this.osc('triangle', 523 * Math.pow(2, n / 12), t + i * 0.07, 0.3, 0.12, this.sfxG)); }
  deny() { if (!this.ready) return; const t = this.ctx!.currentTime; this.osc('square', 200, t, 0.18, 0.1, this.sfxG, 120); }
  pickup() { if (!this.ready) return; const t = this.ctx!.currentTime; this.osc('triangle', 660, t, 0.12, 0.12, this.sfxG); this.osc('triangle', 990, t + 0.07, 0.2, 0.12, this.sfxG); }
  hit(head: boolean) { if (!this.ready) return; const t = this.ctx!.currentTime; this.osc('square', head ? 1800 : 1100, t, 0.07, 0.09, this.sfxG); if (head) this.osc('square', 2400, t + 0.04, 0.09, 0.07, this.sfxG); }
  step(speed: number) { if (!this.ready) return; const t = this.ctx!.currentTime; this.noise(t, 0.07, 0.07 + speed * 0.02, 'lowpass', 500 + speed * 120, this.sfxG); }
  jump() { if (!this.ready) return; const t = this.ctx!.currentTime; this.noise(t, 0.12, 0.1, 'bandpass', 600, this.sfxG); }
  land() { if (!this.ready) return; const t = this.ctx!.currentTime; this.osc('sine', 110, t, 0.18, 0.25, this.sfxG, 50); this.noise(t, 0.1, 0.12, 'lowpass', 400, this.sfxG); }
  reload(stage: number) { if (!this.ready) return; const t = this.ctx!.currentTime; if (stage === 0) { this.noise(t, 0.05, 0.2, 'highpass', 3000, this.sfxG); this.osc('square', 300, t, 0.05, 0.08, this.sfxG); } else { this.noise(t, 0.04, 0.25, 'highpass', 2500, this.sfxG); this.osc('square', 500, t, 0.06, 0.1, this.sfxG, 250); } }
  empty() { if (!this.ready) return; const t = this.ctx!.currentTime; this.osc('square', 700, t, 0.03, 0.08, this.sfxG); }
  shot(kind: string) { if (!this.ready) return; const t = this.ctx!.currentTime, d = this.sfxG;
    const P: Record<string, [number, number, number, number]> = { rifle: [3200, 120, 0.3, 0.22], smg: [4200, 150, 0.2, 0.16], pistol: [2600, 170, 0.24, 0.18], shotgun: [1800, 80, 0.5, 0.35], sniper: [2400, 70, 0.7, 0.55] };
    const [cut, f, dur, vol] = P[kind] || P.rifle;
    this.noise(t, dur, vol, 'lowpass', cut, d); this.osc('sine', f * 1.6, t, dur * 0.7, vol * 1.2, d, f * 0.35); this.noise(t, 0.03, vol * 0.6, 'highpass', 5000, d); }
  explode() { if (!this.ready) return; const t = this.ctx!.currentTime; this.noise(t, 0.9, 0.5, 'lowpass', 900, this.sfxG); this.osc('sine', 90, t, 0.8, 0.6, this.sfxG, 30); }
  // ---------- music ----------
  playMusic(kind: 'lobby' | 'victory' | 'none') {
    this.musicKind = kind; if (!this.ctx) return;
    clearInterval(this.musicTimer); this.musicOn = kind !== 'none'; if (!this.musicOn) return;
    this.musicStep = 0; this.musicNext = this.ctx.currentTime + 0.1;
    this.musicTimer = window.setInterval(() => this.schedule(), 40);
  }
  private schedule() {
    if (!this.ctx || !this.musicOn || this.ctx.state !== 'running') return;
    const c = this.ctx, d = this.musicG, bpm = this.musicKind === 'victory' ? 112 : 88, sd = 60 / bpm / 4;
    while (this.musicNext < c.currentTime + 0.25) {
      const s = this.musicStep, t = this.musicNext, bar = Math.floor(s / 16) % 8, sb = s % 16;
      const roots = [45, 41, 48, 43, 45, 41, 52, 47][bar], f = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
      if (sb === 0) { [0, 7, 12, 15].forEach(iv => this.osc('triangle', f(roots + 12 + iv), t, sd * 15, 0.05, d)); this.osc('sine', f(roots), t, sd * 14, 0.2, d); }
      if (sb % 4 === 0) this.osc('sine', 120, t, 0.22, 0.2, d, 40);
      if (sb === 4 || sb === 12) this.noise(t, 0.12, 0.06, 'bandpass', 1800, d);
      if (sb % 2 === 0 && bar >= 2) this.osc('sawtooth', f(roots + 24 + [0, 3, 7, 10, 12, 10, 7, 3][(sb / 2) % 8]), t, sd * 1.5, 0.04, d, 0, 2600);
      if (sb % 4 === 2) this.noise(t, 0.04, 0.04, 'highpass', 8000, d);
      this.musicStep++; this.musicNext += sd;
    }
  }
}
export const audio = new AudioEngine();
