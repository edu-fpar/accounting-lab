/* =========================================================
   FIN D'EXERCICE, VERSION TACTILE
   Même contenu que la frise (contenus/<langue>/frise/*.md, format : docs/format-contenus/frise.md),
   mais pensée pour le téléphone : une opération par écran (on fait défiler ou on glisse),
   un curseur pour le montant (pas de clavier qui masque tout), des badges à toucher.
   Réactions : AL.fx.essai (confettis selon le nombre d'essais, chien en humour « trash »).
   ========================================================= */
(function(){
let F = null, st = [];
const etat = () => ({ m: 0, mTry: 0, mOk: false, mDone: false, tTry: 0, tOk: false, tDone: false, faux: [] });

function load(pack){
  F = AL.games.frise.load(pack);      // lecture et contrôles du contenu : ceux du jeu « frise »
  st = F.EVTS.map(etat);
  return F;
}

/* frise simplifiée : mois, clôture, période, paiement */
function bar(e, fini){
  const A = F.AXE, N = A.n, L = e.d / N * 100, W = (e.f - e.d) / N * 100;
  const nPart = Math.max(0, Math.min(e.f, A.cut) - e.d) / (e.f - e.d) * 100;
  const nomMois = new Intl.DateTimeFormat(AL.locale(), { month: 'narrow' });
  const mois = [...Array(N)].map((_, i) => { const a = A.m0 + i, y = Math.floor(a / 12), mo = ((a % 12) + 12) % 12;
    return { nom: nomMois.format(new Date(2001, mo, 1)), an: mo === 0 || i === 0 ? (y === 0 ? 'N' : (y > 0 ? `N+${y}` : `N${y}`)) : '' }; });
  return `<div class="tl ft-tl"><div class="tl-cut" style="left:${A.cut / N * 100}%"><span>${t('clôture {d}', { d: esc(A.cloture) })}</span></div>
    <div class="tl-months">${mois.map(m => `<div>${m.nom}<br><small>${m.an}</small></div>`).join('')}</div>
    <div class="tl-track">${mois.map(() => '<div class="col"></div>').join('')}
      <div class="tl-bar ${fini ? '' : 'ft-open'}" style="left:${L}%;width:${W}%">${fini ? `<div class="pN" style="width:${nPart}%"></div><div class="pN1"></div>` : ''}</div>
      ${e.pay != null ? `<div class="tl-pay" style="left:${e.pay / N * 100}%">${ic('coin')}${esc(e.payLbl)}</div>` : ''}
    </div></div>`;
}

/* repères du curseur : le montant tombe souvent sur un nombre entier de mois */
function reperes(e){
  const mois = Math.round(e.f - e.d); if(mois < 2 || mois > 36) return [];
  return [...Array(mois + 1)].map((_, k) => Math.round(e.total * k / mois));
}
const pas = e => e.total >= 20000 ? 100 : e.total >= 2000 ? 10 : 1;
const juste = (e, v) => Math.abs(v - e.partN) <= Math.max(0.5, e.total * 0.005);

function page(i){
  const e = F.EVTS[i], s = st[i], n = F.EVTS.length, cl = esc(F.AXE.cloture);
  const montant = `<div class="ft-step ${s.mDone ? 'done' : ''}">
      <div class="ft-q"><span class="ft-num">1</span>${t("Montant qui concerne l'exercice N ({cur})", { cur: curSym() })}</div>
      <div class="ft-val" data-val>${eur(s.m)}</div>
      <div class="ft-slider">
        <button class="icon-btn" data-moins aria-label="−" ${s.mDone ? 'disabled' : ''}>−</button>
        <input type="range" min="0" max="${e.total}" step="${pas(e)}" value="${s.m}" data-range ${s.mDone ? 'disabled' : ''} aria-label="${esc(t("Montant qui concerne l'exercice N ({cur})", { cur: curSym() }))}">
        <button class="icon-btn" data-plus aria-label="+" ${s.mDone ? 'disabled' : ''}>+</button>
      </div>
      <div class="ft-bornes"><span>${eur(0)}</span><span>${eur(e.total)}</span></div>
      <div class="ft-msg" data-mmsg>${s.mDone ? (s.mJuste ? `${ic('check')} ${t('Montant de N : <b>{m}</b>', { m: eur(e.partN) })}` : `${ic('x')} ${t('Montant de N : la bonne réponse est <b>{m}</b>', { m: eur(e.partN) })}`) : ''}</div>
      ${s.mDone ? '' : `<button class="btn primary" data-valm>${ic('check')} ${t('Valider le montant')}</button>`}
    </div>`;
  const type = `<div class="ft-step ${s.mDone ? '' : 'locked'}">
      <div class="ft-q"><span class="ft-num">2</span>${t('Écriture à passer au {d}', { d: cl })}</div>
      <div class="ft-badges">${F.TYPES.map((ty, k) => `<button class="ft-badge ${s.tDone && k === e.type ? 'ok' : ''} ${s.faux.includes(k) ? 'ko' : ''}" data-type="${k}" ${!s.mDone || s.tDone || s.faux.includes(k) ? 'disabled' : ''}>${esc(ty)}${s.faux.includes(k) && AL.fx.humour() === 'trash' ? '<span class="al-poop">💩</span>' : ''}</button>`).join('')}</div>
    </div>`;
  const corr = s.tDone ? `<div class="fb ${s.mOk && s.tOk ? 'ok' : 'info'} ft-corr">${AL.md.html(e.expl)}
      ${e.ecr.length ? `<h3 style="margin-top:.6rem">${t("Écriture d'inventaire au {d}", { d: cl })}</h3>${tableEcriture(e.ecr)}` : ''}</div>
      <button class="btn primary ft-next" data-next>${i < n - 1 ? `${t('Opération suivante')} ${ic('down')}` : `${t('Bilan')} ${ic('down')}`}</button>` : '';
  return `<div class="ft-kicker">${t('Opération {i} sur {n}', { i: i + 1, n })}</div>
    <h2>${esc(e.titre)}</h2>
    ${AL.md.html(e.txt)}
    ${bar(e, s.tDone)}
    ${montant}${type}${corr}`;
}

function bilan(){
  const n = F.EVTS.length, pts = st.reduce((a, s) => a + (s.mOk ? 1 : 0) + (s.tOk ? 1 : 0), 0);
  return `<h2>${t('Bilan')}</h2>
    <p>${t('<span class="score">{n} / {total}</span> réponses justes du premier coup (montant et écriture).', { n: pts, total: 2 * n })}</p>
    ${F.D.bilan ? AL.md.html(F.D.bilan).replace(/<p>/g, '<p class="muted">') : ''}
    <button class="btn" data-restart>${ic('reset')} ${t('Recommencer')}</button>`;
}

function render(ctx){
  const n = F.EVTS.length;
  $('#app').innerHTML = `<div class="ft">
    <section class="ft-page ft-intro"><h1>${ic('cal')} ${esc(AL.pack.meta.titre || t("Fin d'exercice"))}</h1>
      ${AL.md.html(F.D.intro).replace(/<p>/g, '<p class="lead">')}
      <p class="muted">${t('Une opération par écran : fais glisser vers le haut. Règle le montant avec le curseur, puis touche le bon badge.')}</p>
      <button class="btn primary" data-go="0">${t('Commencer')} ${ic('down')}</button></section>
    ${F.EVTS.map((_, i) => `<section class="ft-page card" data-p="${i}">${page(i)}</section>`).join('')}
    <section class="ft-page card" data-bilan>${bilan()}</section></div>`;
  wire();
  // l'écran visible devient l'étape du lien partagé
  const io = new IntersectionObserver(es => es.forEach(x => { if(x.isIntersecting && x.target.dataset.p != null) AL.setEtape(+x.target.dataset.p + 1); }), { threshold: 0.6 });
  document.querySelectorAll('.ft-page[data-p]').forEach(p => io.observe(p));
  if(ctx.etape){ const p = document.querySelector(`[data-p="${Math.max(1, Math.min(n, ctx.etape)) - 1}"]`); if(p) setTimeout(() => p.scrollIntoView({ block: 'start' }), 0); }
}

const go = el => el && el.scrollIntoView({ behavior: AL.fx && AL.fx.actif() ? 'smooth' : 'auto', block: 'start' });
function refresh(i){ const p = document.querySelector(`[data-p="${i}"]`); p.innerHTML = page(i); wirePage(p, i); }
function wire(){
  document.querySelectorAll('[data-p]').forEach(p => wirePage(p, +p.dataset.p));
  const g = document.querySelector('[data-go]'); if(g) g.onclick = () => go(document.querySelector('[data-p="0"]'));
  const r = document.querySelector('[data-restart]'); if(r) r.onclick = () => { st = F.EVTS.map(etat); AL.setEtape(1); render({}); go(document.querySelector('[data-p="0"]')); };
}
function wirePage(p, i){
  const e = F.EVTS[i], s = st[i], R = reperes(e);
  const range = p.querySelector('[data-range]'), val = p.querySelector('[data-val]');
  const setM = v => { v = Math.max(0, Math.min(e.total, v));
    const near = R.find(x => Math.abs(x - v) <= e.total * 0.015);     // aimanté sur les mois entiers
    s.m = near != null ? near : v; range.value = s.m; val.textContent = eur(s.m); };
  if(range && !s.mDone){
    range.oninput = () => setM(+range.value);
    p.querySelector('[data-moins]').onclick = () => { range.value = s.m - pas(e); s.m = +range.value; val.textContent = eur(s.m); };
    p.querySelector('[data-plus]').onclick = () => { range.value = s.m + pas(e); s.m = +range.value; val.textContent = eur(s.m); };
    p.querySelector('[data-valm]').onclick = ev => {
      s.mTry++; const ok = juste(e, s.m), btn = ev.currentTarget;
      if(ok || s.mTry >= 3){ s.mDone = true; s.mJuste = ok; s.mOk = ok && s.mTry === 1; if(!ok) s.m = e.partN;
        AL.fx.essai(btn, ok ? s.mTry : 9, ok); setTimeout(() => refresh(i), ok ? 0 : 1200); }
      else { AL.fx.essai(btn, s.mTry, false);
        p.querySelector('[data-mmsg]').innerHTML = `${ic('x')} ${s.m > e.partN ? t("Trop : une partie de la période tombe après la clôture.") : t("Pas assez : regarde quelle part de la période tombe avant la clôture.")} ${t('Essai {n} sur 3.', { n: s.mTry })}`; }
    };
  }
  p.querySelectorAll('[data-type]:not([disabled])').forEach(b => b.onclick = () => {
    const k = +b.dataset.type, ok = k === e.type; s.tTry++;
    if(ok){ s.tDone = true; s.tOk = s.tTry === 1; AL.fx.essai(b, s.tTry, true); setTimeout(() => { refresh(i); fin(); }, 350); }
    else { s.faux.push(k); b.classList.add('ko'); b.disabled = true; AL.fx.essai(b, s.tTry, false); }
  });
  const nx = p.querySelector('[data-next]'); if(nx) nx.onclick = () => go(p.nextElementSibling);
}
function fin(){
  if(!st.every(s => s.tDone)) return;
  const b = document.querySelector('[data-bilan]'); b.innerHTML = bilan(); wire();
  AL.result({ score: st.reduce((a, s) => a + (s.mOk ? 1 : 0) + (s.tOk ? 1 : 0), 0), max: 2 * st.length, done: true });
}

AL.game('frise-tap', {
  icon: 'cal', section: 'classique', ordre: 95, pack: 'frise',
  titre: "Fin d'exercice · tactile",
  court: "Fin d'exercice (tactile)",
  carte: "La frise version téléphone : un curseur pour le montant, des badges à toucher, un écran par opération.",
  duree: "≈ 8 min · curseur et badges",
  load, render
});
})();
