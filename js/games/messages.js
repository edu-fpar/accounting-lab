/* =========================================================
   6. LES MESSAGES DE LA CLIENTE (qualifier une pièce)
   ========================================================= */
const MSG = [
 {txt:["Coucou ! Voilà la facture du moulin pour la farine de la semaine 📎"],
  piece:{t:"Moulin de la Vallée",l:["Farine T65 · 20 sacs de 25 kg","Total HT : 320,00 €","TVA 5,5 % : 17,60 €"]},
  inutile:"Euh… tout est sur la facture, non ? C'est la farine pour faire le pain 😅",
  opts:[{t:"601 Achats de matières premières",ok:true},{t:"607 Achats de marchandises"},{t:"6063 Petit équipement"}],
  fb:"La farine est transformée en pain : c'est une matière première (601). Le 607 est réservé à ce qu'on revend tel quel."},
 {txt:["Et ça c'est les canettes de soda qu'on revend à la caisse 🥤"],
  piece:{t:"Metro",l:["Sodas 33 cl × 96","Total HT : 96,00 €"]},
  inutile:"Bah… des sodas qu'on revend, comme je t'ai dit 🙂",
  opts:[{t:"601 Achats de matières premières"},{t:"607 Achats de marchandises",ok:true},{t:"6257 Réceptions"}],
  fb:"Revendus en l'état, sans transformation : ce sont des marchandises (607). Même boulangerie que la farine, mais pas le même compte."},
 {txt:["J'ai acheté un truc chez Darty, 650 € HT. Je le mets où ?"],
  piece:{t:"DARTY PRO",l:["Réf. KX-5520","Qté 1","Total HT : 650,00 €"]}, ambigu:true,
  precision:"Ah pardon 😄 C'est un nouveau batteur-mélangeur pour le fournil. Il devrait tenir des années.",
  opts:[{t:"2154 Matériel industriel",ok:true},{t:"6063 Petit équipement"},{t:"607 Achats de marchandises"}],
  fb:"Sans savoir ce qu'est « KX-5520 », impossible de choisir : un ordinateur, un frigo pour la maison ou un robot pour le fournil n'iraient pas au même endroit. Une fois la pièce comprise : bien durable de plus de 500 € HT, utilisé pour produire, donc immobilisation (2154)."},
 {txt:["Resto samedi soir avec mon mari 🍷 85 €. C'est déductible, non ? 😇"],
  piece:{t:"Le Bistrot du Port",l:["2 couverts · samedi 21:40","Total TTC : 85,00 €","Payé CB pro"]},
  inutile:"Ben… c'était un samedi en amoureux 😅 Rien à voir avec la boulangerie.",
  opts:[{t:"6257 Réceptions"},{t:"6256 Missions"},{t:"Pas une charge : dépense personnelle",ok:true}],
  fb:"Une dépense personnelle n'est pas une charge de l'entreprise, même payée avec la carte pro. Ici, Sonia doit cette somme à la boulangerie (son compte courant d'associée, 455). Savoir dire non fait aussi partie du métier."},
 {txt:["Le prélèvement EDF du mois ⚡"],
  piece:{t:"EDF Entreprises",l:["Électricité · novembre","Magasin et four","Total HT : 210,00 €"]},
  inutile:"C'est l'électricité du magasin et du four, c'est écrit dessus 🙂",
  opts:[{t:"6061 Fournitures non stockables (eau, énergie)",ok:true},{t:"615 Entretien et réparations"},{t:"2154 Matériel industriel"}],
  fb:"L'énergie ne se stocke pas : 6061. Simple, mais c'est l'une des charges les plus fréquentes."},
 {txt:["Facture de l'imprimeur pour les flyers de Noël 🎄"],
  piece:{t:"Imprim'Express",l:["2 000 flyers A5 · promo bûches","Total HT : 240,00 €"]},
  inutile:"Des flyers pour la promo des bûches, c'est marqué 😉",
  opts:[{t:"623 Publicité, publications",ok:true},{t:"6064 Fournitures administratives"},{t:"607 Achats de marchandises"}],
  fb:"Des flyers distribués aux clients servent à faire connaître l'offre : publicité (623). Ce ne sont ni des fournitures de bureau ni des marchandises revendues."},
 {txt:["Dernier truc 🤔 j'ai reçu un virement de 1 500 € de Mme Durand. Je sais pas trop ce que c'est."],
  piece:{t:"Relevé bancaire",l:["VIR DURAND CLAIRE","+ 1 500,00 €"]}, ambigu:true,
  precision:"Ah oui ! C'est l'acompte pour la pièce montée du mariage de sa fille, en juin prochain 🎂",
  opts:[{t:"4191 Clients – avances et acomptes reçus",ok:true},{t:"701 Ventes de produits finis"},{t:"411 Clients"}],
  fb:"Un virement sans explication peut être une vente, un acompte, un prêt, un remboursement… Il fallait demander. Ici, la pièce montée n'est pas encore livrée : ce n'est pas encore une vente, mais une avance que la boulangerie doit à sa cliente tant qu'elle n'a pas livré (4191)."}];
