/* =========================================================
   3. FIN D'EXERCICE (frise de rattachement)
   ========================================================= */
const MOIS = ['juil.','août','sept.','oct.','nov.','déc.','janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.'];
const CUT = 6; // clôture le 31/12/N = après l'indice 5
const TYPES = ["Charge constatée d'avance","Produit constaté d'avance","Charge à payer","Produit à recevoir","Aucune régularisation"];
const EVTS = [
 {titre:"Assurance des locaux", txt:"Le 1er octobre N, l'entreprise paie 1 200 € de prime d'assurance pour un an (1er octobre N → 30 septembre N+1). La totalité a été enregistrée en charge.",
  d:3,f:15,pay:3,payLbl:'payée',total:1200,partN:300,type:0,
  ecr:[{c:'486',l:"Charges constatées d'avance",d:900},{c:'616',l:"Primes d'assurance",cr:900}],
  expl:"3 mois sur 12 concernent N : 300 €. Les 900 € qui couvrent l'année N+1 sont retirés des charges de N et placés à l'actif, en attendant l'an prochain."},
 {titre:"Électricité de décembre", txt:"La facture d'électricité de décembre N (400 € HT, TVA 20 %) n'arrive que le 15 janvier N+1. Rien n'est enregistré au 31 décembre.",
  d:5,f:6,pay:6.5,payLbl:'facture reçue',total:400,partN:400,type:2,
  ecr:[{c:'6061',l:"Fournitures non stockables (eau, énergie)",d:400},{c:'44586',l:"TVA sur factures non parvenues",d:80},{c:'408',l:"Fournisseurs – factures non parvenues",cr:480}],
  expl:"L'électricité a été consommée en décembre : c'est une charge de N, même si la facture arrive plus tard. On l'enregistre dès la clôture, avec une dette envers le fournisseur."},
 {titre:"Loyer encaissé d'avance", txt:"L'entreprise loue un local à une autre société. Le 1er décembre N, elle encaisse 3 000 € de loyer pour décembre, janvier et février. La totalité a été enregistrée en produit.",
  d:5,f:8,pay:5,payLbl:'encaissé',total:3000,partN:1000,type:1,
  ecr:[{c:'7083',l:"Locations diverses",d:2000},{c:'487',l:"Produits constatés d'avance",cr:2000}],
  expl:"Seul le mois de décembre (1 000 €) est gagné en N. Les 2 000 € de janvier et février sont retirés des produits de N et deviennent une dette : l'entreprise doit encore mettre le local à disposition."},
 {titre:"Intérêts d'un placement", txt:"L'entreprise a placé de l'argent sur un compte à terme le 1er juillet N. Les intérêts, 600 € pour un an, seront versés le 30 juin N+1. Rien n'est enregistré au 31 décembre.",
  d:0,f:12,pay:12,payLbl:'versés',total:600,partN:300,type:3,
  ecr:[{c:'5188',l:"Intérêts courus à recevoir",d:300},{c:'768',l:"Autres produits financiers",cr:300}],
  expl:"De juillet à décembre, l'argent a déjà « travaillé » 6 mois : 300 € d'intérêts sont acquis en N, même s'ils ne seront versés qu'en juin N+1."},
 {titre:"Abonnement logiciel", txt:"L'abonnement mensuel au logiciel de facturation de décembre N (50 €) a été facturé, enregistré et payé le 31 décembre N.",
  d:5,f:6,pay:6,payLbl:'payé',total:50,partN:50,type:4,
  ecr:[],
  expl:"Facture de décembre, service consommé en décembre, enregistrée en décembre : tout est déjà rattaché au bon exercice. Pas de régularisation. Savoir dire « rien à faire » fait aussi partie du métier."}
];
const st3 = EVTS.map(()=>({m:'',t:'',done:false,okM:false,okT:false}));

