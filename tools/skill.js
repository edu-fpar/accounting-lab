#!/usr/bin/env node
/*
 * Accounting Lab — met à jour la skill skill/accounting-lab-contenus/ et construit son archive .skill.
 * Usage : node tools/skill.js
 *   references/ ← docs/format-contenus/ (README.md devient format-commun.md)
 *   exemples/   ← contenus/
 *   scripts/    ← tools/verifier.js + scripts/app/ (index.html et js/, sans les contenus)
 *   puis skill/accounting-lab-contenus.skill (zip du dossier), sans dépendance.
 */
'use strict';
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const root = path.join(__dirname, '..');
const skill = path.join(root, 'skill', 'accounting-lab-contenus');
const rel = p => path.relative(root, p).replace(/\\/g, '/');

function copyDir(src, dst, filter = () => true) {
  fs.rmSync(dst, { recursive: true, force: true });
  (function walk(s, d) {
    for (const f of fs.readdirSync(s)) {
      const sp = path.join(s, f), dp = path.join(d, f);
      if (fs.statSync(sp).isDirectory()) walk(sp, dp);
      else if (filter(f)) { fs.mkdirSync(d, { recursive: true }); fs.copyFileSync(sp, dp); }
    }
  })(src, dst);
}
const copy = (s, d) => { fs.mkdirSync(path.dirname(d), { recursive: true }); fs.copyFileSync(s, d); };

// références et exemples
copyDir(path.join(root, 'docs', 'format-contenus'), path.join(skill, 'references'), f => f.endsWith('.md'));
fs.renameSync(path.join(skill, 'references', 'README.md'), path.join(skill, 'references', 'format-commun.md'));
copyDir(path.join(root, 'contenus'), path.join(skill, 'exemples'), f => f.endsWith('.md') && !f.startsWith('_'));
// liens des références : vers les exemples de la skill
for (const f of fs.readdirSync(path.join(skill, 'references'))) {
  const p = path.join(skill, 'references', f);
  fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/contenus\//g, 'exemples/').replace(/\(README\.md\)/g, '(format-commun.md)')
    .replace(/node tools\/verifier\.js/g, 'node scripts/verifier.js'));
}
// vérificateur + copie de l'appli
fs.rmSync(path.join(skill, 'scripts'), { recursive: true, force: true });
copy(path.join(__dirname, 'verifier.js'), path.join(skill, 'scripts', 'verifier.js'));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
copy(path.join(root, 'index.html'), path.join(skill, 'scripts', 'app', 'index.html'));
for (const m of html.matchAll(/<script src="([^"]+)"/g)) if (!/packs\.js$/.test(m[1])) copy(path.join(root, m[1]), path.join(skill, 'scripts', 'app', m[1]));

// zip (deflate) du dossier
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d).sort()) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : files.push(p); } })(skill);
const CRC = (() => { const tb = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; tb[n] = c >>> 0; } return tb; })();
const crc32 = b => { let c = 0xFFFFFFFF; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const parts = [], central = []; let offset = 0;
for (const f of files) {
  const name = Buffer.from('accounting-lab-contenus/' + path.relative(skill, f).replace(/\\/g, '/')), raw = fs.readFileSync(f), z = zlib.deflateRawSync(raw), crc = crc32(raw);
  const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(8, 8);
  h.writeUInt32LE(crc, 14); h.writeUInt32LE(z.length, 18); h.writeUInt32LE(raw.length, 22); h.writeUInt16LE(name.length, 26);
  const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8); c.writeUInt16LE(8, 10);
  c.writeUInt32LE(crc, 16); c.writeUInt32LE(z.length, 20); c.writeUInt32LE(raw.length, 24); c.writeUInt16LE(name.length, 28); c.writeUInt32LE(offset, 42);
  parts.push(h, name, z); central.push(c, name); offset += 30 + name.length + z.length;
}
const cd = Buffer.concat(central), end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
const out = path.join(root, 'skill', 'accounting-lab-contenus.skill');
fs.writeFileSync(out, Buffer.concat([...parts, cd, end]));
console.log(`${rel(skill)} : ${files.length} fichiers → ${rel(out)} (${Math.round(fs.statSync(out).size / 1024)} ko)`);
