/* =========================================================
   Accounting Lab — dialogue avec la plateforme (SCORM 1.2).
   Chargé uniquement dans un paquet exporté (js/scorm.js), après js/packs.js
   et avant AL.start().
   Le paquet embarque un ou plusieurs contenus (js/scorm-data.js) :
     portee 'niveau' → un contenu ; 'jeu' → les niveaux d'un jeu ; 'theme' → tous les jeux d'un thème.
   - on ne sort pas de ce qui est exporté (menu masqué, liens bloqués) ;
   - reprise : l'endroit atteint est mémorisé (cmi.core.lesson_location = le lien #jeu/theme/niveau?etape=n) ;
   - note (cmi.core.score.raw, en %) : moyenne des meilleurs scores de chaque contenu (0 tant qu'un contenu n'est pas fait) ;
   - statut : incomplete, puis passed (≥ 50 %) ou failed quand tous les contenus sont faits ;
   - cmi.suspend_data garde le détail : meilleur score et nombre de tentatives par contenu.
   Sans plateforme (paquet ouvert directement), tout marche normalement.
   ========================================================= */
(function(){
'use strict';
const D = window.AL_SCORM_DATA || {};
const mds = D.packs || (D.md ? [D.md] : []);     // ancien format : un seul contenu (md)
function findAPI(win){
  for (let w = win, n = 0; w && n < 12; n++) {
    try { if (w.API) return w.API; } catch (e) { /* cadre d'une autre origine */ }
    if (w.parent && w.parent !== w) w = w.parent; else break;
  }
  try { if (win.opener) return findAPI(win.opener); } catch (e) { /* */ }
  return null;
}
const api = findAPI(window);
const call = (fn, ...a) => { try { return api ? api[fn](...a) : ''; } catch (e) { return ''; } };
const get = k => String(call('LMSGetValue', k) || '');
const set = (k, v) => call('LMSSetValue', k, String(v));
let on = false, finished = false, etat = { p: {} };   // p[id] = {b: meilleur %, n: tentatives, f: fini}
const t0 = Date.now();
if (api && String(call('LMSInitialize', '')) === 'true') {
  on = true;
  try { etat = Object.assign({ p: {} }, JSON.parse(get('cmi.suspend_data') || '{}')); } catch (e) { /* données illisibles : on repart de zéro */ }
  const st = get('cmi.core.lesson_status');
  if (st !== 'passed' && st !== 'failed' && st !== 'completed') set('cmi.core.lesson_status', 'incomplete');
  call('LMSCommit', '');
}

// contenus exportés + page réduite à ce qui est exporté
const packs = [];
for (const md of mds) { try { const p = AL.addPack(md, 'scorm'); if (!packs.some(x => x.id === p.id)) packs.push(p); } catch (e) { console.error(e); } }
const ids = new Set(packs.map(p => p.id));
const depart = packs.find(p => p.id === D.depart) || packs[0];
const jeuDe = p => (D.jeu && AL.games[D.jeu] && AL.games[D.jeu].pack === p.meta.jeu) ? D.jeu : Object.values(AL.games).find(g => g.pack === p.meta.jeu).id;
const accueil = () => D.portee === 'theme' ? `#theme/${D.theme}` : AL.hashFor(jeuDe(depart), depart);
document.documentElement.classList.add('al-scorm', 'al-scorm-' + (D.portee || 'niveau'));
// on ne montre que les contenus exportés (sinon les sélecteurs de thème proposeraient les contenus intégrés)
AL.packs = AL.packs.filter(p => ids.has(p.id));
const reprise = on ? get('cmi.core.lesson_location') : '';
if (depart && !location.hash) history.replaceState(null, '', location.pathname + location.search + (/^#/.test(reprise) ? reprise : accueil()));
// on ne quitte pas ce qui est exporté
const permis = r => (r.jeu === 'theme' && D.portee === 'theme' && r.theme === D.theme)
  || (AL.games[r.jeu] && packs.some(p => p.meta.jeu === AL.games[r.jeu].pack && (!r.theme || p.meta.theme === r.theme)));
addEventListener('hashchange', () => { if (!permis(AL.parseHash())) location.replace(accueil()); }, true);

// étapes : on mémorise l'endroit exact
const setEtape = AL.setEtape;
const memo = () => { if (on) { set('cmi.core.lesson_location', location.hash.slice(0, 255)); call('LMSCommit', ''); } };
AL.setEtape = n => { setEtape(n); memo(); };
addEventListener('hashchange', memo);

function noter(){
  const L = packs.map(p => etat.p[p.id] || {});
  const moy = Math.round(L.reduce((a, x) => a + (x.b > 0 ? x.b : 0), 0) / Math.max(1, L.length));
  set('cmi.core.score.min', 0); set('cmi.core.score.max', 100); set('cmi.core.score.raw', moy);
  if (L.every(x => x.f)) set('cmi.core.lesson_status', moy >= 50 ? 'passed' : 'failed');
  set('cmi.suspend_data', JSON.stringify(etat).slice(0, 4096));
  call('LMSCommit', '');
}
window.AL_SCORM = {
  connected: () => on,
  fait: id => !!(etat.p[id] && etat.p[id].f),
  report(r){
    const p = AL.pack; if (!r || !p || !ids.has(p.id)) return;
    const e = etat.p[p.id] || (etat.p[p.id] = { b: -1, n: 0, f: false });
    if (r.done) { e.n++; e.f = true; }
    const pct = r.max ? Math.round(100 * (r.score || 0) / r.max) : (r.done ? 100 : -1);   // jeu sans score : fini = 100 %
    if (pct > e.b) e.b = pct;
    if (on) noter();
  }
};
function sessionTime(){ const s = Math.round((Date.now() - t0) / 1000), p = n => String(n).padStart(2, '0');
  return `${String(Math.floor(s / 3600)).padStart(4, '0')}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`; }
function finish(){ if (!on || finished) return; finished = true;
  const fini = packs.every(p => etat.p[p.id] && etat.p[p.id].f);
  set('cmi.core.session_time', sessionTime()); set('cmi.core.exit', fini ? '' : 'suspend'); call('LMSCommit', ''); call('LMSFinish', ''); }
addEventListener('pagehide', finish);
addEventListener('beforeunload', finish);
})();
