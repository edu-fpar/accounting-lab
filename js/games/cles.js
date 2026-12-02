/* =========================================================
   2. CLÉS DE RÉPARTITION (boulangerie)
   ========================================================= */
const PROD = [
  {id:'bag', nom:"Baguette tradition", qte:12000, prix:1.20, mat:0.30},
  {id:'cam', nom:"Pain de campagne bio", qte:2000, prix:4.50, mat:0.90}];
const CLES = {
  mod:{nom:"Heures de main-d'œuvre", u:'h', v:{bag:220,cam:180}},
  four:{nom:"Heures de four", u:'h', v:{bag:160,cam:90}},
  ca:{nom:"Chiffre d'affaires", u:'€', v:{bag:14400,cam:9000}},
  qte:{nom:"Nombre de pains produits", u:'pains', v:{bag:12000,cam:2000}}};
const CHARGES = [
  {id:'ener', nom:"Énergie du four", m:3000},
  {id:'loyer', nom:"Loyer et entretien du fournil", m:2500},
  {id:'sal', nom:"Salaires des boulangers", m:6000},
  {id:'adm', nom:"Administration et vente", m:1500}];
const st2 = {cle:{ener:'qte',loyer:'qte',sal:'qte',adm:'qte'}, arret:{bag:false,cam:false}};

