/* =========================================================
   Accounting Lab — dialogue avec la plateforme (SCORM 1.2).
   Chargé uniquement dans un paquet exporté (js/scorm.js), après js/packs.js
   et avant AL.start().
   - affiche seulement le jeu exporté, avec son contenu (js/scorm-data.js) ;
   - reprise : l'étape atteinte est mémorisée (cmi.core.lesson_location) ;
   - note : envoyée quand le jeu signale un résultat (AL.result) ;
   - « terminé » quand le jeu est fini.
   Sans plateforme (paquet ouvert directement), le jeu marche normalement.
   ========================================================= */
(function(){
'use strict';
const D = window.AL_SCORM_DATA || {};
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
let on = false, done = false, finished = false, best = -1;
const t0 = Date.now();
if (api && String(call('LMSInitialize', '')) === 'true') {
  on = true;
  const st = get('cmi.core.lesson_status');
  done = st === 'completed' || st === 'passed';
  if (!done) set('cmi.core.lesson_status', 'incomplete');
  best = parseInt(get('cmi.core.score.raw'), 10); if (isNaN(best)) best = -1;
  call('LMSCommit', '');
}

// contenu exporté + page réduite au jeu
let pack = null;
try { pack = AL.addPack(D.md, 'scorm'); } catch (e) { console.error(e); }
document.documentElement.classList.add('al-scorm');
const etape = on ? parseInt(get('cmi.core.lesson_location'), 10) : NaN;
const hash = () => AL.hashFor(D.jeu, pack, etape > 0 ? etape : null);
if (pack && !location.hash) history.replaceState(null, '', location.pathname + location.search + hash());
// on ne quitte pas le jeu exporté (accueil et menu masqués)
addEventListener('hashchange', () => { const r = AL.parseHash(); if (r.jeu !== D.jeu) location.replace(AL.hashFor(D.jeu, pack)); }, true);

// étapes et résultats
const setEtape = AL.setEtape;
AL.setEtape = n => { setEtape(n); if (on && n) { set('cmi.core.lesson_location', n); call('LMSCommit', ''); } };
window.AL_SCORM = {
  connected: () => on,
  report(r){
    if (!on || !r) return;
    if (r.max) { const pct = Math.round(100 * (r.score || 0) / r.max);
      if (pct > best) { best = pct; set('cmi.core.score.min', 0); set('cmi.core.score.max', 100); set('cmi.core.score.raw', pct); } }
    if (r.done && !done) { done = true; set('cmi.core.lesson_status', best >= 50 || best < 0 ? 'passed' : 'failed'); }
    call('LMSCommit', '');
  }
};
function sessionTime(){ const s = Math.round((Date.now() - t0) / 1000), p = n => String(n).padStart(2, '0');
  return `${String(Math.floor(s / 3600)).padStart(4, '0')}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`; }
function finish(){ if (!on || finished) return; finished = true;
  set('cmi.core.session_time', sessionTime()); set('cmi.core.exit', done ? '' : 'suspend'); call('LMSCommit', ''); call('LMSFinish', ''); }
addEventListener('pagehide', finish);
addEventListener('beforeunload', finish);
})();
