/* =========================================================
   11. CANEVAS 2D : LA PLOMBERIE DE LA TRÉSORERIE (plomberie)
   Contenu : contenus/<langue>/plomberie/*.md — format : docs/format-contenus/plomberie.md
   ========================================================= */
(function(){
let TUY = [], MISS = [], D = null, stT = null;
const SENS = {'+':1, '＋':1, entree:1, 'entrée':1, in:1, inflow:1, entrada:1, '-':-1, '−':-1, sortie:-1, out:-1, outflow:-1, salida:-1};
/** introduction du contenu, ajoutée au paragraphe « lead » */
const inl = s => String(s||'').trim().split(/\n\s*\n/).filter(Boolean).map(p=>p.split('\n').map(AL.md.inline).join('<br>'));

/* ---------- petit langage des conditions de mission ----------
   « benefice = 18000 et investissements >= 12000 et banque >= 5000 »
   et / and / y  ·  ou / or / o  ·  = == != ≠ < <= ≤ > >= ≥
   variables : benefice (profit, beneficio), banque (bank, cash, banco, tresoreria) et les clés des robinets */
const VAR_BEN = ['benefice','bénéfice','profit','beneficio'], VAR_BANK = ['banque','bank','cash','banco','tresoreria','tesoreria','tesorería','trésorerie','tresorerie'];
const OPS = {'=':(a,b)=>Math.abs(a-b)<0.5, '==':(a,b)=>Math.abs(a-b)<0.5, '!=':(a,b)=>Math.abs(a-b)>=0.5, '≠':(a,b)=>Math.abs(a-b)>=0.5, '<':(a,b)=>a<b, '<=':(a,b)=>a<=b, '≤':(a,b)=>a<=b, '>':(a,b)=>a>b, '>=':(a,b)=>a>=b, '≥':(a,b)=>a>=b};
function parseCond(src, n, tuy){
  const s = String(src||'').trim();
  if(!s) throw new Error(t("Mission {n} : il manque la ligne « condition: … ».",{n}));
  const ou = s.split(/\s+(?:ou|or|o)\s+/i).map(part=>part.split(/\s+(?:et|and|y)\s+/i).map(c=>{
    const m = c.trim().match(/^([\p{L}_][\p{L}\d_]*)\s*(==|!=|<=|>=|=|≠|≤|≥|<|>)\s*([−–-]?[\d\s  .,]+)$/u);
    if(!m) throw new Error(t("Mission {n} : « {c} » n'est pas une comparaison lisible (exemple : banque >= 5000).",{n,c:c.trim()}));
    const v = m[1].toLowerCase();
    let get;
    if(VAR_BEN.includes(v)) get = () => stT.ben;
    else if(VAR_BANK.includes(v)) get = () => finT();
    else if(tuy.some(q=>q.k===v)) get = () => stT[v];
    else throw new Error(t("Mission {n} : « {v} » n'est ni benefice, ni banque, ni la clé d'un robinet.",{n,v:m[1]}));
    const op = OPS[m[2]], b = AL.n(m[3]);
    return () => op(get(), b); }));
  return () => ou.some(et=>et.every(f=>f()));
}

/** Lecture du contenu : en-tête (trésorerie, bénéfice), ## @robinets (tableau), une section « ## » par mission. */
function load(pack){
  const doc = pack.doc, m = pack.meta;
  const R = doc.special.robinets;
  if(!R || !R.tableaux.length) throw new Error(t("Il manque la section « ## @robinets » avec le tableau des robinets (cle, nom, detail, sens, max, depart)."));
  const tuy = R.tableaux[0].slice(1).map((r,i)=>{ const [k,n,d,s,max,def]=r; const key=String(k||'').trim().toLowerCase();
    if(!/^[\p{L}_][\p{L}\d_]*$/u.test(key)) throw new Error(t("Robinets, ligne {n} : la clé « {k} » doit être un seul mot, sans espace.",{n:i+1,k:k||''}));
    if(VAR_BEN.includes(key)||VAR_BANK.includes(key)) throw new Error(t("Robinets, ligne {n} : la clé « {k} » est réservée.",{n:i+1,k:key}));
    const sg = SENS[String(s||'').trim().toLowerCase()];
    if(!sg) throw new Error(t("Robinet « {k} » : le sens doit être entree (+) ou sortie (−).",{k:key}));
    const mx = AL.n(max); if(mx<=0) throw new Error(t("Robinet « {k} » : le maximum doit être un montant positif.",{k:key}));
    return {k:key, n:n||key, d:d||'', s:sg, max:mx, def:Math.max(0,Math.min(mx,AL.n(def)))}; });
  if(!tuy.length) throw new Error(t("Le tableau des robinets est vide."));
  if(new Set(tuy.map(q=>q.k)).size!==tuy.length) throw new Error(t("Deux robinets ont la même clé."));
  const bmin = m.benefice_min!=null ? AL.n(m.benefice_min) : -5000, bmax = m.benefice_max!=null ? AL.n(m.benefice_max) : 30000;
  if(bmax<=bmin) throw new Error(t("benefice_max doit être plus grand que benefice_min."));
  const dd = {intro: doc.intro.texte, treso0: AL.n(m.tresorerie_depart), ben0: Math.max(bmin,Math.min(bmax,AL.n(m.benefice))), bmin, bmax,
       benDetail: m.benefice_detail||t("ce que l'entreprise a gagné"), reset: m.bouton_depart||t("Revenir à la situation de départ")};
  const miss = doc.items.map((it,k)=>({t:it.titre, c:parseCond(it.champs.condition, k+1, tuy), x:it.texte}));
  if(!miss.length) throw new Error(t("Aucune mission : ajoute au moins une section « ## » avec une condition."));
  TUY = tuy; MISS = miss; D = dd; stT = null;
  return {TUY, MISS, D};
}

const initT = () => { stT={ben:D.ben0, mi:0, got:new Set()}; TUY.forEach(q=>stT[q.k]=q.def); };
const finT = () => D.treso0 + stT.ben + TUY.reduce((a,q)=>a+q.s*stT[q.k],0);
function renderPlomberie(){
  if(!stT) initT();
  AL.setEtape(stT.mi+1);
  const slider = (k,n,d,min,max,step,v,col) => `<div class="tuy"><label for="r-${k}"><b style="color:${col}">${n}</b> <span class="muted">${esc(d)}</span></label>
    <div class="tuy-row"><input type="range" id="r-${k}" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}"><output id="o-${k}">${eurS(v)}</output></div></div>`;
  $('#app').innerHTML = `
  <h1>${ic('drop')} ${esc(AL.pack.meta.titre||t("La plomberie de la trésorerie"))}</h1>
  <p class="lead">${t("Le bénéfice de l'année coule vers le réservoir de la banque… mais en chemin, des robinets <b style=\"color:#2f9e44\">ajoutent</b> de l'argent et d'autres en <b style=\"color:#e03131\">retirent</b>.")} <span class="only-desk">${t("Règle les robinets avec les curseurs, et regarde le niveau de la banque.")}</span><span class="only-mob">${t("Fais glisser les robinets du doigt, et le bénéfice en glissant sur son réservoir, et regarde le niveau de la banque.")}</span> ${inl(D.intro).join('</p><p class="lead">')}</p>
  <div class="plb-mission only-mob" id="plbm"></div>
  <div class="card plb-canvas" style="padding:0;overflow:hidden"><canvas id="plb" style="display:block;width:100%;height:420px;touch-action:pan-y"></canvas></div>
  <div class="grid2 plb-side">
    <div class="card"><h2>${t("Les robinets")}</h2>
      <div class="tuy-scroll">
      ${slider('ben',t("Bénéfice de l'année"),D.benDetail,D.bmin,D.bmax,1000,stT.ben,'#1c7ed6')}
      ${TUY.map(q=>slider(q.k,(q.s>0?'＋ ':'− ')+esc(q.n),q.d,0,q.max,500,stT[q.k],q.s>0?'#2f9e44':'#e03131')).join('')}
      </div>
      <div class="actions"><button class="btn" id="t-reset">${ic('reset')} ${esc(D.reset)}</button></div></div>
    <div class="card only-desk"><h2>${ic('bulb')} ${t("Missions")}</h2><div id="missions"></div></div>
  </div>`;
  document.querySelectorAll('[data-k]').forEach(r=>r.oninput=()=>setT(r.dataset.k,+r.value,true));
  $('#t-reset').onclick=()=>{ const mi=stT.mi, got=stT.got; initT(); stT.mi=mi; stT.got=got; renderPlomberie(); };
  updMissions(); startCanvasT();
}
// une seule fonction pour changer un robinet, depuis un curseur ou depuis le dessin
function setT(k,v,fromSlider){
  stT[k]=v; const o=$('#o-'+k); if(o) o.textContent=eurS(v);
  if(!fromSlider){ const r=$('#r-'+k); if(r) r.value=v; }
  updMissions();
}
function updMissions(){
  // missions réussies : retenues même si l'étudiant change ensuite les robinets
  const before = stT.got.size; MISS.forEach((m,i)=>{ if(m.c()) stT.got.add(i); });
  if(stT.got.size===MISS.length && before<MISS.length) AL.result({score:MISS.length, max:MISS.length, done:true});
  const M=$('#missions'); if(M) M.innerHTML = MISS.map((m,i)=>{ const ok=m.c(); return `<div class="fb ${ok?'ok':'info'}" style="margin-top:${i?'.6rem':'0'}"><p><b>${ok?'✅':'🎯'} ${t("Mission {i}.",{i:i+1})}</b> ${AL.md.inline(m.t)}</p>${ok?AL.md.html(m.x):''}</div>`; }).join('');
  const B=$('#plbm'); if(!B) return;
  const m=MISS[stT.mi], ok=m.c();
  B.className=`plb-mission only-mob fb ${ok?'ok':'info'}`;
  B.innerHTML=`<div class="plb-mnav"><button class="icon-btn" id="pm-prev" ${stT.mi?'':'disabled'} aria-label="${esc(t("Mission précédente"))}">${ic('left')}</button>
    <b>${ok?'✅':'🎯'} ${t("Mission {i} / {n}",{i:stT.mi+1,n:MISS.length})}</b>
    <button class="icon-btn" id="pm-next" ${stT.mi<MISS.length-1?'':'disabled'} aria-label="${esc(t("Mission suivante"))}">${ic('right')}</button></div>
    <p>${AL.md.inline(m.t)}</p>${ok?`<p><b>${AL.md.inline(m.x)}</b></p>`:''}`;
  $('#pm-prev').onclick=()=>{ stT.mi--; AL.setEtape(stT.mi+1); updMissions(); };
  $('#pm-next').onclick=()=>{ stT.mi++; AL.setEtape(stT.mi+1); updMissions(); };
}
function startCanvasT(){
  const cv=$('#plb'); if(!cv) return; const ctx=cv.getContext('2d');
  let W=0,H=0,vert=false;
  const fit=()=>{ const r=cv.parentElement.getBoundingClientRect(); vert=matchMedia('(max-width:700px)').matches;
    cv.style.height=(vert?600:420)+'px'; const d=devicePixelRatio||1; W=r.width; H=vert?600:420; cv.width=W*d; cv.height=H*d; ctx.setTransform(d,0,0,d,0,0); };
  fit(); addEventListener('resize', fit);
  const MAXA=30000, t0=performance.now();
  const thick = v => 4 + 20*Math.min(1,Math.abs(v)/MAXA);
  const lvl = {v:finT()};
  let col={};
  // ---------- géométrie de la version verticale (téléphone) ----------
  const VG = () => { const cx=W/2, y0=112, y1=H-150, n=TUY.length; return {cx, y0, y1, ry:i=>y0+(y1-y0)*(i+.5)/n, src:{x:cx-55,y:30,w:110,h:62}, bank:{x:cx-65,y:H-118,w:130,h:92}}; };
  const knobX = (tu,v,g) => { const span=g.cx-34; return tu.s>0 ? g.cx-14-(v/tu.max)*(span-14) : g.cx+14+(v/tu.max)*(span-14); };
  function frame(now){
    if(!(AL.current && AL.current.id==='plomberie') || !document.body.contains(cv)) return;
    const tm=(now-t0)/1000;
    const css=getComputedStyle(document.documentElement); col={tx:css.getPropertyValue('--text').trim(), mu:css.getPropertyValue('--muted').trim(), ln:css.getPropertyValue('--line').trim()};
    ctx.clearRect(0,0,W,H);
    lvl.v += (finT()-lvl.v)*.08;
    if(vert) drawVert(tm); else drawHoriz(tm);
    requestAnimationFrame(frame);
  }
  function coin(x,y,r){ ctx.fillStyle='#ffd43b'; ctx.strokeStyle='#e8a317'; ctx.lineWidth=1.2; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); ctx.stroke(); }
  function pipe(ax,ay,bx,by,v,tm,colr){ // tuyau + pièces qui circulent dans le sens du débit
    ctx.strokeStyle=colr; ctx.lineWidth=thick(v); ctx.lineCap='butt'; ctx.beginPath(); ctx.moveTo(ax,ay); ctx.lineTo(bx,by); ctx.stroke();
    if(!v) return; const len=Math.hypot(bx-ax,by-ay), gap=Math.max(14,40-Math.abs(v)/900), dir=v>0?1:-1;
    for(let s=0;s<len;s+=gap){ const p=((s+dir*tm*64)%len+len)%len, k=p/len; coin(ax+(bx-ax)*k, ay+(by-ay)*k, 3.5+Math.min(3,Math.abs(v)/9000)); }
  }
  // texte sur plusieurs lignes (retours à la ligne « \n » de la traduction)
  const lines = (s,x,y,lh) => String(s).split('\n').forEach((l,i)=>ctx.fillText(l,x,y+i*lh));
  function tank(x,y,w,h,val,lab,colr,src,labAbove=true){
    ctx.strokeStyle=col.tx; ctx.lineWidth=2.5; ctx.strokeRect(x,y,w,h);
    const zero = src ? y+h : y+h*.72, per=src? h/D.bmax : (h*.72)/30000;
    const top = Math.max(y, Math.min(y+h, zero - val*per));
    ctx.fillStyle=colr+'cc'; ctx.fillRect(x+2, Math.min(top,zero), w-4, Math.abs(zero-top));
    if(!src){ ctx.strokeStyle=col.mu; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(x,zero); ctx.lineTo(x+w,zero); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle=col.mu; ctx.font='600 10px system-ui'; ctx.textAlign='left'; ctx.fillText(eur(0),x+w+3,zero+3); }
    ctx.fillStyle=col.tx; ctx.font='700 12px system-ui'; ctx.textAlign='center'; if(labAbove) ctx.fillText(lab, x+w/2, y-10);
    if(labAbove||!src){ ctx.font='800 15px system-ui'; ctx.fillStyle=val<0?'#e03131':col.tx; ctx.fillText(eurS(Math.round(val/100)*100), x+w/2, y+h+20); }
    if(!src){ ctx.fillStyle=col.mu; ctx.font='600 11px system-ui'; ctx.fillText(t("au départ : {m}",{m:eurS(D.treso0)}), x+w/2, y+h+36); if(val<0){ ctx.fillStyle='#e03131'; ctx.font='800 12px system-ui'; ctx.fillText(t("DÉCOUVERT !"), x+w/2, y+h-8);} }
  }
  function valve(x,y,v,up,max,big){ ctx.fillStyle=v?(up?'#2f9e44':'#e03131'):col.mu; ctx.beginPath(); ctx.arc(x,y,big?13:10,0,7); ctx.fill();
    if(big){ ctx.strokeStyle='#fff'; ctx.lineWidth=2; ctx.stroke(); }
    ctx.save(); ctx.translate(x,y); ctx.rotate((v/max)*Math.PI/2); ctx.fillStyle='#fff'; ctx.fillRect(-8,-2,16,4); ctx.restore(); }
  // ---------- ordinateur : horizontal ----------
  function drawHoriz(tm){
    const my=H/2, x0=130, x1=W-150, n=TUY.length, jx=i=>x0+(x1-x0)*(i+.5)/n;
    let cum=stT.ben, prev=x0;
    TUY.forEach((tu,i)=>{ pipe(prev,my,jx(i),my,cum,tm,cum>=0?'#74c0fc':'#ffa8a8'); cum+=tu.s*stT[tu.k]; prev=jx(i); });
    pipe(prev,my,x1,my,cum,tm,cum>=0?'#74c0fc':'#ffa8a8');
    TUY.forEach((tu,i)=>{ const x=jx(i), v=stT[tu.k], up=tu.s>0, yE=up?54:H-54;
      if(v) pipe(x,up?yE:my,x,up?my:yE,v,tm,up?'#8ce99a':'#ffa8a8');
      else { ctx.strokeStyle=col.ln; ctx.lineWidth=3; ctx.setLineDash([5,5]); ctx.beginPath(); ctx.moveTo(x,yE); ctx.lineTo(x,my); ctx.stroke(); ctx.setLineDash([]); }
      valve(x,(yE+my)/2,v,up,tu.max);
      const di=TUY.slice(0,i).filter(q=>q.s===tu.s).length, st=(x1-x0)/n<110 && di%2 ? 30 : 0;
      const ty=up?18+st:H-30-st; ctx.fillStyle=col.tx; ctx.font='700 11.5px system-ui'; ctx.textAlign='center';
      ctx.fillText(`${up?'＋':'−'} ${tu.n}`, x, ty); ctx.fillStyle=col.mu; ctx.font='600 11px system-ui'; ctx.fillText(eurS(v), x, ty+14);
    });
    tank(18,my-70,96,140,stT.ben,t("Bénéfice"),'#1c7ed6',true);
    tank(W-128,my-110,110,220,lvl.v,t("Banque fin d'année"),lvl.v>=0?'#1c7ed6':'#e03131',false);
  }
  // ---------- téléphone : vertical, robinets réglables au doigt ----------
  function drawVert(tm){
    const g=VG();
    let cum=stT.ben, prev=g.src.y+g.src.h;
    TUY.forEach((tu,i)=>{ const y=g.ry(i); pipe(g.cx,prev,g.cx,y,cum,tm,cum>=0?'#74c0fc':'#ffa8a8'); cum+=tu.s*stT[tu.k]; prev=y; });
    pipe(g.cx,prev,g.cx,g.bank.y,cum,tm,cum>=0?'#74c0fc':'#ffa8a8');
    TUY.forEach((tu,i)=>{ const y=g.ry(i), v=stT[tu.k], up=tu.s>0, xE=up?10:W-10, kx=knobX(tu,v,g);
      // rail du robinet (pointillés), puis partie ouverte, du robinet jusqu'au tuyau principal
      ctx.strokeStyle=col.ln; ctx.lineWidth=3; ctx.setLineDash([4,5]); ctx.beginPath(); ctx.moveTo(xE,y); ctx.lineTo(g.cx,y); ctx.stroke(); ctx.setLineDash([]);
      if(v) pipe(up?kx:g.cx, y, up?g.cx:kx, y, v, tm, up?'#8ce99a':'#ffa8a8');
      valve(kx,y,v,up,tu.max,true);
      // nom et montant sur une seule ligne, au-dessus du rail, pour ne pas toucher la ligne suivante
      const nm=`${up?'＋':'−'} ${tu.n}`, vl=eurS(v), vc=v?(up?'#2f9e44':'#e03131'):col.mu;
      ctx.font='700 11.5px system-ui'; const nw=ctx.measureText(nm).width; ctx.font='800 11px system-ui'; const vw=ctx.measureText(vl).width;
      ctx.textAlign='left'; const nx = up ? xE : xE-vw-6-nw, vx = up ? xE+nw+6 : xE-vw;
      ctx.fillStyle=col.tx; ctx.font='700 11.5px system-ui'; ctx.fillText(nm, nx, y-15);
      ctx.fillStyle=vc; ctx.font='800 11px system-ui'; ctx.fillText(vl, vx, y-15);
    });
    // bénéfice : on monte ou on baisse le niveau du réservoir du doigt
    tank(g.src.x,g.src.y,g.src.w,g.src.h,Math.max(0,stT.ben),"",'#1c7ed6',true,false);
    ctx.fillStyle=col.tx; ctx.font='700 12px system-ui'; ctx.textAlign='left'; ctx.fillText(t("Bénéfice"), g.src.x+g.src.w+10, g.src.y+20);
    ctx.fillStyle=col.mu; ctx.font='600 10.5px system-ui'; ctx.fillText(t("↔ glisse pour régler"), g.src.x+g.src.w+10, g.src.y+36);
    ctx.fillStyle=stT.ben<0?'#e03131':col.tx; ctx.font='800 14px system-ui'; ctx.fillText(eurS(stT.ben), g.src.x+g.src.w+10, g.src.y+56);
    tank(g.bank.x,g.bank.y,g.bank.w,g.bank.h,lvl.v,"",lvl.v>=0?'#1c7ed6':'#e03131',false,false);
    ctx.fillStyle=col.tx; ctx.font='700 12px system-ui'; ctx.textAlign='right'; lines(t("Banque\nfin d'année"), g.bank.x-10, g.bank.y+20, 15);
  }
  // ---------- glisser sur le dessin (version verticale) ----------
  let drag=null;
  const pos = e => { const r=cv.getBoundingClientRect(); return [e.clientX-r.left, e.clientY-r.top]; };
  const apply = (x,y) => { const g=VG();
    if(drag.k==='ben'){ const v=Math.round((drag.v0 + (x-drag.x0)/(W*.7)*D.bmax)/1000)*1000; setT('ben', Math.max(D.bmin,Math.min(D.bmax,v))); return; }
    const tu=TUY.find(q=>q.k===drag.k), span=g.cx-34-14, d = tu.s>0 ? (g.cx-14-x) : (x-g.cx-14);
    setT(tu.k, Math.max(0,Math.min(tu.max, Math.round(d/span*tu.max/500)*500))); };
  cv.onpointerdown = e => { if(!vert) return; const [x,y]=pos(e), g=VG();
    if(y>=g.src.y-10 && y<=g.src.y+g.src.h+10 && Math.abs(x-g.cx)<g.src.w){ drag={k:'ben',x0:x,v0:stT.ben}; }
    else { const i=TUY.findIndex((tu,i)=>Math.abs(y-g.ry(i))<22 && (tu.s>0 ? x<g.cx+10 : x>g.cx-10)); if(i<0) return; drag={k:TUY[i].k}; apply(x,y); }
    cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => { if(drag){ const [x,y]=pos(e); apply(x,y); } };
  cv.onpointerup = cv.onpointercancel = () => { drag=null; };
  requestAnimationFrame(frame);
}

AL.game('plomberie', {
  icon:'drop', section:'canevas', ordre:31,
  titre:"La plomberie de la trésorerie", court:"Plomberie",
  carte:"Le bénéfice coule vers la banque, mais des robinets en ajoutent ou en retirent en chemin. Des missions pour comprendre que bénéfice et argent en banque, ce n'est pas pareil.",
  duree:"≈ 6 min · canevas 2D animé",
  load,
  render(ctx){
    if(!stT) initT();
    if(ctx.etape) stT.mi = Math.max(0, Math.min(MISS.length-1, ctx.etape-1));
    renderPlomberie();
  }
});
})();
