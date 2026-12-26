/* RUINWATCH team server. Bundled to /api/ruin.js (Vercel Functions, WebSocket).
   It only introduces friends who share a team code: every message goes to the others in the same team and nothing is stored.
   Once the players are linked directly, the match itself no longer passes through here.
   It also points people who press Play to a match whose plane is still boarding. Kept for that: the code of the newest open match, for under half a minute. */
const http = require('http'); const { WebSocketServer, WebSocket } = require('ws');
const rooms = new Map(), CODE = /^([A-HJ-NP-Z2-9]{6}|m[a-z0-9]{11})$/, ME = Math.random().toString(36).slice(2, 10);
const send = (ws, s) => { if (ws.readyState === 1 && ws.bufferedAmount < 262144) ws.send(s); };
/* friends can land on two copies of this function; those copies talk over the site's Redis */
const RURL = process.env.REDIS_URL || process.env.KV_URL || '', BUDGET = 90000, MKEY = () => 'ruin:use:' + new Date().toISOString().slice(0, 7); let pubC = null, subC = null, up = null, idle = 0, used = 0, over = false;
function local(code, o, not) { const r = rooms.get(code); if (!r) return; const s = JSON.stringify({ t: o.t, f: o.f, d: o.d }); for (const c of r.c) if (c !== not && c.p !== o.f && (!o.to || o.to === c.p)) send(c.ws, s); }
function hear(txt) { let o; try { o = JSON.parse(txt); } catch { return; } if (o.i === ME || !rooms.has(o.c)) return; const r = rooms.get(o.c); if (o.t !== 'bye') r.far.add(o.f); else r.far.delete(o.f); local(o.c, o); }
function relayUp() {
  clearTimeout(idle); if (!RURL) return Promise.resolve(); if (up) return up; const Redis = require('ioredis'), opt = { maxRetriesPerRequest: 2, connectTimeout: 5000, enableReadyCheck: false }; pubC = new Redis(RURL, opt); subC = new Redis(RURL, opt); pubC.on('error', () => {}); subC.on('error', () => {}); subC.on('message', (_c, t) => hear(t));
  pubC.get(MKEY()).then(v => { over = +v > BUDGET; }).catch(() => {}); return up = subC.subscribe('ruin1').catch(() => {}); }
