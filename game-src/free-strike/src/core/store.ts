// Local profile + settings persistence. Cloud accounts arrive with the backend stage.
export interface Loadout { outfit: number; helmet: number; back: number; gloves: number; boots: number; accent: number; }
export interface MatchRec { t: number; mode: string; kills: number; place: number; xp: number; time: number }
export interface Profile {
  id: string; name: string; avatar: number; created: number; guest: boolean; pwHash?: string; salt?: string;
  level: number; xp: number; credits: number; kills: number; wins: number; matches: number; shots: number; hits: number; headshots: number;
  history: MatchRec[]; loadout: Loadout; unlocked: string[]; missions: Record<string, number>; missionDay: string; claimedDay: string; claimedMissions: string[]; visited: string[];
}
export interface Settings { gfx: 'low' | 'medium' | 'high'; master: number; music: number; sfx: number; mouse: number; touch: number; layout: 'right' | 'left'; lang: string; }
const K = 'fs_profiles_v1', KC = 'fs_current_v1', KS = 'fs_settings_v1';
function lg<T>(k: string, d: T): T { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } }
function ls(k: string, v: unknown) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } }
export const today = () => new Date().toISOString().slice(0, 10);
export const xpNeed = (lv: number) => 100 + lv * 60;
export const DEFAULT_SETTINGS: Settings = { gfx: 'medium', master: 0.8, music: 0.5, sfx: 0.8, mouse: 1, touch: 1, layout: 'right', lang: 'English' };
export const settings: Settings = Object.assign({}, DEFAULT_SETTINGS, lg(KS, {}));
export function saveSettings() { ls(KS, settings); }
export const MISSION_DEFS = [
  { id: 'kills10', title: 'Destroy 10 targets', goal: 10, reward: 60 },
  { id: 'head3', title: 'Land 3 headshots', goal: 3, reward: 80 },
  { id: 'loot3', title: 'Collect 3 items', goal: 3, reward: 50 },
  { id: 'explore2', title: 'Visit 2 training zones', goal: 2, reward: 70 }
];
function newProfile(name: string, guest: boolean, avatar: number): Profile {
  const id = 'FS-' + Array.from(crypto.getRandomValues(new Uint8Array(4))).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  return { id, name, avatar, created: Date.now(), guest, level: 1, xp: 0, credits: 500, kills: 0, wins: 0, matches: 0, shots: 0, hits: 0, headshots: 0, history: [],
    loadout: { outfit: 5, helmet: 0, back: 0, gloves: 0, boots: 0, accent: 0 }, unlocked: ['outfit5', 'outfit6', 'outfit7', 'outfit8', 'outfit0', 'helmet0', 'back0', 'gloves0', 'boots0', 'accent0'], missions: {}, missionDay: today(), claimedDay: '', claimedMissions: [], visited: [] };
}
let all: Profile[] = lg<Profile[]>(K, []);
export let me: Profile | null = null;
function persist() { ls(K, all); }
export function save() { if (me && !me.guest) persist(); else if (me && me.guest) { persist(); } }
export function currentSaved(): Profile | null { const id = lg<string>(KC, ''); return all.find(p => p.id === id) || null; }
export function enter(p: Profile) { for (const o of ['outfit6', 'outfit7', 'outfit8']) if (!p.unlocked.includes(o)) p.unlocked.push(o); if (!p.unlocked.includes('outfit5')) { p.unlocked.push('outfit5'); p.loadout.outfit = 5; } me = p; ls(KC, p.id); rollMissions(); persist(); }
export function logout() { me = null; try { localStorage.removeItem(KC); } catch { /* ignore */ } }
function rollMissions() { if (me && me.missionDay !== today()) { me.missionDay = today(); me.missions = {}; me.claimedMissions = []; me.visited = []; } }
export function createGuest(): Profile { const p = newProfile('Guest' + Math.floor(1000 + Math.random() * 9000), true, Math.floor(Math.random() * 6)); all.push(p); enter(p); return p; }
async function hash(pw: string, salt: string): Promise<string> {
  const enc = new TextEncoder(), key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(salt), iterations: 120000, hash: 'SHA-256' }, key, 256);
  return Array.from(new Uint8Array(bits)).map(b => b.toString(16).padStart(2, '0')).join('');
}
export async function register(name: string, pw: string, avatar: number): Promise<{ ok: boolean; err?: string; p?: Profile }> {
  name = name.trim();
  if (!/^[A-Za-z0-9_]{3,16}$/.test(name)) return { ok: false, err: 'Username: 3-16 letters, numbers or _' };
  if (pw.length < 6) return { ok: false, err: 'Password needs at least 6 characters' };
  if (all.some(p => p.name.toLowerCase() === name.toLowerCase())) return { ok: false, err: 'That username is already used on this device' };
  const p = newProfile(name, false, avatar); p.salt = Array.from(crypto.getRandomValues(new Uint8Array(12))).map(b => b.toString(16).padStart(2, '0')).join(''); p.pwHash = await hash(pw, p.salt);
  all.push(p); enter(p); return { ok: true, p };
}
export async function login(name: string, pw: string): Promise<{ ok: boolean; err?: string; p?: Profile }> {
  const p = all.find(x => !x.guest && x.name.toLowerCase() === name.trim().toLowerCase());
  if (!p || !p.salt || !p.pwHash) return { ok: false, err: 'No account with that username on this device' };
  if ((await hash(pw, p.salt)) !== p.pwHash) return { ok: false, err: 'Wrong password' };
  enter(p); return { ok: true, p };
}
export function addXP(n: number): number { if (!me) return 0; me.xp += n; let ups = 0; while (me.xp >= xpNeed(me.level)) { me.xp -= xpNeed(me.level); me.level++; me.credits += 100; ups++; } save(); return ups; }
export function missionProgress(id: string, n = 1) { if (!me) return; rollMissions(); me.missions[id] = (me.missions[id] || 0) + n; save(); }
export function claimMission(id: string): number { if (!me) return 0; const d = MISSION_DEFS.find(m => m.id === id); if (!d || me.claimedMissions.includes(id) || (me.missions[id] || 0) < d.goal) return 0; me.claimedMissions.push(id); me.credits += d.reward; addXP(40); save(); return d.reward; }
export function claimDaily(): number { if (!me || me.claimedDay === today()) return 0; me.claimedDay = today(); me.credits += 150; addXP(30); save(); return 150; }
