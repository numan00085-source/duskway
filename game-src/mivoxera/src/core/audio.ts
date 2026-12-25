import { settings } from './store';
let ctx: AudioContext | null = null;
function ac() { if (!ctx) { try { ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)(); } catch { return null; } } if (ctx.state === 'suspended') void ctx.resume(); return ctx; }
export function tone(f: number, d = 0.12, type: OscillatorType = 'sine', vol = 0.18, f2?: number, delay = 0) {
  const c = ac(); if (!c || settings.sound <= 0) return; const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(vol * settings.sound, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + 0.02);
}
export const sfx = {
  jump: () => tone(300, 0.14, 'square', 0.08, 640), land: () => tone(120, 0.08, 'sine', 0.12, 70), star: () => { tone(880, 0.1, 'triangle', 0.16); tone(1320, 0.14, 'triangle', 0.14, undefined, 0.07); },
  check: () => { tone(523, 0.12, 'triangle', 0.16); tone(784, 0.18, 'triangle', 0.16, undefined, 0.09); }, fall: () => tone(400, 0.4, 'sawtooth', 0.1, 70),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', 0.17, undefined, i * 0.1)), click: () => tone(660, 0.05, 'triangle', 0.1),
  intro: () => { tone(110, 1.6, 'sine', 0.12, 220); tone(440, 1.2, 'triangle', 0.05, 880, 0.5); }
};
export const sfx2 = {
  gift: () => [660, 880, 1100, 1320].forEach((f, i) => tone(f, 0.16, 'triangle', 0.14, undefined, i * 0.07)), pop: () => tone(700, 0.07, 'sine', 0.13, 1100), snap: () => { tone(1500, 0.03, 'square', 0.08); tone(900, 0.05, 'square', 0.06, undefined, 0.06); }, pet: () => { tone(720, 0.09, 'triangle', 0.12, 980); tone(980, 0.1, 'triangle', 0.1, 1240, 0.09); },
  bounce: () => { tone(240, 0.22, 'sine', 0.2, 760); }, hit: () => { tone(160, 0.18, 'square', 0.12, 60); }, crumble: () => { tone(190, 0.2, 'sawtooth', 0.05, 80); }, place: () => tone(420, 0.06, 'triangle', 0.16, 300), erase: () => tone(260, 0.09, 'triangle', 0.14, 120), count: () => tone(520, 0.14, 'triangle', 0.18), go: () => tone(1040, 0.4, 'triangle', 0.18), door: () => { tone(180, 0.09, 'triangle', 0.16); tone(120, 0.12, 'triangle', 0.14, undefined, 0.07); }, cash: () => { tone(980, 0.08, 'triangle', 0.14); tone(1470, 0.2, 'triangle', 0.12, undefined, 0.08); }
};
/* continuous engine note for driving */
let eo: OscillatorNode | null = null, eg: GainNode | null = null, ef: BiquadFilterNode | null = null;
export function engine(on: boolean, r = 0) { const c = ac(); if (!c) return; if (on && !eo) { eo = c.createOscillator(); eg = c.createGain(); ef = c.createBiquadFilter(); eo.type = 'sawtooth'; ef.type = 'lowpass'; ef.frequency.value = 420; eg.gain.value = 0; eo.connect(ef); ef.connect(eg); eg.connect(c.destination); eo.start(); } if (!eo || !eg || !ef) return; if (!on) { eg.gain.setTargetAtTime(0, c.currentTime, 0.08); const o = eo; setTimeout(() => o.stop(), 400); eo = null; return; } eo.frequency.setTargetAtTime(48 + r * 105, c.currentTime, 0.06); ef.frequency.setTargetAtTime(300 + r * 900, c.currentTime, 0.08); eg.gain.setTargetAtTime((0.022 + r * 0.035) * settings.sound, c.currentTime, 0.06); }
/* light generative background music, original: soft pentatonic plucks over a slow pad */
let mt = 0, ms = 0, mk: string | null = null;
export type Tune = 'hub' | 'obby' | 'city' | 'build' | 'east' | 'cave' | 'fair' | 'wild';
export function music(kind: Tune | null) { if (kind === mk) return; mk = kind; clearInterval(mt); if (!kind) return; const roots = { hub: [261.6, 220, 174.6, 196], obby: [293.7, 246.9, 220, 329.6], city: [233.1, 196, 155.6, 174.6], build: [261.6, 196, 220, 174.6], east: [293.7, 261.6, 220, 246.9], cave: [220, 174.6, 196, 164.8], fair: [261.6, 349.2, 392, 293.7], wild: [196, 220, 174.6, 246.9] }[kind], sp = { hub: 330, obby: 210, city: 290, build: 380, east: 420, cave: 460, fair: 220, wild: 300 }[kind], pen = kind === 'cave' ? [1, 1.2, 1.333, 1.5, 1.8, 2] : kind === 'east' ? [1, 1.125, 1.333, 1.5, 1.667, 2] : [1, 1.125, 1.25, 1.5, 1.667, 2]; ms = 0; mt = window.setInterval(() => { if (document.hidden || settings.sound <= 0 || !ctx || ctx.state !== 'running') return; const bar = Math.floor(ms / 16) % 4, r = roots[bar], q = ms % 16; if (q === 0) { tone(r / 2, sp * 0.015, 'sine', 0.045); tone(r * 0.75, sp * 0.015, 'sine', 0.025); } if (q % 4 === 0) tone(r / 4, 0.3, 'triangle', 0.05); if ([0, 3, 6, 8, 11, 14].includes(q) || Math.random() < 0.18) tone(r * pen[(q * 5 + bar * 2 + Math.floor(Math.random() * 2)) % 6] * (q > 8 ? 2 : 1), 0.42, 'triangle', 0.028); ms++; }, sp); }
