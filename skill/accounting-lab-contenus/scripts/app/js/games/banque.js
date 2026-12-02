/* =========================================================
   5. L'APPLI BANCAIRE (rapprochement bancaire)
   Contenu : contenus/<langue>/banque/*.md — format : docs/format-contenus/banque.md
   Étape 1 : pointer les opérations (banque ↔ compte banque de la compta)
   Étape 2 : décider quoi faire de ce qui reste, puis état de rapprochement
   ========================================================= */
(function(){
const PAIRCOL = ['#e8590c','#7048e8','#0ca678','#d6336c','#1c7ed6','#f59f00','#495057','#20c997'];
const SOURCES = {compta:"Seulement en compta", banque:"Seulement à la banque", ecart:"Écart sur une paire"};
const REPONSES = {corriger:'compta', attendre:'banque'};
let R = null, BQ = [], LV = [], BQ_OK = {}, ITEMS = [];
let st = null;
const fresh = () => ({sel:null, pairs:[], phase:1, checked:false, place:{}, done2:false});
const sumM = a => a.reduce((s,x)=>s+x.m,0);
/** montant à deux décimales avec devise (1 520,00 €) */
const sgn = m => (m>0?'+ ':'− ')+eur2(Math.abs(m));
const lblSrc = k => t(SOURCES[k]);
const lblRep = k => k==='compta' ? t("Corriger la compta") : t("Attendre la banque");

/* ---------- lecture du contenu ---------- */
const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
/** tableau markdown → objets {colonne: valeur}, colonnes normalisées (libellé → libelle) */
const rows = tab => { const h=tab[0].map(norm); return tab.slice(1).map(r=>Object.fromEntries(h.map((k,i)=>[k,(r[i]||'').trim()]))); };
function tableOf(sec, nom){
  if(!sec || !sec.tableaux.length) throw new Error(t("La section « ## @{s} » doit contenir un tableau.",{s:nom}));
  return rows(sec.tableaux[0]);
}
function load(pack){
  const doc = pack.doc, sp = doc.special;
  const rel = sp.releve, gl = sp['grand-livre'] || sp.grand_livre || sp['grand livre'];
  if(!rel) throw new Error(t("Il manque la section « ## @releve » (le relevé de la banque)."));
  if(!gl) throw new Error(t("Il manque la section « ## @grand-livre » (le compte banque de la compta)."));
  const fr = rel.champs, fg = gl.champs;
  if(fr.solde_initial==null || fr.solde_initial==='') throw new Error(t("La section « ## @releve » doit indiquer le solde de départ (solde_initial: …)."));
  const s0 = AL.n(fr.solde_initial);
  R = {banque:fr.banque||t("Ma banque"), sous:fr.sous_titre||'', couleur:fr.couleur||'#1d3fb8',
    s0B:s0, s0L:fg.solde_initial!=null&&fg.solde_initial!==''?AL.n(fg.solde_initial):s0,
    d0:fr.date_debut||'', d1:fr.date_fin||'', compte:fg.compte||'512', intitule:fg.intitule||t("Banque"),
    intro:doc.intro.texte, bilan:doc.special.bilan?doc.special.bilan.texte:''};
  const ids = new Set();
  const uid = (id, where) => { if(!id) throw new Error(t("{w} : chaque ligne doit avoir un identifiant (colonne id).",{w:where}));
    if(ids.has(id)) throw new Error(t("Identifiant en double : « {id} ».",{id})); ids.add(id); };
  BQ = tableOf(rel,'releve').map((r,k)=>{ uid(r.id, t("Relevé, ligne {n}",{n:k+1}));
    const m = AL.n(r.montant); if(!m) throw new Error(t("Relevé, ligne {n} : le montant est vide ou nul.",{n:k+1}));
    return {id:r.id, d:r.date||'', l:r.libelle||'', s:r.type||'', m,
      av:r.avatar||(r.libelle||'?').replace(/^(VIR|PRLV|CB|REMISE|CHQ)\s+/i,'').slice(0,2).toUpperCase(),
      col:r.couleur||(m>0?'#2f9e6a':'#7a8599')}; });
  BQ_OK = {};
  LV = tableOf(gl,'grand-livre').map((r,k)=>{ uid(r.id, t("Grand livre, ligne {n}",{n:k+1}));
    const m = r.montant!=null&&r.montant!=='' ? AL.n(r.montant) : AL.n(r.debit)-AL.n(r.credit);
    if(!m) throw new Error(t("Grand livre, ligne {n} : indique un débit, un crédit ou un montant.",{n:k+1}));
    if(r.banque){ if(!BQ.some(b=>b.id===r.banque)) throw new Error(t("Grand livre, ligne {n} : l'opération de banque « {b} » n'existe pas dans le relevé.",{n:k+1,b:r.banque}));
      if(BQ_OK[r.banque]) throw new Error(t("L'opération de banque « {b} » est pointée avec deux lignes du grand livre.",{b:r.banque}));
      BQ_OK[r.banque] = r.id; }
    return {id:r.id, d:r.date||'', l:r.libelle||'', m}; });
  if(!BQ.length || !LV.length) throw new Error(t("Le relevé et le grand livre doivent avoir au moins une ligne chacun."));
  if(!Object.keys(BQ_OK).length) throw new Error(t("Aucune paire : indique dans la colonne « banque » du grand livre l'opération du relevé qui correspond."));
  ITEMS = doc.items.map((it,k)=>{ const f=it.champs;
    const src = (f.source||'').toLowerCase(), rep = (f.reponse||'').toLowerCase();
    if(!SOURCES[src]) throw new Error(t("Opération {n} (« {x} ») : la source doit être compta, banque ou ecart.",{n:k+1,x:it.titre}));
    if(!REPONSES[rep]) throw new Error(t("Opération {n} (« {x} ») : la réponse doit être corriger ou attendre.",{n:k+1,x:it.titre}));
    let ecr = null;
    if(it.tableaux.length){ ecr = rows(it.tableaux[0]).map(r=>({c:r.compte||'', l:r.intitule||'', d:AL.n(r.debit), cr:AL.n(r.credit)}));
      const td=ecr.reduce((a,x)=>a+x.d,0), tc=ecr.reduce((a,x)=>a+x.cr,0);
      if(Math.abs(td-tc)>0.005) throw new Error(t("Opération {n} (« {x} ») : l'écriture n'est pas équilibrée (débit {d}, crédit {c}).",{n:k+1,x:it.titre,d:num(td),c:num(tc)})); }
    return {l:it.titre, src, m:AL.n(f.montant), ok:REPONSES[rep], expl:it.texte, ecr}; });
  if(!ITEMS.length) throw new Error(t("Aucune opération à traiter : ajoute une section « ## » par opération sans partenaire."));
  // contrôle : les deux soldes rapprochés doivent être égaux
  const fB = R.s0B+sumM(BQ)+sumM(ITEMS.filter(i=>i.ok==='banque')), fL = R.s0L+sumM(LV)+sumM(ITEMS.filter(i=>i.ok==='compta'));
  if(Math.abs(fB-fL)>0.005) throw new Error(t("Les soldes rapprochés ne sont pas égaux (banque {b}, compta {c}) : vérifie les montants des opérations à traiter.",{b:num(fB)||'0',c:num(fL)||'0'}));
  st = fresh();
  return {R, BQ, LV, BQ_OK, ITEMS};
}

const ledgerAmt = m => m>0 ? `<td class="num">${num(m)}</td><td></td>` : `<td></td><td class="num">${num(-m)}</td>`;

function draw(){
  const pairOf = (side,id) => st.pairs.find(p=>p[side]===id);
  const colOf = p => PAIRCOL[p.c % PAIRCOL.length];
  const pairOk = p => BQ_OK[p.b]===p.l;
  const soldeB = R.s0B+sumM(BQ), soldeL = R.s0L+sumM(LV);
  const tag = p => `<span class="pairtag" style="background:${colOf(p)}">${p.n}</span>`;
  const ecartTag = p => { const b=BQ.find(x=>x.id===p.b), l=LV.find(x=>x.id===p.l); return b.m!==l.m?`<div class="warn-ecart">${ic('alert')} ${t("écart {m}",{m:eur2(Math.abs(b.m-l.m))})}</div>`:''; };
  const txs = BQ.map(op=>{const p=pairOf('b',op.id); const s=st.sel&&st.sel.side==='b'&&st.sel.id===op.id;
    return `<div class="tx ${s?'sel':''} ${p&&st.checked&&!pairOk(p)?'badpair':''}" data-b="${esc(op.id)}" style="${p?`border-left:5px solid ${colOf(p)}`:'border-left:5px solid transparent'}">
      <div class="avatar" style="background:${esc(op.col)}">${esc(op.av)}</div>
      <div class="lbl"><b>${esc(op.l)}</b><small>${esc(op.d)} · ${esc(op.s)}</small>${p?ecartTag(p):''}</div>
      <div class="amt ${op.m>0?'plus':''}">${op.m>0?'+':'−'}${eur2(Math.abs(op.m))}</div>${p?tag(p):''}</div>`}).join('');
  const lrows = LV.map(op=>{const p=pairOf('l',op.id); const s=st.sel&&st.sel.side==='l'&&st.sel.id===op.id;
    return `<tr data-l="${esc(op.id)}" class="${s?'sel':''} ${p&&st.checked&&!pairOk(p)?'badpair':''}"><td style="border-left:5px solid ${p?colOf(p):'transparent'}">${esc(op.d)}</td><td>${esc(op.l)}</td>
      ${ledgerAmt(op.m)}<td>${p?tag(p):''}</td></tr>`}).join('');
  const nOk = st.pairs.filter(pairOk).length, nTot = Object.keys(BQ_OK).length, nKo = st.pairs.length-nOk;
  const allGood = nOk===nTot && st.pairs.length===nTot;
  const hasEcart = Object.entries(BQ_OK).some(([b,l])=>BQ.find(x=>x.id===b).m!==LV.find(x=>x.id===l).m);
  let etape2 = '';
  if(st.phase===2){
    const lignes = ITEMS.map((it,i)=>{const v=st.place[i]; const ok=st.done2 && v===it.ok;
      return `<div class="place-row"><div class="lbl"><b>${esc(it.l)}</b><br><span class="tag">${lblSrc(it.src)}</span> <span class="muted">${sgn(it.m)}</span></div>
      <div class="seg"><button data-p="${i}" data-v="compta" class="${v==='compta'?'on':''}" ${st.done2?'disabled':''}>${lblRep('compta')}</button><button data-p="${i}" data-v="banque" class="${v==='banque'?'on':''}" ${st.done2?'disabled':''}>${lblRep('banque')}</button></div>
      ${st.done2?`<div style="flex-basis:100%" class="fb ${ok?'ok':'ko'}"><p>${ic(ok?'check':'x')} <b>${lblRep(it.ok)}</b>. ${AL.md.inline(it.expl)}</p>${it.ecr?tableEcriture(it.ecr):''}</div>`:''}</div>`}).join('');
    const ready = ITEMS.every((it,i)=>st.place[i]);
    const cB = ITEMS.filter(i=>i.ok==='banque'), cC = ITEMS.filter(i=>i.ok==='compta');
    const fin = soldeB+sumM(cB);
    etape2 = `<div class="card" id="etape2"><h2>${t("Étape 2 · Que faire de ce qui reste ?")}</h2>
      <p class="muted">${t("Pour chaque opération sans partenaire : faut-il <b>la saisir (ou la corriger) dans la compta</b>, ou est-ce juste que <b>la banque ne l'a pas encore passée</b> ?")}</p>
      ${lignes}
      ${st.done2?'':`<div class="actions"><button class="btn primary" id="v2" ${ready?'':'disabled'}>${ic('check')} ${t("Vérifier")}</button></div>`}
      ${st.done2?`<h2 style="margin-top:1.4rem">${t("L'état de rapprochement")}</h2><div class="rap">
        <div><table><tbody><tr><td>${t("Solde selon la banque")}</td><td class="num">${num(soldeB)}</td></tr>
          ${cB.map(i=>`<tr><td>${esc(i.l)}</td><td class="num">${sgn(i.m)}</td></tr>`).join('')}</tbody>
          <tfoot><tr><td>${t("Solde rapproché")}</td><td class="num">${num(fin)}</td></tr></tfoot></table></div>
        <div><table><tbody><tr><td>${t("Solde selon la compta ({c})",{c:esc(R.compte)})}</td><td class="num">${num(soldeL)}</td></tr>
          ${cC.map(i=>`<tr><td>${esc(i.l)}</td><td class="num">${sgn(i.m)}</td></tr>`).join('')}</tbody>
          <tfoot><tr><td>${t("Solde rapproché")}</td><td class="num">${num(soldeL+sumM(cC))}</td></tr></tfoot></table></div></div>
        <div class="fb ok"><p>${ic('check')} ${R.bilan?AL.md.inline(R.bilan):t("Les deux côtés arrivent au même solde : la banque et la compta racontent la même histoire. Les écritures ci-dessus sont à passer dans la compta ; le reste se réglera tout seul le mois prochain.")}</p></div>`:''}
    </div>`;
  }
  const lead = R.intro ? `<p class="lead">${R.intro.split(/\n\s*\n/).map(AL.md.inline).join('<br><br>')}</p>` : '';
  $('#app').innerHTML = `
  <h1>${ic('bank')} ${esc(AL.pack.meta.titre||t("L'appli bancaire"))}</h1>
  ${lead}
  <div class="page-split">
    ${phone(`<div class="avatar" style="background:${esc(R.couleur)}">${ic('bank')}</div><div><b>${esc(R.banque)}</b><small>${esc(R.sous)}</small></div>`,
      `<div class="bank-top"><small>${R.d1?t("Solde au {d}",{d:esc(R.d1)}):t("Solde final")}</small><div class="solde">${eur2(soldeB)}</div><small>${R.d0?t("Solde au {d} : {m}",{d:esc(R.d0),m:eur2(R.s0B)}):t("Solde de départ : {m}",{m:eur2(R.s0B)})}</small></div>${txs}`,'','bank-phone')}
    <div>
      <div class="card"><h2>${t("Étape 1 · Pointer")}</h2>
        <p style="margin:.2rem 0">${t("Touche une opération dans l'appli, puis la même dans le grand livre : elles prennent la même couleur. Touche une opération pointée pour défaire la paire.")}</p>
        <p class="muted" style="margin:.2rem 0">${t("{n} paire(s) formée(s)",{n:st.pairs.length})}${st.sel?` · <b>${st.sel.side==='b'?t("une opération de la banque attend sa partenaire"):t("une opération de la compta attend sa partenaire")}</b>`:''}</p>
        ${st.checked&&st.phase===1?`<div class="fb ${allGood?'ok':'ko'}"><p>${ic(allGood?'check':'x')} ${nKo?t("{a} paire(s) juste(s) sur {b} attendues, {c} paire(s) fausse(s) entourée(s) en rouge.",{a:nOk,b:nTot,c:nKo}):t("{a} paire(s) juste(s) sur {b} attendues.",{a:nOk,b:nTot})}</p>
          ${allGood?(hasEcart?`<p>${t("Une paire n'a pas le même montant des deux côtés : on la garde, c'est la même opération, mais l'écart sera à expliquer.")}</p>`:''):`<p>${t("Regarde les libellés et les dates, pas seulement les montants : deux opérations peuvent avoir le même montant sans être la même.")}</p>`}</div>`:''}
        <div class="actions">
          ${st.phase===1?`<button class="btn primary" id="v1" ${st.pairs.length?'':'disabled'}>${ic('check')} ${t("Vérifier mes pointages")}</button>
          ${st.checked&&!allGood?`<button class="btn" id="sol1">${ic('bulb')} ${t("Voir la solution")}</button>`:''}
          ${allGood&&st.checked?`<button class="btn primary" id="go2">${t("Étape 2")} ${ic('right')}</button>`:''}`:''}
          <button class="btn" id="reset5">${ic('reset')} ${t("Tout recommencer")}</button>
        </div>
      </div>
      <div class="card"><h2>${t("Grand livre · {c}",{c:esc((R.compte+' '+R.intitule).trim())})}</h2>
        <table class="ledger"><thead><tr><th>${t("Date")}</th><th>${t("Libellé")}</th><th class="num">${t("Débit")}</th><th class="num">${t("Crédit")}</th><th></th></tr></thead>
        <tbody><tr class="muted"><td>${esc(R.d0)}</td><td>${t("Solde à nouveau")}</td>${ledgerAmt(R.s0L)}<td></td></tr>${lrows}
        <tr><td></td><td><b>${R.d1?t("Solde au {d}",{d:esc(R.d1)}):t("Solde final")}</b></td>${soldeL>=0?`<td class="num"><b>${num(soldeL)}</b></td><td></td>`:`<td></td><td class="num"><b>${num(-soldeL)}</b></td>`}<td></td></tr></tbody></table>
        <p class="muted" style="font-size:.82rem;margin:.6rem 0 0">${t("Dans l'appli, + = l'argent entre. Dans le compte {c}, l'argent qui entre est au <b>débit</b>.",{c:esc(R.compte)})}</p>
      </div>
      ${etape2}
    </div>
  </div>`;
  const choose = (side,id) => {
    if(st.phase!==1) return;
    const p = pairOf(side,id);
    if(p){ st.pairs=st.pairs.filter(x=>x!==p); st.checked=false; return renderBanque(); }
    if(st.sel && st.sel.side===side){ st.sel = st.sel.id===id?null:{side,id}; return renderBanque(); }
    if(st.sel){ const used=new Set(st.pairs.map(x=>x.c)); let c=0; while(used.has(c)) c++;
      const pair = side==='b'?{b:id,l:st.sel.id}:{b:st.sel.id,l:id};
      pair.c=c; pair.n=c+1; st.pairs.push(pair); st.sel=null; st.checked=false; return renderBanque(); }
    st.sel={side,id}; renderBanque();
  };
  document.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>choose('b',x.dataset.b));
  document.querySelectorAll('[data-l]').forEach(x=>x.onclick=()=>choose('l',x.dataset.l));
  if($('#v1')) $('#v1').onclick=()=>{st.checked=true;renderBanque();};
  if($('#sol1')) $('#sol1').onclick=()=>{st.pairs=solution();st.sel=null;st.checked=true;renderBanque();};
  if($('#go2')) $('#go2').onclick=()=>{st.phase=2;AL.setEtape(2);renderBanque();$('#etape2').scrollIntoView({behavior:'smooth'});};
  document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{st.place[b.dataset.p]=b.dataset.v;renderBanque();});
  if($('#v2')) $('#v2').onclick=()=>{st.done2=true;
    AL.result({score:ITEMS.filter((it,i)=>st.place[i]===it.ok).length, max:ITEMS.length, done:true});
    AL.setEtape(null); renderBanque();};
  $('#reset5').onclick=()=>{st=fresh();AL.setEtape(1);renderBanque();};
}
const solution = () => Object.entries(BQ_OK).map(([b,l],i)=>({b,l,c:i,n:i+1}));
/** Redessine en gardant la position de défilement (la page et le téléphone). */
function renderBanque(){
  const y=scrollY, ph=document.querySelector('#bank-phone .phone-body'), py=ph?ph.scrollTop:0;
  draw();
  if(AL.current && AL.current.id==='banque'){ scrollTo(0,y); const q=document.querySelector('#bank-phone .phone-body'); if(q) q.scrollTop=py; }
}

AL.game('banque', {
  icon:'bank', section:'mobile', ordre:11,
  titre:"L'appli bancaire", court:"Appli bancaire",
  carte:"L'appli de la banque d'un côté, le compte banque de la compta de l'autre. Pointe les opérations, trouve les écarts, rapproche les deux soldes.",
  duree:"≈ 10 min · toucher pour relier",
  load,
  render(ctx){
    // ?etape=2 : pointages faits (solution), on arrive directement à l'étape 2
    if(ctx.etape===2 && st.phase===1){ st.pairs=solution(); st.sel=null; st.checked=true; st.phase=2; }
    else if(ctx.etape===1 && st.phase!==1){ st=fresh(); }
    if(!st.done2) AL.setEtape(st.phase);
    draw();
    if(ctx.etape===2 && $('#etape2')) $('#etape2').scrollIntoView();
  }
});
})();
