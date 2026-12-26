// Data for the private admin panel. Without the right key this address answers exactly like a page that does not exist.
// The key is made inside the panel (256 random bits) and stays there, locked by the PIN. This server knows only its SHA-256 (api/_admin.json).
const { redis, sha, who, body, ready, crypto } = require('./_store'); const SLUGS = require('./_slugs.json'); const { h: HASH } = require('./_admin.json');
const ORIGIN = process.env.VERCEL ? 'https://duskway-admin.vercel.app' : '*', DAY = 864e5;
const good = k => /^[a-f0-9]{64}$/.test(k) && [].concat(HASH || []).some(h => /^[a-f0-9]{64}$/.test(h) && crypto.timingSafeEqual(Buffer.from(sha(k), 'hex'), Buffer.from(h, 'hex')));
const SITE = 'https://duskwaygames.com', stKey = () => sha('st|' + (process.env.KV_REST_API_TOKEN || 'dev') + '|' + new Date().toISOString().slice(0, 10));
// one sign of life from every part of the site
async function health() {
  const ask = async (n, u, ok, h) => { const t = Date.now(), o = { n, ok: false, t: '', ms: 0 }; try { const r = await fetch(u, { headers: h || {}, signal: AbortSignal.timeout(12000), redirect: 'follow' }), b = await r.text(), x = ok(b, r.status); o.ok = x === true || (x && x[0] === true); o.t = Array.isArray(x) ? x[1] : (o.ok ? 'Working' : 'Answered with ' + r.status); } catch (e) { o.t = e.name === 'TimeoutError' ? 'No answer in 12 seconds' : 'Not reachable'; } o.ms = Date.now() - t; return o; };
  const st = { 'x-dw-test': stKey() }, js = (b, f) => { try { return f(JSON.parse(b)); } catch (e) { return [false, 'Unreadable answer']; } };
  const db = (async () => { const t = Date.now(); try { const [n] = await redis([['DBSIZE']]); return { n: 'Database', ok: true, t: n + ' entries', ms: Date.now() - t }; } catch (e) { return { n: 'Database', ok: false, t: 'Not reachable', ms: Date.now() - t }; } })();
  return Promise.all([
    ask('Website', SITE + '/?noads=1', (b, s) => s === 200 && b.includes('</html>')), db,
    ask('Likes', SITE + '/api/votes/?slug=mivoxera', (b, s) => js(b, j => [s === 200 && typeof j.mivoxera === 'number', s === 200 ? 'Counting' : 'Answered with ' + s])),
    ask('Contact form', SITE + '/api/contact/', (b, s) => [s === 405, s === 405 ? 'Ready for messages' : 'Answered with ' + s]),
    ask('MIVOXERA online play', SITE + '/api/mvx/?selftest=1', b => js(b, j => [!!(j.sawJoin && j.sawMove), j.sawMove ? 'Two test players met and saw each other move' : 'The test players did not meet. ' + (j.error || '')]), st),
    ask('MIVOXERA accounts', SITE + '/api/mvxa/', (b, s) => [s < 500, s < 500 ? 'Answering' : 'Answered with ' + s]),
    ask('RUINWATCH teams', SITE + '/api/ruin/?selftest=1', b => js(b, j => [!!(j.hostHeard && j.guestHeard), j.guestHeard ? 'Two test friends met with one code' : 'The test friends did not meet. ' + (j.error || '')]), st),
    ask('ads.txt', SITE + '/ads.txt', (b, s) => { const n = b.split('\n').filter(l => /,.*,/.test(l) && l[0] !== '#').length; return [s === 200 && n > 0, n + ' sellers listed']; }),
    ask('Sitemap for Google', SITE + '/sitemap.xml', (b, s) => { const n = (b.match(/<loc>/g) || []).length; return [s === 200 && n > 20, n + ' pages']; }),
    ask('Playgama ad script', 'https://playgama.com/ads/v0.3.js', (b, s) => [s === 200, s === 200 ? 'Reachable' : 'Answered with ' + s])]);
}
const scan = async pat => { let c = '0', out = [], n = 0; do { const [r] = await redis([['SCAN', c, 'MATCH', pat, 'COUNT', 500]]); c = String(r[0]); out = out.concat(r[1]); } while (c !== '0' && ++n < 20); return [...new Set(out)]; };
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store'); res.setHeader('X-Robots-Tag', 'noindex'); res.setHeader('Vary', 'Origin');
  const gone = () => res.status(404).send('Not found');
  if (req.headers.origin === ORIGIN || ORIGIN === '*') { res.setHeader('Access-Control-Allow-Origin', ORIGIN); res.setHeader('Access-Control-Allow-Headers', 'authorization, content-type'); res.setHeader('Access-Control-Allow-Methods', 'POST'); res.setHeader('Access-Control-Max-Age', '600'); if (req.method === 'OPTIONS') return res.status(204).end(); }
  if (req.method !== 'POST') return gone();
  const key = String(req.headers.authorization || '').replace(/^Bearer /, '');
  try {
    if (!good(key)) { if (ready() && key) { const k = 'dw:rl:a:' + who(req); await redis([['INCR', k], ['EXPIRE', k, 86400]]); } return gone(); }
    if (!ready()) return res.status(503).json({ error: 'store' });
    const b = body(req);
    if (b.do === 'delete' && /^[a-z0-9]{10,24}$/.test(b.id || '')) { const [n] = await redis([['HDEL', 'dw:msg', b.id]]); return res.status(200).json({ ok: true, n }); }
    if (b.do === 'read' && /^[a-z0-9]{10,24}$/.test(b.id || '')) { const [j] = await redis([['HGET', 'dw:msg', b.id]]); if (j) { const m = JSON.parse(j); m.r = b.on === false ? 0 : 1; await redis([['HSET', 'dw:msg', b.id, JSON.stringify(m)]]); } return res.status(200).json({ ok: true }); }
    if (b.do === 'unmute' && /^MVX[0-9]{3}[A-Z][0-9]{3}[A-Z]$/.test(b.id || '')) { await redis([['DEL', 'mvx:mute:' + b.id], ['DEL', 'mvx:rep:' + b.id]]); return res.status(200).json({ ok: true }); }
    if (b.do === 'health') return res.status(200).json(await health());
    if (b.do !== 'all') return res.status(400).json({ error: 'do' });
    const [raw, size, ...lk] = await redis([['HGETALL', 'dw:msg'], ['DBSIZE'], ...SLUGS.flatMap(s => [['SCARD', 'likes:' + s], ['SCARD', 'dislikes:' + s]])]);
    const msgs = []; for (let i = 0; i < (raw || []).length; i += 2) { try { msgs.push({ id: raw[i], ...JSON.parse(raw[i + 1]) }); } catch (e) { /* skip */ } } const old = msgs.filter(m => m.at < Date.now() - 90 * DAY).map(m => m.id); if (old.length) await redis([['HDEL', 'dw:msg', ...old]]);
    const likes = {}; SLUGS.forEach((s, i) => { likes[s] = [lk[i * 2] || 0, lk[i * 2 + 1] || 0]; });
    const acc = await scan('mvx:a:*'), rep = (await scan('mvx:rep:*')).slice(0, 60), mut = (await scan('mvx:mute:*')).slice(0, 60);
    const cnt = rep.length ? await redis(rep.map(k => ['SCARD', k])) : [], until = mut.length ? await redis(mut.map(k => ['GET', k])) : [];
    return res.status(200).json({ at: Date.now(), msgs: msgs.filter(m => !old.includes(m.id)).sort((x, y) => y.at - x.at), likes, db: size, accounts: acc.length, reports: rep.map((k, i) => ({ id: k.slice(8), n: cnt[i] })), muted: mut.map((k, i) => ({ id: k.slice(9), until: +until[i] || 0 })) });
  } catch (e) { return res.status(500).json({ error: 'server' }); }
};
