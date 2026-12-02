/* =========================================================
   11. CANEVAS 2D : LA PLOMBERIE DE LA TRÉSORERIE
   ========================================================= */
const TUY = [
 {k:'amort', n:"Amortissement", d:"charge comptée sans sortie d'argent", s:1, max:6000, def:2400},
 {k:'clients', n:"Clients", d:"ventes pas encore encaissées", s:-1, max:12000, def:4000},
 {k:'fourn', n:"Fournisseurs", d:"achats pas encore payés", s:1, max:8000, def:0},
 {k:'stock', n:"Stock", d:"farine achetée en plus", s:-1, max:6000, def:0},
 {k:'emprunt', n:"Emprunt", d:"nouvel emprunt reçu", s:1, max:20000, def:0},
 {k:'invest', n:"Investissements", d:"achats durables (le four…)", s:-1, max:20000, def:12000},
 {k:'rembt', n:"Remboursement", d:"d'emprunt", s:-1, max:10000, def:6000},
 {k:'prelev', n:"Prélèvements", d:"argent que Sonia se verse", s:-1, max:12000, def:0}];
const TRESO0 = 2000, BEN_MIN=-5000, BEN_MAX=30000;
let stT = null;
const initT = () => { stT={ben:18000, mi:0}; TUY.forEach(t=>stT[t.k]=t.def); };
const finT = () => TRESO0 + stT.ben + TUY.reduce((a,t)=>a+t.s*stT[t.k],0);
const MISS = [
 {t:"Sonia veut finir l'année avec au moins 5 000 € en banque, sans toucher à son bénéfice (18 000 €) ni renoncer au four (12 000 €).", c:()=>stT.ben===18000&&stT.invest>=12000&&finT()>=5000,
  x:"Bravo : sans gagner un euro de plus, on peut garder de l'argent en banque en se faisant payer plus vite par les clients, en payant les fournisseurs un peu plus tard, ou en finançant le four par un emprunt."},
 {t:"Peut-on avoir un bénéfice nul (0 €) et quand même 10 000 € en banque à la fin de l'année ?", c:()=>stT.ben===0&&finT()>=10000,
  x:"Oui : un emprunt ou des fournisseurs pas encore payés remplissent le réservoir sans aucun bénéfice. De l'argent en banque ne prouve pas qu'on gagne de l'argent."},
 {t:"Et l'inverse : au moins 25 000 € de bénéfice… et un découvert à la banque à la fin de l'année ?", c:()=>stT.ben>=25000&&finT()<0,
  x:"Possible aussi : de gros investissements, des clients qui ne paient pas ou de gros prélèvements vident le réservoir, même avec un très bon bénéfice. C'est l'histoire de Sonia, en pire."}];