/* Répliques du commentateur (version live) */
const CAST_OK = [
 ["601 ! MATIÈRES PREMIÈRES ! Il a vu que la farine allait finir en pain ! Transformation détectée, le cerveau est chaud, le public est DEBOUT ! 🔥"],
 ["607 ! IL A CAPTÉ LA NUANCE ! Farine = transformée, soda = revendu tel quel. Même boulangerie, comptes différents, et lui il FAIT LA DIFFÉRENCE ! Masterclass. 🧠"],
 ["2154 ! MATÉRIEL INDUSTRIEL ! Un batteur qui va pétrir pendant des années, c'est une IMMOBILISATION, mesdames et messieurs ! Il a demandé avant de tirer, il a cadré, il a marqué. Je crois que je vais pleurer. 🥲"],
 ["NON ! IL A DIT NON ! Le dîner aux chandelles du samedi ne finira PAS dans les charges de la boulangerie ! Sonia est déçue, le fisc est soulagé, et le chat scande son nom ! 👑"],
 ["6061 ! L'énergie ne se stocke pas, elle se CONSOMME ! Depuis 1880, personne n'a réussi à ranger du courant dans un placard ! Exécution chirurgicale ! ⚡"],
 ["623, PUBLICITÉ ! Des flyers pour vendre des bûches, c'est de la com', pas des fournitures de bureau ! Il a vu le piège à trois kilomètres ! Le marketing de Noël est entre de bonnes mains ! 🎄"],
 ["4191 ! ACOMPTE ! La pièce montée n'existe pas encore, elle est dans la tête du pâtissier ! Pas livrée = pas vendue ! IL A TOUT COMPRIS ! FIN DE MATCH EN APOTHÉOSE, ON ÉTEINT LES LUMIÈRES ! 🎂🏆"]];
const CAST_KO = [
 "Ohhh non… la farine, les amis. LA FARINE. Personne n'achète un sac de 25 kg au comptoir ! Elle est transformée en pain : c'est du 601 ! Le replay va faire mal. 😱",
 "AÏE AÏE AÏE ! La canette sort du carton et part au client sans passer par le four ! Revendue telle quelle : 607 ! On n'a jamais vu personne pétrir un soda ! 🥤",
 "Mauvais compte ! Un batteur de 650 € qui va tourner dix ans dans le fournil, ce n'est pas un consommable, c'est un MEMBRE DE L'ÉQUIPE ! Immobilisation, 2154 ! Le batteur est vexé, il refuse de sortir du vestiaire. 🌀",
 "Il passe le resto en amoureux en CHARGES ?! Quelque part, un inspecteur des impôts vient de se réveiller en sueur sans savoir pourquoi ! Dépense perso = PAS une charge, même payée avec la carte pro ! 🚨",
 "COURT-CIRCUIT ! ⚡ L'électricité, ça ne se répare pas et ça ne s'achète pas pour dix ans : ça se consomme, ça grille, c'est fini ! 6061 ! Le compteur tourne, et lui il tourne en rond !",
 "Les flyers ?! Ni des fournitures de bureau, ni des bûches à revendre ! Personne n'a jamais mangé un flyer à Noël ! Ils servent à attirer les clients : 623, PUBLICITÉ ! 📣",
 "UNE VENTE ?! Mais la pièce montée n'existe PAS ! Le mariage est en JUIN ! On ne vend pas un gâteau imaginaire ! Avance reçue, 4191 ! Le marié est sous le choc, la belle-mère aussi ! 😵"];
