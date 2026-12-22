import { AvatarCfg, DEFAULT_AVATAR, CAT, CatKey } from './catalog';
export interface Account {
  id: string; username: string; display: string; salt: string; hash: string; created: number; guest: boolean;
  avatar: AvatarCfg; xp: number; credits: number; owned: string[]; presets: (AvatarCfg | null)[];
  obby: { best: Record<string, number>; runs: Record<string, number[]>; stars: number; done: number };
  missions: { day: string; stars: number; done: number; edits: number; claimed: string[] };
  achievements: string[]; favorites: string[]; recent: string[];
}
export interface Settings { gfx: 'low' | 'medium' | 'high'; sound: number; sens: number }
const KA = 'mvx.accounts.v1', KS = 'mvx.session.v1', KT = 'mvx.settings.v1';
function lsGet<T>(k: string, d: T): T { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) as T : d; } catch { return d; } }
function lsSet(k: string, v: unknown) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } }
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function derive(pw: string, salt: string) {
  if (!crypto.subtle) throw new Error('Secure storage needs https or localhost');
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 150000 }, key, 256);
  return hex(bits);
}
const rnd = (n: number) => hex(crypto.getRandomValues(new Uint8Array(n)).buffer);
const today = () => new Date().toISOString().slice(0, 10);
export const settings: Settings = Object.assign({ gfx: 'medium', sound: 0.7, sens: 1 }, lsGet<Partial<Settings>>(KT, {}));
export function saveSettings() { lsSet(KT, settings); }
let accounts = lsGet<Record<string, Account>>(KA, {});
export let me: Account | null = null;
export function level(xp: number) { return Math.floor(Math.sqrt(xp / 60)) + 1; }
export function levelProgress(xp: number) { const l = level(xp), a = 60 * (l - 1) ** 2, b = 60 * l * l; return (xp - a) / (b - a); }
function fresh(username: string, display: string, guest: boolean, salt: string, hash: string): Account {
  return { id: 'P' + rnd(5).toUpperCase(), username, display, salt, hash, created: Date.now(), guest, avatar: { ...DEFAULT_AVATAR }, xp: 0, credits: 200, owned: [], presets: [null, null, null],
    obby: { best: {}, runs: {}, stars: 0, done: 0 }, missions: { day: today(), stars: 0, done: 0, edits: 0, claimed: [] }, achievements: [], favorites: [], recent: [] };
}
export function persist() { if (!me) return; accounts[me.username.toLowerCase()] = me; lsSet(KA, accounts); }
function checkDay(a: Account) { if (a.missions.day !== today()) a.missions = { day: today(), stars: 0, done: 0, edits: 0, claimed: [] }; }
export async function register(username: string, display: string, pw: string): Promise<{ ok: boolean; err?: string; recovery?: string }> {
  username = username.trim(); display = display.trim() || username;
  if (!/^[A-Za-z0-9_]{3,16}$/.test(username)) return { ok: false, err: 'Username: 3-16 letters, numbers or _' };
  if (pw.length < 6) return { ok: false, err: 'Password must be at least 6 characters' };
  if (accounts[username.toLowerCase()]) return { ok: false, err: 'That username is taken on this device' };
  const salt = rnd(16), hash = await derive(pw, salt), rec = rnd(6).toUpperCase().match(/.{4}/g)!.join('-');
  const a = fresh(username, display.slice(0, 20), false, salt, hash);
  (a as Account & { rec?: string }).rec = await derive(rec, salt);
  accounts[username.toLowerCase()] = a; me = a; lsSet(KA, accounts); lsSet(KS, a.username); return { ok: true, recovery: rec };
}
export async function login(username: string, pw: string): Promise<{ ok: boolean; err?: string }> {
  const a = accounts[username.trim().toLowerCase()];
  if (!a || a.guest) return { ok: false, err: 'Wrong username or password' };
  if (await derive(pw, a.salt) !== a.hash) return { ok: false, err: 'Wrong username or password' };
  me = a; checkDay(a); lsSet(KS, a.username); persist(); return { ok: true };
}
export async function recover(username: string, code: string, newPw: string): Promise<{ ok: boolean; err?: string }> {
  const a = accounts[username.trim().toLowerCase()] as (Account & { rec?: string }) | undefined;
  if (!a || !a.rec) return { ok: false, err: 'No recovery data for that account' };
  if (newPw.length < 6) return { ok: false, err: 'New password must be at least 6 characters' };
  if (await derive(code.trim().toUpperCase(), a.salt) !== a.rec) return { ok: false, err: 'Recovery code is wrong' };
  a.hash = await derive(newPw, a.salt); lsSet(KA, accounts); return { ok: true };
}
export function guest() { const n = 'guest' + rnd(2); me = fresh(n, 'Guest', true, '', ''); accounts[n] = me; lsSet(KA, accounts); lsSet(KS, n); return me; }
export function resume(): Account | null { const n = lsGet<string>(KS, ''); const a = n && accounts[n.toLowerCase()]; if (a) { me = a; checkDay(a); return a; } return null; }
export function logout() { persist(); me = null; try { localStorage.removeItem(KS); } catch { /* ignore */ } }
export function owns(cat: CatKey, id: number) { return CAT[cat][id].price === 0 || !!me?.owned.includes(cat + ':' + id); }
export function buy(cat: CatKey, id: number): boolean { if (!me || owns(cat, id)) return false; const p = CAT[cat][id].price; if (me.credits < p) return false; me.credits -= p; me.owned.push(cat + ':' + id); persist(); return true; }
export function addReward(xp: number, credits: number) { if (!me) return; const l0 = level(me.xp); me.xp += xp; me.credits += credits; persist(); return level(me.xp) > l0; }
