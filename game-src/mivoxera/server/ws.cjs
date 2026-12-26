/* MIVOXERA realtime server. Bundled to /api/mvx.js and served by Vercel Functions (Fluid compute WebSockets).
   Holds rooms in memory of one function instance. It passes on display name, avatar numbers, position, emotes and typed chat between players of 13 or older.
   Every chat line goes through the word filter first. Chat text is never stored. */
const http = require('http'); const { WebSocketServer, WebSocket } = require('ws'); const { open, db, ready } = require('./db.ts'); const { clean, isBad } = require('./filter.ts');
const ROOMS = { mart: 8, hub: 24, petopia: 20, 'obby-easy': 16, 'obby-medium': 16, 'obby-hard': 16, city: 24, kick: 10, blast: 12, race: 10, frost: 16, coral: 16, pines: 16, neon: 16, canyon: 16, lava: 16, hoops: 12, tiles: 16, moon: 16, savanna: 16, temple: 16, dunes: 16, ember: 16, fjord: 16, blossom: 16, windmill: 16, castle: 16, harvest: 16, harbor: 16, mushroom: 16, autumn: 16, crystal: 16, park: 20, cloud: 16, test: 4 };
const VMAX = { mart: 14, hub: 24, petopia: 24, 'obby-easy': 20, 'obby-medium': 20, 'obby-hard': 20, city: 45, kick: 22, blast: 24, race: 62, frost: 50, coral: 40, pines: 26, neon: 40, canyon: 55, lava: 24, hoops: 22, tiles: 22, moon: 30, test: 20, savanna: 34, dunes: 38, temple: 18, ember: 18, fjord: 22, blossom: 18, windmill: 22, castle: 18, harvest: 20, harbor: 34, mushroom: 20, autumn: 18, crystal: 26, park: 40, cloud: 22 };
const MINRUN = { 'obby-easy': 20000, 'obby-medium': 35000, 'obby-hard': 50000 };
const LIMS = [8, 15, 10, 11, 19, 16, 7, 16, 18, 16, 12, 16, 16, 3, 8, 12, 6, 5, 6, 9]; // avatar field ranges, same order as AV_KEYS
const SAYS = 16; // quick phrases are numbers, never free text
const BAD = /(f+u+c+k|s+h+i+t|b+i+t+c+h|n+i+g+g|c+u+n+t|f+a+g|r+a+p+e|p+o+r+n|s+e+x|d+i+c+k|p+u+s+s+y|w+h+o+r+e|n+a+z+i|h+i+t+l+e+r|k+k+k)/i;
const rooms = new Map(), BASE = Math.floor(Math.random() * 2 ** 30) * 65536; let nid = 1;
const cleanName = (n, id) => { n = String(n || '').replace(/[^A-Za-z0-9_ ]/g, '').replace(/\s+/g, ' ').trim().slice(0, 18); const leet = n.replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's').replace(/[_ ]/g, ''); return n.length < 2 || BAD.test(leet) || isBad(n) || /\d{6,}/.test(n) ? 'Explorer ' + (100 + id % 899) : n; };
const cleanAv = a => { if (Array.isArray(a) && a.length === 14) a = a.concat([0, 0, 0, 0, 0, 0]); return cleanAv2(a); };
const cleanAv2 = a => Array.isArray(a) && a.length === LIMS.length && a.every((v, i) => Number.isInteger(v) && v >= 0 && v < LIMS[i]) ? a : null;
const num = (v, m) => typeof v === 'number' && isFinite(v) && Math.abs(v) < m;
const send = (ws, o) => { if (ws.readyState === 1 && ws.bufferedAmount < 65536) ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const cast = (r, o, not) => { const s = JSON.stringify(o); for (const c of r.c.values()) if (c !== not) send(c.ws, s); };
const counts = () => { const o = {}; for (const [k, r] of rooms) if (r.type !== 'test') o[r.type] = (o[r.type] || 0) + r.c.size; for (const q of far.values()) { const t = q.key.split('#')[0]; if (t !== 'test') o[t] = (o[t] || 0) + 1; } return o; };
const pub = c => ({ id: c.id, n: c.name, av: c.av, s: c.s, u: c.uid || '', vc: c.vc || 0 });
const hostOf = r => { let m = Infinity; for (const c of r.c.values()) if (c.id < m) m = c.id; for (const q of farIn(r.key)) if (q.id < m) m = q.id; return m; };
const nums = (a, n) => Array.isArray(a) && a.length <= n && a.every(v => typeof v === 'number' && isFinite(v) && Math.abs(v) < 1e7);
/* ---- relay between function instances (Vercel can place two players on different ones) over the Redis that the like counter already uses ----
   Movement is sent at most 4 times a second and only while someone on another instance shares the room. A monthly budget keeps the free tier safe. */
const RURL = process.env.REDIS_URL || process.env.KV_URL || '', ME = BASE.toString(36), far = new Map(), seen = new Map(); let pubC = null, subC = null, up = false, used = 0, spent = 0, over = false, idleT = 0; const BUDGET = 180000, MKEY = () => 'mvx:use:' + new Date().toISOString().slice(0, 7);
const farIn = k => [...far.values()].filter(q => q.key === k);
function say(o, must = true) { if (!up || over && !must) return; o.i = ME; pubC.publish('mvx1', JSON.stringify(o)).catch(() => {}); if (++used % 200 === 0) pubC.incrby(MKEY(), 400).then(v => { spent = +v; over = spent > BUDGET; }).catch(() => {}); }
const roster = () => { const l = []; for (const r of rooms.values()) for (const c of r.c.values()) l.push({ key: r.key, ...pub(c) }); return l; };
const here = k => rooms.get(k);
function farAdd(i, o) { if (!o || typeof o.key !== 'string' || !ROOMS[o.key.split('#')[0]]) return; const old = far.get(o.id), q = { id: o.id, name: o.n, av: o.av, s: o.s, key: o.key, uid: o.u, vc: o.vc, i }; far.set(o.id, q); if (!old) { const r = here(o.key); if (r) cast(r, { t: 'in', ...pub(q) }); } }
function farDel(id) { const q = far.get(id); if (!q) return; far.delete(id); const r = here(q.key); if (r) cast(r, { t: 'out', id }); }
function hear(txt) {
  let o; try { o = JSON.parse(txt); } catch { return; } if (o.i === ME) return; const fresh = !seen.has(o.i); seen.set(o.i, Date.now());
  if (o.k === 'hello') { if (rooms.size) say({ k: 'ros', l: roster() }); } else if (o.k === 'ros') { const ids = new Set(o.l.map(x => x.id)); for (const q of [...far.values()]) if (q.i === o.i && !ids.has(q.id)) farDel(q.id); o.l.forEach(x => farAdd(o.i, x)); }
  else if (o.k === 'in') farAdd(o.i, o); else if (o.k === 'out') farDel(o.id); else if (o.k === 'av') { const q = far.get(o.id); if (q) { q.av = o.av; const r = here(q.key); if (r) cast(r, { t: 'av', id: o.id, av: o.av }); } }
  else if (o.k === 'say') { const r = here(o.key); if (r) cast(r, { t: 'say', id: o.id, i: o.n }); }
  else if (o.k === 'chat') { const r = here(o.key); if (r) talk(r, { t: 'chat', id: o.id, n: o.n, x: o.x, u: o.u }, null); } else if (o.k === 'fq') { const r = here(o.key), c = r && r.c.get(o.to); if (c) send(c.ws, { t: 'fq', id: o.id }); }
  else if (o.k === 'mv') for (const [key, l] of o.m) { const r = here(key); for (const w of l) { const q = far.get(w[0]); if (q) q.s = w.slice(1); } if (r) cast(r, { t: 'w', w: l }); }
  else if (o.k === 'race') { const r = here(o.key); if (r) { r.race = Date.now(); for (const x of r.c.values()) x.run = o.at; cast(r, { t: 'race', at: o.at, by: o.by }); } } else if (o.k === 'fin') { const r = here(o.key); if (r) cast(r, { t: 'fin', id: o.id, n: o.n, ms: o.ms }); }
  else if (o.k === 'g') { const r = here(o.key); if (r) cast(r, { t: 'g', d: o.d, id: o.id }); } else if (o.k === 'act') { const r = here(o.key); if (r) { const m = { t: 'act', id: o.id, k: o.n, d: o.d }; if (o.to) { const c = r.c.get(o.to); if (c) send(c.ws, m); } else cast(r, m); } }
  else if (o.k === 'vc') { const q = far.get(o.id); if (q) { q.vc = o.v; const r = here(q.key); if (r) cast(r, { t: 'vc', id: o.id, v: o.v }); } } else if (o.k === 'sig') { const r = here(o.key), c = r && r.c.get(o.to); if (c && c.teen && c.vc) send(c.ws, { t: 'sig', id: o.id, d: o.d }); }
  if (fresh && o.k !== 'ros' && o.k !== 'hello' && o.k !== 'bye') say({ k: 'hello' }); if (o.k === 'bye') { seen.delete(o.i); for (const q of [...far.values()]) if (q.i === o.i) farDel(q.id); }
}
/* typed chat reaches only players of 13 or older */
function talk(r, o, not) { const s = JSON.stringify(o); for (const c of r.c.values()) if (c !== not && c.teen) send(c.ws, s); }
async function mutedTill(c) { if (c.mt === undefined) { c.mt = 0; try { if (ready() && c.uid) c.mt = +(await db(['GET', 'mvx:mute:' + c.uid]))[0] || 0; } catch { /* database away */ } } return c.mt; }
async function chat(c, r, m, now) {
  if (!c.teen || !c.uid || typeof m.x !== 'string') return; const raw = m.x.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120); if (!raw) return; const no = w => send(c.ws, { t: 'cno', w });
  c.ct = Math.min(4, (c.ct ?? 4) + (now - (c.cl || now)) / 1800); c.cl = now; if (c.ct < 1) return no('slow'); c.ct--; if (raw.toLowerCase() === c.lastX && now - c.lastT < 20000) return no('same'); c.lastX = raw.toLowerCase(); c.lastT = now;
  const till = await mutedTill(c); if (till > now) return no('mute'); if (c.room !== r) return; let q; try { q = clean(raw); } catch { return; } const x = q.text;
  /* a player who keeps swearing gets a short break */
  if (q.hits) { c.bad = (c.bad || []).filter(t => now - t < 120000); c.bad.push(now); if (c.bad.length >= 6) { c.bad = []; c.mt = now + 300000; no('break'); if (ready()) db(['SET', 'mvx:mute:' + c.uid, c.mt, 'EX', 300]).catch(() => {}); } }
  c.said = now; talk(r, { t: 'chat', id: c.id, n: c.name, x, u: c.uid }, null); say({ k: 'chat', key: r.key, id: c.id, n: c.name, x, u: c.uid });
}
/* three different players reporting the same person within a day switch that person's chat off for a day; only player IDs are kept, never the text */
async function report(c, r, m, now) {
  if (!c.uid || !Number.isInteger(m.to) || now - (c.rpAt || 0) < 8000) return; const near = r.c.get(m.to), q = near || far.get(m.to); if (!q || !q.uid || q.uid === c.uid) return; c.rpAt = now; if (!ready()) return;
  try { const k = 'mvx:rep:' + q.uid, [, , n] = await db(['SADD', k, c.uid], ['EXPIRE', k, 86400], ['SCARD', k]); if (n >= 3) { const t = now + 86400000; await db(['SET', 'mvx:mute:' + q.uid, t, 'EX', 86400], ['DEL', k]); if (near) { near.mt = t; send(near.ws, { t: 'cno', w: 'mute' }); } } } catch { /* database away */ }
}
function relayUp() {
  clearTimeout(idleT); if (!RURL || subC) return; const Redis = require('ioredis'), opt = { maxRetriesPerRequest: 2, connectTimeout: 5000, enableReadyCheck: false }; pubC = new Redis(RURL, opt); subC = new Redis(RURL, opt); pubC.on('error', () => {}); subC.on('error', () => {}); subC.on('message', (_c, t) => hear(t));
  const p = pubC; subC.subscribe('mvx1').then(() => { if (p !== pubC) return; up = true; say({ k: 'hello' }); say({ k: 'ros', l: roster() }); }).catch(() => {}); pubC.get(MKEY()).then(v => { spent = +v || 0; over = spent > BUDGET; }).catch(() => {});
}
function relayDown() { if (!subC) return; say({ k: 'bye' }); up = false; if (used % 200) pubC.incrby(MKEY(), (used % 200) * 2).catch(() => {}); used = 0; const a = pubC, b = subC; pubC = subC = null; far.clear(); seen.clear(); setTimeout(() => { a.quit().catch(() => {}); b.disconnect(); }, 300); }
setInterval(() => { if (!up || over) return; const m = []; for (const r of rooms.values()) { if (!farIn(r.key).length) continue; const l = []; for (const c of r.c.values()) if (c.rd && c.s) { c.rd = false; l.push([c.id, ...c.s]); } if (l.length) m.push([r.key, l]); if (r.gr) { r.gr = false; say({ k: 'g', key: r.key, id: r.gi, d: r.g }, false); } } if (m.length) say({ k: 'mv', m }, false); }, 250).unref();
setInterval(() => { if (!up) return; if (rooms.size) say({ k: 'ros', l: roster() }); const now = Date.now(); for (const [i, t] of seen) if (now - t > 70000) { seen.delete(i); for (const q of [...far.values()]) if (q.i === i) farDel(q.id); } }, 25000).unref();
function leave(c) { const r = c.room; if (!r) return; r.c.delete(c.id); c.room = null; cast(r, { t: 'out', id: c.id }); say({ k: 'out', id: c.id }); if (!r.c.size) { clearInterval(r.iv); rooms.delete(r.key); if (!rooms.size) { clearTimeout(idleT); idleT = setTimeout(relayDown, 4000); } } }
function join(c, type) {
  leave(c); let r, i = 0; for (;;) { const k = type + '#' + i++; r = rooms.get(k); if (!r) { r = { key: k, type, c: new Map(), race: 0, iv: setInterval(() => tick(r), 100) }; rooms.set(k, r); } if (r.c.size + farIn(k).length < ROOMS[type]) break; }
  c.s = null; c.run = 0; c.room = r; send(c.ws, { t: 'hi', id: c.id, now: Date.now(), room: type, inst: i, list: [...r.c.values()].map(pub).concat(farIn(r.key).map(pub)), n: counts() }); r.c.set(c.id, c); cast(r, { t: 'in', ...pub(c) }, c); relayUp(); say({ k: 'in', key: r.key, ...pub(c) });
}
function tick(r) { if (r.gd) { r.gd = false; const s = JSON.stringify({ t: 'g', d: r.g, id: r.gi }); for (const c of r.c.values()) if (c.id !== r.gi) send(c.ws, s); } const w = []; for (const c of r.c.values()) if (c.dirty && c.s) { c.dirty = false; w.push([c.id, ...c.s]); } if (!w.length) return; const s = JSON.stringify({ t: 'w', w }); for (const c of r.c.values()) if (!(w.length === 1 && w[0][0] === c.id)) send(c.ws, s); }
/* /api/mvx/?selftest=1 : the server connects to its own public address as two test players in a separate room type and reports what they saw. Runs at most once a minute. */
let test = { at: 0, p: null };
function selftest() {
  if (test.p && Date.now() - test.at < 60000) return test.p; test.at = Date.now(); const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'localhost:' + (process.env.PORT || 8790), url = (process.env.VERCEL ? 'wss://' : 'ws://') + host + '/api/mvx/', o = { connected: 0, sawJoin: false, sawMove: false, sameInstance: null, relay: !!RURL, ms: 0, error: '' }, t0 = Date.now(), av = LIMS.map(() => 0);
  return test.p = new Promise(done => { const ws = [], end = () => { clearTimeout(tm); o.ms = Date.now() - t0; ws.forEach(w => { try { w.terminate(); } catch { /* closed */ } }); done(o); }, tm = setTimeout(end, 8000); const open = i => { const w = new WebSocket(url, { headers: { Origin: 'https://' + host } }); ws.push(w); w.on('open', () => { o.connected++; w.send(JSON.stringify({ t: 'join', room: 'test', n: 'Test ' + i, av })); }); w.on('error', e => { o.error = String(e.message).slice(0, 120); if (i === 0) end(); }); w.on('message', d => { const m = JSON.parse(d); if (m.t === 'hi' && i === 0) open(1); if (m.t === 'hi' && i === 1) { o.sameInstance = false; o.listed = m.list.length; let k = 0; const iv = setInterval(() => { if (w.readyState !== 1) return clearInterval(iv); w.send(JSON.stringify({ t: 's', s: [1 + (k++ % 9) * 0.1, 0, 1, 0, 1, 0, 0] })); }, 200); } if (m.t === 'in' && i === 0) { o.sawJoin = true; o.joinMs = Date.now() - t0; } if (m.t === 'w' && i === 0) { o.sawMove = true; end(); } }); }; open(0); });
}
/* voice set-up messages pass only between two friends who both switched their microphone on and are both 13 or older */
async function signal(c, r, m) {
  if (!c.uid || !c.teen || !c.vc || typeof m.d !== 'string' || m.d.length > 7000 || !Number.isInteger(m.to)) return; const near = r.c.get(m.to), q = near || far.get(m.to); if (!q || !q.uid || !q.vc) return;
  let f = c.fr.get(q.uid); if (!f || Date.now() - f.at > 60000) { f = { at: Date.now(), ok: false }; try { if (ready()) f.ok = (await db(['HGET', 'mvx:f:' + c.uid, q.uid]))[0] === 'f'; } catch { /* database away */ } c.fr.set(q.uid, f); } if (!f.ok) return;
  if (near) { if (near.teen) send(near.ws, { t: 'sig', id: c.id, d: m.d }); } else say({ k: 'sig', key: r.key, id: c.id, to: m.to, d: m.d });
}
/* the self tests answer only to our own admin service: a code that both sides work out from the database key, new every day */
const stKey = () => require('crypto').createHash('sha256').update('st|' + (process.env.KV_REST_API_TOKEN || 'dev') + '|' + new Date().toISOString().slice(0, 10)).digest('hex'), stOk = q => !process.env.VERCEL || q.headers['x-dw-test'] === stKey();
const server = http.createServer(async (req, res) => { if (/[?&]selftest=1/.test(req.url) && stOk(req)) { const r = await selftest(); res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); return res.end(JSON.stringify(r)); } const now = counts(); res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify({ ok: true, n: now, v: 1 })); });
const okOrigin = o => { if (!o) return !process.env.VERCEL; try { const h = new URL(o).hostname; return h === 'duskwaygames.com' || h === 'www.duskwaygames.com' || h === 'duskway.vercel.app' || h === process.env.VERCEL_URL || h === process.env.VERCEL_PROJECT_PRODUCTION_URL || /^duskway-[a-z0-9-]+-numan-ahmed-s-projects\.vercel\.app$/.test(h) || (!process.env.VERCEL && /^(localhost|127\.0\.0\.1)$/.test(h)); } catch { return false; } };
const wss = new WebSocketServer({ server, maxPayload: 9000 });
wss.on('connection', (ws, req) => {
  if (!okOrigin(req.headers.origin) || wss.clients.size > 200) return ws.close(1008, 'refused');
  const c = { ws, id: BASE + nid++, name: '', av: null, s: null, at: 0, room: null, dirty: false, tok: 40, last: Date.now(), seen: Date.now(), tp: 0, run: 0, uid: '', teen: false, vc: 0, fr: new Map() };
  ws.on('message', d => {
    const now = Date.now(); c.tok = Math.min(70, c.tok + (now - c.last) * 0.042); c.last = now; if (--c.tok < 0) { if (c.tok < -80) ws.close(1008, 'rate'); return; }
    let m; try { m = JSON.parse(d); } catch { return; } if (!m || typeof m !== 'object') return; c.seen = now;
    if (m.t === 'join') { if (!Object.prototype.hasOwnProperty.call(ROOMS, m.room)) return; const av = cleanAv(m.av); if (!av) return; const k = open(m.k); if (!k && process.env.VERCEL && m.room !== 'test') return ws.close(1008, 'login'); c.av = av; c.uid = k ? k.u : ''; c.teen = !!(k && k.t); c.vc = 0; if (c.muid !== c.uid) { c.muid = c.uid; c.mt = undefined; } c.name = k ? k.n : cleanName(m.n, c.id); if (k) for (const r of rooms.values()) for (const o of [...r.c.values()]) if (o !== c && o.uid === k.u) o.ws.close(4001, 'elsewhere'); return join(c, m.room); }
    if (m.t === 'ping') return send(ws, { t: 'pong', n: counts() });
    const r = c.room; if (!r) return;
    if (m.t === 's') { // [x,y,z,face,anim,vehicle,teleport]
      const s = m.s; if (!Array.isArray(s) || (s.length !== 7 && s.length !== 8) || !num(s[0], 2000) || !num(s[1], 500) || !num(s[2], 2000) || !num(s[3], 1000) || !Number.isInteger(s[4]) || s[4] < 0 || s[4] > 26 || !Number.isInteger(s[5]) || s[5] < 0 || s[5] > 40 || (s.length === 8 && (!Number.isInteger(s[7]) || s[7] < 0 || s[7] > 255))) return;
      if (c.s) { const dt = Math.min(2, (now - c.at) / 1000), dist = Math.hypot(s[0] - c.s[0], s[2] - c.s[2]); if (dist > VMAX[r.type] * dt + 3) { if (s[6] === 1 && now - c.tp > 400) { c.tp = now; } else return send(ws, { t: 'fix', s: c.s }); } }
      c.s = [+s[0].toFixed(2), +s[1].toFixed(2), +s[2].toFixed(2), +s[3].toFixed(2), s[4], s[5], s[7] || 0]; c.at = now; c.dirty = c.rd = true;
    } else if (m.t === 'av') { const av = cleanAv(m.av); if (av) { c.av = av; cast(r, { t: 'av', id: c.id, av }, c); say({ k: 'av', id: c.id, av }); } }
    else if (m.t === 'say') { if (!Number.isInteger(m.i) || m.i < 0 || m.i >= SAYS || now - (c.sayAt || 0) < 1200) return; c.sayAt = now; cast(r, { t: 'say', id: c.id, i: m.i }, c); say({ k: 'say', key: r.key, id: c.id, n: m.i }); }
    else if (m.t === 'g') { if (!nums(m.d, 110) || hostOf(r) !== c.id) return; r.g = m.d; r.gi = c.id; r.gd = r.gr = true; }
    else if (m.t === 'act') { if (!Number.isInteger(m.k) || m.k < 0 || m.k > 30 || !nums(m.d, 8)) return; const o = { t: 'act', id: c.id, k: m.k, d: m.d }; if (m.to) { const x = r.c.get(m.to); if (x) return send(x.ws, o); if (far.has(m.to)) say({ k: 'act', key: r.key, id: c.id, to: m.to, n: m.k, d: m.d }); } else { cast(r, o, c); if (farIn(r.key).length) say({ k: 'act', key: r.key, id: c.id, n: m.k, d: m.d }); } }
    else if (m.t === 'vc') { if (!c.teen) return; c.vc = m.v ? 1 : 0; cast(r, { t: 'vc', id: c.id, v: c.vc }, c); say({ k: 'vc', id: c.id, v: c.vc }); }
    else if (m.t === 'sig') void signal(c, r, m);
    else if (m.t === 'chat') void chat(c, r, m, now); else if (m.t === 'rep') void report(c, r, m, now);
    else if (m.t === 'fq') { if (!c.uid || !Number.isInteger(m.to) || now - (c.fqAt || 0) < 1500) return; c.fqAt = now; const x = r.c.get(m.to); if (x) send(x.ws, { t: 'fq', id: c.id }); else if (far.has(m.to)) say({ k: 'fq', key: r.key, id: c.id, to: m.to }); }
    else if (m.t === 'race' && MINRUN[r.type]) { if (now - r.race < 25000) return; r.race = now; for (const x of r.c.values()) x.run = now + 5000; cast(r, { t: 'race', at: now + 5000, by: c.name }); say({ k: 'race', key: r.key, at: now + 5000, by: c.name }); }
    else if (m.t === 'go' && MINRUN[r.type]) { if (c.run < now) c.run = now; }
    else if (m.t === 'fin' && MINRUN[r.type] && c.run) { const ms = now - c.run; c.run = 0; if (ms >= MINRUN[r.type]) { cast(r, { t: 'fin', id: c.id, n: c.name, ms }); say({ k: 'fin', key: r.key, id: c.id, n: c.name, ms }); } }
  });
  ws.on('close', () => leave(c)); ws.on('error', () => leave(c));
});
setInterval(() => { const now = Date.now(); for (const r of rooms.values()) for (const c of r.c.values()) if (now - c.seen > 45000) c.ws.close(1000, 'idle'); }, 10000).unref();
module.exports = server;
if (require.main === module && !process.env.VERCEL) server.listen(+process.env.PORT || 8790, () => console.log('mvx on ' + (process.env.PORT || 8790)));