const CAST_DEVINE = {
 2: "IL A DEVINÉ ! Sans savoir ce qu'était « KX-5520 » ! Ça aurait pu être un sèche-cheveux, une trottinette, un robot aspirateur ! VAR ! VAR ! Les arbitres sont formels : on ne saisit PAS une pièce qu'on ne comprend pas ! 🟨",
 6: "UN VIREMENT MYSTÈRE… ET HOP, UN COMPTE AU PIF ! Un prêt ? Un remboursement ? Un cadeau d'anniversaire ? Une rançon ?! On n'en sait RIEN ! Quand on ne sait pas, ON DEMANDE ! 🟨"};
const CAST_ASK_OK = {
 2: "IL POSE LA QUESTION ! « KX-5520 », ça ne veut rien dire, et lui il ne joue pas à la roulette ! Quelle lucidité ! Le banc des comptables se lève pour applaudir ! 🧐",
 6: "IL DEMANDE ! Le virement mystère ne restera pas mystère longtemps ! Sherlock Holmes vient de trouver sa nouvelle recrue ! 🕵️"};
const CAST_ASK_KO = {
 0: "Il demande à une BOULANGÈRE ce qu'elle fait avec de la FARINE. Le chat est en PLS, Sonia regarde la caméra comme dans une série américaine ! C'était écrit sur la facture ! 😂",
 1: "Il demande ce que sont… des sodas. Sonia hésite entre rire et pleurer. Lis la facture, champion, elle ne mord pas ! 🥤",
 3: "Il demande des PRÉCISIONS sur le dîner en amoureux ?! Sonia rougit, le chat hurle « GÊNANT » en majuscules ! Elle avait TOUT dit ! 🙈",
 4: "Il demande ce qu'est une facture d'électricité. Marquée « Électricité ». En gros. Le courant passe mal ce soir, mesdames et messieurs ! 🔌",
 5: "Il demande à quoi servent des flyers de Noël ?! À décorer le sapin, peut-être ?! C'est écrit dessus : promo bûches ! 🎄😂"};
const CAST_FIN = ok => ok===7 ? "PERFECT RUN ! SEPT SUR SEPT ! On n'avait JAMAIS vu ça sur cette chaîne ! Quelqu'un appelle l'Ordre des experts-comptables, on tient un phénomène !"
  : ok>=5 ? "Très grosse perf ! Quelques frayeurs, un ou deux malaises en régie, mais QUEL NIVEAU !"
  : ok>=3 ? "Un match à rebondissements ! On a eu chaud, on a eu froid, on a vu des sodas passer en matières premières !"
  : "Dur, dur… Mais même les plus grands champions ont commencé par mettre la farine en 607 ! On se relève, on boit un soda (compte 607, cette fois) et on y retourne !";
const CAST_INTRO = "BIENVENUE DANS LE LIVE ! 🔴 Ce soir : un ou une stagiaire face à Sonia, la boulangère la plus imprévisible du game ! Sept pièces, zéro filet ! Enfin si, c'est un exercice. C'EST PARTI !";

