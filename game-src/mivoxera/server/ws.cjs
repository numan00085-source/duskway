/* MIVOXERA realtime server. Bundled to /api/mvx.js and served by Vercel Functions (Fluid compute WebSockets).
   Holds rooms in memory of one function instance. No chat, no message text, no personal data: only display name, avatar numbers, position and emote. */
const http = require('http'); const { WebSocketServer, WebSocket } = require('ws');
const ROOMS = { hub: 24, 'obby-easy': 16, 'obby-medium': 16, 'obby-hard': 16, city: 24, test: 4 };
const VMAX = { hub: 20, 'obby-easy': 20, 'obby-medium': 20, 'obby-hard': 20, city: 45, test: 20 };
const MINRUN = { 'obby-easy': 20000, 'obby-medium': 35000, 'obby-hard': 50000 };
const LIMS = [8, 7, 10, 5, 7, 12, 4, 12, 3, 12, 2, 12, 12, 3]; // avatar field ranges
const BAD = /(f+u+c+k|s+h+i+t|b+i+t+c+h|n+i+g+g|c+u+n+t|f+a+g|r+a+p+e|p+o+r+n|s+e+x|d+i+c+k|p+u+s+s+y|w+h+o+r+e|n+a+z+i|h+i+t+l+e+r|k+k+k)/i;
const rooms = new Map(); let nid = 1;
const cleanName = (n, id) => { n = String(n || '').replace(/[^A-Za-z0-9_ ]/g, '').replace(/\s+/g, ' ').trim().slice(0, 18); const leet = n.replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's').replace(/[_ ]/g, ''); return n.length < 2 || BAD.test(leet) || /\d{6,}/.test(n) ? 'Explorer ' + (100 + id % 900) : n; };
const cleanAv = a => Array.isArray(a) && a.length === LIMS.length && a.every((v, i) => Number.isInteger(v) && v >= 0 && v < LIMS[i]) ? a : null;
const num = (v, m) => typeof v === 'number' && isFinite(v) && Math.abs(v) < m;
const send = (ws, o) => { if (ws.readyState === 1 && ws.bufferedAmount < 65536) ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const cast = (r, o, not) => { const s = JSON.stringify(o); for (const c of r.c.values()) if (c !== not) send(c.ws, s); };
const counts = () => { const o = {}; for (const [k, r] of rooms) if (r.type !== 'test') o[r.type] = (o[r.type] || 0) + r.c.size; return o; };
const pub = c => ({ id: c.id, n: c.name, av: c.av, s: c.s });
function leave(c) { const r = c.room; if (!r) return; r.c.delete(c.id); c.room = null; cast(r, { t: 'out', id: c.id }); if (!r.c.size) { clearInterval(r.iv); rooms.delete(r.key); } }
function join(c, type) {
  leave(c); let r, i = 0; for (;;) { const k = type + '#' + i++; r = rooms.get(k); if (!r) { r = { key: k, type, c: new Map(), race: 0, iv: setInterval(() => tick(r), 100) }; rooms.set(k, r); } if (r.c.size < ROOMS[type]) break; }
  c.s = null; c.run = 0; c.room = r; send(c.ws, { t: 'hi', id: c.id, now: Date.now(), room: type, inst: i, list: [...r.c.values()].map(pub), n: counts() }); r.c.set(c.id, c); cast(r, { t: 'in', ...pub(c) }, c);
}
function tick(r) { const w = []; for (const c of r.c.values()) if (c.dirty && c.s) { c.dirty = false; w.push([c.id, ...c.s]); } if (!w.length) return; const s = JSON.stringify({ t: 'w', w }); for (const c of r.c.values()) if (!(w.length === 1 && w[0][0] === c.id)) send(c.ws, s); }
/* /api/mvx/?selftest=1 : the server connects to its own public address as two test players in a separate room type and reports what they saw. Runs at most once a minute. */
let test = { at: 0, p: null };
function selftest() {
  if (test.p && Date.now() - test.at < 60000) return test.p; test.at = Date.now(); const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'localhost:' + (process.env.PORT || 8790), url = (process.env.VERCEL ? 'wss://' : 'ws://') + host + '/api/mvx/', o = { connected: 0, sawJoin: false, sawMove: false, sameInstance: null, ms: 0, error: '' }, t0 = Date.now(), av = LIMS.map(() => 0);
  return test.p = new Promise(done => { const ws = [], end = () => { clearTimeout(tm); o.ms = Date.now() - t0; ws.forEach(w => { try { w.terminate(); } catch { /* closed */ } }); done(o); }, tm = setTimeout(end, 8000); const open = i => { const w = new WebSocket(url, { headers: { Origin: 'https://' + host } }); ws.push(w); w.on('open', () => { o.connected++; w.send(JSON.stringify({ t: 'join', room: 'test', n: 'Test ' + i, av })); }); w.on('error', e => { o.error = String(e.message).slice(0, 120); if (i === 0) end(); }); w.on('message', d => { const m = JSON.parse(d); if (m.t === 'hi' && i === 0) open(1); if (m.t === 'hi' && i === 1) { o.sameInstance = m.list.length > 0; w.send(JSON.stringify({ t: 's', s: [1, 0, 1, 0, 1, 0, 0] })); } if (m.t === 'in' && i === 0) o.sawJoin = true; if (m.t === 'w' && i === 0) { o.sawMove = true; end(); } }); }; open(0); });
}
const server = http.createServer(async (req, res) => { if (/[?&]selftest=1/.test(req.url)) { const r = await selftest(); res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); return res.end(JSON.stringify(r)); } const now = counts(); res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify({ ok: true, n: now, v: 1 })); });
const okOrigin = o => { if (!o) return !process.env.VERCEL; try { const h = new URL(o).hostname; return h === 'duskway.vercel.app' || h === process.env.VERCEL_URL || h === process.env.VERCEL_PROJECT_PRODUCTION_URL || /^duskway[a-z0-9-]*\.vercel\.app$/.test(h) || (!process.env.VERCEL && /^(localhost|127\.0\.0\.1)$/.test(h)); } catch { return false; } };
const wss = new WebSocketServer({ server, maxPayload: 2048 });
wss.on('connection', (ws, req) => {
  if (!okOrigin(req.headers.origin) || wss.clients.size > 200) return ws.close(1008, 'refused');
  const c = { ws, id: nid++, name: '', av: null, s: null, at: 0, room: null, dirty: false, tok: 40, last: Date.now(), seen: Date.now(), tp: 0, run: 0 };
  ws.on('message', d => {
    const now = Date.now(); c.tok = Math.min(40, c.tok + (now - c.last) * 0.025); c.last = now; if (--c.tok < 0) { if (c.tok < -80) ws.close(1008, 'rate'); return; }
    let m; try { m = JSON.parse(d); } catch { return; } if (!m || typeof m !== 'object') return; c.seen = now;
    if (m.t === 'join') { if (!Object.prototype.hasOwnProperty.call(ROOMS, m.room)) return; const av = cleanAv(m.av); if (!av) return; c.av = av; c.name = cleanName(m.n, c.id); return join(c, m.room); }
    if (m.t === 'ping') return send(ws, { t: 'pong', n: counts() });
    const r = c.room; if (!r) return;
    if (m.t === 's') { // [x,y,z,face,anim,vehicle,teleport]
      const s = m.s; if (!Array.isArray(s) || s.length !== 7 || !num(s[0], 2000) || !num(s[1], 500) || !num(s[2], 2000) || !num(s[3], 1000) || !Number.isInteger(s[4]) || s[4] < 0 || s[4] > 10 || !Number.isInteger(s[5]) || s[5] < 0 || s[5] > 12) return;
      if (c.s) { const dt = Math.min(2, (now - c.at) / 1000), dist = Math.hypot(s[0] - c.s[0], s[2] - c.s[2]); if (dist > VMAX[r.type] * dt + 3) { if (s[6] === 1 && now - c.tp > 400) { c.tp = now; } else return send(ws, { t: 'fix', s: c.s }); } }
      c.s = [+s[0].toFixed(2), +s[1].toFixed(2), +s[2].toFixed(2), +s[3].toFixed(2), s[4], s[5]]; c.at = now; c.dirty = true;
    } else if (m.t === 'av') { const av = cleanAv(m.av); if (av) { c.av = av; cast(r, { t: 'av', id: c.id, av }, c); } }
    else if (m.t === 'race' && MINRUN[r.type]) { if (now - r.race < 25000) return; r.race = now; for (const x of r.c.values()) x.run = now + 5000; cast(r, { t: 'race', at: now + 5000, by: c.name }); }
    else if (m.t === 'go' && MINRUN[r.type]) { if (c.run < now) c.run = now; }
    else if (m.t === 'fin' && MINRUN[r.type] && c.run) { const ms = now - c.run; c.run = 0; if (ms >= MINRUN[r.type]) cast(r, { t: 'fin', id: c.id, n: c.name, ms }); }
  });
  ws.on('close', () => leave(c)); ws.on('error', () => leave(c));
});
setInterval(() => { const now = Date.now(); for (const r of rooms.values()) for (const c of r.c.values()) if (now - c.seen > 45000) c.ws.close(1000, 'idle'); }, 10000).unref();
module.exports = server;
if (require.main === module && !process.env.VERCEL) server.listen(+process.env.PORT || 8790, () => console.log('mvx on ' + (process.env.PORT || 8790)));
