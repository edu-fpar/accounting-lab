/* =========================================================
   12. 3D : LES TOURS DU BILAN (3 ANS)
   ========================================================= */
const TP = {immo:{n:'Immobilisations',c:'#5b7cfa'}, stock:{n:'Stocks',c:'#e8a33d'}, clients:{n:'Clients à encaisser',c:'#16a3b8'}, treso:{n:'Trésorerie',c:'#2f9e6a'},
            cp:{n:'Capitaux propres',c:'#8b5cf6'}, emprunt:{n:'Emprunts',c:'#e0607e'}, fourn:{n:'Fournisseurs',c:'#d6336c'}};
const YRS = [
 {y:'N-2', A:{immo:2000,stock:1200,clients:2000,treso:9800}, P:{cp:5800,emprunt:8000,fourn:1200}},
 {y:'N-1', A:{immo:2000,stock:1500,clients:3000,treso:2000}, P:{cp:1000,emprunt:6000,fourn:1500}},
 {y:'N',   A:{immo:11600,stock:1500,clients:7000,treso:400}, P:{cp:19000,emprunt:0,fourn:1500}}];
let st3d = {rx:-24, ry:-38, sel:null, table:false};
function cuboid(w,h,d,x,y,z,col,data){
  const f=(cls,ww,hh,tr,shade)=>`<div class="face" style="width:${ww}px;height:${hh}px;margin:${-hh/2}px 0 0 ${-ww/2}px;transform:${tr};background:${col};filter:brightness(${shade})"></div>`;
  return `<div class="cub" data-p="${data}" style="transform:translate3d(${x}px,${y}px,${z}px)">
    ${f('',w,h,`translateZ(${d/2}px)`,1)}${f('',w,h,`rotateY(180deg) translateZ(${d/2}px)`,.8)}
    ${f('',d,h,`rotateY(90deg) translateZ(${w/2}px)`,.86)}${f('',d,h,`rotateY(-90deg) translateZ(${w/2}px)`,.86)}
    ${f('',w,d,`rotateX(90deg) translateZ(${h/2}px)`,1.15)}
    ${h>=16?`<div class="lbl3" style="transform:translateZ(${d/2+1}px);margin:${-h/2}px 0 0 ${-w/2}px;width:${w}px;height:${h}px">${TP[data.split('|')[1]].n}</div>`:''}</div>`;
}
const mob3 = () => matchMedia('(max-width:700px)').matches;
const tr3 = () => `${mob3()?'scale(.62) ':''}rotateX(${st3d.rx}deg) rotateY(${st3d.ry}deg)`;
function renderTours(){
  const S=210/21000, w=80, d=80, gapX=48, gapZ=190;
  let html='';
  YRS.forEach((Y,i)=>{ const z=(i-1)*gapZ;
    [['A',-gapX],['P',gapX]].forEach(([s,x])=>{ let base=0;
      Object.entries(Y[s]).forEach(([k,v])=>{ if(!v) return; const h=v*S; html+=cuboid(w,h,d,x,-(base+h/2),z,TP[k].c,`${i}|${k}`); base+=h; });
      html+=`<div class="tag3" style="transform:translate3d(${x}px,${-(base+16)}px,${z}px) rotateY(${-st3d.ry}deg)">${s==='A'?'Actif':'Passif'}</div>`; });
    html+=`<div class="tag3 yr" style="transform:translate3d(0px,-14px,${z+72}px) rotateY(${-st3d.ry}deg)">${Y.y}</div>`; });
  const sel = st3d.sel ? (()=>{ const [i,k]=st3d.sel.split('|'); const side=YRS[0].A[k]!==undefined?'A':'P';
    return `<h2 style="color:${TP[k].c}">${TP[k].n}</h2><p class="muted" style="margin:.2rem 0">${side==='A'?"Actif : ce que la boulangerie a":"Passif : d'où ça vient"}</p>
    <table><tbody>${YRS.map((Y,j)=>`<tr ${j==+i?'style="font-weight:800"':''}><td>${Y.y}</td><td class="num">${Y[side][k].toLocaleString('fr-FR')} €</td></tr>`).join('')}</tbody></table>`; })()
    : `<p class="muted">Touche un étage d'une tour pour voir son montant sur les trois années.</p>`;
  const pop = st3d.sel ? (()=>{ const [i,k]=st3d.sel.split('|'); const side=YRS[0].A[k]!==undefined?'A':'P';
    return `<div class="t3-pop"><b style="color:${TP[k].c}">${TP[k].n}</b> ${YRS.map((Y,j)=>`<span ${j==+i?'class="on"':''}>${Y.y} : ${Y[side][k].toLocaleString('fr-FR')} €</span>`).join('')}</div>`; })()
    : `<div class="t3-pop muted">Touche un étage pour voir ses montants</div>`;
  $('#app').innerHTML = `
  <h1>${ic('cube')} Les tours du bilan</h1>
  <p class="lead">Le bilan de Sonia sur trois ans. Pour chaque année, deux tours : <b>l'actif</b> (ce qu'elle a) et <b>le passif</b> (d'où ça vient). La troisième dimension, c'est <b>le temps</b> : les années s'alignent en profondeur. Fais tourner la scène avec la souris ou le doigt.</p>
  <div class="t3-wrap">
    <div class="card t3-scene" style="padding:0;overflow:hidden">
      <div class="scene3d" id="scene3d"><div class="world" id="world" style="transform:${tr3()}"><div class="ground"></div>${html}</div>${pop}</div>
      <div class="actions t3-views" style="padding:0 1rem 1rem;margin-top:0">
        <button class="btn" data-v="-24,-38">Vue 3D</button><button class="btn" data-v="-6,0">De face</button><button class="btn" data-v="-6,-90">De côté<span class="only-desk" style="display:inline"> : le temps</span></button><button class="btn" data-v="-75,0">Dessus</button>
        <span style="flex:1"></span><button class="btn" id="t3-table">${st3d.table?'Masquer':'Voir'}<span class="only-desk" style="display:inline"> le</span> tableau</button></div>
      <div class="legend only-desk" style="padding:0 1rem .8rem">${Object.values(TP).map(p=>`<span><i style="background:${p.c}"></i>${p.n}</span>`).join('')}</div>
    </div>
    <div class="t3-side">
      ${st3d.table?`<div class="card" style="overflow:auto"><table><thead><tr><th>Poste</th>${YRS.map(Y=>`<th class="num">${Y.y}</th>`).join('')}</tr></thead><tbody>
        ${['A','P'].map(s=>Object.keys(YRS[0][s]).map(k=>`<tr><td>${TP[k].n}</td>${YRS.map(Y=>`<td class="num">${Y[s][k].toLocaleString('fr-FR')}</td>`).join('')}</tr>`).join('')+`<tr><td><b>Total ${s==='A'?'actif':'passif'}</b></td>${YRS.map(Y=>`<td class="num"><b>${Object.values(Y[s]).reduce((a,b)=>a+b,0).toLocaleString('fr-FR')}</b></td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
      <div class="card only-desk" id="t3sel">${sel}</div>
      <div class="card"><h2>${ic('bulb')} Ce que racontent les tours</h2>
        <details class="q"><summary>Pourquoi les deux tours d'une même année ont-elles toujours la même hauteur ?</summary><p>Tout ce que la boulangerie a (actif) vient forcément de quelque part (passif) : de Sonia, d'un prêteur, d'un fournisseur pas encore payé, ou des bénéfices gardés. Les deux colonnes décrivent le même argent, vu de deux côtés.</p></details>
        <details class="q"><summary>En quelle année Sonia a-t-elle acheté le four ?</summary><p>En N : l'étage bleu des immobilisations grimpe d'un coup (de 2 000 à 11 600 €, four de 12 000 € moins une année d'amortissement).</p></details>
        <details class="q"><summary>Quelle année a été mauvaise ? Comment le voit-on ?</summary><p>N-1 : les capitaux propres fondent (de 5 800 à 1 000 €). Une perte mange ce que l'entreprise « possède en propre ». Le bilan ne montre pas la perte elle-même (c'est le compte de résultat qui la raconte), mais on en voit la trace.</p></details>
        <details class="q"><summary>En N, la tour est la plus haute de toutes… mais la trésorerie est la plus fine. Pourquoi ?</summary><p>C'est l'histoire du webtoon : le bénéfice de N a gonflé les capitaux propres, mais l'argent est parti dans le four, dans les factures des restaurants pas encore payées, et dans le remboursement de l'emprunt (qui disparaît du passif).</p></details>
      </div>
    </div>
  </div>`;
  const world=$('#world'), sc=$('#scene3d'); let drag=null;
  sc.onpointerdown=e=>{ drag={x:e.clientX,y:e.clientY,rx:st3d.rx,ry:st3d.ry,moved:false}; sc.setPointerCapture(e.pointerId); };
  sc.onpointermove=e=>{ if(!drag) return; const dx=e.clientX-drag.x, dy=e.clientY-drag.y; if(Math.hypot(dx,dy)>4) drag.moved=true;
    st3d.ry=drag.ry+dx*.4; st3d.rx=Math.max(-85,Math.min(-2,drag.rx-dy*.3)); world.style.transition='none'; world.style.transform=tr3();
    document.querySelectorAll('.tag3').forEach(t=>t.style.transform=t.style.transform.replace(/rotateY\([^)]*\)/,`rotateY(${-st3d.ry}deg)`)); };
  sc.onpointerup=e=>{ const d=drag; drag=null; if(d && !d.moved){ const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('.cub'); if(el){ st3d.sel=el.dataset.p; renderTours(); } } };
  document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{ const [rx,ry]=b.dataset.v.split(',').map(Number); st3d.rx=rx; st3d.ry=ry; renderTours(); });
  $('#t3-table').onclick=()=>{ st3d.table=!st3d.table; renderTours(); };
  const hd=document.querySelector('header.top'); document.querySelector('.t3-scene').style.top=(hd?hd.offsetHeight:0)+'px';
  if(st3d.sel) document.querySelectorAll(`.cub[data-p="${st3d.sel}"]`).forEach(c=>c.classList.add('on'));
}

