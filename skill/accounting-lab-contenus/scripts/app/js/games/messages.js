/* =========================================================
   6. LES MESSAGES DE LA CLIENTE (qualifier une pièce)
   et sa version « live », commentée par Max
   Contenu (commun aux deux jeux) : contenus/<langue>/messages/*.md
   Format : docs/format-contenus/messages.md
   ========================================================= */
(function(){
/** Remplace {nom} par sa valeur dans un texte du contenu (répliques de Max). */
const fill = (s, v) => String(s||'').replace(/\{(\w+)\}/g,(m,k)=>v[k]!=null?v[k]:m);

/** Lecture du contenu : une section « ## » par message de la cliente. */
function parse(pack){
  const doc = pack.doc, sp = doc.special;
  const cl = sp.client ? sp.client.champs : {};
  const nom = cl.nom || t("La cliente");
  const C = {nom, entreprise:cl.entreprise||'', initiales:cl.initiales||nom.slice(0,2).toUpperCase(), couleur:cl.couleur||'#c2410c',
    intro:doc.intro.texte,
    merci:(sp.merci && sp.merci.liste.length) ? sp.merci.liste : [t("Merci !")],
    max:sp.max ? sp.max.champs : {}};
  const MSG = doc.items.map((it,k)=>{ const f=it.champs;
    const where = {n:k+1, x:it.titre};
    const txt = Object.keys(f).filter(x=>/^message\d*$/.test(x)).sort((a,b)=>(parseInt(a.slice(7))||1)-(parseInt(b.slice(7))||1)).map(x=>f[x]).filter(Boolean);
    if(!txt.length) throw new Error(t("Message {n} (« {x} ») : il manque le texte envoyé par le client (message: …).",where));
    if(!f.piece) throw new Error(t("Message {n} (« {x} ») : il manque la pièce jointe (piece: titre de la pièce, puis ses lignes en liste « - … »).",where));
    if(it.choix.length<2) throw new Error(t("Message {n} (« {x} ») : il faut au moins deux comptes proposés (« - [x] … » et « - [ ] … »).",where));
    if(it.choix.filter(c=>c.ok).length!==1) throw new Error(t("Message {n} (« {x} ») : coche exactement une bonne réponse avec « - [x] ».",where));
    const ambigu = !!f.precision;
    if(!ambigu && !f.inutile) throw new Error(t("Message {n} (« {x} ») : indique soit « precision: … » (il manque une information, la réponse du client quand on lui demande), soit « inutile: … » (sa réponse à une question inutile).",where));
    return {titre:it.titre, txt, piece:{t:f.piece, l:it.liste}, ambigu, precision:f.precision||'', inutile:f.inutile||'',
      opts:it.choix.map(c=>({t:c.t, ok:c.ok, x:c.x})), fb:it.texte,
      max:{ok:f.max_ok, ko:f.max_ko, devine:f.max_devine, demandeOk:f.max_demande_ok, demandeKo:f.max_demande_ko}}; });
  if(!MSG.length) throw new Error(t("Aucun message : ajoute au moins une section « ## »."));
  return {C, MSG};
}

function makeChat(cfg){
  let C = null, MSG = [], S = null, tok = 0, typedId = 0, typedLen = 0, typer = null;
  const maxLine = (k, kind) => { const m=MSG[k].max[kind]; if(m) return m;
    return {ok:t("BONNE RÉPONSE ! Le compte est le bon, le public est debout !"), ko:t("Raté ! Ce n'était pas le bon compte… On se concentre, le match n'est pas fini !"),
      devine:t("IL A DEVINÉ ! Il manquait une information… Quand on ne sait pas, ON DEMANDE !"),
      demandeOk:t("IL POSE LA QUESTION ! Il manquait une information, et lui ne joue pas à la roulette !"),
      demandeKo:t("Il pose une question… alors que tout était écrit sur la pièce ! Relis d'abord, champion !")}[kind]; };
  const init = () => { tok++; S = {k:0, log:[{who:'day',h:t("Aujourd'hui")}], phase:'typing', asked:false, res:[], viewers:1284,
    cast: cfg.live ? {txt:C.max.intro||t("BIENVENUE DANS LE LIVE ! 🔴 Un ou une stagiaire face à sa cliente : chaque pièce compte. C'EST PARTI !"), cls:'info', badge:t("🔴 En direct"), open:true, id:1} : null}; };
  const later = (ms,f) => { const k=tok; setTimeout(()=>{ if(k===tok) f(); }, ms); };
  const here = () => AL.current && AL.current.id===cfg.id;
  const say = (txt, cls, badge, ans, emo) => {
    if(!cfg.live) return;
    S.cast = {txt, cls, badge, ans, open:true, id:(S.cast?S.cast.id:0)+1};
    S.viewers = Math.max(300, S.viewers + (cls==='ok' ? 180+Math.round(Math.random()*400) : -(40+Math.round(Math.random()*120))));
    S.emo = emo;
  };
  const bonneDe = c => c.opts.find(x=>x.ok).t;
  const fbDe = (c, opt) => (opt && opt.x ? AL.md.inline(opt.x)+' ' : '') + AL.md.inline(c.fb);
  function render(){
    if(!S){ init(); intro(); return; }
    if(!here()) return;
    const bub = m => {
      if(m.who==='day') return `<div class="day">${m.h}</div>`;
      if(m.who==='coach') return `<div class="coach ${m.cls||''}"><div class="who">${ic('cap')} ${t("le chef de mission · visible par toi seul")}</div><div class="ct">${m.titre}</div><div>${m.h}</div></div>`;
      if(m.who==='piece') return `<div class="bub them piece"><div class="receipt"><b>${esc(m.p.t)}</b>${m.p.l.map(esc).join('<br>')}</div></div>`;
      if(m.ko) return `<div class="bub me ko"><s>${esc(m.h)}</s></div><div class="corr">${ic('check')} ${esc(m.corr)}</div>`;
      return `<div class="bub ${m.who}">${esc(m.h)}</div>`;
    };
    const c = MSG[S.k];
    let chips = '';
    if(S.phase==='choose') chips = c.opts.map((o,i)=>`<button class="qr" data-o="${i}">${esc(o.t)}</button>`).join('') + (S.asked?'':`<button class="qr ask" data-o="ask">${ic('help')} ${t("Lui demander une précision")}</button>`);
    else if(S.phase==='next') chips = `<button class="qr go" id="chat-next">${S.k===MSG.length-1?t("Voir le bilan"):t("Message suivant")} ${ic('right')}</button>`;
    else if(S.phase==='end') chips = `<button class="qr go" id="chat-restart">${ic('reset')} ${t("Recommencer la conversation")}</button>`;
    const foot = `<div class="chips">${chips||`<span class="muted" style="font-size:.82rem">${t("{nom} écrit…",{nom:esc(C.nom)})}</span>`}</div><div class="fake-input">${ic('chat')} ${t("Réponds avec les propositions ci-dessus")}</div>`;
    const head = `<div class="avatar" style="background:${esc(C.couleur)}">${esc(C.initiales)}</div><div><b>${esc(C.nom)}${C.entreprise?' · '+esc(C.entreprise):''}</b><small>${S.phase==='typing'?t("en train d'écrire…"):t("en ligne")}</small></div>`;
    const K = S.cast;
    const caster = cfg.live ? `<div class="caster ${K.open?'open':''}" id="caster">
      <div class="cast-bar" id="cast-bar"><div class="cast-av"><span>🎙️</span></div>
        <div class="cast-name"><b>MAX</b> <span class="live">LIVE</span><small>${t("👀 {n} spectateurs · le commentateur",{n:fmt(S.viewers)})}</small></div>
        <button class="cast-tog" title="${esc(t("Replier / déplier"))}">${ic('up')}</button></div>
      <div class="cast-msg"><span class="cast-badge ${K.cls}">${K.badge}</span><p class="cast-text" id="cast-text"></p>${K.ans?`<p class="cast-ans">${K.ans}</p>`:''}</div></div>` : '';
    const body = `${caster}<div class="chat">${S.log.map(bub).join('')}${S.phase==='typing'?'<div class="typing"><i></i><i></i><i></i></div>':''}</div>`;
    const compteur = t("Message {i} sur {n}",{i:Math.min(S.k+1,MSG.length), n:MSG.length});
    const side = cfg.live
      ? `<div class="card side-note"><h2>${ic('mic')} ${t("Messages client · en live")}</h2>
          <p>${t("Même exercice que « Messages client », mais commenté en direct par <b>Max</b>, comme un match sur une chaîne de jeu vidéo.")}</p>
          <p>${t("Choisis le compte de chaque pièce que t'envoie {nom}, ou demande-lui une précision quand il manque une information. Max se déplie à chaque réponse ; touche son bandeau pour le replier.",{nom:esc(C.nom)})}</p>
          <p class="muted" style="font-size:.88rem">${compteur}</p></div>`
      : `<div class="card side-note"><h2>${ic('chat')} ${esc(AL.pack.meta.titre||t("Les messages de la cliente"))}</h2>
          ${AL.md.html(C.intro)}
          <p>${t("Pour chaque pièce, choisis le compte. Mais attention : <b>parfois, il manque une information</b>. Un bon comptable ne devine pas, il demande. Et il ne pose pas non plus de questions inutiles à son client.")}</p>
          <p class="muted" style="font-size:.88rem">${t("Les encadrés « chef de mission » sont des retours pour toi : {nom} ne les voit pas.",{nom:esc(C.nom)})}</p>
          <p class="muted" style="font-size:.88rem">${compteur}</p></div>`;
    $('#app').innerHTML = `<div class="page-split solo">${phone(head, body, foot, 'chat-phone')}${side}</div>`;
    const pb = $('#chat-phone .phone-body'); pb.scrollTop = pb.scrollHeight;
    document.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>answer(b.dataset.o));
    if($('#chat-next')) $('#chat-next').onclick=()=>{ if(S.k===MSG.length-1) end(); else { S.k++; intro(); } };
    if($('#chat-restart')) $('#chat-restart').onclick=()=>{ init(); intro(); };
    if(cfg.live){
      $('#cast-bar').onclick=()=>{ K.open=!K.open; $('#caster').classList.toggle('open',K.open); };
      // texte qui s'écrit au fil de l'eau, même si la page est redessinée entre-temps
      if(K.id!==typedId){ typedId=K.id; typedLen=Date.now(); }
      const step=()=>{ const e=$('#cast-text'); if(!e){clearInterval(typer);return;} const n=Math.floor((Date.now()-typedLen)/16); e.textContent=K.txt.slice(0,n); if(n>=K.txt.length){clearInterval(typer); e.classList.add('done');} };
      clearInterval(typer); step(); typer=setInterval(step,30);
      if(S.emo){ const ph=$('#chat-phone'); S.emo.forEach((e,i)=>{ const d=document.createElement('div'); d.className='emo'; d.textContent=e; d.style.left=(10+Math.random()*75)+'%'; d.style.animationDelay=(i*.12)+'s'; ph.appendChild(d); setTimeout(()=>d.remove(),2200); }); S.emo=null; }
    }
  }
  /** Ajoute au fil les messages du client et sa pièce. */
  const poser = c => { c.txt.forEach(x=>S.log.push({who:'them',h:x})); S.log.push({who:'piece',p:c.piece}); };
  function intro(){
    const c = MSG[S.k]; S.phase='typing'; S.asked=false; AL.setEtape(S.k+1); render();
    later(900, ()=>{ poser(c); S.phase='choose';
      if(cfg.live && S.k>0) { const K=S.cast; K.open=false; }
      render(); });
  }
  /** Lien direct vers le message n : les messages précédents sont rejoués d'un coup, avec la bonne réponse (non comptés). */
  function jump(n){
    init();
    for(let k=0;k<n-1;k++){ const c=MSG[k];
      poser(c); if(c.ambigu){ S.log.push({who:'me',h:t("Tu peux me dire exactement de quoi il s'agit ?")}); S.log.push({who:'them',h:c.precision}); }
      S.log.push({who:'me',h:bonneDe(c)}); S.log.push({who:'them',h:C.merci[k%C.merci.length]}); }
    S.k = n-1; intro();
  }
  function answer(o){
    const c = MSG[S.k];
    if(o==='ask'){
      S.log.push({who:'me',h:t("Tu peux me dire exactement de quoi il s'agit ?")});
      S.asked = c.ambigu ? 'utile' : 'inutile';
      S.phase='typing'; render();
      later(900, ()=>{
        S.log.push({who:'them',h:c.ambigu?c.precision:c.inutile});
        if(cfg.live){
          if(c.ambigu) say(maxLine(S.k,'demandeOk'),'ok',t("🧐 Bonne question"),null,['🧐','👏','💯']);
          else say(maxLine(S.k,'demandeKo'),'def',t("😅 Question inutile"),null,['😂','🙈']);
        } else S.log.push(c.ambigu
          ? {who:'coach',cls:'ok',titre:`${ic('check')} ${t("Bonne idée de demander")}`,h:t("La pièce seule ne permettait pas de savoir. Maintenant, tu peux choisir le compte.")}
          : {who:'coach',cls:'def',titre:`${ic('alert')} ${t("Question pas nécessaire")}`,h:t("Tout était sur la pièce. Demander sans raison fait perdre du temps au client : relis d'abord la pièce.")});
        S.phase='choose'; render(); });
      return;
    }
    const opt = c.opts[+o];
    const bonne = bonneDe(c);
    S.log.push({who:'me',h:opt.t, ko:!opt.ok, corr:opt.ok?null:bonne});
    const devine = c.ambigu && S.asked!=='utile';
    S.res[S.k] = {ok:!!opt.ok && !devine, devine, inutile:S.asked==='inutile'};
    const attendue = t("Réponse attendue : <b>{r}</b>",{r:esc(bonne)});
    if(cfg.live){
      if(devine) say(maxLine(S.k,'devine'), 'def', t("🟨 Il a deviné !"), t("Il fallait demander. {nom} : « {p} » · Réponse : <b>{r}</b>",{nom:esc(C.nom),p:AL.md.inline(c.precision),r:esc(bonne)}), ['🟨','😬','🎲']);
      else if(opt.ok) say(maxLine(S.k,'ok'), 'ok', t("🔥 Bonne réponse"), null, ['🔥','👏','💯','🚀','🔥']);
      else say(maxLine(S.k,'ko'), 'ko', t("❌ Raté"), attendue, ['😱','💀','📉']);
    } else {
      let titre, cls, h;
      if(devine){ cls='ko'; titre=`${ic('alert')} ${t("Tu as deviné")}`;
        h = (opt.ok ? t("Il manquait une information pour décider : ta réponse tombe juste, mais par chance. {nom} t'aurait répondu : « {p} »",{nom:esc(C.nom),p:AL.md.inline(c.precision)})
                    : t("Il manquait une information pour décider. {nom} t'aurait répondu : « {p} »",{nom:esc(C.nom),p:AL.md.inline(c.precision)}))
          + `<br><br>${attendue}. ${fbDe(c, opt)}`; }
      else if(opt.ok){ cls='ok'; titre=`${ic('check')} ${t("Exact")}`; h=fbDe(c, opt); }
      else { cls='ko'; titre=`${ic('x')} ${t("Pas ce compte")}`; h=`${attendue}. ${fbDe(c, opt)}`; }
      S.log.push({who:'coach',cls,titre,h});
    }
    S.phase='typing'; render();
    later(cfg.live?1400:800, ()=>{ S.log.push({who:'them',h:C.merci[S.k%C.merci.length]}); S.phase='next'; render(); });
  }
  function end(){
    const r=S.res, n=MSG.length, ok=r.filter(x=>x&&x.ok).length, dev=r.filter(x=>x&&x.devine).length, inu=r.filter(x=>x&&x.inutile).length;
    AL.setEtape(null);
    AL.result({score:ok, max:n, done:true});
    if(cfg.live){
      const M = C.max, sB = M.seuil_bien?AL.n(M.seuil_bien):Math.ceil(n*.7), sM = M.seuil_moyen?AL.n(M.seuil_moyen):Math.ceil(n*.4);
      const verdict = ok===n ? (M.fin_parfait||t("PERFECT RUN ! Un sans-faute !"))
        : ok>=sB ? (M.fin_bien||t("Très grosse perf ! Quelques frayeurs, mais QUEL NIVEAU !"))
        : ok>=sM ? (M.fin_moyen||t("Un match à rebondissements ! On a eu chaud, on a eu froid !"))
        : (M.fin_dur||t("Dur, dur… Mais même les plus grands champions ont commencé comme ça ! On se relève et on y retourne !"));
      const v = {ok, n, verdict, devine:dev, inutile:inu};
      say(M.fin ? fill(M.fin, v) : t("C'EST TERMINÉ ! Score final : {ok} sur {n} ! {verdict} Pièces devinées : {devine}. Questions inutiles : {inutile}. La leçon du soir : on COMPREND la pièce avant de la saisir ! GG à tous, rendez-vous au prochain live ! 🎮", v),
        ok>=sB?'ok':'info', t("🏁 Fin du match"), null, ['🏆','🎉','🎮','👏']);
    } else S.log.push({who:'coach',cls:'ok',titre:`${ic('cap')} ${t("Bilan")}`,h:t("<b>{ok} / {n}</b> pièces bien traitées.<br>Pièces devinées alors qu'il fallait demander : <b>{dev}</b>.<br>Questions posées pour rien : <b>{inu}</b>.<br><br>Le logiciel accepte n'importe quel compte. Ce qui fait la différence, c'est de <b>comprendre la pièce avant de la saisir</b> : ce qu'est le bien, à quoi il sert, et si l'information manque, la demander.",{ok,n,dev,inu})});
    S.phase='end'; render();
  }
  return {
    load(pack){ const d=parse(pack); C=d.C; MSG=d.MSG; S=null; tok++; clearInterval(typer); typedId=0; return d; },
    render(ctx){
      if(ctx.etape && ctx.etape>=1){ jump(Math.min(MSG.length, ctx.etape)); return; }
      if(S && S.phase!=='end') AL.setEtape(S.k+1);
      render();
    }
  };
}

const chat = makeChat({id:'messages', live:false});
AL.game('messages', {
  icon:'chat', section:'mobile', ordre:22, masque:true,   // on montre la version live (Max le commentateur)
  titre:"Messages client", court:"Messages client",
  carte:"Un client t'envoie ses pièces par messagerie. Choisis le compte… ou demande-lui une précision quand il en manque une.",
  duree:"≈ 5 min · conversation",
  load:chat.load, render:chat.render
});
const live = makeChat({id:'live', live:true});
AL.game('live', {
  icon:'mic', section:'fun', ordre:10,
  titre:"Messages client · en live", court:"Live",
  carte:"Le même dialogue avec le client, commenté en direct par Max, comme un match sur une chaîne de jeu vidéo.",
  duree:"≈ 5 min · commentateur",
  pack:'messages',
  load:live.load, render:live.render
});
})();
