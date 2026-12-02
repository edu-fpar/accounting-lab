/* =========================================================
   9. PHOTO OU FILM ? (bilan ou compte de résultat)
   ========================================================= */
const PF_COL = {cash:'#2f9e6a', stock:'#e8a33d', matos:'#5b7cfa', creance:'#16a3b8', apport:'#8b5cf6', dette:'#e0607e', res:'#f97316'};
const PF_ACT = ['cash','stock','matos','creance'], PF_PAS = ['apport','dette','res'];
const UNIS = {
 vinted:{titre:"Ta boutique de seconde main", sous:"Tu revends des fringues en ligne, comme sur Vinted.", emo:'👕', grad:'linear-gradient(135deg,#09b1ba,#065f6b)',
  lbl:{cash:'Argent dispo',stock:'Fringues en stock',matos:'Ring light',creance:'À recevoir',apport:'Ton apport',dette:'Dû à ton frère',res:'Résultat du mois'},
  ev:[
   {e:'🐷',t:"Tu mets 60 € de tes économies pour lancer ta boutique.",d:{cash:60,apport:60},ok:'photo',x:"Mettre ton propre argent, ce n'est pas gagner : il change juste de poche. La photo change, le film du mois reste vide."},
   {e:'📦',t:"Tu achètes un lot de 5 sweats pour 40 € (8 € pièce).",d:{cash:-40,stock:40},ok:'photo',x:"Tu n'as rien perdu : tes 40 € sont devenus 5 sweats. Tant qu'ils ne sont pas vendus, c'est du stock, dans la photo."},
   {e:'🤝',t:"Ton frère te prête 30 € pour acheter une ring light.",d:{cash:30,dette:30},ok:'photo',x:"Un prêt n'est pas un gain : tu as 30 € de plus, mais tu les dois. Photo : plus d'argent, et une dette en face."},
   {e:'💡',t:"Tu achètes la ring light : 30 €.",d:{cash:-30,matos:30},ok:'photo',x:"L'argent devient du matériel qui va servir des mois. Ce n'est pas une perte du mois : c'est un échange."},
   {e:'🛍️',t:"Tu vends 3 sweats à 25 € chacun.",film:[{l:'Ventes de 3 sweats',v:75},{l:'Coût des 3 sweats vendus',v:-24}],d:{cash:75,stock:-24},ok:'film',x:"Là, tu t'enrichis : 75 € de ventes, moins les 24 € que ces 3 sweats t'avaient coûté = 51 € gagnés. C'est dans le film, et le résultat monte dans la photo."},
   {e:'🚀',t:"Tu paies 6 € pour mettre tes annonces en avant.",film:[{l:'Mise en avant des annonces',v:-6}],d:{cash:-6},ok:'film',x:"Ces 6 € sont partis pour de bon, sans rien laisser en échange de durable : c'est une charge du mois."},
   {e:'↩️',t:"Tu rembourses les 30 € à ton frère.",d:{cash:-30,dette:-30},ok:'photo',x:"Rembourser n'est pas perdre : tu as moins d'argent, mais aussi moins de dette. Le film ne bouge pas."},
   {e:'⏳',t:"Fin du mois : ta ring light s'use. On estime qu'elle perd 2 € de valeur.",film:[{l:'Usure de la ring light',v:-2}],d:{matos:-2},ok:'film',x:"Pas un centime ne sort, et pourtant c'est une perte du mois : ton matériel vaut moins. C'est l'amortissement."},
   {e:'🍿',t:"Tu prends 20 € dans la caisse de la boutique pour aller au ciné.",d:{cash:-20,apport:-20},ok:'photo',x:"Piège ! Ce n'est pas une dépense de la boutique : tu reprends une partie de ton apport. La boutique n'a rien perdu, c'est toi qui te sers."}],
  fin:"Ton film du mois dit <b>+43 €</b>. Et pourtant, ton argent dispo est passé de 60 € à <b>39 €</b>. Où est la différence ? Dans ton stock, ta ring light… et le ciné."},
 paris:{titre:"Ton compte de paris sportifs", sous:"Tu paries sur le foot. On va voir si tu gagnes vraiment.", emo:'⚽', grad:'linear-gradient(135deg,#0d1b2a,#1f8a4c)',
  lbl:{cash:'Solde du compte',stock:'Stock',matos:'Matériel',creance:'À recevoir',apport:'Ton argent déposé',dette:'Dettes',res:'Résultat du mois'},
  ev:[
   {e:'💳',t:"Tu déposes 50 € sur ton compte de paris.",d:{cash:50,apport:50},ok:'photo',x:"Déposer, ce n'est pas gagner : ton argent change juste de poche. La photo change, le film reste vide."},
   {e:'❌',t:"10 € sur le PSG. Ils perdent 2-0.",film:[{l:'Pari PSG perdu',v:-10}],d:{cash:-10},ok:'film',x:"Une perte, une vraie : c'est dans le film du mois."},
   {e:'✅',t:"20 € sur Lens à la cote 3. GAGNÉ : tu récupères 60 € !",film:[{l:'Pari Lens gagné',v:40}],d:{cash:40},ok:'film',x:"Tu n'as pas gagné 60 €, mais 40 € : les 20 € de mise étaient déjà à toi. Le film n'enregistre que l'enrichissement."},
   {e:'🎰',t:"Combiné de 5 matchs, 35 € misés. Le dernier match fait nul.",film:[{l:'Combiné perdu',v:-35}],d:{cash:-35},ok:'film',x:"Perte de 35 €. Le film du mois commence à piquer."},
   {e:'🏧',t:"Tu retires 40 € vers ton compte en banque.",d:{cash:-40,apport:-40},ok:'photo',x:"Retirer, ce n'est pas perdre : tu reprends ton argent. Le solde baisse, le film ne bouge pas."},
   {e:'🔁',t:"Tu redéposes 30 € « pour te refaire ».",d:{cash:30,apport:30},ok:'photo',x:"Remettre de l'argent n'efface pas la perte : ton solde remonte, mais le film reste le même. Tu as juste remis de l'argent dans la machine."}],
  fin:"Ton solde affiche <b>35 €</b> et tu as eu un gros gain sur Lens… mais ton film du mois dit <b>−5 €</b>. Le compte de résultat ne retient pas le meilleur moment : il fait la somme de tout le mois. (Et c'est pour ça que les sites de paris gagnent.)"},
 musique:{titre:"Tes prods de beatmaker", sous:"Tu composes des instrus et tu les vends en ligne.", emo:'🎧', grad:'linear-gradient(135deg,#7c3aed,#db2777)',
  lbl:{cash:'Argent sur ton compte',stock:'Stock',matos:'Clavier MIDI',creance:'Streams à recevoir',apport:'Ton apport',dette:'Prod à livrer',res:'Résultat du mois'},
  ev:[
   {e:'🐷',t:"Tu mets 100 € d'économies dans ton projet musique.",d:{cash:100,apport:100},ok:'photo',x:"Ton argent change de poche : ce n'est pas un gain. Photo seulement."},
   {e:'🎹',t:"Tu achètes un clavier MIDI à 90 €.",d:{cash:-90,matos:90},ok:'photo',x:"L'argent devient du matériel qui va servir des années : un échange, pas une perte du mois."},
   {e:'🔌',t:"Abonnement à un plugin : 10 € ce mois-ci.",film:[{l:'Abonnement plugin',v:-10}],d:{cash:-10},ok:'film',x:"Consommé dans le mois, rien de durable en échange : c'est une charge."},
   {e:'🎵',t:"Un rappeur achète la licence d'une de tes prods : 30 €.",film:[{l:'Vente de licence',v:30}],d:{cash:30},ok:'film',x:"Tu as vendu ton travail : c'est un gain du mois."},
   {e:'🤝',t:"Une artiste te paie 50 € d'avance pour une prod à livrer le mois prochain.",d:{cash:50,dette:50},ok:'photo',x:"Piège ! Tu as l'argent, mais tu n'as pas encore travaillé. Tant que tu n'as pas livré, tu lui dois cette prod : ce n'est pas encore gagné."},
   {e:'📈',t:"La plateforme t'annonce 12 € de streams pour ce mois, versés dans deux mois.",film:[{l:'Revenus de streams',v:12}],d:{creance:12},ok:'film',x:"Gagné ce mois-ci, même si l'argent n'est pas arrivé : c'est dans le film. Dans la photo, ce n'est pas de l'argent sur ton compte mais une somme à recevoir."},
   {e:'⏳',t:"Ton clavier s'use : on estime qu'il perd 3 € de valeur par mois.",film:[{l:'Usure du clavier',v:-3}],d:{matos:-3},ok:'film',x:"Aucun euro ne sort, mais ton matériel vaut moins : c'est une perte du mois (un amortissement)."}],
  fin:"Tu as <b>80 €</b> sur ton compte, mais tu n'as gagné que <b>29 €</b> ce mois-ci : 50 € appartiennent encore à l'artiste, et une partie de ton gain (12 €) n'est même pas encore arrivée."}};
