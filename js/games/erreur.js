/* =========================================================
   1. ERREUR D'ABORD
   ========================================================= */
const CAS = [
 { titre:"Achat d'un ordinateur",
   enonce:"Le 12 mars, l'entreprise achète un ordinateur portable pour le service comptable : 1 200 € HT, TVA 20 %. Paiement immédiat par virement.",
   lignes:[
     {c:'6063',l:"Fournitures d'entretien et de petit équipement",d:1200},
     {c:'44566',l:"TVA déductible sur autres biens et services",d:240},
     {c:'512',l:"Banque",cr:1440}],
   fautives:[0,1],
   options:[
     "L'écriture n'est pas équilibrée : le total des débits ne correspond pas au crédit.",
     "Un ordinateur de 1 200 € HT, utilisé plusieurs années, est une immobilisation, pas une charge ; la TVA correspondante est donc une TVA sur immobilisations.",
     "La TVA aurait dû être enregistrée au crédit, puisqu'elle est payée au fournisseur.",
     "Il fallait passer par le compte fournisseur 401 avant de payer."],
   bonne:1,
   indice:"Demande-toi combien de temps l'entreprise va se servir de cet ordinateur, et ce que cela change pour le résultat de l'année.",
   correction:[
     {c:'2183',l:"Matériel de bureau et matériel informatique",d:1200},
     {c:'44562',l:"TVA déductible sur immobilisations",d:240},
     {c:'512',l:"Banque",cr:1440}],
   explication:"Un bien destiné à servir durablement l'entreprise est inscrit à l'actif, puis amorti sur sa durée d'utilisation. En charge, il réduirait le résultat de 1 200 € d'un coup et disparaîtrait du bilan. L'administration fiscale tolère de passer en charge le petit matériel de moins de 500 € HT ; ce n'est pas le cas ici. Note : l'écriture fautive est parfaitement équilibrée. Un logiciel l'aurait acceptée sans rien dire."},
 { titre:"Vente avec remise",
   enonce:"Vente de marchandises à un client : prix catalogue 5 000 € HT, remise de 10 % accordée sur la facture, TVA 20 %. Le client paiera à 30 jours.",
   lignes:[
     {c:'411',l:"Clients",d:5400},
     {c:'709',l:"Rabais, remises et ristournes accordés",d:500},
     {c:'707',l:"Ventes de marchandises",cr:5000},
     {c:'44571',l:"TVA collectée",cr:900}],
   fautives:[1,2],
   options:[
     "La TVA est mal calculée : elle aurait dû porter sur 5 000 €.",
     "Le client aurait dû être crédité, puisqu'il nous doit de l'argent.",
     "Une remise accordée sur la facture d'origine ne s'enregistre pas : la vente est comptabilisée directement pour le montant net (4 500 €).",
     "La remise est une charge financière, à enregistrer en 665."],
   bonne:2,
   indice:"Le compte 709 sert aux réductions accordées après coup, sur une facture d'avoir. Ici, quand la remise a-t-elle été accordée ?",
   correction:[
     {c:'411',l:"Clients",d:5400},
     {c:'707',l:"Ventes de marchandises",cr:4500},
     {c:'44571',l:"TVA collectée",cr:900}],
   explication:"Les réductions commerciales qui figurent sur la facture initiale ne sont pas comptabilisées : on enregistre le net commercial. Le compte 709 est réservé aux réductions obtenues hors facture (avoir, ristourne de fin d'année). Le chiffre d'affaires de l'écriture fautive (5 000 €) est surévalué ; le résultat, lui, est identique. C'est ce genre d'erreur qui fausse les ratios sans changer le bas du compte de résultat."},
 { titre:"Salaire du mois",
   enonce:"Le salaire de mars d'une employée : salaire brut 2 000 €, cotisations salariales retenues 440 €, net à payer 1 560 €. (On ne traite ici que la part salariale.)",
   lignes:[
     {c:'641',l:"Rémunérations du personnel",d:1560},
     {c:'421',l:"Personnel – rémunérations dues",cr:1560}],
   fautives:[0],
   options:[
     "La charge de personnel est le salaire brut (2 000 €). Les cotisations retenues sont une dette envers les organismes sociaux (431), pas une économie pour l'entreprise.",
     "Il fallait enregistrer la charge en 421 et la dette en 641.",
     "Le net à payer devrait être porté directement en banque.",
     "L'écriture est juste : l'entreprise ne verse que 1 560 € à l'employée."],
   bonne:0,
   indice:"Les 440 € de cotisations disparaissent-ils vraiment ? Qui va les recevoir ?",
   correction:[
     {c:'641',l:"Rémunérations du personnel",d:2000},
     {c:'431',l:"Sécurité sociale",cr:440},
     {c:'421',l:"Personnel – rémunérations dues",cr:1560}],
   explication:"L'entreprise retient 440 € sur le salaire, mais elle devra les reverser à l'URSSAF : le coût pour elle est bien de 2 000 €. En ne comptant que le net, on sous-estime les charges et on oublie une dette. Erreur fréquente chez les étudiants qui raisonnent « argent sorti de la banque »."},
 { titre:"Facture de formation",
   enonce:"L'entreprise est un organisme de formation déclaré. Elle facture une formation professionnelle de 3 000 € à un client. Ce type de formation est exonéré de TVA. La saisie a été faite avec le code TVA par défaut du logiciel (20 %).",
   lignes:[
     {c:'411',l:"Clients",d:3600},
     {c:'706',l:"Prestations de services",cr:3000},
     {c:'44571',l:"TVA collectée",cr:600}],
   fautives:[0,2],
   options:[
     "Le compte 706 est faux : une formation est une vente de marchandises (707).",
     "La TVA aurait dû être déductible (44566), pas collectée.",
     "L'écriture est juste : le logiciel applique automatiquement le bon taux.",
     "L'opération est exonérée : il n'y a pas de TVA à collecter, et le client ne doit que 3 000 €. Le code TVA par défaut ne convenait pas à cette opération."],
   bonne:3,
   indice:"Le logiciel a appliqué la règle qu'on lui a donnée. Était-ce la bonne règle pour cette opération ?",
   correction:[
     {c:'411',l:"Clients",d:3000},
     {c:'706',l:"Prestations de services",cr:3000}],
   explication:"C'est une erreur de paramétrage, pas de calcul : le logiciel a fait exactement ce qu'on lui demandait. Conséquences : une facture fausse envoyée au client (600 € de trop) et une TVA déclarée à tort. Savoir cliquer ne suffit pas : il faut savoir quel code choisir, et pourquoi."}
];
const st1 = CAS.map(()=>({sel:new Set(),opt:null,done:false,just:'',hint:false,okL:false,okO:false}));
let iCas = 0;

