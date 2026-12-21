// Real like counter. One like per browser (random id in localStorage), no login.
// Storage: Upstash Redis REST (env KV_REST_API_URL/_TOKEN or UPSTASH_REDIS_REST_URL/_TOKEN).
const SLUGS = require('./_slugs.json');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOK = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
async function redis(cmds) {
  const r = await fetch(URL_ + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + TOK, 'Content-Type': 'application/json' }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error('redis ' + r.status);
  return (await r.json()).map(x => x.result);
}
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !TOK) return res.status(503).json({ error: 'counter not configured' });
  try {
    if (req.method === 'GET') {
      const slugs = String(req.query.slug || '').split(',').filter(s => SLUGS.includes(s)).slice(0, 40);
      const out = await redis(slugs.map(s => ['SCARD', 'likes:' + s]));
      const o = {}; slugs.forEach((s, i) => o[s] = out[i] || 0);
      return res.status(200).json(o);
    }
    if (req.method === 'POST') {
      const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      const { slug, uid } = b, v = Number(b.v);
      if (!SLUGS.includes(slug) || !/^[a-z0-9]{12,40}$/.test(uid || '') || ![1, 0, -1].includes(v)) return res.status(400).json({ error: 'bad request' });
      const L = 'likes:' + slug, D = 'dislikes:' + slug;
      const cmds = v === 1 ? [['SADD', L, uid], ['SREM', D, uid]] : v === -1 ? [['SREM', L, uid], ['SADD', D, uid]] : [['SREM', L, uid], ['SREM', D, uid]];
      cmds.push(['SCARD', L]);
      const out = await redis(cmds);
      return res.status(200).json({ [slug]: out[out.length - 1] || 0 });
    }
    return res.status(405).json({ error: 'method' });
  } catch (e) { return res.status(500).json({ error: 'server' }); }
};