function calc2(){
  const actifs = PROD.filter(p=>!st2.arret[p.id]);
  const r = {}; PROD.forEach(p=>r[p.id]={ind:0,actif:!st2.arret[p.id]});
  CHARGES.forEach(ch=>{
    const k=CLES[st2.cle[ch.id]]; const tot=actifs.reduce((a,p)=>a+k.v[p.id],0);
    actifs.forEach(p=>r[p.id].ind += ch.m*k.v[p.id]/tot);
  });
  PROD.forEach(p=>{const x=r[p.id]; if(!x.actif){x.ca=0;x.dir=0;x.ind=0;x.res=0;return;}
    x.ca=p.qte*p.prix; x.dir=p.qte*p.mat; x.mcd=x.ca-x.dir; x.cout=x.dir+x.ind; x.res=x.ca-x.cout; x.cu=x.cout/p.qte; x.mu=p.prix-x.cu;});
  const indTot = CHARGES.reduce((a,c)=>a+c.m,0);
  const total = PROD.reduce((a,p)=>a+(r[p.id].actif?r[p.id].ca-r[p.id].dir:0),0) - indTot;
  return {r,total,indTot};
}
function renderCles(){
  const {r,total,indTot}=calc2();
  const opt = sel => Object.entries(CLES).map(([k,v])=>`<option value="${k}" ${sel===k?'selected':''}>${v.nom}</option>`).join('');
  const maxAbs = Math.max(...PROD.map(p=>Math.abs(r[p.id].res||0)), Math.abs(total), 1)*1.1;
  const bar = (label,val,muted) => { const z=50, w=Math.abs(val)/maxAbs*50; const left = val>=0? z : z-w;
    return `<div class="bar-wrap"><div class="bar-label">${label}</div><div class="bar-track"><div class="bar-zero" style="left:50%"></div>
    <div class="bar-fill" style="left:${left}%;width:${w}%;background:${muted?'var(--n1)':(val>=0?'var(--ok)':'var(--ko)')}"></div></div>
    <div class="bar-val ${val>=0?'pos':'neg'}">${eur(val)}</div></div>`; };
  const uniq = new Set(Object.values(st2.cle)); const presetOn = uniq.size===1?[...uniq][0]:null;
  const anyStop = st2.arret.bag||st2.arret.cam;
  $('#app').innerHTML = `
  <h1>${ic('scale')} Clés de répartition</h1>
  <p class="lead">La boulangerie <b>Au Bon Levain</b> fabrique deux pains. Les ingrédients se rattachent facilement à chaque pain. Mais le four, le loyer, les salaires des boulangers et l'administration servent aux deux. Comment partager ces charges ? Change la clé et regarde ce qui arrive au résultat de chaque pain.</p>
  <div class="grid2">
    <div class="card"><h2>Les deux produits (un mois)</h2>
      <table><thead><tr><th>Produit</th><th class="num">Quantité</th><th class="num">Prix</th><th class="num">Ingrédients / pain</th></tr></thead><tbody>
      ${PROD.map(p=>`<tr><td>${p.nom}</td><td class="num">${p.qte.toLocaleString('fr-FR')}</td><td class="num">${num(p.prix)} €</td><td class="num">${num(p.mat)} €</td></tr>`).join('')}</tbody></table>
      <h3 style="margin-top:1rem">Ce qu'on sait mesurer pour chaque pain</h3>
      <table><thead><tr><th>Unité de mesure</th><th class="num">Baguette</th><th class="num">Campagne</th></tr></thead><tbody>
      ${Object.values(CLES).map(k=>`<tr><td>${k.nom}</td><td class="num">${k.v.bag.toLocaleString('fr-FR')} ${k.u}</td><td class="num">${k.v.cam.toLocaleString('fr-FR')} ${k.u}</td></tr>`).join('')}</tbody></table>
    </div>
    <div class="card keys"><h2>Les charges communes : ${eur(indTot)}</h2>
      <div class="preset"><span class="muted" style="font-size:.88rem">Une seule clé pour tout :</span>
      ${Object.entries(CLES).map(([k,v])=>`<button class="btn ${presetOn===k?'primary':''}" data-preset="${k}" style="padding:.3rem .6rem;font-size:.82rem">${v.nom}</button>`).join('')}</div>
      <table><thead><tr><th>Charge</th><th class="num">Montant</th><th>Répartie selon…</th></tr></thead><tbody>
      ${CHARGES.map(ch=>`<tr><td>${ch.nom}</td><td class="num">${eur(ch.m)}</td><td><select data-ch="${ch.id}">${opt(st2.cle[ch.id])}</select></td></tr>`).join('')}</tbody></table>
      <p class="muted" style="font-size:.85rem;margin-bottom:0">Tu peux choisir une clé différente pour chaque charge.</p>
    </div>
  </div>
  <div class="grid2">
    ${PROD.map(p=>{const x=r[p.id]; return `<div class="card prod">
      <h3>${p.nom} <label class="switch"><input type="checkbox" data-stop="${p.id}" ${st2.arret[p.id]?'checked':''}> arrêter ce pain</label></h3>
      ${!x.actif?`<p class="muted">Ce pain n'est plus fabriqué. Ses ingrédients disparaissent, mais pas le four, ni le loyer, ni les boulangers…</p>`:`
      <table><tbody>
        <tr><td>Chiffre d'affaires</td><td class="num">${eur(x.ca)}</td></tr>
        <tr><td>− Ingrédients (charges directes)</td><td class="num">${eur(x.dir)}</td></tr>
        <tr><td>− Part des charges communes</td><td class="num">${eur(x.ind)}</td></tr>
        <tr><td><b>Résultat du produit</b></td><td class="num res ${x.res>=0?'pos':'neg'}">${eur(x.res)}</td></tr>
        <tr><td class="muted">Coût de revient d'un pain</td><td class="num muted">${num(x.cu)} € (vendu ${num(p.prix)} €)</td></tr>
      </tbody></table>`}
    </div>`}).join('')}
  </div>
  <div class="card">
    <h2>Résultats</h2>
    ${PROD.map(p=>bar(p.nom,r[p.id].res||0,!r[p.id].actif)).join('')}
    <div style="border-top:1px solid var(--line);margin:.6rem 0"></div>
    ${bar('<b>Toute la boulangerie</b>',total)}
    <p class="muted" style="font-size:.88rem;margin:.6rem 0 0">${anyStop?`Résultat de la boulangerie avec les deux pains : ${eur(PROD.reduce((a,p)=>a+p.qte*(p.prix-p.mat),0)-indTot)}.`:`Essaie toutes les clés : le résultat de la boulangerie ne bouge jamais. Seul son partage entre les pains change.`}</p>
  </div>
  <div class="card"><h2>${ic('bulb')} À toi de réfléchir</h2>
    <details class="q"><summary>1. Avec quelle clé la baguette semble-t-elle perdre de l'argent ? Est-ce que ça veut dire qu'elle n'est pas rentable ?</summary>
      <p>Avec le nombre de pains produits, la baguette « reçoit » 86 % des charges communes, simplement parce qu'on en fabrique beaucoup. Or une baguette mobilise bien moins de four et de main-d'œuvre qu'un gros pain de campagne. Le « déficit » vient de la clé choisie, pas de la baguette.</p></details>
    <details class="q"><summary>2. Arrête la baguette. Que devient le résultat de la boulangerie ? Pourquoi ?</summary>
      <p>Il plonge (environ −5 800 €). Les ingrédients de la baguette disparaissent, mais le loyer, le four et les boulangers restent à payer. Chaque baguette rapportait plus qu'elle ne coûtait en ingrédients (marge sur coûts directs : 10 800 €) : c'est cette contribution qu'on perd. Un coût de revient complet ne suffit pas pour décider d'abandonner un produit.</p></details>
    <details class="q"><summary>3. Quelle clé choisirais-tu pour chaque charge ? Défends ton choix.</summary>
      <p>Il n'y a pas une seule bonne réponse, mais des choix plus ou moins défendables. Une piste : l'énergie selon les heures de four, les salaires selon les heures de main-d'œuvre, le loyer selon l'occupation (ici, les heures de four sont une approximation), l'administration selon le chiffre d'affaires. Le critère : la clé doit refléter ce qui <i>cause</i> la charge. Une clé facile à mesurer mais sans lien avec la charge produit des coûts trompeurs.</p></details>
  </div>`;
  document.querySelectorAll('[data-ch]').forEach(s=>s.onchange=()=>{st2.cle[s.dataset.ch]=s.value;renderCles();});
  document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{CHARGES.forEach(c=>st2.cle[c.id]=b.dataset.preset);renderCles();});
  document.querySelectorAll('[data-stop]').forEach(c=>c.onchange=()=>{st2.arret[c.dataset.stop]=c.checked; if(st2.arret.bag&&st2.arret.cam){st2.arret[c.dataset.stop==='bag'?'cam':'bag']=false;} renderCles();});
}

