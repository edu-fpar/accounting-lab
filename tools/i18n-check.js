#!/usr/bin/env node
/*
 * Accounting Lab — textes d'interface à traduire.
 * Usage : node tools/i18n-check.js            → nombre de clés manquantes par langue
 *         node tools/i18n-check.js en --liste → liste des clés françaises sans traduction anglaise
 *         node tools/i18n-check.js es --json  → squelette JSON { "clé": "" } à compléter
 * Les clés sont les textes français passés à t("…") dans js/, plus les titre / court / carte / duree des jeux.
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');

// 1. clés utilisées dans le code
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f);
  if (fs.statSync(p).isDirectory()) walk(p); else if (f.endsWith('.js') && !/^(i18n-|packs|scorm-data)/.test(f)) files.push(p); } })(path.join(root, 'js'));
const keys = new Map();   // clé → fichiers
const lit = String.raw`("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\x60(?:[^\x60\\$]|\\.)*\x60)`;
const reT = new RegExp(String.raw`(?:^|[^\w.$])t\(\s*` + lit, 'g');
const reDef = new RegExp(String.raw`\b(?:titre|court|carte|duree)\s*:\s*` + lit, 'g');
const unq = s => vm.runInNewContext(s);
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8'), rel = path.relative(root, f).replace(/\\/g, '/');
  for (const re of [reT, reDef]) for (const m of src.matchAll(re)) {
    let k; try { k = unq(m[1]); } catch (e) { continue; }
    if (!k || /^\s*$/.test(k)) continue;
    if (!keys.has(k)) keys.set(k, new Set()); keys.get(k).add(rel);
  }
}
keys.delete("Texte français {n}");   // exemple dans un commentaire de core.js
// libellés du socle passés à t() par variable
["Découverte", "Entraînement", "Expert", "Exercices", "Façon appli mobile", "Pour s'amuser (et comprendre)", "Canevas 2D et 3D",
 "Seulement en compta", "Seulement à la banque", "Écart sur une paire",   // banque.js SOURCES
 "Charge constatée d'avance", "Produit constaté d'avance", "Charge à payer", "Produit à recevoir", "Aucune régularisation",   // frise.js TYPES_DEFAUT
 "Accounting Lab — exercices de comptabilité",
 "Bravo !", "Du premier coup !", "Propre !", "Masterclass." /* fx.js BRAVO */].forEach(k => { if (!keys.has(k)) keys.set(k, new Set(['js/core.js'])); });

// 2. dictionnaires existants
const sandbox = { AL: { ui: {}, addUI(l, d) { this.ui[l] = Object.assign(this.ui[l] || {}, d); } } };
vm.createContext(sandbox);
for (const l of ['en', 'es']) { const f = path.join(root, 'js', `i18n-${l}.js`); if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f, 'utf8'), sandbox); }

const [lang, mode] = process.argv.slice(2);
if (!lang) {
  console.log(`${keys.size} textes d'interface dans le code.`);
  for (const l of ['en', 'es']) { const D = sandbox.AL.ui[l] || {};
    const miss = [...keys.keys()].filter(k => !D[k]), unused = Object.keys(D).filter(k => !keys.has(k));
    console.log(`${l} : ${miss.length} à traduire, ${unused.length} traduction(s) inutilisée(s)`); if (process.env.DETAIL) unused.forEach(k => console.log("   inutilisée : " + k)); }
  process.exit(0);
}
const D = sandbox.AL.ui[lang] || {};
const miss = [...keys.keys()].filter(k => !D[k]);
if (mode === '--json') console.log(JSON.stringify(Object.fromEntries(miss.map(k => [k, ''])), null, 1));
else miss.forEach(k => console.log(`${[...keys.get(k)].join(',')}\t${k}`));