function tableEcriture(lignes, opts={}){
  const td=lignes.reduce((a,x)=>a+(x.d||0),0), tc=lignes.reduce((a,x)=>a+(x.cr||0),0);
  return `<table><thead><tr><th>Compte</th><th>Intitulé</th><th class="num">Débit</th><th class="num">Crédit</th></tr></thead><tbody>
  ${lignes.map((x,i)=>`<tr data-i="${i}" class="${opts.cls?opts.cls(i):''}"><td class="acc">${x.c}</td><td>${esc(x.l)}</td><td class="num">${num(x.d)}</td><td class="num">${num(x.cr)}</td></tr>`).join('')}
  <tr><td></td><td class="muted">Totaux</td><td class="num"><b>${num(td)}</b></td><td class="num"><b>${num(tc)}</b></td></tr></tbody></table>`;
}

function renderErreur(){
  const c=CAS[iCas], s=st1[iCas];
  const cls = i => {
    if(!s.done) return 'pick'+(s.sel.has(i)?' sel':'');
    const f=c.fautives.includes(i), p=s.sel.has(i);
    return f&&p?'good':(!f&&p?'bad':(f&&!p?'missed':''));
  };
  const dots = CAS.map((x,i)=>{const z=st1[i];const k=z.done?((z.okL&&z.okO)?'ok':'ko'):'';return `<button class="dot ${k} ${i===iCas?'on':''}" data-go="${i}" title="${esc(x.titre)}">${i+1}</button>`}).join('');
  $('#app').innerHTML = `
  <h1>${ic('alert')} Erreur d'abord</h1>
  <p class="lead">Chaque écriture ci-dessous a été saisie par un stagiaire. Elle est <b>équilibrée</b> et le logiciel l'a acceptée. Pourtant, elle est fausse. À toi de trouver où, et pourquoi.</p>
  <div class="case-head"><div class="dots">${dots}</div><span class="tag">Cas ${iCas+1} sur ${CAS.length}</span></div>
  <div class="card">
    <h2>${esc(c.titre)}</h2>
    <div class="enonce">${esc(c.enonce)}</div>
    <div class="step"><span class="n">1</span> Clique sur la ou les lignes qui posent problème</div>
    <div id="ecr">${tableEcriture(c.lignes,{cls})}</div>
    <div class="step"><span class="n">2</span> Quel est le diagnostic ?</div>
    <div class="opts">${c.options.map((o,i)=>{
      let k=''; if(s.done){ if(i===c.bonne) k='good'; else if(i===s.opt) k='bad'; }
      return `<label class="opt ${k}"><input type="radio" name="opt" value="${i}" ${s.opt===i?'checked':''} ${s.done?'disabled':''}> <span>${esc(o)}</span></label>`}).join('')}</div>
    <div class="step"><span class="n">3</span> Justifie en une phrase, comme si tu l'expliquais au stagiaire <span class="tag">facultatif</span></div>
    <textarea id="just" placeholder="Cette écriture est fausse parce que…" ${s.done?'readonly':''}>${esc(s.just)}</textarea>
    ${s.hint&&!s.done?`<div class="fb hint"><h3>${ic('bulb')} Indice</h3><p>${esc(c.indice)}</p></div>`:''}
    <div class="actions">
      ${s.done?'':`<button class="btn" id="hint">${ic('bulb')} Indice</button>
      <button class="btn primary" id="verif" ${(s.sel.size&&s.opt!==null)?'':'disabled'}>${ic('check')} Vérifier</button>`}
      ${s.done?`<button class="btn" id="redo">${ic('reset')} Recommencer ce cas</button>`:''}
      <span style="flex:1"></span>
      <button class="btn" id="prev" ${iCas===0?'disabled':''}>${ic('left')} Précédent</button>
      <button class="btn ${s.done?'primary':''}" id="next" ${iCas===CAS.length-1?'disabled':''}>Suivant ${ic('right')}</button>
    </div>
    ${s.done?feedback1(c,s):''}
  </div>
  ${CAS.every((x,i)=>st1[i].done)?bilan1():''}`;
  if(!s.done){
    document.querySelectorAll('#ecr tr[data-i]').forEach(tr=>tr.onclick=()=>{const i=+tr.dataset.i;s.sel.has(i)?s.sel.delete(i):s.sel.add(i);s.just=$('#just').value;renderErreur();});
    document.querySelectorAll('input[name=opt]').forEach(r=>r.onchange=()=>{s.opt=+r.value;s.just=$('#just').value;renderErreur();});
    $('#hint').onclick=()=>{s.hint=true;s.just=$('#just').value;renderErreur();};
    $('#verif').onclick=()=>{
      s.just=$('#just').value; s.done=true;
      s.okL = c.fautives.length===s.sel.size && c.fautives.every(i=>s.sel.has(i));
      s.okO = s.opt===c.bonne; renderErreur();
    };
  } else $('#redo').onclick=()=>{st1[iCas]={sel:new Set(),opt:null,done:false,just:'',hint:false};renderErreur();};
  $('#just').oninput=e=>s.just=e.target.value;
  $('#prev').onclick=()=>{iCas--;renderErreur();};
  $('#next').onclick=()=>{iCas++;renderErreur();};
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{iCas=+b.dataset.go;renderErreur();});
}
function feedback1(c,s){
  const all=s.okL&&s.okO;
  return `<div class="fb ${all?'ok':'ko'}"><h3>${ic(all?'check':'x')} ${all?'Bien vu !':'Pas tout à fait.'}</h3>
   <p>${ic(s.okL?'check':'x')} Lignes : ${s.okL?'tu as repéré exactement les lignes fautives.':'les lignes fautives sont encadrées en rouge pointillé ; en rouge plein, une ligne que tu as marquée à tort.'}</p>
   <p>${ic(s.okO?'check':'x')} Diagnostic : ${s.okO?'correct.':'le bon diagnostic est surligné en vert.'}</p></div>
   <div class="fb info"><h3>${ic('check')} L'écriture correcte</h3>${tableEcriture(c.correction)}<p style="margin-top:.7rem">${esc(c.explication)}</p></div>`;
}
function bilan1(){
  const n=st1.filter(z=>z.okL&&z.okO).length;
  return `<div class="card"><h2>Bilan</h2><p><span class="score">${n} / ${CAS.length}</span> cas entièrement réussis.</p>
  <p class="muted">Point commun des quatre écritures : elles étaient toutes équilibrées. L'équilibre débit = crédit ne prouve rien sur la justesse d'une écriture ; c'est le choix des comptes et des montants qui demande un raisonnement.</p></div>`;
}

