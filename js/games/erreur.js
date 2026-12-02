/* =========================================================
   1. ERREUR D'ABORD
   Contenu : contenus/<langue>/erreur/*.md — format : docs/format-contenus/erreur.md
   ========================================================= */
(function(){
let CAS = [], D = null, st1 = [], iCas = 0;
const etatVide = () => ({sel:new Set(), opt:null, done:false, just:'', hint:false, okL:false, okO:false});

/** Tableau d'écriture markdown (| compte | intitulé | débit | crédit | …) → lignes {c, l, d, cr, faute}. */
function lireEcriture(tab, ou){
  if(!tab || tab.length<2) throw new Error(t("{ou} : il manque le tableau de l'écriture (| compte | intitulé | débit | crédit |).",{ou}));
  const L = tab.slice(1).map(r=>({c:r[0]||'', l:r[1]||'', d:AL.n(r[2]), cr:AL.n(r[3]), faute:AL.bool(r[4])}));
  if(L.some(x=>!x.c)) throw new Error(t("{ou} : chaque ligne de l'écriture doit avoir un numéro de compte.",{ou}));
  return L;
}

/** Lecture du contenu : une section « ## » par cas. */
function load(pack){
  const doc = pack.doc;
  CAS = doc.items.map((it,k)=>{
    const ou = t("Cas {n} (« {x} »)",{n:k+1, x:it.titre});
    const lignes = lireEcriture(it.tableaux[0], ou);
    const fautives = lignes.map((x,i)=>x.faute?i:-1).filter(i=>i>=0);
    if(!fautives.length) throw new Error(t("{ou} : marque au moins une ligne fautive (x dans la colonne « fautive »).",{ou}));
    if(it.choix.length<2) throw new Error(t("{ou} : il faut au moins deux diagnostics (- [x] / - [ ]).",{ou}));
    const bonnes = it.choix.map((c,i)=>c.ok?i:-1).filter(i=>i>=0);
    if(bonnes.length!==1) throw new Error(t("{ou} : coche un seul bon diagnostic avec - [x].",{ou}));
    const corr = it.sousParNom('correction');
    if(!corr) throw new Error(t("{ou} : il manque la sous-section « ### Correction ».",{ou}));
    const ind = it.sousParNom('indice');
    return {titre:it.titre, enonce:it.texte, lignes, fautives, options:it.choix.map(c=>c.t), bonne:bonnes[0],
      indice: ind ? ind.texte : '', correction: lireEcriture(corr.tableaux[0], ou), explication: corr.texte};
  });
  if(!CAS.length) throw new Error(t("Aucun cas : ajoute au moins une section « ## »."));
  D = {intro: doc.intro.texte, bilan: doc.special.bilan ? doc.special.bilan.texte : ''};
  st1 = CAS.map(etatVide); iCas = 0;
  return {CAS, D};
}


function renderErreur(){
  const c=CAS[iCas], s=st1[iCas];
  AL.setEtape(iCas+1);
  const cls = i => {
    if(!s.done) return 'pick'+(s.sel.has(i)?' sel':'');
    const f=c.fautives.includes(i), p=s.sel.has(i);
    return f&&p?'good':(!f&&p?'bad':(f&&!p?'missed':''));
  };
  const dots = CAS.map((x,i)=>{const z=st1[i];const k=z.done?((z.okL&&z.okO)?'ok':'ko'):'';return `<button class="dot ${k} ${i===iCas?'on':''}" data-go="${i}" title="${esc(x.titre)}">${i+1}</button>`}).join('');
  $('#app').innerHTML = `
  <h1>${ic('alert')} ${esc(AL.pack.meta.titre||t("Erreur d'abord"))}</h1>
  ${AL.md.html(D.intro).replace(/<p>/g,'<p class="lead">')}
  <div class="case-head"><div class="dots">${dots}</div><span class="tag">${t('Cas {i} sur {n}',{i:iCas+1,n:CAS.length})}</span></div>
  <div class="card">
    <h2>${esc(c.titre)}</h2>
    <div class="enonce">${AL.md.inline(c.enonce)}</div>
    <div class="step"><span class="n">1</span> ${t('Clique sur la ou les lignes qui posent problème')}</div>
    <div id="ecr">${tableEcriture(c.lignes,{cls})}</div>
    <div class="step"><span class="n">2</span> ${t('Quel est le diagnostic ?')}</div>
    <div class="opts">${c.options.map((o,i)=>{
      let k=''; if(s.done){ if(i===c.bonne) k='good'; else if(i===s.opt) k='bad'; }
      return `<label class="opt ${k}"><input type="radio" name="opt" value="${i}" ${s.opt===i?'checked':''} ${s.done?'disabled':''}> <span>${AL.md.inline(o)}</span></label>`}).join('')}</div>
    <div class="step"><span class="n">3</span> ${t("Justifie en une phrase, comme si tu l'expliquais au stagiaire")} <span class="tag">${t('facultatif')}</span></div>
    <textarea id="just" placeholder="${esc(t('Cette écriture est fausse parce que…'))}" ${s.done?'readonly':''}>${esc(s.just)}</textarea>
    ${s.hint&&!s.done&&c.indice?`<div class="fb hint"><h3>${ic('bulb')} ${t('Indice')}</h3>${AL.md.html(c.indice)}</div>`:''}
    <div class="actions">
      ${s.done?'':`${c.indice?`<button class="btn" id="hint">${ic('bulb')} ${t('Indice')}</button>`:''}
      <button class="btn primary" id="verif" ${(s.sel.size&&s.opt!==null)?'':'disabled'}>${ic('check')} ${t('Vérifier')}</button>`}
      ${s.done?`<button class="btn" id="redo">${ic('reset')} ${t('Recommencer ce cas')}</button>`:''}
      <span style="flex:1"></span>
      <button class="btn" id="prev" ${iCas===0?'disabled':''}>${ic('left')} ${t('Précédent')}</button>
      <button class="btn ${s.done?'primary':''}" id="next" ${iCas===CAS.length-1?'disabled':''}>${t('Suivant')} ${ic('right')}</button>
    </div>
    ${s.done?feedback1(c,s):''}
  </div>
  ${CAS.every((x,i)=>st1[i].done)?bilan1():''}`;
  if(!s.done){
    document.querySelectorAll('#ecr tr[data-i]').forEach(tr=>tr.onclick=()=>{const i=+tr.dataset.i;s.sel.has(i)?s.sel.delete(i):s.sel.add(i);s.just=$('#just').value;renderErreur();});
    document.querySelectorAll('input[name=opt]').forEach(r=>r.onchange=()=>{s.opt=+r.value;s.just=$('#just').value;renderErreur();});
    if($('#hint')) $('#hint').onclick=()=>{s.hint=true;s.just=$('#just').value;renderErreur();};
    $('#verif').onclick=()=>{
      s.just=$('#just').value; s.done=true;
      s.okL = c.fautives.length===s.sel.size && c.fautives.every(i=>s.sel.has(i));
      s.okO = s.opt===c.bonne; renderErreur();
    };
  } else $('#redo').onclick=()=>{st1[iCas]=etatVide();renderErreur();};
  $('#just').oninput=e=>s.just=e.target.value;
  $('#prev').onclick=()=>{iCas--;renderErreur();};
  $('#next').onclick=()=>{iCas++;renderErreur();};
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{iCas=+b.dataset.go;renderErreur();});
}
function feedback1(c,s){
  const all=s.okL&&s.okO;
  return `<div class="fb ${all?'ok':'ko'}"><h3>${ic(all?'check':'x')} ${all?t('Bien vu !'):t('Pas tout à fait.')}</h3>
   <p>${ic(s.okL?'check':'x')} ${s.okL?t('Lignes : tu as repéré exactement les lignes fautives.'):t('Lignes : les lignes fautives sont encadrées en rouge pointillé ; en rouge plein, une ligne que tu as marquée à tort.')}</p>
   <p>${ic(s.okO?'check':'x')} ${s.okO?t('Diagnostic : correct.'):t('Diagnostic : le bon diagnostic est surligné en vert.')}</p></div>
   <div class="fb info"><h3>${ic('check')} ${t("L'écriture correcte")}</h3>${tableEcriture(c.correction)}${AL.md.html(c.explication).replace(/^<p>/,'<p style="margin-top:.7rem">')}</div>`;
}
function bilan1(){
  const n=st1.filter(z=>z.okL&&z.okO).length;
  AL.result({score:n, max:CAS.length, done:true});
  return `<div class="card"><h2>${t('Bilan')}</h2><p>${t('<span class="score">{n} / {total}</span> cas entièrement réussis.',{n,total:CAS.length})}</p>
  ${D.bilan?AL.md.html(D.bilan).replace(/<p>/g,'<p class="muted">'):''}</div>`;
}

AL.game('erreur', {
  icon:'alert', section:'classique', ordre:90,
  titre:"Erreur d'abord",
  carte:"Des écritures équilibrées, acceptées par le logiciel… et fausses. Trouve la ligne fautive et explique pourquoi.",
  duree:"≈ 10 min · comptabilité générale",
  load,
  render(ctx){ if(ctx.etape) iCas=Math.max(0,Math.min(CAS.length-1,ctx.etape-1)); renderErreur(); }
});
})();
