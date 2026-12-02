#!/usr/bin/env node
/*
 * Accounting Lab — captures d'écran pour les README, la doc, les articles et les reels.
 * Usage : node tools/captures.mjs                 → tout (3 langues × jeux × vues)
 *         node tools/captures.mjs fr swipe        → filtre : langue(s) et/ou jeu(x)
 *         node tools/captures.mjs og              → seulement og-fr.png, og-en.png, og-es.png (racine)
 * Par défaut, 2 images par jeu et par langue, en variant vue, thème et écran d'un jeu à l'autre
 * (≈ 80 images) ; --tout : toutes les combinaisons (≈ 280 images, lourd).
 * Rangement : captures/<langue>/<jeu>/<vue>-<theme>-<ecran>.jpg
 *   vue    : bureau (1366×800) | mobile (390×844, ×2) | reel (1080×1920 réduit : 405×720, ×2.667)
 *   theme  : jour | nuit
 *   ecran  : question (au départ) | reponse (après l'action définie dans ACTIONS)
 * Pilote Edge ou Chrome sans fenêtre (protocole de débogage) : aucune dépendance. Navigateur : BROWSER=…
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(root, 'captures');
const PORT = 8798, DEBUG = 9398;
const BROWSER = process.env.BROWSER || [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find(p => fs.existsSync(p));

const VUES = {
  bureau: { width: 1366, height: 800, deviceScaleFactor: 1, mobile: false },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, mobile: true },
};
const OG = { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false };
const LANGS = ['fr', 'en', 'es'];

/* Action qui fait passer de l'écran « question » à l'écran « réponse », par jeu.
   Exécutée dans la page ; aides : wait(ms), click(sel), key(k). Un jeu absent : pas d'écran réponse. */
const ACTIONS = {
  swipe: `click('[data-a="charge"]'); await wait(900);`,
  erreur: `click('tr.pick[data-i="0"]'); click('#app input[type=radio]:not(:checked) ~ *, #app label:has(input[type=radio])'); await wait(200); click('#verif'); await wait(700);`,
  cles: `click('#app button.btn:not(.primary)'); await wait(700);`,
  banque: `click('#app .fb ~ * button, #app button:not(.btn)'); await wait(700);`,
  messages: `click('#app .qr'); await wait(2600);`,
  live: `click('#app .qr'); await wait(2600);`,
  photofilm: `click('#app .pf-uni'); await wait(900);`,
  balance: `click('#b-ok'); await wait(900);`,
  tours: `click('#t3-table'); await wait(900);`,
  webtoon: `click('#wt-start'); await wait(1200);`,
};
/* Écran de départ d'un jeu, si l'accueil du jeu n'est pas le meilleur moment. */
const DEPART = { banque: '/boulangerie/1?etape=2' };

const args = process.argv.slice(2);
const onlyOg = args.includes('og');
const wantLang = LANGS.filter(l => args.includes(l));
const wantGame = args.filter(a => a !== 'og' && !LANGS.includes(a));

