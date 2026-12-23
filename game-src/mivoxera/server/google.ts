/* Checks a Google ID token: signature against Google's public keys, then audience, issuer and age. Only the account number (sub) is used, and only as a hash. */
import crypto from 'node:crypto'; import { MEM } from './db'; import { GOOGLE_ID } from '../src/core/gid';
export const GID = (MEM && process.env.MVX_GID) || GOOGLE_ID; const CERTS = (MEM && process.env.MVX_JWKS) || 'https://www.googleapis.com/oauth2/v3/certs';
let keys: any[] = [], till = 0, tried = 0;
async function key(kid: string) { let k = keys.find(x => x.kid === kid); if ((!k && Date.now() - tried > 20000) || Date.now() > till) { tried = Date.now(); const r = await fetch(CERTS, { signal: AbortSignal.timeout(6000) }); if (!r.ok) throw new Error('certs ' + r.status); keys = (await r.json() as { keys: any[] }).keys; till = Date.now() + Math.min(864e5, Math.max(300, +(/max-age=(\d+)/.exec(r.headers.get('cache-control') || '')?.[1] || 3600)) * 1000); k = keys.find(x => x.kid === kid); } return k; }
export async function google(tok: unknown): Promise<{ g: string; j: string } | null> {
  if (!GID || typeof tok !== 'string' || tok.length > 4096) return null; const p = tok.split('.'); if (p.length !== 3) return null; let h: any, c: any; try { h = JSON.parse(Buffer.from(p[0], 'base64url').toString()); c = JSON.parse(Buffer.from(p[1], 'base64url').toString()); } catch { return null; }
  if (h?.alg !== 'RS256' || typeof h.kid !== 'string') return null; const k = await key(h.kid); if (!k || k.kty !== 'RSA') return null;
  if (!crypto.verify('RSA-SHA256', Buffer.from(p[0] + '.' + p[1]), crypto.createPublicKey({ key: k, format: 'jwk' }), Buffer.from(p[2], 'base64url'))) return null;
  const now = Date.now() / 1000; if (c.aud !== GID || (c.iss !== 'https://accounts.google.com' && c.iss !== 'accounts.google.com') || !(c.exp > now - 30) || !(c.iat < now + 120) || typeof c.sub !== 'string' || !c.sub) return null;
  return { g: crypto.createHash('sha256').update('mvx-google|' + c.sub).digest('hex').slice(0, 40), j: crypto.createHash('sha256').update(p[2]).digest('hex').slice(0, 32) };
}
