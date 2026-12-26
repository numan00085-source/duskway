// Messages from /contact/. They go only into the private admin panel. Limits: 5 a day per visitor, 300 kept, deleted after 90 days.
const { redis, who, body, ready, crypto } = require('./_store');
const TOPICS = ['bug', 'idea', 'player', 'ad', 'privacy', 'copyright', 'other'], KEY = 'dw:msg', DAY = 864e5;
const clean = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, ' ').trim().slice(0, n);
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const o = req.headers.origin; if (o) { let h = ''; try { h = new URL(o).hostname; } catch (e) { /* refused below */ } if (!(h === 'duskwaygames.com' || h === 'www.duskwaygames.com' || /^duskway-[a-z0-9-]+-numan-ahmed-s-projects\.vercel\.app$/.test(h) || (!process.env.VERCEL && h === 'localhost'))) return res.status(403).json({ error: 'origin' }); }
  if (!ready()) return res.status(503).json({ error: 'store' });
  try {
    const b = body(req), m = clean(b.message, 2000), mail = clean(b.email, 120); if (b.website) return res.status(200).json({ ok: true }); // a robot filled the hidden field
    if (!TOPICS.includes(b.topic) || m.length < 10 || (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail))) return res.status(400).json({ error: 'check' });
    const k = 'dw:rl:c:' + who(req), g = 'dw:rl:all:' + new Date().toISOString().slice(0, 10), [n, , a, , len] = await redis([['INCR', k], ['EXPIRE', k, 86400], ['INCR', g], ['EXPIRE', g, 172800], ['HLEN', KEY]]);
    if (n > 5 || a > 200) return res.status(429).json({ error: 'limit' });
    const at = Date.now(), id = at.toString(36) + crypto.randomBytes(4).toString('hex');
    await redis([['HSET', KEY, id, JSON.stringify({ at, t: b.topic, m, e: mail, g: clean(b.about, 80) })]]);
    if (len > 240) { const l = await redis([['HGETALL', KEY]]), ids = l[0].filter((x, i) => i % 2 === 0).map(i => [i, JSON.parse(l[0][l[0].indexOf(i) + 1]).at]).sort((x, y) => x[1] - y[1]), old = ids.filter((x, i) => x[1] < at - 90 * DAY || i < ids.length - 300).map(x => x[0]); if (old.length) await redis([['HDEL', KEY, ...old]]); }
    return res.status(200).json({ ok: true });
  } catch (e) { return res.status(500).json({ error: 'server' }); }
};
