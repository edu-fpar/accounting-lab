/* =========================================================
   5. L'APPLI BANCAIRE (rapprochement)
   ========================================================= */
const SOLDE_INIT = 8000;
const BQ = [
 {id:'B1',d:'02/12',l:'VIR MARTIN SARL',s:'Virement reçu',m:2400,av:'MS',col:'#2f9e6a'},
 {id:'B2',d:'06/12',l:'PRLV FARINOR',s:'Prélèvement',m:-1520,av:'FA',col:'#c27c0e'},
 {id:'B3',d:'10/12',l:'PRLV SCI DES LILAS',s:'Prélèvement',m:-900,av:'SL',col:'#6a5acd'},
 {id:'B4',d:'16/12',l:'REMISE CHQ DUBOIS',s:'Remise de chèque',m:650,av:'DU',col:'#2f9e6a'},
 {id:'B5',d:'22/12',l:'VIR M. PETIT',s:'Virement reçu',m:1100,av:'PE',col:'#2f9e6a'},
 {id:'B6',d:'27/12',l:'PRLV AXA ASSURANCES',s:'Prélèvement',m:-150,av:'AX',col:'#1f5fbf'},
 {id:'B9',d:'29/12',l:'CB TOTAL ENERGIES',s:'Paiement carte',m:-150,av:'TE',col:'#d6453d'},
 {id:'B7',d:'31/12',l:'FRAIS TENUE DE COMPTE',s:'Frais bancaires',m:-18,av:'€',col:'#7a8599'},
 {id:'B8',d:'31/12',l:'VIR BERNARD TRAITEUR',s:'Virement reçu',m:300,av:'BT',col:'#2f9e6a'}];
const LV = [
 {id:'L1',d:'02/12',l:'Règlement client Martin',m:2400},
 {id:'L2',d:'05/12',l:'Fournisseur Farinor, facture F-881',m:-1250},
 {id:'L3',d:'10/12',l:'Loyer de décembre',m:-900},
 {id:'L4',d:'15/12',l:'Chèque client Dubois',m:650},
 {id:'L5',d:'18/12',l:'Chèque n° 4512, Garage Lemoine',m:-380},
 {id:'L6',d:'22/12',l:'Règlement client Petit',m:1100},
 {id:'L7',d:'28/12',l:'Assurance AXA, décembre',m:-150},
 {id:'L8',d:'30/12',l:'Remise chèque client Roux',m:500}];
const BQ_OK = {B1:'L1',B2:'L2',B3:'L3',B4:'L4',B5:'L6',B6:'L7'};
const ITEMS5 = [
 {id:'L5',src:'Seulement en compta',l:"Chèque n° 4512 au Garage Lemoine",m:-380,ok:'banque',
  expl:"Chèque émis et enregistré, mais le garage ne l'a pas encore déposé. La banque le passera en janvier : la compta est juste, on ne la touche pas."},
 {id:'L8',src:'Seulement en compta',l:"Remise du chèque client Roux",m:500,ok:'banque',
  expl:"Chèque déposé le 30/12, crédité par la banque début janvier. Rien à corriger dans la compta."},
 {id:'B7',src:'Seulement à la banque',l:"Frais de tenue de compte",m:-18,ok:'compta',
  expl:"On découvre les frais en lisant le relevé : il faut les enregistrer.",
  ecr:[{c:'627',l:'Services bancaires',d:18},{c:'512',l:'Banque',cr:18}]},
 {id:'B8',src:'Seulement à la banque',l:"Virement reçu de Bernard Traiteur",m:300,ok:'compta',
  expl:"Un client a payé, mais personne ne l'a saisi.",
  ecr:[{c:'512',l:'Banque',d:300},{c:'411',l:'Clients – Bernard Traiteur',cr:300}]},
 {id:'B9',src:'Seulement à la banque',l:"Carte bancaire Total Énergies",m:-150,ok:'compta',
  expl:"Même montant que l'assurance, mais ce n'est pas la même opération : un plein de carburant payé par carte, jamais enregistré (TVA ignorée pour simplifier).",
  ecr:[{c:'6061',l:'Fournitures non stockables (carburant)',d:150},{c:'512',l:'Banque',cr:150}]},
 {id:'E',src:'Écart sur une paire',l:"Farinor : 1 520 € à la banque, 1 250 € en compta",m:-270,ok:'compta',
  expl:"Les chiffres 5 et 2 ont été inversés à la saisie. Astuce de pro : un écart divisible par 9 (270 = 9 × 30) trahit souvent une inversion de chiffres. La facture Farinor confirme 1 520 €.",
  ecr:[{c:'401',l:'Fournisseurs – Farinor',d:270},{c:'512',l:'Banque',cr:270}]}];
