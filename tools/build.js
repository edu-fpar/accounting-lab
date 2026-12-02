#!/usr/bin/env node
/*
 * Accounting Lab — construit js/packs.js à partir des contenus markdown.
 * Usage (depuis le dossier du projet) : node tools/build.js
 *
 *  contenus/<langue>/<jeu>/<theme>-n<niveau>.md   (source à modifier)
 *        → js/packs.js                             (chargé par index.html, marche aussi hors ligne)
 *
 * Les navigateurs refusent de lire un fichier voisin quand la page est ouverte
 * depuis le disque (file://) : les contenus intégrés sont donc recopiés dans un script.
 * Vérifie aussi chaque contenu avec les lecteurs des jeux (node tools/build.js --verifier).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const dir = path.join(root, 'contenus');

const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f);
  if (fs.statSync(p).isDirectory()) walk(p); else if (f.endsWith('.md') && !f.startsWith('_')) files.push(p); } })(dir);
files.sort();

const packs = files.map(f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n'));
const out = `/* Fichier généré par tools/build.js à partir de contenus/ : ne pas modifier à la main. */
AL.addPacks(${JSON.stringify(packs, null, 0).replace(/","/g, '",\n"')});
`;
fs.writeFileSync(path.join(root, 'js', 'packs.js'), out, 'utf8');
console.log(`js/packs.js : ${packs.length} contenus`);
files.forEach(f => console.log('  ' + path.relative(root, f).replace(/\\/g, '/')));

if (process.argv.includes('--verifier')) require('./verifier.js');