const eurT = v => (v<0?'−':'')+Math.abs(Math.round(v)).toLocaleString('fr-FR')+' €';
function renderPlomberie(){
  if(!stT) initT();
  const slider = (k,n,d,min,max,step,v,col) => `<div class="tuy"><label for="r-${k}"><b style="color:${col}">${n}</b> <span class="muted">${d}</span></label>
    <div class="tuy-row"><input type="range" id="r-${k}" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}"><output id="o-${k}">${eurT(v)}</output></div></div>`;
  $('#app').innerHTML = `
  <h1>${ic('drop')} La plomberie de la trésorerie</h1>
  <p class="lead">Le bénéfice de l'année coule vers le réservoir de la banque… mais en chemin, des robinets <b style="color:#2f9e44">ajoutent</b> de l'argent et d'autres en <b style="color:#e03131">retirent</b>. <span class="only-desk">Règle les robinets avec les curseurs</span><span class="only-mob">Fais glisser les robinets du doigt, et le bénéfice en glissant sur son réservoir</span>, et regarde le niveau de la banque. Au départ, c'est l'année de Sonia, celle du webtoon.</p>
  <div class="plb-mission only-mob" id="plbm"></div>
  <div class="card plb-canvas" style="padding:0;overflow:hidden"><canvas id="plb" style="display:block;width:100%;height:420px;touch-action:pan-y"></canvas></div>
  <div class="grid2 plb-side">
    <div class="card"><h2>Les robinets</h2>
      <div class="tuy-scroll">
      ${slider('ben',"Bénéfice de l'année","ce que la boulangerie a gagné",BEN_MIN,BEN_MAX,1000,stT.ben,'#1c7ed6')}
      ${TUY.map(t=>slider(t.k,(t.s>0?'＋ ':'− ')+t.n,t.d,0,t.max,500,stT[t.k],t.s>0?'#2f9e44':'#e03131')).join('')}
      </div>
      <div class="actions"><button class="btn" id="t-reset">${ic('reset')} Revenir à l'année de Sonia</button></div></div>
    <div class="card only-desk"><h2>${ic('bulb')} Missions</h2><div id="missions"></div></div>
  </div>`;
  document.querySelectorAll('[data-k]').forEach(r=>r.oninput=()=>setT(r.dataset.k,+r.value,true));
  $('#t-reset').onclick=()=>{ const mi=stT.mi; initT(); stT.mi=mi; renderPlomberie(); };
  updMissions(); startCanvasT();
}
// une seule fonction pour changer un robinet, depuis un curseur ou depuis le dessin
function setT(k,v,fromSlider){
  stT[k]=v; const o=$('#o-'+k); if(o) o.textContent=eurT(v);
  if(!fromSlider){ const r=$('#r-'+k); if(r) r.value=v; }
  updMissions();
}
function updMissions(){
  const M=$('#missions'); if(M) M.innerHTML = MISS.map((m,i)=>{ const ok=m.c(); return `<div class="fb ${ok?'ok':'info'}" style="margin-top:${i?'.6rem':'0'}"><p><b>${ok?'✅':'🎯'} Mission ${i+1}.</b> ${m.t}</p>${ok?`<p>${m.x}</p>`:''}</div>`; }).join('');
  const B=$('#plbm'); if(!B) return;
  const m=MISS[stT.mi], ok=m.c();
  B.className=`plb-mission only-mob fb ${ok?'ok':'info'}`;
  B.innerHTML=`<div class="plb-mnav"><button class="icon-btn" id="pm-prev" ${stT.mi?'':'disabled'} aria-label="Mission précédente">${ic('left')}</button>
    <b>${ok?'✅':'🎯'} Mission ${stT.mi+1} / ${MISS.length}</b>
    <button class="icon-btn" id="pm-next" ${stT.mi<MISS.length-1?'':'disabled'} aria-label="Mission suivante">${ic('right')}</button></div>
    <p>${m.t}</p>${ok?`<p><b>${m.x}</b></p>`:''}`;
  $('#pm-prev').onclick=()=>{ stT.mi--; updMissions(); };
  $('#pm-next').onclick=()=>{ stT.mi++; updMissions(); };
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
    if(location.hash!=='#plomberie' || !document.body.contains(cv)) return;
    const t=(now-t0)/1000;
    const css=getComputedStyle(document.documentElement); col={tx:css.getPropertyValue('--text').trim(), mu:css.getPropertyValue('--muted').trim(), ln:css.getPropertyValue('--line').trim()};
    ctx.clearRect(0,0,W,H);
    lvl.v += (finT()-lvl.v)*.08;
    if(vert) drawVert(t); else drawHoriz(t);
    requestAnimationFrame(frame);
  }
  function coin(x,y,r){ ctx.fillStyle='#ffd43b'; ctx.strokeStyle='#e8a317'; ctx.lineWidth=1.2; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); ctx.stroke(); }
  function pipe(ax,ay,bx,by,v,t,colr){ // tuyau + pièces qui circulent dans le sens du débit
    ctx.strokeStyle=colr; ctx.lineWidth=thick(v); ctx.lineCap='butt'; ctx.beginPath(); ctx.moveTo(ax,ay); ctx.lineTo(bx,by); ctx.stroke();
    if(!v) return; const len=Math.hypot(bx-ax,by-ay), gap=Math.max(14,40-Math.abs(v)/900), dir=v>0?1:-1;
    for(let s=0;s<len;s+=gap){ const p=((s+dir*t*64)%len+len)%len, k=p/len; coin(ax+(bx-ax)*k, ay+(by-ay)*k, 3.5+Math.min(3,Math.abs(v)/9000)); }
  }
  function tank(x,y,w,h,val,lab,colr,src,labAbove=true){
    ctx.strokeStyle=col.tx; ctx.lineWidth=2.5; ctx.strokeRect(x,y,w,h);
    const zero = src ? y+h : y+h*.72, per=src? h/BEN_MAX : (h*.72)/30000;
    const top = Math.max(y, Math.min(y+h, zero - val*per));
    ctx.fillStyle=colr+'cc'; ctx.fillRect(x+2, Math.min(top,zero), w-4, Math.abs(zero-top));
    if(!src){ ctx.strokeStyle=col.mu; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(x,zero); ctx.lineTo(x+w,zero); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle=col.mu; ctx.font='600 10px system-ui'; ctx.textAlign='left'; ctx.fillText('0 €',x+w+3,zero+3); }
    ctx.fillStyle=col.tx; ctx.font='700 12px system-ui'; ctx.textAlign='center'; if(labAbove) ctx.fillText(lab, x+w/2, y-10);
    if(labAbove||!src){ ctx.font='800 15px system-ui'; ctx.fillStyle=val<0?'#e03131':col.tx; ctx.fillText(eurT(Math.round(val/100)*100), x+w/2, y+h+20); }
    if(!src){ ctx.fillStyle=col.mu; ctx.font='600 11px system-ui'; ctx.fillText(`au départ : ${eurT(TRESO0)}`, x+w/2, y+h+36); if(val<0){ ctx.fillStyle='#e03131'; ctx.font='800 12px system-ui'; ctx.fillText('DÉCOUVERT !', x+w/2, y+h-8);} }
  }
  function valve(x,y,v,up,max,big){ ctx.fillStyle=v?(up?'#2f9e44':'#e03131'):col.mu; ctx.beginPath(); ctx.arc(x,y,big?13:10,0,7); ctx.fill();
    if(big){ ctx.strokeStyle='#fff'; ctx.lineWidth=2; ctx.stroke(); }
    ctx.save(); ctx.translate(x,y); ctx.rotate((v/max)*Math.PI/2); ctx.fillStyle='#fff'; ctx.fillRect(-8,-2,16,4); ctx.restore(); }
  // ---------- ordinateur : horizontal ----------
  function drawHoriz(t){
    const my=H/2, x0=130, x1=W-150, n=TUY.length, jx=i=>x0+(x1-x0)*(i+.5)/n;
    let cum=stT.ben, prev=x0;
    TUY.forEach((tu,i)=>{ pipe(prev,my,jx(i),my,cum,t,cum>=0?'#74c0fc':'#ffa8a8'); cum+=tu.s*stT[tu.k]; prev=jx(i); });
    pipe(prev,my,x1,my,cum,t,cum>=0?'#74c0fc':'#ffa8a8');
    TUY.forEach((tu,i)=>{ const x=jx(i), v=stT[tu.k], up=tu.s>0, yE=up?54:H-54;
      if(v) pipe(x,up?yE:my,x,up?my:yE,v,t,up?'#8ce99a':'#ffa8a8');
      else { ctx.strokeStyle=col.ln; ctx.lineWidth=3; ctx.setLineDash([5,5]); ctx.beginPath(); ctx.moveTo(x,yE); ctx.lineTo(x,my); ctx.stroke(); ctx.setLineDash([]); }
      valve(x,(yE+my)/2,v,up,tu.max);
      const di=TUY.slice(0,i).filter(q=>q.s===tu.s).length, st=(x1-x0)/n<110 && di%2 ? 30 : 0;
      const ty=up?18+st:H-30-st; ctx.fillStyle=col.tx; ctx.font='700 11.5px system-ui'; ctx.textAlign='center';
      ctx.fillText(`${up?'＋':'−'} ${tu.n}`, x, ty); ctx.fillStyle=col.mu; ctx.font='600 11px system-ui'; ctx.fillText(eurT(v), x, ty+14);
    });
    tank(18,my-70,96,140,stT.ben,"Bénéfice",'#1c7ed6',true);
    tank(W-128,my-110,110,220,lvl.v,"Banque fin d'année",lvl.v>=0?'#1c7ed6':'#e03131',false);
  }
  // ---------- téléphone : vertical, robinets réglables au doigt ----------
  function drawVert(t){
    const g=VG();
    let cum=stT.ben, prev=g.src.y+g.src.h;
    TUY.forEach((tu,i)=>{ const y=g.ry(i); pipe(g.cx,prev,g.cx,y,cum,t,cum>=0?'#74c0fc':'#ffa8a8'); cum+=tu.s*stT[tu.k]; prev=y; });
    pipe(g.cx,prev,g.cx,g.bank.y,cum,t,cum>=0?'#74c0fc':'#ffa8a8');
    TUY.forEach((tu,i)=>{ const y=g.ry(i), v=stT[tu.k], up=tu.s>0, xE=up?10:W-10, kx=knobX(tu,v,g);
      // rail du robinet (pointillés), puis partie ouverte, du robinet jusqu'au tuyau principal
      ctx.strokeStyle=col.ln; ctx.lineWidth=3; ctx.setLineDash([4,5]); ctx.beginPath(); ctx.moveTo(xE,y); ctx.lineTo(g.cx,y); ctx.stroke(); ctx.setLineDash([]);
      if(v) pipe(up?kx:g.cx, y, up?g.cx:kx, y, v, t, up?'#8ce99a':'#ffa8a8');
      valve(kx,y,v,up,tu.max,true);
      // nom et montant sur une seule ligne, au-dessus du rail, pour ne pas toucher la ligne suivante
      const nm=`${up?'＋':'−'} ${tu.n}`, vl=eurT(v), vc=v?(up?'#2f9e44':'#e03131'):col.mu;
      ctx.font='700 11.5px system-ui'; const nw=ctx.measureText(nm).width; ctx.font='800 11px system-ui'; const vw=ctx.measureText(vl).width;
      ctx.textAlign='left'; const nx = up ? xE : xE-vw-6-nw, vx = up ? xE+nw+6 : xE-vw;
      ctx.fillStyle=col.tx; ctx.font='700 11.5px system-ui'; ctx.fillText(nm, nx, y-15);
      ctx.fillStyle=vc; ctx.font='800 11px system-ui'; ctx.fillText(vl, vx, y-15);
    });
    // bénéfice : on monte ou on baisse le niveau du réservoir du doigt
    tank(g.src.x,g.src.y,g.src.w,g.src.h,Math.max(0,stT.ben),"",'#1c7ed6',true,false);
    ctx.fillStyle=col.tx; ctx.font='700 12px system-ui'; ctx.textAlign='left'; ctx.fillText("Bénéfice", g.src.x+g.src.w+10, g.src.y+20);
    ctx.fillStyle=col.mu; ctx.font='600 10.5px system-ui'; ctx.fillText("↔ glisse pour régler", g.src.x+g.src.w+10, g.src.y+36);
    ctx.fillStyle=stT.ben<0?'#e03131':col.tx; ctx.font='800 14px system-ui'; ctx.fillText(eurT(stT.ben), g.src.x+g.src.w+10, g.src.y+56);
    tank(g.bank.x,g.bank.y,g.bank.w,g.bank.h,lvl.v,"",lvl.v>=0?'#1c7ed6':'#e03131',false,false);
    ctx.fillStyle=col.tx; ctx.font='700 12px system-ui'; ctx.textAlign='right'; ctx.fillText("Banque", g.bank.x-10, g.bank.y+20); ctx.fillText("fin d'année", g.bank.x-10, g.bank.y+35);
  }
  // ---------- glisser sur le dessin (version verticale) ----------
  let drag=null;
  const pos = e => { const r=cv.getBoundingClientRect(); return [e.clientX-r.left, e.clientY-r.top]; };
  const apply = (x,y) => { const g=VG();
    if(drag.k==='ben'){ const v=Math.round((drag.v0 + (x-drag.x0)/(W*.7)*BEN_MAX)/1000)*1000; setT('ben', Math.max(BEN_MIN,Math.min(BEN_MAX,v))); return; }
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