/* ---------- petit serveur statique */
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.md': 'text/markdown', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root)) { r.writeHead(403); r.end(); return; }
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': (TYPES[path.extname(f)] || 'application/octet-stream') + ';charset=utf-8' }); r.end(d); });
});
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function main() {
  if (!BROWSER) throw new Error('Navigateur introuvable : indiquer son chemin avec BROWSER=…');
  await new Promise(r => server.listen(PORT, r));
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'accounting-lab-shots-'));
  const browser = spawn(BROWSER, ['--headless=new', `--remote-debugging-port=${DEBUG}`, `--user-data-dir=${profile}`,
    '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  let n = 0;
  try {
    let target;
    for (let i = 0; i < 50 && !target; i++) {
      await sleep(200);
      try { target = (await (await fetch(`http://127.0.0.1:${DEBUG}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) { /* pas prêt */ }
    }
    if (!target) throw new Error('Le navigateur ne répond pas sur le port de débogage');
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    let id = 0; const pending = new Map();
    ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
    const send = (method, params) => new Promise((res, rej) => {
      const i = ++id; pending.set(i, m => m.error ? rej(new Error(method + ' : ' + m.error.message)) : res(m.result));
      ws.send(JSON.stringify({ id: i, method, params: params || {} }));
    });
    const evaluate = async expr => {
      const prelude = `const wait = ms => new Promise(r => setTimeout(r, ms));
        const click = s => { const e = document.querySelector(s); if (e) e.click(); return !!e; };
        const key = k => document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));`;
      const r = await send('Runtime.evaluate', { expression: `(async () => { ${prelude} ${expr} })()`, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'erreur dans la page');
      return r.result.value;
    };
    await send('Page.enable'); await send('Runtime.enable');
    const open = async (url, size, theme) => {
      await send('Emulation.setDeviceMetricsOverride', size);
      await send('Emulation.setTouchEmulationEnabled', { enabled: !!size.mobile });
      await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] });
      await send('Page.navigate', { url: 'about:blank' });
      await send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html${url}` });
      await sleep(1500);
    };
    const shoot = async file => {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      const png = file.endsWith('.png'), shot = await send('Page.captureScreenshot', png ? { format: 'png' } : { format: 'jpeg', quality: 80 });
      fs.writeFileSync(file, Buffer.from(shot.data, 'base64')); n++;
      console.log('capturé  ' + path.relative(root, file).replace(/\\/g, '/'));
    };

    if (onlyOg || !wantGame.length) {
      for (const l of (wantLang.length ? wantLang : LANGS)) {
        await open(`?lang=${l}&theme=dark`, OG, 'dark');
        await shoot(path.join(root, `og-${l}.png`));
      }
      if (onlyOg) return;
    }
    // liste des jeux et de leurs contenus, lue dans l'appli
    await open('?lang=fr', VUES.bureau, 'light');
    const jeux = await evaluate(`return AL.games ? Object.keys(AL.games) : [...document.querySelectorAll('#nav a[href^="#"]')].map(a => a.getAttribute('href').slice(1).split('/')[0]).filter(Boolean);`);
    // sélection variée (2 images par jeu et par langue) ; --tout : toutes les combinaisons
    const tout = args.includes('--tout');
    const langs = wantLang.length ? wantLang : LANGS;
    for (const l of langs) {
      for (const [i, j] of jeux.entries()) {
        if (wantGame.length && !wantGame.includes(j)) continue;
        const k = i + LANGS.indexOf(l);           // décale d'une langue à l'autre
        const plan = tout
          ? Object.keys(VUES).flatMap(v => ['light', 'dark'].flatMap(th => [[v, th, 'question'], [v, th, 'reponse']]))
          : [['bureau', k % 2 ? 'dark' : 'light', k % 2 ? 'reponse' : 'question'],
             ['mobile', k % 2 ? 'light' : 'dark', k % 2 ? 'question' : 'reponse']];
        for (const [vue, theme, ecran] of plan) {
          const e = ecran === 'reponse' && !ACTIONS[j] ? 'question' : ecran;
          const file = path.join(OUT, l, j, `${vue}-${theme === 'light' ? 'jour' : 'nuit'}-${e}.jpg`);
          if (fs.existsSync(file) && tout === false && plan.length < 3 && e !== ecran) continue;
          await open(`?lang=${l}&theme=${theme}#${j}${DEPART[j] || ''}`, VUES[vue], theme);
          if (e === 'reponse') {
            try { await evaluate(ACTIONS[j] + ` const fb = [...document.querySelectorAll('#app .fb')].pop(); if (fb) fb.scrollIntoView({ block: 'center' });`); await sleep(600); }
            catch (err) { console.warn(`  (pas d'écran réponse pour ${j} : ${err.message})`); continue; }
          }
          await shoot(file);
        }
      }
    }
    ws.close();
  } finally {
    browser.kill(); server.close(); await sleep(500);
    try { fs.rmSync(profile, { recursive: true, force: true }); } catch (e) { /* profil verrouillé */ }
    console.log(`${n} capture(s).`);
  }
}
main().catch(e => { console.error('Échec : ' + e.message); process.exit(1); });
