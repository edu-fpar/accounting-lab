#!/usr/bin/env node
/*
 * Accounting Lab — vérifie les contenus markdown avec les lecteurs des jeux, sans navigateur.
 * Usage : node tools/verifier.js [fichier.md …]   (sans argument : tous les fichiers de contenus/)
 * Code de sortie 1 si un contenu ne peut pas être lu.
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
// dans le projet : tools/../ ; dans la skill : scripts/app/ (copie de l'appli faite par tools/skill.js)
const root = fs.existsSync(path.join(__dirname, 'app', 'index.html')) ? path.join(__dirname, 'app') : path.join(__dirname, '..');

// navigateur minimal : juste ce qu'il faut pour charger le socle et les jeux
const noop = () => {};
const el = () => ({ dataset: {}, style: {}, classList: { add: noop, remove: noop, toggle: noop }, addEventListener: noop, appendChild: noop, querySelector: () => null, querySelectorAll: () => [], innerHTML: '', textContent: '' });
const sandbox = {
  console, setTimeout, clearTimeout, setInterval, clearInterval, Intl, URLSearchParams, URL, Date, Math, JSON, Promise, Map, Set,
  navigator: { language: 'fr-FR' }, location: { search: '', hash: '', pathname: '/', protocol: 'file:' }, history: { replaceState: noop },
  matchMedia: () => ({ matches: false }), addEventListener: noop, requestAnimationFrame: noop, devicePixelRatio: 1, innerWidth: 1200, innerHeight: 800,
  getComputedStyle: () => ({ getPropertyValue: () => '' }), scrollTo: noop, performance: { now: () => 0 },
  document: { documentElement: el(), body: el(), head: el(), addEventListener: noop, querySelector: () => null, querySelectorAll: () => [], createElement: el, getElementById: () => null },
};
sandbox.window = sandbox; sandbox.globalThis = sandbox;
vm.createContext(sandbox);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(s => !/packs\.js$/.test(s));
for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), sandbox, { filename: s });
const AL = sandbox.AL;

let files = process.argv.slice(2).filter(a => a.endsWith('.md'));
if (!files.length && fs.existsSync(path.join(root, 'contenus'))) (function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f);
  if (fs.statSync(p).isDirectory()) walk(p); else if (f.endsWith('.md') && !f.startsWith('_')) files.push(p); } })(path.join(root, 'contenus'));

let ko = 0;
for (const f of files) {
  const rel = path.relative(process.cwd(), path.resolve(f)).replace(/\\/g, '/');
  try {
    const p = AL.addPack(fs.readFileSync(f, 'utf8'), 'test');
    const g = Object.values(AL.games).find(x => x.pack === p.meta.jeu);
    if (g.load) g.load(p);
    const where = rel.match(/contenus\/(\w+)\/([\w-]+)\//);
    const warn = where && (where[1] !== p.meta.langue || where[2] !== p.meta.jeu) ? `  ⚠ dossier ${where[1]}/${where[2]} ≠ en-tête ${p.meta.langue}/${p.meta.jeu}` : '';
    console.log(`ok   ${rel}  (${p.id}, ${p.doc.items.length} sections)${warn}`);
  } catch (e) { ko++; console.log(`ERR  ${rel}\n     ${e.message}`); }
}
console.log(ko ? `\n${ko} contenu(s) à corriger.` : `\nTous les contenus se lisent (${files.length}).`);
process.exit(ko ? 1 : 0);