function relayDown() { if (!subC) return; const a = pubC, b = subC; if (used % 100) a.incrby(MKEY(), (used % 100) * 2).catch(() => {}); used = 0; pubC = subC = up = null; setTimeout(() => { a.quit().catch(() => {}); b.disconnect(); }, 300); }
function far(code, o) { if (!pubC) return; o.i = ME; o.c = code; pubC.publish('ruin1', JSON.stringify(o)).catch(() => {}); if (++used % 100 === 0) pubC.incrby(MKEY(), 200).then(v => { over = +v > BUDGET; }).catch(() => {}); }
function leave(c) { if (c.made) { shut(c.mode, c.made); c.made = ''; } const r = c.r; if (!r) return; c.r = null; r.c.delete(c); const o = { t: 'bye', f: c.p }; local(c.code, o); far(c.code, o); if (!r.c.size) { rooms.delete(c.code); if (!rooms.size) { clearTimeout(idle); idle = setTimeout(relayDown, 5000); } } }
/* one open match per mode and map (a 1 at the end is the second map). Shared through Redis, so it does not matter which copy of this function somebody reaches */
const MODES = { solo: 1, duo: 2, squad: 4, solo1: 1, duo1: 2, squad1: 4, test: 1 }, OPEN = 24000, SEATS = 16, open = new Map(), mk = m => 'ruin:mm:1:' + m;
const LUA = `local v=redis.call('GET',KEYS[1]) local now=tonumber(ARGV[1]) if v then local o=cjson.decode(v) if o.x>now and o.c~=ARGV[4] and o.n+tonumber(ARGV[2])<=${SEATS} then o.n=o.n+tonumber(ARGV[2]) redis.call('SET',KEYS[1],cjson.encode(o),'PX',math.max(1,math.floor(o.x-now))) return {o.c,0} end end redis.call('SET',KEYS[1],cjson.encode({c=ARGV[3],n=tonumber(ARGV[2]),x=now+${OPEN}}),'PX',${OPEN}) return {ARGV[3],1}`;
const newCode = () => 'm' + Array.from(require('crypto').randomBytes(11), b => (b % 36).toString(36)).join('');
async function find(mode, n, not) {
  const c = newCode(), now = Date.now();
  if (RURL && !over) { try { await relayUp(); used++; const r = await Promise.race([pubC.eval(LUA, 1, mk(mode), now, n, c, not), new Promise((_, no) => setTimeout(() => no(Error('slow')), 2500))]); return [String(r[0]), +r[1]]; } catch { /* fall back to this copy alone */ } }
  const o = open.get(mode); if (o && o.x > now && o.c !== not && o.n + n <= SEATS) { o.n += n; return [o.c, 0]; } open.set(mode, { c, n, x: now + OPEN }); return [c, 1];
}
function shut(mode, code) { const o = open.get(mode); if (o && o.c === code) open.delete(mode); if (pubC && !over) { used++; pubC.eval(`local v=redis.call('GET',KEYS[1]) if v and cjson.decode(v).c==ARGV[1] then redis.call('DEL',KEYS[1]) end return 1`, 1, mk(mode), code).catch(() => {}); } }
/* /api/ruin/?selftest=1 : the server meets itself through its own public address as two friends with one code. At most once a minute. */
let test = { at: 0, p: null };
function selftest() {
  if (test.p && Date.now() - test.at < 60000) return test.p; test.at = Date.now(); const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'localhost:' + (process.env.PORT || 8795), url = (process.env.VERCEL ? 'wss://' : 'ws://') + host + '/api/ruin/', AB = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', code = Array.from({ length: 6 }, () => AB[Math.random() * AB.length | 0]).join(''), o = { connected: 0, joined: 0, guestHeard: false, hostHeard: false, sameCopy: false, relay: !!RURL, ms: 0, error: '' }, t0 = Date.now();
  return test.p = new Promise(done => { const W = [], end = () => { clearTimeout(tm); o.ms = Date.now() - t0; W.forEach(w => { try { w.terminate(); } catch { /* closed */ } }); done(o); }, tm = setTimeout(end, 9000);
    const open = i => { const w = new WebSocket(url, { headers: { Origin: 'https://' + host } }); W.push(w); w.on('open', () => { o.connected++; w.send(JSON.stringify({ t: 'join', c: code, p: 'selftest' + i })); }); w.on('error', e => { o.error = String(e.message).slice(0, 120); if (!i) end(); }); w.on('message', d => { const m = JSON.parse(d); if (m.t === 'ok') { o.joined++; if (!i) open(1); else w.send(JSON.stringify({ t: 'm', d: { a: 'hey' } })); } if (m.t === 'm' && !i) { o.hostHeard = m.d.a === 'hey'; const r = rooms.get(code); o.sameCopy = !!r && r.c.size === 2; w.send(JSON.stringify({ t: 'm', to: m.f, d: { a: 'in' } })); } if (m.t === 'm' && i) { o.guestHeard = m.d.a === 'in'; end(); } }); }; open(0); });
}
let mt = { at: 0, p: null };
function matchtest() {
  if (mt.p && Date.now() - mt.at < 60000) return mt.p; mt.at = Date.now(); const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'localhost:' + (process.env.PORT || 8795), url = (process.env.VERCEL ? 'wss://' : 'ws://') + host + '/api/ruin/', o = { first: '', second: '', met: false, ms: 0, error: '' }, t0 = Date.now();
  return mt.p = new Promise(done => { const W = [], end = () => { clearTimeout(tm); o.ms = Date.now() - t0; W.forEach(w => { try { w.terminate(); } catch { /* closed */ } }); done(o); }, tm = setTimeout(end, 9000);
    const go = i => { const w = new WebSocket(url, { headers: { Origin: 'https://' + host } }); W.push(w); w.on('open', () => w.send('{"t":"find","m":"test","n":1}')); w.on('error', e => { o.error = String(e.message).slice(0, 120); end(); }); w.on('message', d => { const m = JSON.parse(d); if (m.t !== 'room') return; if (!i) { o.first = m.h ? 'host' : 'guest'; o.c = m.c; go(1); } else { o.second = m.h ? 'host' : 'guest'; o.met = m.c === o.c && !m.h; delete o.c; end(); } }); }; go(0); });
}
/* the self tests answer only to our own admin service: a code that both sides work out from the database key, new every day */
const stKey = () => require('crypto').createHash('sha256').update('st|' + (process.env.KV_REST_API_TOKEN || 'dev') + '|' + new Date().toISOString().slice(0, 10)).digest('hex'), stOk = q => !process.env.VERCEL || q.headers['x-dw-test'] === stKey();
const server = http.createServer(async (q, s) => { if (/[?&]selftest=2/.test(q.url) && stOk(q)) { const r = await matchtest(); s.setHeader('Content-Type', 'application/json'); s.setHeader('Cache-Control', 'no-store'); return s.end(JSON.stringify(r)); } if (/[?&]selftest=1/.test(q.url) && stOk(q)) { const r = await selftest(); s.setHeader('Content-Type', 'application/json'); s.setHeader('Cache-Control', 'no-store'); return s.end(JSON.stringify(r)); } let n = 0; for (const r of rooms.values()) n += r.c.size; s.setHeader('Content-Type', 'application/json'); s.setHeader('Cache-Control', 'no-store'); s.end(JSON.stringify({ ok: true, teams: rooms.size, players: n, relay: !!RURL, v: 2 })); });
const okOrigin = o => { if (!o) return !process.env.VERCEL; try { const h = new URL(o).hostname; return h === 'duskwaygames.com' || h === 'www.duskwaygames.com' || h === 'duskway.vercel.app' || h === process.env.VERCEL_URL || h === process.env.VERCEL_PROJECT_PRODUCTION_URL || (!process.env.VERCEL && /^(localhost|127\.0\.0\.1)$/.test(h)); } catch { return false; } };
const wss = new WebSocketServer({ server, maxPayload: 24000 });
wss.on('connection', (ws, req) => {
  if (!okOrigin(req.headers.origin) || wss.clients.size > 300) return ws.close(1008, 'refused');
  const c = { ws, p: '', code: '', r: null, tok: 90, last: Date.now(), seen: Date.now() };
  ws.on('message', async d => {
    const now = Date.now(); c.tok = Math.min(120, c.tok + (now - c.last) * .07); c.last = c.seen = now; if (--c.tok < 0) { if (c.tok < -200) ws.close(1008, 'rate'); return; }
    let m; try { m = JSON.parse(d); } catch { return; } if (!m || typeof m !== 'object') return;
    if (m.t === 'ping') return send(ws, '{"t":"pong"}');
    if (m.t === 'find') { if (c.r || c.busy || !Object.hasOwn(MODES, m.m)) return; c.busy = true; c.tok -= 8; const n = Math.max(1, Math.min(MODES[m.m], m.n | 0)), r = await find(m.m, n, typeof m.x === 'string' ? m.x.slice(0, 16) : ''); c.busy = false; c.made = r[1] ? r[0] : ''; c.mode = m.m; return send(ws, JSON.stringify({ t: 'room', c: r[0], h: r[1] })); }
    if (m.t === 'join') { if (c.r || typeof m.c !== 'string' || !CODE.test(m.c) || typeof m.p !== 'string' || !/^[a-z0-9]{8,16}$/.test(m.p)) return; let r = rooms.get(m.c); if (!r) rooms.set(m.c, r = { c: new Set(), far: new Set() }); if (r.c.size >= (m.c[0] === 'm' ? 24 : 8)) return send(ws, '{"t":"no"}'); for (const o of [...r.c]) if (o.p === m.p) { o.r = null; r.c.delete(o); o.ws.close(1000, 'again'); } c.p = m.p; c.code = m.c; c.r = r; r.c.add(c); await relayUp(); return send(ws, '{"t":"ok"}'); }
    if (!c.r) return;
    if (m.t === 'shut') { if (c.made && c.made === m.c && c.code === m.c && Object.hasOwn(MODES, m.m)) { shut(c.mode, c.made); c.made = ''; } return; }
    if (m.t === 'm') { const o = { t: 'm', f: c.p, d: m.d }; if (typeof m.to === 'string') o.to = m.to.slice(0, 16); local(c.code, o, c); /* plain talk always reaches the other copy; game packets only while someone is known to be there */ if (!m.g || (c.r.far.size && !over)) far(c.code, o); }
  });
  ws.on('close', () => leave(c)); ws.on('error', () => leave(c));
});
setInterval(() => { const now = Date.now(); for (const r of rooms.values()) for (const c of r.c) if (now - c.seen > 60000) c.ws.close(1000, 'idle'); }, 15000).unref();
module.exports = server;
if (require.main === module && !process.env.VERCEL) server.listen(+process.env.PORT || 8795, () => console.log('ruin on ' + (process.env.PORT || 8795)));
