/* =========================================================
   4. CHARGE OU IMMO ? (swipe)
   Contenu : contenus/<langue>/swipe/*.md — format : docs/format-contenus.md#swipe
   ========================================================= */
(function(){
const REPS = ['charge','immo','depend'];
const lbl = k => ({charge:t('Charge'), immo:t('Immobilisation'), depend:t('Ça dépend')})[k];
let SW = [], D = null, st = {i:0, res:[], show:false};
const verdict = (c,a) => a===c.rep ? 'ok' : ((c.aussi||[]).includes(a) ? 'def' : 'ko');

/** Lecture du contenu : une section « ## » par facture. */
function load(pack){
  const doc = pack.doc;
  SW = doc.items.map((it,k)=>{ const f=it.champs;
    const rep = (f.reponse||'').toLowerCase();
    if(!REPS.includes(rep)) throw new Error(t("Carte {n} (« {x} ») : la réponse doit être charge, immo ou depend.",{n:k+1,x:it.titre}));
    return {obj:it.titre, four:f.fournisseur||'', mt:AL.n(f.montant), ic:f.icone||'box', ctx:f.contexte||'', rep,
      aussi:AL.list(f.aussi).map(x=>x.toLowerCase()).filter(x=>REPS.includes(x)), cpt:f.compte||'', expl:it.texte}; });
  if(!SW.length) throw new Error(t("Aucune carte : ajoute au moins une section « ## »."));
  // montants: TTC pour une association ou une entreprise qui ne récupère pas la TVA (par défaut : HT)
  D = {intro: doc.intro.texte, bilan: doc.special.bilan ? doc.special.bilan.texte : '', tx: /^ttc$/i.test(pack.meta.montants||'') ? t('TTC') : t('HT')};
  st = {i:0, res:[], show:false};
  return {SW, D};
}

function swCard(c, cls, first){
  return `<div class="sw-card ${cls}" ${cls?'':'id="top"'}>
    <div class="stamp l">${t('Charge')}</div><div class="stamp r">${t('Immo')}</div><div class="stamp u">${t('Ça dépend')}</div>
    <div class="pict">${ic(c.ic)}</div>
    <div class="sw-four">${esc(c.four)}</div>
    <div class="sw-obj">${esc(c.obj)}</div>
    <div class="sw-mt">${eur(c.mt)} <small>${D.tx}</small></div>
    <div class="sw-ctx">${esc(c.ctx)}</div>
    ${first?`<div class="sw-hint">${ic('left')} ${t('glisse à gauche : <b>charge</b>')}<br>${t('glisse à droite : <b>immobilisation</b>')} ${ic('right')}<br>${ic('up')} ${t('vers le haut : <b>ça dépend</b>')}</div>`:''}
  </div>`;
}
function renderSwipe(){
  const n = SW.length, fini = st.i >= n;
  AL.setEtape(fini ? null : st.i+1);
  const head = `<div class="avatar" style="background:var(--c-immo)">${ic('hand')}</div><div><b>${esc(AL.pack.meta.titre||t('Charge ou immo ?'))}</b><small>${fini?t('Terminé'):t('Carte {i} sur {n}',{i:st.i+1,n})}</small></div>`;
  let body, foot;
  if(fini){
    const v = SW.map((c,i)=>verdict(c,st.res[i])), ok=v.filter(x=>x==='ok').length, def=v.filter(x=>x==='def').length;
    AL.result({score: ok+def, max: n, done: true});
    body = `<div style="padding:1rem 1.1rem">
      <h2>${t('Bilan')}</h2>
      <p>${t('<b>{a}</b> bonnes réponses, <b>{b}</b> défendables, <b>{c}</b> à revoir.',{a:ok,b:def,c:v.filter(x=>x==='ko').length})}</p>
      <ul class="recap">${SW.map((c,i)=>`<li><span class="mk" style="color:var(--${v[i]==='ok'?'ok':v[i]==='def'?'warn':'ko'})">${ic(v[i]==='ko'?'x':'check')}</span><span style="flex:1">${esc(c.obj)}</span><span class="chip ${c.rep}">${lbl(c.rep)}</span></li>`).join('')}</ul>
      ${D.bilan?`<div class="muted" style="font-size:.85rem">${AL.md.html(D.bilan)}</div>`:''}</div>`;
    foot = `<div class="sw-btns"><button class="btn primary" id="sw-restart">${ic('reset')} ${t('Recommencer')}</button></div>`;
  } else if(st.show){
    const c = SW[st.i], a = st.res[st.i], v = verdict(c,a);
    body = `<div class="verso ${v}" id="verso">
      <div class="vt">${ic(v==='ko'?'x':'check')} ${v==='ok'?t('Bien joué'):v==='def'?t('Défendable'):t('Pas cette fois')}</div>
      <p style="margin:.2rem 0">${t('Ta réponse :')} <span class="chip ${a}">${lbl(a)}</span></p>
      <p style="margin:.2rem 0 .8rem">${t('Réponse attendue :')} <span class="chip ${c.rep}">${lbl(c.rep)}</span></p>
      <div class="sw-four">${esc(c.obj)} · ${eur(c.mt)} ${D.tx}</div>
      ${c.cpt?`<p style="margin:.6rem 0"><b>${esc(c.cpt)}</b></p>`:''}
      <div style="margin:0">${AL.md.html(c.expl)}</div>
      <p class="sw-hint" style="margin-top:.9rem">${ic('left')} ${t('glisse la carte pour passer à la suivante')} ${ic('right')}</p></div>`;
    foot = `<div class="sw-btns">
      <button class="sw-btn small" id="sw-undo"><span class="circle">${ic('reset')}</span>${t('Annuler')}</button>
      <button class="sw-btn immo" id="sw-next"><span class="circle">${ic('right')}</span>${st.i===n-1?t('Bilan'):t('Suivante')}</button></div>`;
  } else {
    const c = SW[st.i];
    body = `<div class="stack">${st.i+1<n?swCard(SW[st.i+1],'back'):''}${swCard(c,'',st.i===0)}</div>`;
    foot = `<div class="sw-btns">
      <button class="sw-btn small" id="sw-undo" ${st.i===0?'disabled':''}><span class="circle">${ic('reset')}</span>${t('Annuler')}</button>
      <button class="sw-btn charge" data-a="charge"><span class="circle">${ic('left')}</span>${t('Charge')}</button>
      <button class="sw-btn dep" data-a="depend"><span class="circle">${ic('up')}</span>${t('Ça dépend')}</button>
      <button class="sw-btn immo" data-a="immo"><span class="circle">${ic('right')}</span>${t('Immo')}</button></div>`;
  }
  $('#app').innerHTML = `<div class="page-split solo">
    ${phone(head, body, foot)}
    <div class="card side-note"><h2>${ic('hand')} ${esc(AL.pack.meta.titre||t('Charge ou immobilisation ?'))}</h2>
      ${AL.md.html(D.intro)}
      <ul class="muted" style="font-size:.88rem"><li>${t('Sur téléphone : glisse la carte avec le doigt.')}</li><li>${t('À la souris : fais-la glisser, ou utilise les boutons.')}</li><li>${t('Au clavier : <span class="kbd">←</span> charge, <span class="kbd">→</span> immo, <span class="kbd">↑</span> ça dépend, <span class="kbd">Entrée</span> suivante, <span class="kbd">Retour</span> annuler.')}</li></ul>
    </div></div>`;
  const decide = a => { const top=$('#top'); if(!top){return;} top.style.transition='transform .28s ease, opacity .28s';
    top.style.transform = a==='immo'?'translate(130%,0) rotate(18deg)':a==='charge'?'translate(-130%,0) rotate(-18deg)':'translate(0,-130%)';
    top.style.opacity='0'; setTimeout(()=>{st.res[st.i]=a; st.show=true; renderSwipe();},230); };
  const next = () => { st.i++; st.show=false; renderSwipe(); };
  const undo = () => { if(st.show){st.show=false; delete st.res[st.i];} else if(st.i>0){st.i--; delete st.res[st.i];} renderSwipe(); };
  document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>decide(b.dataset.a));
  if($('#sw-undo')) $('#sw-undo').onclick=undo;
  if($('#sw-next')) $('#sw-next').onclick=next;
  if($('#sw-restart')) $('#sw-restart').onclick=()=>{st={i:0,res:[],show:false};renderSwipe();};
  keyHandler = e => {
    if(fini) return;
    if(!st.show){ const m={ArrowLeft:'charge',ArrowRight:'immo',ArrowUp:'depend'}[e.key]; if(m){e.preventDefault();decide(m);} }
    else if(e.key==='Enter'||e.key==='ArrowRight'||e.key===' '){e.preventDefault();next();}
    if(e.key==='Backspace'){e.preventDefault();undo();}
  };
  // carte réponse : on la chasse d'un geste, dans n'importe quel sens horizontal, sans viser le bouton
  const vs = $('#verso');
  if(vs){ let vx=0, vdx=0, von=false;
    vs.onpointerdown = e => { if(e.target.closest('button')) return; von=true; vx=e.clientX; vdx=0; vs.setPointerCapture(e.pointerId); vs.style.transition='none'; };
    vs.onpointermove = e => { if(!von) return; vdx=e.clientX-vx; vs.style.transform=`translateX(${vdx}px) rotate(${vdx/22}deg)`; vs.style.opacity=1-Math.min(.6,Math.abs(vdx)/400); };
    vs.onpointerup = vs.onpointercancel = () => { if(!von) return; von=false;
      if(Math.abs(vdx)>70){ vs.style.transition='transform .25s, opacity .25s'; vs.style.transform=`translateX(${vdx>0?130:-130}%) rotate(${vdx>0?16:-16}deg)`; vs.style.opacity=0; setTimeout(next,220); }
      else { vs.style.transition='transform .2s, opacity .2s'; vs.style.transform=''; vs.style.opacity=''; } };
  }
  const top = $('#top'); if(!top) return;
  let sx=0, sy=0, on=false, dx=0, dy=0;
  const stamps = [...top.querySelectorAll('.stamp')];
  top.onpointerdown = e => { on=true; sx=e.clientX; sy=e.clientY; dx=dy=0; top.setPointerCapture(e.pointerId); top.style.transition='none'; };
  top.onpointermove = e => { if(!on) return; dx=e.clientX-sx; dy=e.clientY-sy;
    top.style.transform=`translate(${dx}px,${dy}px) rotate(${dx/18}deg)`;
    stamps[0].style.opacity=Math.max(0,-dx/90); stamps[1].style.opacity=Math.max(0,dx/90); stamps[2].style.opacity=Math.max(0,(-dy-Math.abs(dx))/90); };
  top.onpointerup = top.onpointercancel = () => { if(!on) return; on=false;
    if(dx>90) decide('immo'); else if(dx<-90) decide('charge'); else if(dy<-90 && Math.abs(dx)<dy*-1) decide('depend');
    else { top.style.transition='transform .25s'; top.style.transform=''; stamps.forEach(s=>s.style.opacity=0); } };
}

AL.game('swipe', {
  icon:'hand', section:'mobile', ordre:20,
  titre:"Charge ou immo ?", court:"Charge ou immo ?",
  carte:"Des factures à trancher d'un geste : à gauche, à droite… ou vers le haut quand la vraie réponse est « ça dépend ».",
  duree:"≈ 5 min · glisser",
  load,
  render(ctx){ if(ctx.etape) { st.i=Math.max(0,Math.min(SW.length-1,ctx.etape-1)); st.show=false; } renderSwipe(); }
});
})();