function makeChat(cfg){
  let S = null, tok = 0, typedId = 0, typedLen = 0, typer = null;
  const init = () => { tok++; S = {k:0, log:[{who:'day',h:"Aujourd'hui"}], phase:'typing', asked:false, res:[], viewers:1284,
    cast: cfg.live ? {t:CAST_INTRO, cls:'info', badge:'🔴 En direct', open:true, id:1} : null}; };
  const later = (ms,f) => { const t=tok; setTimeout(()=>{ if(t===tok) f(); }, ms); };
  const here = () => location.hash==='#'+cfg.route;
  const say = (t, cls, badge, ans, emo) => {
    if(!cfg.live) return;
    S.cast = {t, cls, badge, ans, open:true, id:(S.cast?S.cast.id:0)+1};
    S.viewers = Math.max(300, S.viewers + (cls==='ok' ? 180+Math.round(Math.random()*400) : -(40+Math.round(Math.random()*120))));
    S.emo = emo;
  };
  function render(){
    if(!S){ init(); intro(); return; }
    if(!here()) return;
    const bub = m => {
      if(m.who==='day') return `<div class="day">${m.h}</div>`;
      if(m.who==='coach') return `<div class="coach ${m.cls||''}"><div class="who">${ic('cap')} le chef de mission · visible par toi seul</div><div class="ct">${m.t}</div><div>${m.h}</div></div>`;
      if(m.who==='piece') return `<div class="bub them piece"><div class="receipt"><b>${esc(m.p.t)}</b>${m.p.l.map(esc).join('<br>')}</div></div>`;
      if(m.ko) return `<div class="bub me ko"><s>${esc(m.h)}</s></div><div class="corr">${ic('check')} ${esc(m.corr)}</div>`;
      return `<div class="bub ${m.who}">${esc(m.h)}</div>`;
    };
    const c = MSG[S.k];
    let chips = '';
    if(S.phase==='choose') chips = c.opts.map((o,i)=>`<button class="qr" data-o="${i}">${esc(o.t)}</button>`).join('') + (S.asked?'':`<button class="qr ask" data-o="ask">${ic('help')} Lui demander une précision</button>`);
    else if(S.phase==='next') chips = `<button class="qr go" id="chat-next">${S.k===MSG.length-1?'Voir le bilan':'Message suivant'} ${ic('right')}</button>`;
    else if(S.phase==='end') chips = `<button class="qr go" id="chat-restart">${ic('reset')} Recommencer la conversation</button>`;
    const foot = `<div class="chips">${chips||'<span class="muted" style="font-size:.82rem">Sonia écrit…</span>'}</div><div class="fake-input">${ic('chat')} Réponds avec les propositions ci-dessus</div>`;
    const head = `<div class="avatar" style="background:#c2410c">SB</div><div><b>Sonia · Au Bon Levain</b><small>${S.phase==='typing'?'en train d\'écrire…':'en ligne'}</small></div>`;
    const K = S.cast;
    const caster = cfg.live ? `<div class="caster ${K.open?'open':''}" id="caster">
      <div class="cast-bar" id="cast-bar"><div class="cast-av"><span>🎙️</span></div>
        <div class="cast-name"><b>MAX</b> <span class="live">LIVE</span><small>👀 ${S.viewers.toLocaleString('fr-FR')} spectateurs · le commentateur</small></div>
        <button class="cast-tog" title="Replier / déplier">${ic('up')}</button></div>
      <div class="cast-msg"><span class="cast-badge ${K.cls}">${K.badge}</span><p class="cast-text" id="cast-text"></p>${K.ans?`<p class="cast-ans">${K.ans}</p>`:''}</div></div>` : '';
    const body = `${caster}<div class="chat">${S.log.map(bub).join('')}${S.phase==='typing'?'<div class="typing"><i></i><i></i><i></i></div>':''}</div>`;
    const side = cfg.live
      ? `<div class="card side-note"><h2>${ic('mic')} Messages client · en live</h2>
          <p>Même exercice que « Messages client », mais commenté en direct par <b>Max</b>, comme un match sur une chaîne de jeu vidéo.</p>
          <p>Choisis le compte de chaque pièce que t'envoie Sonia, ou demande-lui une précision quand il manque une information. Max se déplie à chaque réponse ; touche son bandeau pour le replier.</p>
          <p class="muted" style="font-size:.88rem">Message ${Math.min(S.k+1,MSG.length)} sur ${MSG.length}</p></div>`
      : `<div class="card side-note"><h2>${ic('chat')} Les messages de la cliente</h2>
          <p>Tu es stagiaire dans un cabinet comptable. Sonia, qui tient la boulangerie <b>Au Bon Levain</b>, t'envoie ses pièces par messagerie, comme le font beaucoup de clients.</p>
          <p>Pour chaque pièce, choisis le compte. Mais attention : <b>parfois, il manque une information</b>. Un bon comptable ne devine pas, il demande. Et il ne pose pas non plus de questions inutiles à son client.</p>
          <p class="muted" style="font-size:.88rem">Les encadrés « chef de mission » sont des retours pour toi : Sonia ne les voit pas.</p>
          <p class="muted" style="font-size:.88rem">Message ${Math.min(S.k+1,MSG.length)} sur ${MSG.length}</p></div>`;
    $('#app').innerHTML = `<div class="page-split solo">${phone(head, body, foot, 'chat-phone')}${side}</div>`;
    const pb = $('#chat-phone .phone-body'); pb.scrollTop = pb.scrollHeight;
    document.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>answer(b.dataset.o));
    if($('#chat-next')) $('#chat-next').onclick=()=>{ if(S.k===MSG.length-1) end(); else { S.k++; intro(); } };
    if($('#chat-restart')) $('#chat-restart').onclick=()=>{ init(); intro(); };
    if(cfg.live){
      $('#cast-bar').onclick=()=>{ K.open=!K.open; $('#caster').classList.toggle('open',K.open); };
      // texte qui s'écrit au fil de l'eau, même si la page est redessinée entre-temps
      if(K.id!==typedId){ typedId=K.id; typedLen=Date.now(); }
      const step=()=>{ const e=$('#cast-text'); if(!e){clearInterval(typer);return;} const n=Math.floor((Date.now()-typedLen)/16); e.textContent=K.t.slice(0,n); if(n>=K.t.length){clearInterval(typer); e.classList.add('done');} };
      clearInterval(typer); step(); typer=setInterval(step,30);
      if(S.emo){ const ph=$('#chat-phone'); S.emo.forEach((e,i)=>{ const d=document.createElement('div'); d.className='emo'; d.textContent=e; d.style.left=(10+Math.random()*75)+'%'; d.style.animationDelay=(i*.12)+'s'; ph.appendChild(d); setTimeout(()=>d.remove(),2200); }); S.emo=null; }
    }
  }
  function intro(){
    const c = MSG[S.k]; S.phase='typing'; S.asked=false; render();
    later(900, ()=>{ c.txt.forEach(t=>S.log.push({who:'them',h:t})); S.log.push({who:'piece',p:c.piece}); S.phase='choose';
      if(cfg.live && S.k>0) { const K=S.cast; K.open=false; }
      render(); });
  }
  function answer(o){
    const c = MSG[S.k];
    if(o==='ask'){
      S.log.push({who:'me',h:"Tu peux me dire exactement de quoi il s'agit ?"});
      S.asked = c.ambigu ? 'utile' : 'inutile';
      S.phase='typing'; render();
      later(900, ()=>{
        S.log.push({who:'them',h:c.ambigu?c.precision:c.inutile});
        if(cfg.live){
          if(c.ambigu) say(CAST_ASK_OK[S.k],'ok','🧐 Bonne question',null,['🧐','👏','💯']);
          else say(CAST_ASK_KO[S.k],'def','😅 Question inutile',null,['😂','🙈']);
        } else S.log.push(c.ambigu
          ? {who:'coach',cls:'ok',t:`${ic('check')} Bonne idée de demander`,h:"La pièce seule ne permettait pas de savoir. Maintenant, tu peux choisir le compte."}
          : {who:'coach',cls:'def',t:`${ic('alert')} Question pas nécessaire`,h:"Tout était sur la pièce. Demander sans raison fait perdre du temps au client : relis d'abord la pièce."});
        S.phase='choose'; render(); });
      return;
    }
    const opt = c.opts[+o];
    const bonne = c.opts.find(x=>x.ok).t;
    S.log.push({who:'me',h:opt.t, ko:!opt.ok, corr:opt.ok?null:bonne});
    const devine = c.ambigu && S.asked!=='utile';
    S.res[S.k] = {ok:!!opt.ok && !devine, devine, inutile:S.asked==='inutile'};
    if(cfg.live){
      if(devine) say(CAST_DEVINE[S.k], 'def', '🟨 Il a deviné !', `Il fallait demander. Sonia : « ${esc(c.precision)} » · Réponse : <b>${esc(bonne)}</b>`, ['🟨','😬','🎲']);
      else if(opt.ok) say(CAST_OK[S.k][0], 'ok', '🔥 Bonne réponse', null, ['🔥','👏','💯','🚀','🔥']);
      else say(CAST_KO[S.k], 'ko', '❌ Raté', `Réponse attendue : <b>${esc(bonne)}</b>`, ['😱','💀','📉']);
    } else {
      let t, cls, h;
      if(devine){ cls='ko'; t=`${ic('alert')} Tu as deviné`; h=`Il manquait une information pour décider${opt.ok?' : ta réponse tombe juste, mais par chance':''}. Sonia t'aurait répondu : « ${esc(c.precision)} »<br><br>Réponse attendue : <b>${esc(bonne)}</b>. ${esc(c.fb)}`; }
      else if(opt.ok){ cls='ok'; t=`${ic('check')} Exact`; h=esc(c.fb); }
      else { cls='ko'; t=`${ic('x')} Pas ce compte`; h=`Réponse attendue : <b>${esc(bonne)}</b>. ${esc(c.fb)}`; }
      S.log.push({who:'coach',cls,t,h});
    }
    S.phase='typing'; render();
    later(cfg.live?1400:800, ()=>{ S.log.push({who:'them',h:['Top, merci 🙏','Super, merci !','Ok parfait 👍','Merci beaucoup 😊'][S.k%4]}); S.phase='next'; render(); });
  }
  function end(){
    const r=S.res, ok=r.filter(x=>x&&x.ok).length, dev=r.filter(x=>x&&x.devine).length, inu=r.filter(x=>x&&x.inutile).length;
    if(cfg.live){
      say(`C'EST TERMINÉ ! Score final : ${ok} sur 7 ! ${CAST_FIN(ok)} Pièces devinées : ${dev}. Questions inutiles : ${inu}. La leçon du soir : on COMPREND la pièce avant de la saisir ! GG à tous, rendez-vous au prochain live ! 🎮`, ok>=5?'ok':'info', '🏁 Fin du match', null, ['🏆','🎉','🎮','👏']);
    } else S.log.push({who:'coach',cls:'ok',t:`${ic('cap')} Bilan`,h:`<b>${ok} / ${MSG.length}</b> pièces bien traitées.<br>Pièces devinées alors qu'il fallait demander : <b>${dev}</b>.<br>Questions posées pour rien : <b>${inu}</b>.<br><br>Le logiciel accepte n'importe quel compte. Ce qui fait la différence, c'est de <b>comprendre la pièce avant de la saisir</b> : ce qu'est le bien, à quoi il sert, et si l'information manque, la demander.`});
    S.phase='end'; render();
  }
  return render;
}
const renderMessages = makeChat({route:'messages', live:false});
const renderLive = makeChat({route:'live', live:true});

