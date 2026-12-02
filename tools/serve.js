#!/usr/bin/env node
/* Petit serveur local sans dépendance : node tools/serve.js [port]  →  http://localhost:8765/ */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), port = +process.argv[2] || 8765;
const TYPES = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.md':'text/markdown; charset=utf-8',
  '.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.xml':'application/xml','.zip':'application/zip'};
http.createServer((req, res) => {
  // essais : PUT /_local/… enregistre un fichier dans _local/ (ignoré par git), par ex. un paquet SCORM à tester
  if (req.method === 'PUT' && req.url.startsWith('/_local/')) {
    const f = path.join(root, decodeURIComponent(req.url.split('?')[0]));
    if (!f.startsWith(path.join(root, '_local'))) { res.writeHead(403); return res.end(); }
    fs.mkdirSync(path.dirname(f), { recursive: true }); const out = fs.createWriteStream(f); req.pipe(out);
    return out.on('finish', () => { res.writeHead(201); res.end('ok'); });
  }
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p); if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end('404'); }
    res.writeHead(200, {'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*'}); res.end(d); });
}).listen(port, () => console.log(`Accounting Lab : http://localhost:${port}/`));
