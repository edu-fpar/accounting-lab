/* =========================================================
   3. FIN D'EXERCICE (frise de rattachement)
   Contenu : contenus/<langue>/frise/*.md — format : docs/format-contenus/frise.md
   ========================================================= */
(function(){
const TYPES_DEFAUT = ["Charge constatée d'avance","Produit constaté d'avance","Charge à payer","Produit à recevoir","Aucune régularisation"];
let EVTS = [], TYPES = [], AXE = null, D = null, st3 = [];
const etatVide = () => ({m:'', t:'', done:false, okM:false, okT:false});

/* ---------- dates relatives : « 15/01/N+1 », « 07/N » ---------- */
// mois absolu = 12 × décalage d'année + (mois − 1) ; N = 0, N+1 = 1, N-1 = −1
const annee = s => { const m = String(s||'').replace(/\s/g,'').match(/^N([+\-−]\d+)?$/i); return m ? (m[1] ? parseInt(m[1].replace('−','-')) : 0) : null; };
const JOURS = [31,28,31,30,31,30,31,31,30,31,30,31];
function lireDate(s, ou, champ){
  const m = String(s||'').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\S+)$/);
  const a = m && annee(m[3]);
  if(!m || a==null || +m[2]<1 || +m[2]>12 || +m[1]<1 || +m[1]>JOURS[+m[2]-1]) throw new Error(t("{ou} : « {champ} » doit être une date comme 15/01/N+1 (lu : « {v} »).",{ou,champ,v:s||''}));
  return {mois: a*12 + (+m[2]-1), jour: +m[1], nj: JOURS[+m[2]-1]};
}
function lireMois(s, def){
  const v = s || def, m = String(v).trim().match(/^(\d{1,2})\/(\S+)$/), a = m && annee(m[2]);
  if(!m || a==null || +m[1]<1 || +m[1]>12) throw new Error(t("En-tête : « {v} » doit être un mois comme 07/N.",{v}));
  return a*12 + (+m[1]-1);
}
// position sur la frise, en mois depuis le début : une date = le début de ce jour ; une date de fin = la fin de ce jour
const pos = (d, fin) => d.mois - AXE.m0 + (d.jour - (fin?0:1)) / d.nj;

