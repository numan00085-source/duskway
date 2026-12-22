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
