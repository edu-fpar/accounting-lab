/* =========================================================
   2. CLÉS DE RÉPARTITION
   Contenu : contenus/<langue>/cles/*.md — format : docs/format-contenus/cles.md
   ========================================================= */
(function(){
let PROD = [], CLES = {}, CHARGES = [], QUESTIONS = [], D = null;
let st2 = {cle:{}, arret:{}};
/** montant à deux décimales avec devise (prix unitaires) */

/** Tableau d'une section spéciale → lignes {colonne: valeur} (en-têtes en minuscules). */
function lignes(sec, nom){
  if(!sec || !sec.tableaux[0] || sec.tableaux[0].length<2) throw new Error(t("Il manque la section « ## @{nom} » avec son tableau.",{nom}));
  const [h, ...rows] = sec.tableaux[0], H = h.map(x=>x.toLowerCase());
  return {H, rows: rows.map(r=>Object.fromEntries(H.map((k,i)=>[k, (r[i]||'').trim()])))};
}

/** Lecture du contenu : produits, clés, charges (tableaux), libellés, puis une section « ## » par question. */
function load(pack){
  const doc = pack.doc, sp = doc.special;
  PROD = lignes(sp.produits,'produits').rows.map((r,k)=>{
    const p = {id:r.code, nom:r.produit, court:r.court||r.produit, qte:AL.n(r['quantité']||r.quantite), prix:AL.n(r.prix), mat:AL.n(r.directs)};
    if(!p.id || !p.nom) throw new Error(t("Produit {n} : il faut un code et un nom.",{n:k+1}));
    if(!(p.qte>0)) throw new Error(t("Produit « {x} » : la quantité doit être un nombre positif.",{x:p.nom}));
    return p; });
  if(PROD.length<2) throw new Error(t("Il faut au moins deux produits dans « ## @produits »."));
  const C = lignes(sp.cles,'cles');
  PROD.forEach(p=>{ if(!C.H.includes(p.id.toLowerCase())) throw new Error(t("Section « ## @cles » : il manque la colonne du produit « {x} ».",{x:p.id})); });
  CLES = {};
  C.rows.forEach((r,k)=>{
    if(!r.code || !(r['clé']||r.cle)) throw new Error(t("Clé {n} : il faut un code et un nom.",{n:k+1}));
    const v = {}; PROD.forEach(p=>v[p.id]=AL.n(r[p.id.toLowerCase()]));
    if(PROD.reduce((a,p)=>a+v[p.id],0)<=0) throw new Error(t("Clé « {x} » : les valeurs des produits ne peuvent pas être toutes nulles.",{x:r['clé']||r.cle}));
    CLES[r.code] = {nom:r['clé']||r.cle, u:r['unité']||r.unite||'', v}; });
  if(!Object.keys(CLES).length) throw new Error(t("Il faut au moins une clé dans « ## @cles »."));
  CHARGES = lignes(sp.charges,'charges').rows.map((r,k)=>{
    if(!r.code || !r.charge) throw new Error(t("Charge {n} : il faut un code et un nom.",{n:k+1}));
    return {id:r.code, nom:r.charge, m:AL.n(r.montant)}; });
  if(!CHARGES.length) throw new Error(t("Il faut au moins une charge dans « ## @charges »."));
  const dep = sp.cles.champs.depart;
  if(dep && !CLES[dep]) throw new Error(t("Section « ## @cles » : la clé de départ « {x} » n'existe pas.",{x:dep}));
  QUESTIONS = doc.items.map(it=>({q:it.titre, r:it.texte}));
  D = {intro: doc.intro.texte, lib: sp.libelles ? sp.libelles.champs : {}, depart: dep || Object.keys(CLES)[0]};
  st2 = {cle:Object.fromEntries(CHARGES.map(c=>[c.id, D.depart])), arret:Object.fromEntries(PROD.map(p=>[p.id,false]))};
  return {PROD, CLES, CHARGES, QUESTIONS, D};
}
/** libellé propre au thème (section @libelles), sinon texte générique */
const lib = (k, def, v) => { const s = D.lib[k] ? D.lib[k] : def; return v ? s.replace(/\{(\w+)\}/g,(m,x)=>v[x]!=null?v[x]:m) : s; };
const unite = k => k.u==='devise' ? curSym() : k.u;

function calc2(){
  const actifs = PROD.filter(p=>!st2.arret[p.id]);
  const r = {}; PROD.forEach(p=>r[p.id]={ind:0,actif:!st2.arret[p.id]});
  CHARGES.forEach(ch=>{
    const k=CLES[st2.cle[ch.id]]; const tot=actifs.reduce((a,p)=>a+k.v[p.id],0);
    actifs.forEach(p=>r[p.id].ind += tot ? ch.m*k.v[p.id]/tot : 0);
  });
  PROD.forEach(p=>{const x=r[p.id]; if(!x.actif){x.ca=0;x.dir=0;x.ind=0;x.res=0;return;}
    x.ca=p.qte*p.prix; x.dir=p.qte*p.mat; x.mcd=x.ca-x.dir; x.cout=x.dir+x.ind; x.res=x.ca-x.cout; x.cu=x.cout/p.qte; x.mu=p.prix-x.cu;});
  const indTot = CHARGES.reduce((a,c)=>a+c.m,0);
  const total = PROD.reduce((a,p)=>a+(r[p.id].actif?r[p.id].ca-r[p.id].dir:0),0) - indTot;
  return {r,total,indTot};
}
function renderCles(){
  const {r,total,indTot}=calc2();
  const opt = sel => Object.entries(CLES).map(([k,v])=>`<option value="${esc(k)}" ${sel===k?'selected':''}>${esc(v.nom)}</option>`).join('');
  const maxAbs = Math.max(...PROD.map(p=>Math.abs(r[p.id].res||0)), Math.abs(total), 1)*1.1;
  const bar = (label,val,muted) => { const z=50, w=Math.abs(val)/maxAbs*50; const left = val>=0? z : z-w;
    return `<div class="bar-wrap"><div class="bar-label">${label}</div><div class="bar-track"><div class="bar-zero" style="left:50%"></div>
    <div class="bar-fill" style="left:${left}%;width:${w}%;background:${muted?'var(--n1)':(val>=0?'var(--ok)':'var(--ko)')}"></div></div>
    <div class="bar-val ${val>=0?'pos':'neg'}">${eur(val)}</div></div>`; };
  const uniq = new Set(Object.values(st2.cle)); const presetOn = uniq.size===1?[...uniq][0]:null;
  const anyStop = PROD.some(p=>st2.arret[p.id]);
  $('#app').innerHTML = `
  <h1>${ic('scale')} ${esc(AL.pack.meta.titre||t('Clés de répartition'))}</h1>
  ${AL.md.html(D.intro).replace(/<p>/g,'<p class="lead">')}
  <div class="grid2">
    <div class="card"><h2>${esc(lib('produits',t('Les produits')))}</h2>
      <table><thead><tr><th>${t('Produit')}</th><th class="num">${t('Quantité')}</th><th class="num">${t('Prix')}</th><th class="num">${esc(lib('directs',t('Charges directes / unité')))}</th></tr></thead><tbody>
      ${PROD.map(p=>`<tr><td>${esc(p.nom)}</td><td class="num">${fmt(p.qte)}</td><td class="num">${eur2(p.prix)}</td><td class="num">${eur2(p.mat)}</td></tr>`).join('')}</tbody></table>
      <h3 style="margin-top:1rem">${esc(lib('mesures',t("Ce qu'on sait mesurer pour chaque produit")))}</h3>
      <table><thead><tr><th>${t('Unité de mesure')}</th>${PROD.map(p=>`<th class="num">${esc(p.court)}</th>`).join('')}</tr></thead><tbody>
      ${Object.values(CLES).map(k=>`<tr><td>${esc(k.nom)}</td>${PROD.map(p=>`<td class="num">${fmt(k.v[p.id])} ${esc(unite(k))}</td>`).join('')}</tr>`).join('')}</tbody></table>
    </div>
    <div class="card keys"><h2>${t('Les charges communes : {m}',{m:eur(indTot)})}</h2>
      <div class="preset"><span class="muted" style="font-size:.88rem">${t('Une seule clé pour tout :')}</span>
      ${Object.entries(CLES).map(([k,v])=>`<button class="btn ${presetOn===k?'primary':''}" data-preset="${esc(k)}" style="padding:.3rem .6rem;font-size:.82rem">${esc(v.nom)}</button>`).join('')}</div>
      <table><thead><tr><th>${t('Charge')}</th><th class="num">${t('Montant')}</th><th>${t('Répartie selon…')}</th></tr></thead><tbody>
      ${CHARGES.map(ch=>`<tr><td>${esc(ch.nom)}</td><td class="num">${eur(ch.m)}</td><td><select data-ch="${esc(ch.id)}">${opt(st2.cle[ch.id])}</select></td></tr>`).join('')}</tbody></table>
      <p class="muted" style="font-size:.85rem;margin-bottom:0">${t('Tu peux choisir une clé différente pour chaque charge.')}</p>
    </div>
  </div>
  <div class="grid2">
    ${PROD.map(p=>{const x=r[p.id]; return `<div class="card prod">
      <h3>${esc(p.nom)} <label class="switch"><input type="checkbox" data-stop="${esc(p.id)}" ${st2.arret[p.id]?'checked':''}> ${esc(lib('arreter',t('arrêter ce produit')))}</label></h3>
      ${!x.actif?`<p class="muted">${esc(lib('arrete',t("Ce produit n'est plus fabriqué. Ses charges directes disparaissent, mais pas les charges communes…")))}</p>`:`
      <table><tbody>
        <tr><td>${t("Chiffre d'affaires")}</td><td class="num">${eur(x.ca)}</td></tr>
        <tr><td>${esc(lib('ligne_directs',t('− Charges directes')))}</td><td class="num">${eur(x.dir)}</td></tr>
        <tr><td>${t('− Part des charges communes')}</td><td class="num">${eur(x.ind)}</td></tr>
        <tr><td><b>${t('Résultat du produit')}</b></td><td class="num res ${x.res>=0?'pos':'neg'}">${eur(x.res)}</td></tr>
        <tr><td class="muted">${esc(lib('cout_unitaire',t("Coût de revient d'une unité")))}</td><td class="num muted">${t('{c} (vendu {p})',{c:eur2(x.cu),p:eur2(p.prix)})}</td></tr>
      </tbody></table>`}
    </div>`}).join('')}
  </div>
  <div class="card">
    <h2>${t('Résultats')}</h2>
    ${PROD.map(p=>bar(esc(p.nom),r[p.id].res||0,!r[p.id].actif)).join('')}
    <div style="border-top:1px solid var(--line);margin:.6rem 0"></div>
    ${bar(`<b>${esc(lib('entreprise',t("Toute l'entreprise")))}</b>`,total)}
    <p class="muted" style="font-size:.88rem;margin:.6rem 0 0">${anyStop
      ? esc(lib('avec_tous',t("Résultat de l'entreprise avec tous les produits : {montant}."),{montant:eur(PROD.reduce((a,p)=>a+p.qte*(p.prix-p.mat),0)-indTot)}))
      : esc(lib('invariant',t("Essaie toutes les clés : le résultat de l'entreprise ne bouge jamais. Seul son partage entre les produits change.")))}</p>
  </div>
  ${QUESTIONS.length?`<div class="card"><h2>${ic('bulb')} ${t('À toi de réfléchir')}</h2>
    ${QUESTIONS.map((q,i)=>`<details class="q"><summary>${i+1}. ${AL.md.inline(q.q)}</summary>
      ${AL.md.html(q.r)}</details>`).join('')}
  </div>`:''}`;
  document.querySelectorAll('[data-ch]').forEach(s=>s.onchange=()=>{st2.cle[s.dataset.ch]=s.value;renderCles();});
  document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{CHARGES.forEach(c=>st2.cle[c.id]=b.dataset.preset);renderCles();});
  // on ne peut pas tout arrêter : arrêter le dernier produit relance les autres
  document.querySelectorAll('[data-stop]').forEach(c=>c.onchange=()=>{st2.arret[c.dataset.stop]=c.checked;
    if(PROD.every(p=>st2.arret[p.id])) PROD.forEach(p=>{ if(p.id!==c.dataset.stop) st2.arret[p.id]=false; });
    renderCles();});
}

AL.game('cles', {
  icon:'scale', section:'classique', ordre:91,
  titre:"Clés de répartition",
  carte:"Des produits, des charges communes à partager. Change la clé de répartition et regarde un produit devenir « déficitaire ».",
  duree:"≈ 10 min · comptabilité de gestion",
  load,
  render(){ renderCles(); }
});
})();
