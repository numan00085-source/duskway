import { post } from './cloud';
import * as S from './store';
/* friend list, requests and who is online; kept fresh by one small request now and then */
export interface Card { i: string; n: string; av: number[]; x: number; c: number; b: string[]; s: number[] }
export type Rel = 'f' | 'i' | 'o' | 'b' | '';
export const F = { rel: {} as Record<string, Rel>, on: {} as Record<string, string>, cards: {} as Record<string, Card>, at: 'lobby', ready: false };
const say = (kind: string, c?: Card) => dispatchEvent(new CustomEvent('mvx-friends', { detail: { kind, card: c } })); let timer = 0, fresh = 0;
export const rel = (id: string): Rel => F.rel[id] || ''; export const list = (r: Rel) => Object.keys(F.rel).filter(k => F.rel[k] === r && F.cards[k]).map(k => F.cards[k]); export const isFriend = (id: string) => !!id && F.rel[id] === 'f';
export async function poll() {
  if (!S.me || S.offline) return; try { const have = Object.keys(F.cards).filter(k => Date.now() - fresh < 300000 || F.rel[k] === undefined), r = await post<{ f: Record<string, Rel>; on: Record<string, string>; c: Card[] }>('poll', { at: F.at, have }); if (Date.now() - fresh >= 300000) fresh = Date.now(); r.c.forEach(c => { F.cards[c.i] = c; }); const old = F.rel, was = F.on, first = !F.ready; F.rel = r.f; F.on = r.on; F.ready = true;
    if (!first) { for (const k of Object.keys(r.f)) { if (r.f[k] === 'i' && old[k] !== 'i') say('request', F.cards[k]); if (r.f[k] === 'f' && old[k] === 'o') say('accepted', F.cards[k]); } for (const k of Object.keys(r.on)) if (!was[k]) say('online', F.cards[k]); } say('change'); } catch { /* try again next time */ }
}
export function start() { clearInterval(timer); fresh = Date.now(); void poll(); timer = window.setInterval(() => { if (!document.hidden) void poll(); }, 90000); }
export function setAt(w: string) { if (F.at === w) return; F.at = w; if (F.ready) void poll(); }
const op = async (o: string, id: string) => { const r = await post<{ f: Rel }>('fr', { op: o, id }); if (r.f) F.rel[id] = r.f; else delete F.rel[id]; if (!F.cards[id]) await poll(); say('change'); return r.f; };
export const add = (id: string) => op('add', id).then(f => { dispatchEvent(new CustomEvent('mvx-fq', { detail: id })); return f; }), accept = (id: string) => op('ok', id), remove = (id: string) => op('del', id), block = (id: string) => op('block', id);
export async function find(q: string) { const r = await post<{ c: Card; f: Rel; on: string | null; me: boolean }>('find', { q }); F.cards[r.c.i] = r.c; return r; }