let stP = {u:null, i:0, ans:[], show:false};
function pfState(U, n){
  const s={cash:0,stock:0,matos:0,creance:0,apport:0,dette:0,res:0}, film=[];
  U.ev.slice(0,n).forEach(e=>{ Object.entries(e.d).forEach(([k,v])=>s[k]+=v); (e.film||[]).forEach(f=>{ s.res+=f.v; film.push(f); }); });
  return {s, film};
}
function renderPF(){
  if(!stP.u){
    $('#app').innerHTML = `<h1>${ic('camera')} Photo ou film ?</h1>
      <p class="lead">Le <b>bilan</b>, c'est une <b>photo</b> : ce que tu as et ce que tu dois, à un instant précis. Le <b>compte de résultat</b>, c'est un <b>film</b> : tout ce qui t'a enrichi ou appauvri pendant la période. Choisis ton univers, et regarde ce qui bouge.</p>
      <div class="pf-unis">${Object.entries(UNIS).map(([k,U])=>`<button class="pf-uni" data-u="${k}" style="background:${U.grad}"><span class="big">${U.emo}</span><h2>${U.titre}</h2><p>${U.sous}</p><span class="go">${U.ev.length} moments · c'est parti ${ic('right')}</span></button>`).join('')}</div>`;
    document.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{ stP={u:b.dataset.u,i:0,ans:[],show:false}; renderPF(); scrollTo(0,0); });
    return;
  }
  const U=UNIS[stP.u], n=U.ev.length, fini=stP.i>=n;
  const upto = fini ? n : stP.i + (stP.show?1:0);
  const {s, film} = pfState(U, upto);
  const cur = !fini ? U.ev[stP.i] : null;
  const changed = stP.show && cur ? new Set([...Object.keys(cur.d), ...(cur.film?['res']:[])]) : new Set();
  let max=1; for(let k=0;k<=n;k++){ const t=pfState(U,k).s; max=Math.max(max, PF_ACT.reduce((a,x)=>a+Math.max(0,t[x]),0), t.apport+t.dette+Math.max(0,t.res)); }
  const sc = (matchMedia('(max-width:700px)').matches?240:290)/max;
  const blk = (k,v,label) => v>0 ? `<div class="ph-blk ${changed.has(k)?'flash':''} ${k==='res'&&changed.has('res')?'bridge':''}" style="height:${Math.max(26,v*sc)}px;background:${PF_COL[k]}">${label}<span>${num(v)} €</span></div>` : '';
  const act = PF_ACT.map(k=>blk(k,s[k],U.lbl[k])).join('');
  const neg = s.res<0;
  const pas = blk('apport', neg ? s.apport+s.res : s.apport, neg ? `${U.lbl.apport} (${num(s.apport)} €) moins la perte` : U.lbl.apport) + blk('dette',s.dette,U.lbl.dette) + (neg?'':blk('res',s.res,U.lbl.res));
  const totA = PF_ACT.reduce((a,k)=>a+s[k],0);
  const frames = film.length ? film.map((f,i)=>`<div class="frame" style="${i<film.length-(stP.show&&cur&&cur.film?cur.film.length:0)?'animation:none':''}"><span>🎞️</span><span>${esc(f.l)}</span><span class="v ${f.v>=0?'p':'n'}">${f.v>0?'+':'−'}${num(Math.abs(f.v))} €</span></div>`).join('') : '<div class="frame empty">Rien ne s\'est encore passé dans le film</div>';
  let top;
  if(fini){
    top = `<div class="pf-event"><h2>🎬 Fin du mois</h2><p>${U.fin}</p>
      <p><b>${stP.ans.filter((a,i)=>a===U.ev[i].ok).length} / ${n}</b> bonnes réponses.</p>
      <p class="muted" style="font-size:.9rem">À retenir : la <b>photo</b> (bilan) montre ce que tu as et ce que tu dois à un instant. Le <b>film</b> (compte de résultat) raconte comment tu t'es enrichi ou appauvri. Leur seul point commun : le <b>résultat</b>, qui est le total du film et une ligne de la photo.</p>
      <div class="actions"><button class="btn primary" id="pf-other">${ic('left')} Un autre univers</button><button class="btn" id="pf-again">${ic('reset')} Recommencer</button></div></div>`;
  } else {
    const a=stP.ans[stP.i], ok=a===cur.ok;
    top = `<div class="pf-event"><div class="pf-prog">${U.ev.map((_,i)=>`<i class="${i<=stP.i?'on':''}"></i>`).join('')}</div>
      <div class="ev"><span class="em">${cur.e}</span><span>${esc(cur.t)}</span></div>
      <div class="pf-dock">${!stP.show ? `<p class="muted pf-q" style="margin:.7rem 0 0">Est-ce que ça t'enrichit ou t'appauvrit ce mois-ci ?</p>
        <div class="pf-choices"><button class="pf-btn" data-a="photo"><span class="em">📸</span><b>Photo seulement</b><small>ça change juste la forme de ce que j'ai ou je dois</small></button>
        <button class="pf-btn" data-a="film"><span class="em">🎬</span><b>Aussi dans le film</b><small>je gagne ou je perds quelque chose ce mois-ci</small></button></div>`
      : `<div class="fb ${ok?'ok':'ko'}"><h3>${ic(ok?'check':'x')} ${ok?'Exact':'Pas tout à fait'} : ${cur.ok==='film'?'🎬 photo et film':'📸 photo seulement'}</h3><p>${esc(cur.x)}</p></div>
        <div class="actions"><button class="btn primary" id="pf-next">${stP.i===n-1?'Voir la fin du mois':'Moment suivant'} ${ic('right')}</button></div>`}</div></div>`;
  }
  $('#app').innerHTML = `
    <div class="pf-hero" style="background:${U.grad}"><span class="big">${U.emo}</span><div><h1>${U.titre}</h1><small>Photo ou film ? · ${U.sous}</small></div><span style="flex:1"></span><button class="btn" id="pf-back" style="background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.4)">${ic('left')} Univers</button></div>
    ${top}
    <div class="pf-stage">
      <div class="polaroid"><div class="ph-cols">
        <div class="ph-col"><h4>Ce que tu as</h4><div class="ph-stack">${act||''}</div><div class="ph-total">${num(totA)} €</div></div>
        <div class="ph-col"><h4>D'où ça vient</h4><div class="ph-stack">${pas||''}</div><div class="ph-total">${num(s.apport+s.dette+s.res)} €</div></div></div>
        <div class="cap">📸 La photo (le bilan) · ${fini?'fin du mois':'en ce moment'}${neg?` · perte de ${num(-s.res)} €`:''}</div></div>
      <div class="film"><h3>🎬 Le film du mois (le compte de résultat)</h3><div class="frames">${frames}</div>
        <div class="film-total ${changed.has('res')?'bridge':''}"><span>Résultat du mois</span><span>${s.res>=0?'+':'−'}${num(Math.abs(s.res))||'0,00'} €</span></div>
        <p style="font-size:.75rem;opacity:.7;margin:.5rem 0 0">Le résultat est la seule ligne qu'on retrouve dans le film <b>et</b> dans la photo.</p></div>
    </div><div class="pf-spacer"></div>`;
  // sur téléphone, la barre de choix est fixée en bas de l'écran : on réserve sa place, et le film montre ses dernières images
  const dk=document.querySelector('.pf-dock'), sp=document.querySelector('.pf-spacer');
  if(dk && sp && getComputedStyle(dk).position==='fixed') sp.style.height=(dk.offsetHeight+12)+'px';
  const fr=document.querySelector('.frames'); if(fr) fr.scrollTop=fr.scrollHeight;
  document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ stP.ans[stP.i]=b.dataset.a; stP.show=true; renderPF(); });
  if($('#pf-next')) $('#pf-next').onclick=()=>{ stP.i++; stP.show=false; renderPF(); };
  if($('#pf-again')) $('#pf-again').onclick=()=>{ stP={u:stP.u,i:0,ans:[],show:false}; renderPF(); };
  if($('#pf-other')) $('#pf-other').onclick=()=>{ stP={u:null}; renderPF(); };
  $('#pf-back').onclick=()=>{ stP={u:null}; renderPF(); };
}

