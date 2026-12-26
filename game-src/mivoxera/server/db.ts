/* Small Redis client over REST (the same free database that the like counter uses). MVX_MEM=1 keeps everything in memory for tests. */
import crypto from 'node:crypto'; import { isBad } from './filter';
const URL_ = process.env.KV_REST_API_URL || '', TOK = process.env.KV_REST_API_TOKEN || '';
type C = (string | number)[]; const G = globalThis as any, M: Map<string, any> = G.__mvM ||= new Map(), X: Map<string, number> = G.__mvX ||= new Map();
function mem([op, k, ...a]: C): any {
  const key = String(k), t = X.get(key); if (t && t < Date.now()) { M.delete(key); X.delete(key); } const h = () => { let m = M.get(key); if (!m) M.set(key, m = new Map()); return m as Map<string, string>; }; const v = a.map(String);
  switch (op) {
    case 'GET': return M.get(key) ?? null; case 'MGET': return [key, ...v].map(q => M.get(q) ?? null);
    case 'SET': { if (v.includes('NX') && M.has(key)) return null; M.set(key, v[0]); const e = v.indexOf('EX'); e > 0 ? X.set(key, Date.now() + +v[e + 1] * 1000) : X.delete(key); return 'OK'; }
    case 'DEL': { let n = 0; for (const q of [key, ...v]) n += +M.delete(q); return n; } case 'INCR': { const n = +(M.get(key) || 0) + 1; M.set(key, String(n)); return n; } case 'EXPIRE': X.set(key, Date.now() + +v[0] * 1000); return 1;
    case 'HSET': { for (let i = 0; i < v.length; i += 2) h().set(v[i], v[i + 1]); return 1; } case 'HSETNX': if (h().has(v[0])) return 0; h().set(v[0], v[1]); return 1; case 'HGET': return h().get(v[0]) ?? null; case 'HDEL': { let n = 0; for (const q of v) n += +h().delete(q); return n; } case 'HGETALL': return [...h()].flat(); case 'HLEN': return h().size;
    case 'HINCRBY': { const n = +(h().get(v[0]) || 0) + +v[1]; h().set(v[0], String(n)); return n; } case 'SADD': { const m = h(); let n = 0; for (const q of v) if (!m.has(q)) { m.set(q, '1'); n++; } return n; } case 'SCARD': return h().size; case 'SISMEMBER': return +h().has(v[0]); case 'SMEMBERS': return [...h().keys()]; case 'SREM': { let n = 0; for (const q of v) n += +h().delete(q); return n; }
  } throw new Error('mem ' + op);
}
export const MEM = !!process.env.MVX_MEM; export const ready = () => MEM || !!(URL_ && TOK);
export async function db(...cmds: C[]): Promise<any[]> {
  if (MEM) return cmds.map(mem); if (!cmds.length) return [];
  const r = await fetch(URL_ + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + TOK, 'Content-Type': 'application/json' }, body: JSON.stringify(cmds) }); if (!r.ok) throw new Error('db ' + r.status);
  return (await r.json() as { result?: any; error?: string }[]).map(x => { if (x.error) throw new Error('db ' + x.error.slice(0, 60)); return x.result; });
}
export const hash = (l: string[] | null) => { const o: Record<string, string> = {}; for (let i = 0; l && i < l.length; i += 2) o[l[i]] = l[i + 1]; return o; };
/* signed session tokens: nothing secret inside, but nobody can change one without the server key */
const KEY = crypto.createHash('sha256').update((process.env.MVX_SECRET || TOK || 'dev') + '|mivoxera-session').digest(); export interface Tok { u: string; n: string; v: number; t: number; e: number }
const mac = (s: string) => crypto.createHmac('sha256', KEY).update(s).digest('base64url');
export const seal = (o: Omit<Tok, 'e'>) => { const s = Buffer.from(JSON.stringify({ ...o, e: Date.now() + 90 * 864e5 })).toString('base64url'); return s + '.' + mac(s); };
export function open(k: unknown): Tok | null { if (typeof k !== 'string' || k.length > 600) return null; const [s, m] = k.split('.'); if (!s || !m) return null; const a = Buffer.from(m), b = Buffer.from(mac(s)); if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null; try { const o = JSON.parse(Buffer.from(s, 'base64url').toString()) as Tok; return o.e > Date.now() ? o : null; } catch { return null; } }
/* short-lived signed note: "this Google account was checked", used while a new player picks a name */
export const note = (g: string) => { const s = 'g.' + g + '.' + (Date.now() + 15 * 60000); return s + '.' + mac(s); };
export function readNote(k: unknown): string | null { if (typeof k !== 'string' || k.length > 200) return null; const i = k.lastIndexOf('.'), s = k.slice(0, i), a = Buffer.from(k.slice(i + 1)), b = Buffer.from(mac(s)); if (i < 1 || a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null; const [t, g, e] = s.split('.'); return t === 'g' && +e > Date.now() ? g : null; }
/* names that other players see */
const BAD = /(f+u+c+k|s+h+i+t|b+i+t+c+h|n+i+g+g|c+u+n+t|f+a+g|r+a+p+e|p+o+r+n|s+e+x|d+i+c+k|p+u+s+s+y|w+h+o+r+e|n+a+z+i|h+i+t+l+e+r|k+k+k|a+n+a+l|c+o+c+k|s+l+u+t)/i;
export const badName = (n: string) => isBad(n) || BAD.test(n.replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's').replace(/[_ ]/g, '')) || /\d{6,}/.test(n) || /(admin|moderator|mivoxera|duskway)/i.test(n);
export const tidy = (n: unknown) => String(n || '').replace(/[^A-Za-z0-9_ ]/g, '').replace(/\s+/g, ' ').trim().slice(0, 18);
export const okOrigin = (o?: string) => { if (!o) return !process.env.VERCEL; try { const h = new URL(o).hostname; return h === 'duskwaygames.com' || h === 'www.duskwaygames.com' || h === 'duskway.vercel.app' || h === process.env.VERCEL_URL || h === process.env.VERCEL_PROJECT_PRODUCTION_URL || /^duskway-[a-z0-9-]+-numan-ahmed-s-projects\.vercel\.app$/.test(h) || (!process.env.VERCEL && /^(localhost|127\.0\.0\.1)$/.test(h)); } catch { return false; } };
