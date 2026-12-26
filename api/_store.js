// Shared by contact.js and admin.js: the same free Redis database that the like counter uses, and small helpers.
const crypto = require('crypto');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL, TOK = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const M = global.__dwMem = global.__dwMem || new Map(); // only for tests on our own computer (DW_MEM=1)
function mem(c) { const [op, k, ...a] = c.map(String); const v = M.get(k); switch (op) { case 'INCR': M.set(k, +(v || 0) + 1); return M.get(k); case 'EXPIRE': return 1; case 'HSET': (v || M.set(k, new Map()).get(k)).set(a[0], a[1]); return 1; case 'HLEN': return v ? v.size : 0; case 'HGET': return v ? v.get(a[0]) || null : null; case 'HGETALL': return v ? [...v].flat() : []; case 'HDEL': { let n = 0; a.forEach(x => { if (v && v.delete(x)) n++; }); return n; } case 'SCARD': return v && v.size || 0; case 'SCAN': return ['0', [...M.keys()].filter(x => new RegExp('^' + a[1].replace('*', '.*') + '$').test(x))]; case 'GET': return v || null; case 'MGET': return [k, ...a].map(x => M.get(x) || null); case 'DEL': return +M.delete(k); case 'DBSIZE': return M.size; } return null; }
async function redis(cmds) {
  if (process.env.DW_MEM) return cmds.map(mem);
  const r = await fetch(URL_ + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + TOK, 'Content-Type': 'application/json' }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error('redis ' + r.status); return (await r.json()).map(x => x.result);
}
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
// a scrambled address that changes every day, used only for limits
const who = req => sha((TOK || 'dev') + '|' + new Date().toISOString().slice(0, 10) + '|' + (String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'none')).slice(0, 24);
const body = req => { try { return typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {}); } catch (e) { return {}; } };
module.exports = { redis, sha, who, body, ready: () => !!(process.env.DW_MEM || (URL_ && TOK)), crypto };
