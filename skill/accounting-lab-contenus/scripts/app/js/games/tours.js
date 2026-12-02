/* =========================================================
   12. 3D : LES TOURS DU BILAN (tours)
   Contenu : contenus/<langue>/tours/*.md — format : docs/format-contenus/tours.md
   ========================================================= */
(function(){
let TP = {}, YRS = [], QS = [], D = null;
let st3d = {rx:-24, ry:-38, sel:null, table:false};
const COTES = {a:'A', actif:'A', asset:'A', assets:'A', activo:'A', p:'P', passif:'P', liability:'P', liabilities:'P', pasivo:'P'};
const lead = s => String(s||'').trim().split(/\n\s*\n/).filter(Boolean).map(p=>`<p class="lead">${p.split('\n').map(AL.md.inline).join('<br>')}</p>`).join('');

/** Lecture du contenu : ## @postes, ## @annees (une colonne par année), puis une section « ## » par question. */
function load(pack){
  const doc = pack.doc, m = pack.meta;
  const P = doc.special.postes, A = doc.special.annees;
  if(!P || !P.tableaux.length) throw new Error(t("Il manque la section « ## @postes » avec le tableau des postes (cle, nom, cote, couleur)."));
  if(!A || !A.tableaux.length) throw new Error(t("Il manque la section « ## @annees » avec le tableau des montants (une colonne par année)."));
  const tp = {};
  P.tableaux[0].slice(1).forEach((r,i)=>{ const [k,n,s,c]=r; const key=String(k||'').trim().toLowerCase();
    if(!key) throw new Error(t("Postes, ligne {n} : la clé est vide.",{n:i+1}));
    const side = COTES[String(s||'').trim().toLowerCase()];
    if(!side) throw new Error(t("Poste « {k} » : la cote doit être A (actif) ou P (passif).",{k:key}));
    tp[key] = {n:n||key, s:side, c:(c||'').trim()||'#868e96'}; });
  if(!Object.keys(tp).length) throw new Error(t("Le tableau des postes est vide."));
  const tab = A.tableaux[0], head = tab[0].slice(1);
  if(!head.length) throw new Error(t("Le tableau des années doit avoir au moins une colonne d'année."));
  const yrs = head.map(y=>({y, A:{}, P:{}}));
  Object.entries(tp).forEach(([k,p])=>yrs.forEach(Y=>Y[p.s][k]=0));
  tab.slice(1).forEach(r=>{ const c=String(r[0]||'').trim(), key=tp[c.toLowerCase()] ? c.toLowerCase() : Object.keys(tp).find(k=>tp[k].n.toLowerCase()===c.toLowerCase());
    if(!key) throw new Error(t("Années : le poste « {p} » n'est pas dans la section @postes.",{p:c}));
    yrs.forEach((Y,j)=>Y[tp[key].s][key]=AL.n(r[j+1])); });
  yrs.forEach(Y=>{ const a=Object.values(Y.A).reduce((x,y)=>x+y,0), p=Object.values(Y.P).reduce((x,y)=>x+y,0);
    if(Math.abs(a-p)>0.5) throw new Error(t("Année {y} : l'actif ({a}) et le passif ({p}) ne sont pas égaux.",{y:Y.y,a:eur(a),p:eur(p)})); });
  const qs = doc.items.map(it=>({q:it.titre, r:it.texte}));
  const maxT = Math.max(1, ...yrs.map(Y=>Object.values(Y.A).reduce((x,y)=>x+y,0)));
  const dd = {intro: doc.intro.texte, actif: m.actif||t("Actif : ce que l'entreprise a"), passif: m.passif||t("Passif : d'où ça vient"),
       haut: AL.n(m.echelle) || Math.ceil(maxT/1000)*1000};
  TP = tp; YRS = yrs; QS = qs; D = dd; st3d = {rx:-24, ry:-38, sel:null, table:false};
  return {TP, YRS, QS, D};
}

function cuboid(w,h,d,x,y,z,col,data){
  const f=(cls,ww,hh,tr,shade)=>`<div class="face" style="width:${ww}px;height:${hh}px;margin:${-hh/2}px 0 0 ${-ww/2}px;transform:${tr};background:${col};filter:brightness(${shade})"></div>`;
  return `<div class="cub" data-p="${data}" style="transform:translate3d(${x}px,${y}px,${z}px)">
    ${f('',w,h,`translateZ(${d/2}px)`,1)}${f('',w,h,`rotateY(180deg) translateZ(${d/2}px)`,.8)}
    ${f('',d,h,`rotateY(90deg) translateZ(${w/2}px)`,.86)}${f('',d,h,`rotateY(-90deg) translateZ(${w/2}px)`,.86)}
    ${f('',w,d,`rotateX(90deg) translateZ(${h/2}px)`,1.15)}
    ${h>=16?`<div class="lbl3" style="transform:translateZ(${d/2+1}px);margin:${-h/2}px 0 0 ${-w/2}px;width:${w}px;height:${h}px">${esc(TP[data.split('|')[1]].n)}</div>`:''}</div>`;
}
const mob3 = () => matchMedia('(max-width:700px)').matches;
const tr3 = () => `${mob3()?'scale(.62) ':''}rotateX(${st3d.rx}deg) rotateY(${st3d.ry}deg)`;
function renderTours(){
  const S=210/D.haut, w=80, d=80, gapX=48, gapZ=190, n=YRS.length;
  let html='';
  YRS.forEach((Y,i)=>{ const z=(i-(n-1)/2)*gapZ;
    [['A',-gapX],['P',gapX]].forEach(([s,x])=>{ let base=0;
      Object.entries(Y[s]).forEach(([k,v])=>{ if(!v) return; const h=v*S; html+=cuboid(w,h,d,x,-(base+h/2),z,TP[k].c,`${i}|${k}`); base+=h; });
      html+=`<div class="tag3" style="transform:translate3d(${x}px,${-(base+16)}px,${z}px) rotateY(${-st3d.ry}deg)">${s==='A'?t("Actif"):t("Passif")}</div>`; });
    html+=`<div class="tag3 yr" style="transform:translate3d(0px,-14px,${z+72}px) rotateY(${-st3d.ry}deg)">${esc(Y.y)}</div>`; });
  const sel = st3d.sel ? (()=>{ const [i,k]=st3d.sel.split('|'); const side=TP[k].s;
    return `<h2 style="color:${TP[k].c}">${esc(TP[k].n)}</h2><p class="muted" style="margin:.2rem 0">${esc(side==='A'?D.actif:D.passif)}</p>
    <table><tbody>${YRS.map((Y,j)=>`<tr ${j==+i?'style="font-weight:800"':''}><td>${esc(Y.y)}</td><td class="num">${eur(Y[side][k])}</td></tr>`).join('')}</tbody></table>`; })()
    : `<p class="muted">${YRS.length===3?t("Touche un étage d'une tour pour voir son montant sur les trois années."):t("Touche un étage d'une tour pour voir son montant, année par année.")}</p>`;
  const pop = st3d.sel ? (()=>{ const [i,k]=st3d.sel.split('|'); const side=TP[k].s;
    return `<div class="t3-pop"><b style="color:${TP[k].c}">${esc(TP[k].n)}</b> ${YRS.map((Y,j)=>`<span ${j==+i?'class="on"':''}>${t("{a} : {m}",{a:esc(Y.y),m:eur(Y[side][k])})}</span>`).join('')}</div>`; })()
    : `<div class="t3-pop muted">${t("Touche un étage pour voir ses montants")}</div>`;
  $('#app').innerHTML = `
  <h1>${ic('cube')} ${esc(AL.pack.meta.titre||t("Les tours du bilan"))}</h1>
  ${lead(D.intro)}
  <div class="t3-wrap">
    <div class="card t3-scene" style="padding:0;overflow:hidden">
      <div class="scene3d" id="scene3d"><div class="world" id="world" style="transform:${tr3()}"><div class="ground"></div>${html}</div>${pop}</div>
      <div class="actions t3-views" style="padding:0 1rem 1rem;margin-top:0">
        <button class="btn" data-v="-24,-38">${t("Vue 3D")}</button><button class="btn" data-v="-6,0">${t("De face")}</button><button class="btn" data-v="-6,-90"><span class="only-desk" style="display:inline">${t("De côté : le temps")}</span><span class="only-mob">${t("De côté")}</span></button><button class="btn" data-v="-75,0">${t("Dessus")}</button>
        <span style="flex:1"></span><button class="btn" id="t3-table"><span class="only-desk" style="display:inline">${st3d.table?t("Masquer le tableau"):t("Voir le tableau")}</span><span class="only-mob">${st3d.table?t("Masquer tableau"):t("Voir tableau")}</span></button></div>
      <div class="legend only-desk" style="padding:0 1rem .8rem">${Object.values(TP).map(p=>`<span><i style="background:${p.c}"></i>${esc(p.n)}</span>`).join('')}</div>
    </div>
    <div class="t3-side">
      ${st3d.table?`<div class="card" style="overflow:auto"><table><thead><tr><th>${t("Poste")}</th>${YRS.map(Y=>`<th class="num">${esc(Y.y)}</th>`).join('')}</tr></thead><tbody>
        ${['A','P'].map(s=>Object.keys(YRS[0][s]).map(k=>`<tr><td>${esc(TP[k].n)}</td>${YRS.map(Y=>`<td class="num">${fmt(Y[s][k])}</td>`).join('')}</tr>`).join('')+`<tr><td><b>${s==='A'?t("Total actif"):t("Total passif")}</b></td>${YRS.map(Y=>`<td class="num"><b>${fmt(Object.values(Y[s]).reduce((a,b)=>a+b,0))}</b></td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
      <div class="card only-desk" id="t3sel">${sel}</div>
      ${QS.length?`<div class="card"><h2>${ic('bulb')} ${t("Ce que racontent les tours")}</h2>
        ${QS.map(q=>`<details class="q"><summary>${AL.md.inline(q.q)}</summary>${AL.md.html(q.r)}</details>`).join('\n')}
      </div>`:''}
    </div>
  </div>`;
  const world=$('#world'), sc=$('#scene3d'); let drag=null;
  sc.onpointerdown=e=>{ drag={x:e.clientX,y:e.clientY,rx:st3d.rx,ry:st3d.ry,moved:false}; sc.setPointerCapture(e.pointerId); };
  sc.onpointermove=e=>{ if(!drag) return; const dx=e.clientX-drag.x, dy=e.clientY-drag.y; if(Math.hypot(dx,dy)>4) drag.moved=true;
    st3d.ry=drag.ry+dx*.4; st3d.rx=Math.max(-85,Math.min(-2,drag.rx-dy*.3)); world.style.transition='none'; world.style.transform=tr3();
    document.querySelectorAll('.tag3').forEach(el=>el.style.transform=el.style.transform.replace(/rotateY\([^)]*\)/,`rotateY(${-st3d.ry}deg)`)); };
  sc.onpointerup=e=>{ const d=drag; drag=null; if(d && !d.moved){ const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('.cub'); if(el){ st3d.sel=el.dataset.p; renderTours(); } } };
  document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{ const [rx,ry]=b.dataset.v.split(',').map(Number); st3d.rx=rx; st3d.ry=ry; renderTours(); });
  $('#t3-table').onclick=()=>{ st3d.table=!st3d.table; renderTours(); };
  const hd=document.querySelector('header.top'); document.querySelector('.t3-scene').style.top=(hd?hd.offsetHeight:0)+'px';
  if(st3d.sel) document.querySelectorAll(`.cub[data-p="${st3d.sel}"]`).forEach(c=>c.classList.add('on'));
}

AL.game('tours', {
  icon:'cube', section:'canevas', ordre:32,
  titre:"Les tours du bilan", court:"Tours 3D",
  carte:"Plusieurs bilans en 3D, les années en profondeur. Fais tourner, compare, et lis l'histoire de l'entreprise dans les étages.",
  duree:"≈ 5 min · 3D",
  load,
  render(ctx){ renderTours(); }
});
})();
