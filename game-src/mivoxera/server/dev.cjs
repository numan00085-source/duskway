/* local test server: accounts (in memory) on 8791, realtime on 8790 */
process.env.MVX_MEM = '1'; process.env.MVX_GID ||= 'test-client'; process.env.MVX_JWKS ||= 'http://localhost:8792/'; const http = require('http'), a = require('/tmp/mvxa.cjs'), ws = require('/tmp/mvx.cjs'), cors = f => (q, r) => { r.setHeader('Access-Control-Allow-Origin', '*'); r.setHeader('Access-Control-Allow-Headers', '*'); if (q.method === 'OPTIONS') return r.end(); return f(q, r); };
http.createServer(cors(a.default || a)).listen(8791); ws.listen(8790); console.log('dev up');
