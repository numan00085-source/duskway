/* Talks to the account server. Every request carries the signed session token. */
const L = typeof location === 'undefined' ? { search: '', hostname: 'localhost' } : location, q = new URLSearchParams(L.search), local = /^(localhost|127\.0\.0\.1)$/.test(L.hostname);
export const API = local ? q.get('api') || 'http://localhost:8791/' : '/api/mvxa/'; const KT = 'mvx.token.v2';
export let token = ''; try { token = localStorage.getItem(KT) || ''; } catch { /* storage blocked */ }
export function setToken(k: string) { token = k; try { k ? localStorage.setItem(KT, k) : localStorage.removeItem(KT); } catch { /* storage blocked */ } }
export class ApiError extends Error { constructor(m: string, public code: number) { super(m); } }
export async function post<T = any>(a: string, b: Record<string, unknown> = {}, keep = false): Promise<T> {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 15000); let r: Response;
  try { r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ a, ...(token ? { k: token } : {}), ...b }), signal: c.signal, keepalive: keep }); } catch { throw new ApiError('No connection to the MIVOXERA server. Check your internet and try again.', 0); } finally { clearTimeout(t); }
  let o: any = null; try { o = await r.json(); } catch { /* not json */ } if (!r.ok || !o) throw new ApiError(o?.err === 'login' ? 'Please log in again' : o?.err || 'Something went wrong. Please try again.', r.status); return o as T;
}