/** Lecture du contenu : axe et clôture dans l'en-tête, @choix, @bilan, puis une section « ## » par opération. */
function load(pack){
  const doc = pack.doc, m = doc.meta;
  const m0 = lireMois(m.frise_debut, '07/N'), m1 = lireMois(m.frise_fin, '09/N+1');
  if(m1<m0) throw new Error(t("En-tête : la frise doit finir après son début."));
  AXE = {m0, n: m1-m0+1};
  const cl = lireDate(m.cloture||'31/12/N', t('En-tête'), 'cloture');
  AXE.cut = pos(cl, true); AXE.cloture = m.cloture||'31/12/N';
  AXE.cutAn = Math.floor(cl.mois/12);   // année de la clôture (0 = N)
  TYPES = doc.special.choix && doc.special.choix.liste.length ? doc.special.choix.liste : TYPES_DEFAUT.map(x=>t(x));
  const norm = s => String(s||'').trim().toLowerCase().replace(/[’']/g,"'");
  EVTS = doc.items.map((it,k)=>{ const f = it.champs, ou = t("Opération {n} (« {x} »)",{n:k+1, x:it.titre});
    const d = lireDate(f.debut, ou, 'debut'), fi = lireDate(f.fin, ou, 'fin');
    const p = f.paiement ? lireDate(f.paiement, ou, 'paiement') : null;
    const e = {titre:it.titre, txt:it.texte, d:pos(d), f:pos(fi,true), pay:p?pos(p):null, payLbl:f.libelle_paiement||'',
      total:AL.n(f.montant), partN:AL.n(f.montant_n), type:TYPES.findIndex(x=>norm(x)===norm(f.reponse))};
    if(!(e.f>e.d)) throw new Error(t("{ou} : la date de fin doit suivre la date de début.",{ou}));
    if(e.d<0 || e.f>AXE.n || (e.pay!=null && (e.pay<0 || e.pay>AXE.n))) throw new Error(t("{ou} : les dates doivent tomber dans la frise (en-tête : frise_debut, frise_fin).",{ou}));
    if(f.montant_n==null || f.montant_n==='') throw new Error(t("{ou} : il manque « montant_n » (montant qui concerne l'exercice N).",{ou}));
    if(e.type<0) throw new Error(t("{ou} : la réponse « {r} » n'est pas dans la liste « ## @choix ».",{ou, r:f.reponse||''}));
    const corr = it.sousParNom('correction');
    e.ecr = corr && corr.tableaux[0] ? corr.tableaux[0].slice(1).map(r=>({c:r[0]||'', l:r[1]||'', d:AL.n(r[2]), cr:AL.n(r[3])})) : [];
    e.expl = corr ? corr.texte : '';
    return e; });
  if(!EVTS.length) throw new Error(t("Aucune opération : ajoute au moins une section « ## »."));
  D = {intro: doc.intro.texte, bilan: doc.special.bilan ? doc.special.bilan.texte : ''};
  st3 = EVTS.map(etatVide);
  return {EVTS, TYPES, AXE, D};
}

function barHTML(e,s){
  const N = AXE.n, L=e.d/N*100, W=(e.f-e.d)/N*100;
  const nPart = Math.max(0,Math.min(e.f,AXE.cut)-e.d)/(e.f-e.d)*100;
  const inner = s.done ? `<div class="pN" style="width:${nPart}%"></div><div class="pN1"></div>` : '';
  const nomMois = new Intl.DateTimeFormat(AL.locale(),{month:'short'});
  const mois = [...Array(N)].map((_,i)=>{ const a=AXE.m0+i, y=Math.floor(a/12), mo=((a%12)+12)%12;
    return {nom:nomMois.format(new Date(2001,mo,1)), an: y===0?'N':(y>0?`N+${y}`:`N${y}`)}; });
  return `<div class="tl"><div class="tl-cut" style="left:${AXE.cut/N*100}%"><span>${t('clôture {d}',{d:esc(AXE.cloture)})}</span></div><div class="tl-months">${mois.map(m=>`<div>${m.nom}<br><small>${m.an}</small></div>`).join('')}</div>
  <div class="tl-track">${mois.map(()=>'<div class="col"></div>').join('')}
    <div class="tl-bar" style="left:${L}%;width:${W}%;${s.done?'':'background:var(--accent-soft);border:1px solid var(--accent)'}">${inner}</div>
    ${e.pay!=null?`<div class="tl-pay" style="left:${e.pay/N*100}%">${ic('coin')}${esc(e.payLbl)}</div>`:''}
  </div></div>`;
}
function renderFrise(){
  const nDone=st3.filter(s=>s.done).length, nOk=st3.filter(s=>s.okM&&s.okT).length;
  const cl = esc(AXE.cloture);
  $('#app').innerHTML = `
  <h1>${ic('cal')} ${esc(AL.pack.meta.titre||t("Fin d'exercice"))}</h1>
  ${AL.md.html(D.intro).replace(/<p>/g,'<p class="lead">')}
  <div class="legend"><span><i style="background:var(--accent-soft);border:1px solid var(--accent)"></i>${t('période concernée')}</span><span><i style="background:var(--n)"></i>${t("part de l'exercice N")}</span><span><i style="background:var(--n1)"></i>${t('part de N+1')}</span><span style="color:var(--warn)">${ic('coin')} ${t('paiement ou facture')}</span></div>
  ${EVTS.map((e,i)=>{const s=st3[i]; return `<div class="card" data-ev="${i}">
    <h2>${i+1}. ${esc(e.titre)}</h2>
    ${AL.md.html(e.txt).replace(/<p>/g,'<p style="margin:.2rem 0 .3rem">')}
    ${barHTML(e,s)}
    <div class="ev-form">
      <label>${t("Montant qui concerne l'exercice N ({cur})",{cur:curSym()})}<input type="number" min="0" step="1" data-m="${i}" value="${esc(s.m)}" ${s.done?'disabled':''}></label>
      <label>${t('Écriture à passer au {d}',{d:cl})}<select data-t="${i}" ${s.done?'disabled':''}><option value="">${t('— choisir —')}</option>${TYPES.map((ty,k)=>`<option value="${k}" ${String(s.t)===String(k)?'selected':''}>${esc(ty)}</option>`).join('')}</select></label>
      ${s.done?`<button class="btn" data-redo="${i}">${ic('reset')} ${t('Recommencer')}</button>`:`<button class="btn primary" data-v="${i}">${ic('check')} ${t('Vérifier')}</button>`}
    </div>
    ${s.done?`<div class="fb ${s.okM&&s.okT?'ok':'ko'}"><h3>${ic(s.okM&&s.okT?'check':'x')} ${s.okM&&s.okT?t('Exact.'):t('Pas tout à fait.')}</h3>
      <p>${ic(s.okM?'check':'x')} ${s.okM?t('Montant de N : <b>{m}</b>',{m:eur(e.partN)}):t('Montant de N : la bonne réponse est <b>{m}</b>',{m:eur(e.partN)})}</p>
      <p>${ic(s.okT?'check':'x')} ${s.okT?`<b>${esc(TYPES[e.type])}</b>`:t('Il fallait : <b>{r}</b>',{r:esc(TYPES[e.type])})}</p>
      ${AL.md.html(e.expl)}
      ${e.ecr.length?`<h3 style="margin-top:.6rem">${t("Écriture d'inventaire au {d}",{d:cl})}</h3>${tableEcriture(e.ecr)}`:''}</div>`:''}
  </div>`}).join('')}
  ${nDone===EVTS.length?`<div class="card"><h2>${t('Bilan')}</h2><p>${t('<span class="score">{n} / {total}</span> opérations correctement rattachées.',{n:nOk,total:EVTS.length})}</p>
   ${D.bilan?AL.md.html(D.bilan).replace(/<p>/g,'<p class="muted">'):''}</div>`:''}`;
  if(nDone===EVTS.length) AL.result({score:nOk, max:EVTS.length, done:true});
  // l'opération sur laquelle on travaille devient l'étape du lien partagé
  document.querySelectorAll('[data-ev]').forEach(c=>c.addEventListener('focusin',()=>AL.setEtape(+c.dataset.ev+1)));
  document.querySelectorAll('[data-m]').forEach(x=>x.oninput=()=>st3[+x.dataset.m].m=x.value);
  document.querySelectorAll('[data-t]').forEach(x=>x.onchange=()=>st3[+x.dataset.t].t=x.value);
  document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const i=+b.dataset.v,s=st3[i],e=EVTS[i];
    if(s.m===''||s.t===''){alert(t('Indique un montant et choisis une écriture.'));return;}
    s.done=true; s.okM=Math.abs(+s.m-e.partN)<0.5; s.okT=+s.t===e.type; AL.setEtape(i+1); const y=scrollY; renderFrise(); scrollTo(0,y);});
  document.querySelectorAll('[data-redo]').forEach(b=>b.onclick=()=>{st3[+b.dataset.redo]=etatVide();const y=scrollY;renderFrise();scrollTo(0,y);});
}

AL.game('frise', {
  icon:'cal', section:'classique', ordre:92, masque:true,   // variante à liste déroulante : on montre la version tactile (frise-tap)
  titre:"Fin d'exercice",
  carte:"Charges payées d'avance, factures en retard, loyers encaissés… Place chaque opération dans la bonne année.",
  duree:"≈ 10 min · travaux d'inventaire",
  load,
  render(ctx){ renderFrise();
    if(ctx.etape){ const n=Math.max(1,Math.min(EVTS.length,ctx.etape)), c=document.querySelector(`[data-ev="${n-1}"]`);
      if(c){ setTimeout(()=>c.scrollIntoView({block:'start'}),0); const inp=c.querySelector('input:not([disabled])'); if(inp) inp.focus({preventScroll:true}); } } }
});
})();