function barHTML(e,s){
  const L=e.d/15*100, W=(e.f-e.d)/15*100;
  const nPart = Math.max(0,Math.min(e.f,CUT)-e.d)/(e.f-e.d)*100;
  const inner = s.done ? `<div class="pN" style="width:${nPart}%"></div><div class="pN1"></div>` : '';
  return `<div class="tl"><div class="tl-cut" style="left:${CUT/15*100}%"><span>clôture 31/12/N</span></div><div class="tl-months">${MOIS.map((m,i)=>`<div>${m}<br><small>${i<6?'N':'N+1'}</small></div>`).join('')}</div>
  <div class="tl-track">${MOIS.map(()=>'<div class="col"></div>').join('')}
    <div class="tl-bar" style="left:${L}%;width:${W}%;${s.done?'':'background:var(--accent-soft);border:1px solid var(--accent)'}">${inner}</div>
    <div class="tl-pay" style="left:${e.pay/15*100}%">${ic('coin')}${e.payLbl}</div>
  </div></div>`;
}
function renderFrise(){
  const nDone=st3.filter(s=>s.done).length, nOk=st3.filter(s=>s.okM&&s.okT).length;
  $('#app').innerHTML = `
  <h1>${ic('cal')} Fin d'exercice : à quelle année appartient chaque opération ?</h1>
  <p class="lead">L'exercice N se termine le 31 décembre. Une charge ou un produit appartient à l'année où il est <b>consommé ou gagné</b>, pas à celle où l'argent circule. Pour chaque opération, la barre montre la période concernée ; la pièce montre quand l'argent ou la facture arrive.</p>
  <div class="legend"><span><i style="background:var(--accent-soft);border:1px solid var(--accent)"></i>période concernée</span><span><i style="background:var(--n)"></i>part de l'exercice N</span><span><i style="background:var(--n1)"></i>part de N+1</span><span style="color:var(--warn)">${ic('coin')} paiement ou facture</span></div>
  ${EVTS.map((e,i)=>{const s=st3[i]; return `<div class="card">
    <h2>${i+1}. ${esc(e.titre)}</h2>
    <p style="margin:.2rem 0 .3rem">${esc(e.txt)}</p>
    ${barHTML(e,s)}
    <div class="ev-form">
      <label>Montant qui concerne l'exercice N (€)<input type="number" min="0" step="1" data-m="${i}" value="${esc(s.m)}" ${s.done?'disabled':''}></label>
      <label>Écriture à passer au 31/12/N<select data-t="${i}" ${s.done?'disabled':''}><option value="">— choisir —</option>${TYPES.map((t,k)=>`<option value="${k}" ${String(s.t)===String(k)?'selected':''}>${t}</option>`).join('')}</select></label>
      ${s.done?`<button class="btn" data-redo="${i}">${ic('reset')} Recommencer</button>`:`<button class="btn primary" data-v="${i}">${ic('check')} Vérifier</button>`}
    </div>
    ${s.done?`<div class="fb ${s.okM&&s.okT?'ok':'ko'}"><h3>${ic(s.okM&&s.okT?'check':'x')} ${s.okM&&s.okT?'Exact.':'Pas tout à fait.'}</h3>
      <p>${ic(s.okM?'check':'x')} Montant de N : ${s.okM?'':'la bonne réponse est '}<b>${eur(e.partN)}</b></p>
      <p>${ic(s.okT?'check':'x')} ${s.okT?'':'Il fallait : '}<b>${TYPES[e.type]}</b></p>
      <p>${esc(e.expl)}</p>
      ${e.ecr.length?`<h3 style="margin-top:.6rem">Écriture d'inventaire au 31/12/N</h3>${tableEcriture(e.ecr)}`:''}</div>`:''}
  </div>`}).join('')}
  ${nDone===EVTS.length?`<div class="card"><h2>Bilan</h2><p><span class="score">${nOk} / ${EVTS.length}</span> opérations correctement rattachées.</p>
   <p class="muted">Retiens la question à se poser : « quand la charge est-elle consommée, ou le produit gagné ? ». La date du paiement ou de la facture ne compte pas. Les quatre régularisations ne sont que les quatre réponses possibles quand ces deux dates ne tombent pas dans la même année.</p></div>`:''}`;
  document.querySelectorAll('[data-m]').forEach(x=>x.oninput=()=>st3[+x.dataset.m].m=x.value);
  document.querySelectorAll('[data-t]').forEach(x=>x.onchange=()=>st3[+x.dataset.t].t=x.value);
  document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const i=+b.dataset.v,s=st3[i],e=EVTS[i];
    if(s.m===''||s.t===''){alert('Indique un montant et choisis une écriture.');return;}
    s.done=true; s.okM=Math.abs(+s.m-e.partN)<0.5; s.okT=+s.t===e.type; const y=scrollY; renderFrise(); scrollTo(0,y);});
  document.querySelectorAll('[data-redo]').forEach(b=>b.onclick=()=>{st3[+b.dataset.redo]={m:'',t:'',done:false};const y=scrollY;renderFrise();scrollTo(0,y);});
}

