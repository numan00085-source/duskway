import { AvatarCfg, DEFAULT_AVATAR, CAT, CatKey, LOOKS, RIDES, Bundle, bundleParts } from './catalog';
import { DAILY, GIFTS, JOURNEY, JR, MISSION, MISSIONS, DAY_MIVO, level, today, dayN, setPrice } from './economy';
import { post, setToken, token, ApiError } from './cloud';
export { DAILY, GIFTS, JOURNEY, MISSION, MISSIONS, level }; export type { JR };
export interface Tally { goals: number; tags: number; races: number; finds: number; best: Record<string, number>; got: Record<string, string[]> }
export interface Account {
  id: string; username: string; display: string; created: number; teen: boolean; google: boolean; pass: boolean;
  avatar: AvatarCfg; xp: number; credits: number; owned: string[]; presets: (AvatarCfg | null)[];
  obby: { best: Record<string, number>; runs: Record<string, number[]>; stars: number; done: number };
  missions: { day: string; claimed: string[]; stars: number; done: number; edits: number; jobs: number; blocks: number; treats: number; says: number; goals: number; tags: number; laps: number; finds: number };
  achievements: string[]; favorites: string[]; recent: string[];
  ghosts: Record<string, number[]>; city: { found: string[]; jobs: number; best: number }; builds: (string | null)[]; hubStars: string;
  daily: { last: string; streak: number }; gifts: { t0: number; got: number[] }; journey: number[]; ride: number; rides: number[]; petXp: Record<string, number>;
  petopia: { treats: number; total: number; bag: number; paws: number; zones: number }; tally: Tally; newbie: boolean; look: number; pm: number; pend: { xp: number; m: number };
}
export interface Settings { gfx: 'low' | 'medium' | 'high'; sound: number; sens: number; online: boolean; voice: number; grab: boolean }
interface Wal { m: number; x: number; dl: string; ds: number; jr: number[]; own: string[]; rides: number[]; pm: number; t0: number; g: number[]; mi: string[]; day: string }
interface Sess { k: string; id: string; n: string; u: string; t: number; c: number; g: number; p: number; w: Wal; d: Partial<Account> | null; rec?: string }
const KM = 'mvx.me.v2', KT = 'mvx.settings.v1', KG = 'mvx.ghosts.v2';
function lsGet<T>(k: string, d: T): T { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) as T : d; } catch { return d; } }
function lsSet(k: string, v: unknown) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } }
export const settings: Settings = Object.assign({ gfx: 'medium', sound: 0.7, sens: 1, online: true, voice: 1, grab: true }, lsGet<Partial<Settings>>(KT, {}));
export function saveSettings() { lsSet(KT, settings); }
export let me: Account | null = null; export let offline = false;
export function levelProgress(xp: number) { const l = level(xp), a = 60 * (l - 1) ** 2, b = 60 * l * l; return (xp - a) / (b - a); }
const day0 = () => ({ day: today(), claimed: [], stars: 0, done: 0, edits: 0, jobs: 0, blocks: 0, treats: 0, says: 0, goals: 0, tags: 0, laps: 0, finds: 0 });
function fresh(): Account {
  return { id: '', username: '', display: '', created: Date.now(), teen: false, google: false, pass: true, avatar: { ...LOOKS[Math.floor(Math.random() * LOOKS.length)].cfg }, xp: 0, credits: 0, owned: [], presets: [null, null, null],
    obby: { best: {}, runs: {}, stars: 0, done: 0 }, missions: day0(), achievements: [], favorites: [], recent: [], ghosts: {}, city: { found: [], jobs: 0, best: 0 }, builds: [null, null, null], hubStars: '',
    daily: { last: '', streak: 0 }, gifts: { t0: Date.now(), got: [] }, journey: [], ride: 1, rides: [0, 1], petXp: {}, petopia: { treats: 0, total: 0, bag: 0, paws: 0, zones: 1 }, tally: { goals: 0, tags: 0, races: 0, finds: 0, best: {}, got: {} }, newbie: true, look: 3, pm: 0, pend: { xp: 0, m: 0 } };
}
/* the part of a profile that is saved as one piece; money, items and XP live in the server wallet */
const KEEP = ['avatar', 'presets', 'obby', 'missions', 'achievements', 'favorites', 'recent', 'city', 'builds', 'hubStars', 'ride', 'petXp', 'petopia', 'tally', 'newbie', 'look'] as const;
const pack = (a: Account) => Object.fromEntries(KEEP.map(k => [k, a[k]]));
function merge(d: Partial<Account> | null): Account { const a = fresh(); if (d) for (const k of KEEP) if (d[k] !== undefined && d[k] !== null) (a as unknown as Record<string, unknown>)[k] = typeof d[k] === 'object' && !Array.isArray(d[k]) ? { ...(a[k] as object), ...(d[k] as object) } : d[k]; a.avatar = { ...DEFAULT_AVATAR, ...a.avatar }; for (const k of Object.keys(CAT) as CatKey[]) if (!CAT[k][a.avatar[k]]) a.avatar[k] = 0; if (a.missions.day !== today()) a.missions = day0(); return a; }
let skew = 0; const dead = () => new Event('mvx-wallet');
function wallet(w: Wal) { if (!me) return; me.credits = w.m + me.pend.m; me.xp = w.x + me.pend.xp; me.owned = w.own; me.rides = w.rides; me.daily = { last: w.dl, streak: w.ds }; me.journey = w.jr; me.gifts = { t0: w.t0 || Date.now(), got: w.g }; me.pm = w.pm; if (me.missions.day !== w.day) me.missions = { ...day0(), day: w.day }; me.missions.claimed = w.mi; for (const k of Object.keys(CAT) as CatKey[]) if (!owns(k, me.avatar[k])) me.avatar[k] = k === 'hair' ? 1 : 0; cache(); dispatchEvent(dead()); }
const cache = () => { if (me) lsSet(KM, { ...me, ghosts: {} }); };
function enter(s: Sess) { const old = lsGet<Account | null>(KM, null); setToken(s.k); me = merge(s.d); me.id = s.id; me.username = s.u; me.display = s.n; me.teen = !!s.t; me.google = !!s.g; me.pass = s.p !== 0; me.created = s.c; if (old && old.id === s.id && old.pend) me.pend = old.pend; me.ghosts = lsGet<Record<string, Record<string, number[]>>>(KG, {})[s.id] || {}; offline = false; wallet(s.w); }
/* progress made before real accounts existed can move into the first account made on this device */
function legacy() { const n = lsGet<string>('mvx.session.v1', ''), l = lsGet<Record<string, Partial<Account>>>('mvx.accounts.v1', {}), a = n && l[n.toLowerCase()]; if (!a) return null; const m = merge(a); m.newbie = true; for (const k of Object.keys(CAT) as CatKey[]) if (CAT[k][m.avatar[k]].price) m.avatar[k] = k === 'hair' ? 1 : 0; m.presets = [null, null, null]; return pack(m); }
export async function register(u: string, n: string, p: string, teen: boolean) { const s = await post<Sess>('reg', { u, n, p, t: teen ? 1 : 0, d: legacy() }); enter(s); moved(); return s.rec!; }
const moved = () => { try { localStorage.removeItem('mvx.session.v1'); localStorage.removeItem('mvx.accounts.v1'); } catch { /* ignore */ } };
/* Google: returns '' when logged in, or a note that is needed to finish a new account */
type GRes = Sess & { fresh?: number; tk?: string }; const gres = (s: GRes) => { if (s.fresh) return s.tk!; enter(s); return ''; };
export const google = async (c: string) => gres(await post<GRes>('g', { c })); export const googleCode = async (x: string) => gres(await post<GRes>('gx', { x }));
export async function googleNew(tk: string, n: string) { enter(await post<Sess>('greg', { tk, n, t: 1, d: legacy() })); moved(); }
export async function googleLink(c: string) { await post('glink', { c }); if (me) { me.google = true; cache(); } } export async function googleUnlink() { await post('gun'); if (me) { me.google = false; cache(); } }
export async function login(u: string, p: string) { enter(await post<Sess>('in', { u, p })); }
export async function recover(u: string, c: string, p: string) { return (await post<{ rec: string }>('rec', { u, c, p })).rec; }
export async function resume(): Promise<boolean> {
  if (!token) return false; try { enter(await post<Sess>('me')); return true; } catch (e) { if ((e as ApiError).code === 401) { setToken(''); return false; } const c = lsGet<Account | null>(KM, null); if (c?.id) { me = { ...merge(c), ...c, ghosts: lsGet<Record<string, Record<string, number[]>>>(KG, {})[c.id] || {} }; offline = true; return true; } return false; }
}
export async function logout() { await flush(true); setToken(''); me = null; try { localStorage.removeItem(KM); } catch { /* ignore */ } }
export async function rename(n: string) { const r = await post<{ k: string; n: string }>('name', { n }); setToken(r.k); me!.display = r.n; cache(); }
export async function remove(p: string) { await post('del', { p }); setToken(''); me = null; try { localStorage.removeItem(KM); } catch { /* ignore */ } }
/* saving: at once on this device, to the server a little later so it is not called for every small change */
let dirty = false, busy = false, lastS = 0; export function persist() { if (!me) return; dirty = true; cache(); }
const taken = () => { const e = me!.pend; return e.xp || e.m ? { xp: e.xp, m: e.m } : undefined; }; const settle = (e?: { xp: number; m: number }) => { if (e && me) { me.pend.xp -= e.xp; me.pend.m -= e.m; } };
export async function flush(force = false) {
  if (!me || !token || busy || (!dirty && !force)) return; busy = true; dirty = false; lastS = Date.now(); const e = taken(), d = pack(me), big = JSON.stringify(d).length > 55000, hid = document.hidden;
  try { const r = await post<{ w: Wal }>('sync', { e, d }, hid && !big); settle(e); offline = false; if (me) wallet(r.w); } catch (x) { dirty = true; if ((x as ApiError).code === 0) offline = true; } busy = false;
}
if (typeof document !== 'undefined') { setInterval(() => { if (dirty && Date.now() - lastS > 45000 && !document.hidden) void flush(); }, 5000); document.addEventListener('visibilitychange', () => { if (document.hidden) void flush(); }); addEventListener('pagehide', () => { void flush(); }); }
export function saveGhost() { if (!me) return; const g = lsGet<Record<string, unknown>>(KG, {}); g[me.id] = me.ghosts; lsSet(KG, g); }
/* purchases show at once and are undone if the server says no */
const queue: (() => Promise<void>)[] = []; let run = false; async function pump() { if (run) return; run = true; while (queue.length) { while (busy) await new Promise(r => setTimeout(r, 60)); busy = true; try { await queue.shift()!(); } finally { busy = false; } } run = false; }
function call(a: string, b: Record<string, unknown>) { return new Promise<any>((ok, bad) => { queue.push(async () => { const e = me ? taken() : undefined; try { const r = await post(a, { ...b, e }); if (['buy', 'set', 'ride', 'jour'].includes(a)) settle(e); if (r.w) wallet(r.w); ok(r); } catch (x) { bad(x); } }); void pump(); }); }
const undo = (m: string) => (e: Error) => { dispatchEvent(new CustomEvent('mvx-note', { detail: `${m} ${e.message}` })); void post<Sess>('me').then(s => { if (me) wallet(s.w); }).catch(() => undefined); };
export function owns(cat: CatKey, id: number) { return CAT[cat][id].price === 0 || !!me?.owned.includes(cat + ':' + id); }
export function buy(cat: CatKey, id: number): boolean { if (!me || owns(cat, id) || me.credits < CAT[cat][id].price) return false; me.credits -= CAT[cat][id].price; me.owned.push(cat + ':' + id); cache(); call('buy', { c: cat, id }).catch(undo('Not bought.')); return true; }
export const bundlePrice = (b: Bundle) => setPrice(b, owns);
export function buyBundle(b: Bundle) { const p = bundlePrice(b); if (!me || me.credits < p) return false; me.credits -= p; for (const [k, id] of bundleParts(b)) if (!owns(k, id)) me.owned.push(k + ':' + id); cache(); call('set', { id: b.id }).catch(undo('Not bought.')); return true; }
export function buyRide(id: number) { if (!me || me.rides.includes(id) || me.credits < RIDES[id].price) return false; me.credits -= RIDES[id].price; me.rides.push(id); cache(); call('ride', { id }).catch(undo('Not bought.')); return true; }
export function achieve(id: string) { if (!me || me.achievements.includes(id)) return false; me.achievements.push(id); persist(); return true; }
/* playing gives XP and, up to a daily limit, a little Mivo. gain says how much Mivo was really added. */
export let gain = 0; export function addReward(xp: number, m: number) { if (!me) return false; gain = Math.max(0, Math.min(Math.round(m), DAY_MIVO - me.pm - me.pend.m)); const l0 = level(me.xp); me.xp += xp; me.credits += gain; me.pend.xp += xp; me.pend.m += gain; persist(); return level(me.xp) > l0; }
export const plus = () => gain ? ` +${gain} Mivo` : '';
export function dailyState() { const d = me!.daily, gap = d.last ? dayN(today()) - dayN(d.last) : 99; return { ready: gap > 0, day: gap === 1 ? d.streak % 7 : gap <= 0 ? (d.streak - 1 + 7) % 7 : 0, streak: gap > 1 ? 0 : d.streak }; }
export const claimDaily = async () => (await call('daily', {})).got as number;
export const giftSec = () => me ? Math.max(0, (Date.now() + skew - me.gifts.t0) / 1000) : 0;
export function giftReady() { return me ? GIFTS.findIndex(([m], i) => !me!.gifts.got.includes(i) && giftSec() >= m * 60) : -1; }
export const claimGift = async (i: number) => (await call('gift', { i })).got as number;
export function journeyReady() { const l = me ? level(me.xp) : 0; return JOURNEY.findIndex(j => j.l <= l && !me!.journey.includes(j.l)); }
export async function claimJourney(i: number): Promise<string> { const j = JOURNEY[i], r = await call('jour', { i: j.l }); return r.m ? r.m + ' Mivo' : j.i ? CAT[j.i[0]][j.i[1]].name : RIDES[j.r!].name; }
export const claimMission = (k: string) => call('mis', { i: k });
export const petLevel = (k: number) => Math.min(20, Math.floor(Math.sqrt((me?.petXp[k] || 0) / 25)) + 1);
export function petProgress(k: number) { const x = me?.petXp[k] || 0, l = petLevel(k), a = 25 * (l - 1) ** 2, b = 25 * l * l; return l >= 20 ? 1 : (x - a) / (b - a); }