const PAIRCOL = ['#e8590c','#7048e8','#0ca678','#d6336c','#1c7ed6','#f59f00','#495057','#20c997'];
let st5 = {sel:null, pairs:[], phase:1, checked:false, place:{}, done2:false, solved:false};
const sumM = a => a.reduce((s,x)=>s+x.m,0);
const sgn = m => (m>0?'+ ':'− ')+num(Math.abs(m))+' €';

function renderBanque(){
  const pairOf = (side,id) => st5.pairs.find(p=>p[side]===id);
  const colOf = p => PAIRCOL[p.c % PAIRCOL.length];
  const pairOk = p => BQ_OK[p.b]===p.l;
  const soldeB = SOLDE_INIT+sumM(BQ), soldeL = SOLDE_INIT+sumM(LV);
  const tag = (p) => `<span class="pairtag" style="background:${colOf(p)}">${p.n}</span>`;
  const ecartTag = p => { const b=BQ.find(x=>x.id===p.b), l=LV.find(x=>x.id===p.l); return b.m!==l.m?`<div class="warn-ecart">${ic('alert')} écart ${num(Math.abs(b.m-l.m))} €</div>`:''; };
  const txs = BQ.map(t=>{const p=pairOf('b',t.id); const s=st5.sel&&st5.sel.side==='b'&&st5.sel.id===t.id;
    return `<div class="tx ${s?'sel':''} ${p&&st5.checked&&!pairOk(p)?'badpair':''}" data-b="${t.id}" style="${p?`border-left:5px solid ${colOf(p)}`:'border-left:5px solid transparent'}">
      <div class="avatar" style="background:${t.col}">${t.av}</div>
      <div class="lbl"><b>${t.l}</b><small>${t.d} · ${t.s}</small>${p?ecartTag(p):''}</div>
      <div class="amt ${t.m>0?'plus':''}">${t.m>0?'+':'−'}${num(Math.abs(t.m))} €</div>${p?tag(p):''}</div>`}).join('');
  const lrows = LV.map(t=>{const p=pairOf('l',t.id); const s=st5.sel&&st5.sel.side==='l'&&st5.sel.id===t.id;
    return `<tr data-l="${t.id}" class="${s?'sel':''} ${p&&st5.checked&&!pairOk(p)?'badpair':''}"><td style="border-left:5px solid ${p?colOf(p):'transparent'}">${t.d}</td><td>${esc(t.l)}</td>
      <td class="num">${t.m>0?num(t.m):''}</td><td class="num">${t.m<0?num(-t.m):''}</td><td>${p?tag(p):''}</td></tr>`}).join('');
  const nOk = st5.pairs.filter(pairOk).length, nTot = Object.keys(BQ_OK).length;
  const allGood = nOk===nTot && st5.pairs.length===nTot;
  let etape2 = '';
  if(st5.phase===2){
    const rows = ITEMS5.map(it=>{const v=st5.place[it.id]; const ok=st5.done2 && v===it.ok;
      return `<div class="place-row"><div class="lbl"><b>${esc(it.l)}</b><br><span class="tag">${it.src}</span> <span class="muted">${sgn(it.m)}</span></div>
      <div class="seg"><button data-p="${it.id}" data-v="compta" class="${v==='compta'?'on':''}" ${st5.done2?'disabled':''}>Corriger la compta</button><button data-p="${it.id}" data-v="banque" class="${v==='banque'?'on':''}" ${st5.done2?'disabled':''}>Attendre la banque</button></div>
      ${st5.done2?`<div style="flex-basis:100%" class="fb ${ok?'ok':'ko'}"><p>${ic(ok?'check':'x')} <b>${it.ok==='compta'?'Corriger la compta':'Attendre la banque'}</b>. ${esc(it.expl)}</p>${it.ecr?tableEcriture(it.ecr):''}</div>`:''}</div>`}).join('');
    const ready = ITEMS5.every(it=>st5.place[it.id]);
    const cB = ITEMS5.filter(i=>i.ok==='banque'), cC = ITEMS5.filter(i=>i.ok==='compta');
    const fin = SOLDE_INIT+sumM(BQ)+sumM(cB);
    etape2 = `<div class="card" id="etape2"><h2>Étape 2 · Que faire de ce qui reste ?</h2>
      <p class="muted">Pour chaque opération sans partenaire : faut-il <b>la saisir (ou la corriger) dans la compta</b>, ou est-ce juste que <b>la banque ne l'a pas encore passée</b> ?</p>
      ${rows}
      ${st5.done2?'':`<div class="actions"><button class="btn primary" id="v2" ${ready?'':'disabled'}>${ic('check')} Vérifier</button></div>`}
      ${st5.done2?`<h2 style="margin-top:1.4rem">L'état de rapprochement</h2><div class="rap">
        <div><table><tbody><tr><td>Solde selon la banque</td><td class="num">${num(soldeB)}</td></tr>
          ${cB.map(i=>`<tr><td>${esc(i.l)}</td><td class="num">${sgn(i.m)}</td></tr>`).join('')}</tbody>
          <tfoot><tr><td>Solde rapproché</td><td class="num">${num(fin)}</td></tr></tfoot></table></div>
        <div><table><tbody><tr><td>Solde selon la compta (512)</td><td class="num">${num(soldeL)}</td></tr>
          ${cC.map(i=>`<tr><td>${esc(i.l)}</td><td class="num">${sgn(i.m)}</td></tr>`).join('')}</tbody>
          <tfoot><tr><td>Solde rapproché</td><td class="num">${num(soldeL+sumM(cC))}</td></tr></tfoot></table></div></div>
        <div class="fb ok"><p>${ic('check')} Les deux côtés arrivent au même solde : la banque et la compta racontent la même histoire. Les écritures ci-dessus sont à passer dans la compta ; le reste se réglera tout seul en janvier.</p></div>`:''}
    </div>`;
  }
  $('#app').innerHTML = `
  <h1>${ic('bank')} L'appli bancaire</h1>
  <p class="lead">Fin décembre. À gauche, l'appli de la banque de la boulangerie, comme sur ton téléphone. À droite, le compte <b>512 Banque</b> tenu dans la compta. Les deux soldes ne sont pas égaux : trouve pourquoi.</p>
  <div class="page-split">
    ${phone(`<div class="avatar" style="background:#1d3fb8">${ic('bank')}</div><div><b>Ma Banque Pro</b><small>Au Bon Levain · décembre</small></div>`,
      `<div class="bank-top"><small>Solde au 31/12</small><div class="solde">${num(soldeB)} €</div><small>Solde au 01/12 : ${num(SOLDE_INIT)} €</small></div>${txs}`,'','bank-phone')}
    <div>
      <div class="card"><h2>Étape 1 · Pointer</h2>
        <p style="margin:.2rem 0">Touche une opération dans l'appli, puis la même dans le grand livre : elles prennent la même couleur. Touche une opération pointée pour défaire la paire.</p>
        <p class="muted" style="margin:.2rem 0">${st5.pairs.length} paire(s) formée(s)${st5.sel?` · <b>une opération ${st5.sel.side==='b'?'de la banque':'de la compta'} attend sa partenaire</b>`:''}</p>
        ${st5.checked&&st5.phase===1?`<div class="fb ${allGood?'ok':'ko'}"><p>${ic(allGood?'check':'x')} ${nOk} paire(s) juste(s) sur ${nTot} attendues${st5.pairs.length-nOk?`, ${st5.pairs.length-nOk} paire(s) fausse(s) entourée(s) en rouge`:''}.</p>
          ${allGood?'<p>Une paire n\'a pas le même montant des deux côtés : on la garde, c\'est la même opération, mais l\'écart sera à expliquer.</p>':'<p>Regarde les libellés et les dates, pas seulement les montants : deux opérations peuvent avoir le même montant sans être la même.</p>'}</div>`:''}
        <div class="actions">
          ${st5.phase===1?`<button class="btn primary" id="v1" ${st5.pairs.length?'':'disabled'}>${ic('check')} Vérifier mes pointages</button>
          ${st5.checked&&!allGood?`<button class="btn" id="sol1">${ic('bulb')} Voir la solution</button>`:''}
          ${allGood&&st5.checked?`<button class="btn primary" id="go2">Étape 2 ${ic('right')}</button>`:''}`:''}
          <button class="btn" id="reset5">${ic('reset')} Tout recommencer</button>
        </div>
      </div>
      <div class="card"><h2>Grand livre · 512 Banque</h2>
        <table class="ledger"><thead><tr><th>Date</th><th>Libellé</th><th class="num">Débit</th><th class="num">Crédit</th><th></th></tr></thead>
        <tbody><tr class="muted"><td>01/12</td><td>Solde à nouveau</td><td class="num">${num(SOLDE_INIT)}</td><td></td><td></td></tr>${lrows}
        <tr><td></td><td><b>Solde au 31/12</b></td><td class="num"><b>${num(soldeL)}</b></td><td></td><td></td></tr></tbody></table>
        <p class="muted" style="font-size:.82rem;margin:.6rem 0 0">Dans l'appli, + = l'argent entre. Dans le compte 512, l'argent qui entre est au <b>débit</b>.</p>
      </div>
      ${etape2}
    </div>
  </div>`;
  const pick = (side,id) => {
    if(st5.phase!==1) return;
    const p = pairOf(side,id);
    if(p){ st5.pairs=st5.pairs.filter(x=>x!==p); st5.checked=false; return renderBanque(); }
    if(st5.sel && st5.sel.side===side){ st5.sel = st5.sel.id===id?null:{side,id}; return renderBanque(); }
    if(st5.sel){ const used=new Set(st5.pairs.map(x=>x.c)); let c=0; while(used.has(c)) c++;
      const pair = side==='b'?{b:id,l:st5.sel.id}:{b:st5.sel.id,l:id};
      pair.c=c; pair.n=c+1; st5.pairs.push(pair); st5.sel=null; st5.checked=false; return renderBanque(); }
    st5.sel={side,id}; renderBanque();
  };
  document.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>pick('b',x.dataset.b));
  document.querySelectorAll('[data-l]').forEach(x=>x.onclick=()=>pick('l',x.dataset.l));
  const keep = () => { const y=scrollY, ph=$('#bank-phone .phone-body'), py=ph?ph.scrollTop:0; return ()=>{scrollTo(0,y); const q=$('#bank-phone .phone-body'); if(q) q.scrollTop=py;}; };
  // conserve la position de défilement à chaque nouveau rendu
  if($('#v1')) $('#v1').onclick=()=>{st5.checked=true;const r=keep();renderBanque();r();};
  if($('#sol1')) $('#sol1').onclick=()=>{st5.pairs=Object.entries(BQ_OK).map(([b,l],i)=>({b,l,c:i,n:i+1}));st5.sel=null;st5.checked=true;const r=keep();renderBanque();r();};
  if($('#go2')) $('#go2').onclick=()=>{st5.phase=2;renderBanque();$('#etape2').scrollIntoView({behavior:'smooth'});};
  document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{st5.place[b.dataset.p]=b.dataset.v;const r=keep();renderBanque();r();});
  if($('#v2')) $('#v2').onclick=()=>{st5.done2=true;const r=keep();renderBanque();r();};
  $('#reset5').onclick=()=>{st5={sel:null,pairs:[],phase:1,checked:false,place:{},done2:false};renderBanque();};
}
// garder la position quand on pointe (le rendu remplace toute la page)
const _renderBanque = renderBanque;
renderBanque = function(){ const y=scrollY, ph=document.querySelector('#bank-phone .phone-body'), py=ph?ph.scrollTop:0; _renderBanque(); if(location.hash==='#banque'){ scrollTo(0,y); const q=document.querySelector('#bank-phone .phone-body'); if(q) q.scrollTop=py; } };

