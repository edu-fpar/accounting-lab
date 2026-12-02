/* =========================================================
   10. CANEVAS 2D : LA BALANCE DU BILAN
   ========================================================= */
const BI = {
  banque:{n:'Argent en banque',s:'A',col:'#2f9e6a'}, materiel:{n:'Four',s:'A',col:'#5b7cfa'}, stock:{n:'Stock de farine',s:'A',col:'#e8a33d'},
  capital:{n:'Capital',s:'P',col:'#8b5cf6'}, emprunt:{n:'Emprunt',s:'P',col:'#e0607e'}, fourn:{n:'Fournisseurs',s:'P',col:'#d6336c'}, resultat:{n:'Résultat',s:'P',col:'#f97316'},
  ventes:{n:'Ventes',s:'CR',col:'#0ca678'}, charges:{n:'Charges',s:'CR',col:'#868e96'}};
const BOPS = [
 {t:"Sonia apporte 20 000 € de ses économies pour créer la boulangerie.", j:[['banque',20000],['ventes',20000],['capital',20000],['emprunt',20000]], ok:[0,2],
  x:"L'argent arrive à gauche (ce que la boulangerie a) et il vient de Sonia, à droite (le capital). Les deux plateaux montent ensemble."},
 {t:"Elle emprunte 15 000 € à la banque.", j:[['capital',15000],['banque',15000],['banque',-15000],['emprunt',15000]], ok:[1,3],
  x:"Plus d'argent à gauche, et une dette à droite. La boulangerie n'est pas plus riche : cet argent, elle le doit."},
 {t:"Elle achète un four à 12 000 €, payé tout de suite par virement.", j:[['charges',12000],['materiel',12000],['emprunt',-12000],['banque',-12000]], ok:[1,3],
  x:"Les deux jetons vont du MÊME côté ! L'argent devient un four : la gauche change de forme, son total ne bouge pas. La balance reste droite."},
 {t:"Elle achète 3 000 € de farine, à payer dans 30 jours.", j:[['stock',3000],['banque',-3000],['fourn',3000],['charges',3000]], ok:[0,2],
  x:"Elle n'a rien payé : la farine arrive à gauche, et une dette envers le fournisseur apparaît à droite."},
 {t:"Elle rembourse 5 000 € de son emprunt.", j:[['charges',5000],['banque',-5000],['capital',-5000],['emprunt',-5000]], ok:[1,3],
  x:"Les deux plateaux descendent ensemble. Rembourser n'est pas une charge : la dette baisse autant que l'argent."},
 {t:"Elle vend 5 000 € de pain, payés comptant, fabriqué avec 1 000 € de farine du stock. Bénéfice : 4 000 €.", j:[['ventes',5000],['banque',5000],['stock',-1000],['capital',4000],['resultat',4000]], ok:[1,2,4],
  x:"L'argent monte, le stock baisse, et la différence (4 000 €) apparaît à droite : c'est le résultat. Les ventes, elles, ne sont pas dans le bilan : elles sont dans le compte de résultat, qui explique d'où vient ce chiffre."}];
let stB = null;
function initBal(){ stB = {op:0, blocks:{}, jet:[], tries:0, fb:null, done:false, won:false, fresh:[], ang:0, vel:0, drag:null}; loadOpB(); }
function loadOpB(){ const o=BOPS[stB.op]; stB.jet=o.j.map(([k,v],i)=>({i,k,v,side:null,x:0,y:0})); stB.tries=0; stB.fb=null; }
function renderBalance(){
  if(!stB) initBal();
  const o = BOPS[Math.min(stB.op,BOPS.length-1)];
  $('#app').innerHTML = `
  <h1>${ic('scale')} La balance du bilan</h1>
  <p class="lead">À gauche, ce que la boulangerie <b>a</b>. À droite, <b>d'où ça vient</b> (ce qu'on lui a apporté ou prêté, et ce qu'elle a gagné). Pour chaque opération, fais glisser les bons jetons sur les plateaux, puis valide. Une fois l'opération juste, la balance doit être droite.</p>
  <div class="card" style="padding:.8rem 1rem">
    ${stB.done?`<h2>${ic('check')} Six opérations, et la balance est toujours droite</h2><p style="margin:.2rem 0">C'est le principe de la partie double : chaque opération touche au moins deux endroits, et les deux plateaux pèsent toujours le même poids. Le bilan est toujours équilibré, par construction.</p>`
    :`<div class="pf-prog">${BOPS.map((_,i)=>`<i class="${i<=stB.op?'on':''}"></i>`).join('')}</div><h2 style="margin:0">${stB.won?`<span style="color:var(--ok)">${ic('check')}</span> `:''}Opération ${stB.op+1} · ${esc(o.t)}</h2>`}
  </div>
  <div class="card" style="padding:0;overflow:hidden"><canvas id="bal" style="display:block;width:100%;height:540px;touch-action:none"></canvas></div>
  <div id="balfb"></div>
  <div class="actions">${stB.done?`<button class="btn primary" id="b-again">${ic('reset')} Recommencer</button>`:stB.won?`<button class="btn primary" id="b-next">${stB.op===BOPS.length-1?'Voir le bilan final':'Opération suivante'} ${ic('right')}</button><span class="muted" style="font-size:.85rem">Prends le temps de regarder ce qui a bougé sur la balance.</span>`:`
    <button class="btn primary" id="b-ok">${ic('check')} Valider</button>
    <button class="btn" id="b-back">${ic('reset')} Remettre les jetons</button>
    ${stB.tries>=2?`<button class="btn" id="b-sol">${ic('bulb')} Voir la solution</button>`:''}
    <span class="muted" style="font-size:.85rem">Touche un jeton posé pour le reprendre.</span>`}</div>`;
  showFbB();
  if($('#b-ok')) $('#b-ok').onclick=validB;
  if($('#b-back')) $('#b-back').onclick=()=>{ stB.jet.forEach(j=>j.side=null); stB.fb=null; showFbB(); };
  if($('#b-sol')) $('#b-sol').onclick=()=>{ stB.jet.forEach(j=>j.side=o.ok.includes(j.i)?(BI[j.k].s==='A'?'L':'R'):null); validB(); };
  if($('#b-again')) $('#b-again').onclick=()=>{ initBal(); renderBalance(); };
  if($('#b-next')) $('#b-next').onclick=()=>{ stB.won=false; stB.fresh=[]; stB.fb=null; if(stB.op>=BOPS.length-1){ stB.done=true; stB.jet=[]; } else { stB.op++; loadOpB(); } renderBalance(); $('#bal').scrollIntoView({block:'nearest',behavior:'smooth'}); };
  startCanvasB();
}
function showFbB(){ const f=$('#balfb'); if(!f) return; f.innerHTML = stB.fb ? `<div class="fb ${stB.fb.ok?'ok':'ko'}" style="margin-top:0"><h3>${ic(stB.fb.ok?'check':'x')} ${stB.fb.t}</h3>${stB.fb.h}</div>` : ''; }
function validB(){
  const o=BOPS[stB.op], placed=stB.jet.filter(j=>j.side);
  const errs=[];
  placed.forEach(j=>{ const it=BI[j.k];
    if(it.s==='CR') errs.push(`« ${it.n} » n'a pas sa place dans le bilan : c'est le film de l'année (le compte de résultat), pas la photo.`);
    else if(!o.ok.includes(j.i)) errs.push(`« ${sgnB(j.v)} ${it.n} » ne correspond pas à cette opération.`);
    else if((it.s==='A'?'L':'R')!==j.side) errs.push(`« ${it.n} » est du mauvais côté : ${it.s==='A'?"c'est quelque chose que la boulangerie a (à gauche)":"c'est une ressource, d'où vient l'argent (à droite)"}.`); });
  const miss=o.ok.filter(i=>!placed.some(j=>j.i===i)).length;
  if(miss) errs.push(miss===1?"Il manque un jeton.":`Il manque ${miss} jetons.`);
  if(!errs.length){
    placed.forEach(j=>stB.blocks[j.k]=(stB.blocks[j.k]||0)+j.v);
    // temps de célébration : la balance reste affichée avec le corrigé, l'étudiant passe à la suite quand il veut
    stB.fresh=placed.map(j=>({k:j.k,v:j.v})); stB.freshT=performance.now(); stB.jet=[]; stB.won=true;
    stB.fb={ok:true,t:'Juste ! La balance est droite.',h:`<p style="margin:.2rem 0 .4rem">${placed.map(j=>`<span class="chip" style="background:${BI[j.k].col};color:#fff">${sgnB(j.v)} ${BI[j.k].n} ${BI[j.k].s==='A'?'(à gauche)':'(à droite)'}</span>`).join(' ')}</p><p>${esc(o.x)}</p>`};
    renderBalance(); setTimeout(()=>$('#balfb')?.scrollIntoView({block:'nearest',behavior:'smooth'}),50); return;
  }
  stB.tries++; stB.fb={ok:false,t:'Pas encore',h:`<ul style="margin:.3rem 0;padding-left:1.2rem">${errs.map(e=>`<li>${e}</li>`).join('')}</ul>`};
  renderBalance();
}
const sgnB = v => (v>0?'+':'−')+' '+Math.abs(v).toLocaleString('fr-FR')+' €';
function startCanvasB(){
  const cv=$('#bal'); if(!cv) return; const ctx=cv.getContext('2d');
  let W=0,H=0; const fit=()=>{ const r=cv.getBoundingClientRect(), d=devicePixelRatio||1; W=r.width; H=r.height; cv.width=W*d; cv.height=H*d; ctx.setTransform(d,0,0,d,0,0); };
  fit(); addEventListener('resize', fit);
  const pill = (j) => { ctx.font='600 13px system-ui'; const t=`${sgnB(j.v)}  ${BI[j.k].n}`; return {t, w:ctx.measureText(t).width+26, h:30}; };
  const trayH = () => { let x=16, rows=1; stB.jet.filter(j=>!j.side).forEach(j=>{ const p=pill(j); if(x+p.w>W-16){x=16;rows++;} x+=p.w+10; }); return stB.won||stB.done ? 40 : 34+rows*38; };
  let TH=100;
  const layoutTray = () => { let x=16, y=H-TH+28; stB.jet.filter(j=>!j.side).forEach(j=>{ const p=pill(j); if(x+p.w>W-16){x=16;y+=38;} if(stB.drag!==j){ j.x=x; j.y=y; } j.w=p.w; j.h=p.h; x+=p.w+10; }); };
  const geo = () => { const pw=Math.min(W*.4,250), px=W/2, py=118, L=Math.min(W-pw-24,660), a=stB.ang;
    const lx=px-Math.cos(a)*L/2, ly=py-Math.sin(a)*L/2, rx=px+Math.cos(a)*L/2, ry=py+Math.sin(a)*L/2;
    return {px,py,L,lx,ly,rx,ry,pw, plY:[ly+150, ry+150]}; };
  const rr=(x,y,w,h,r)=>{ ctx.beginPath(); ctx.roundRect?ctx.roundRect(x,y,w,h,r):ctx.rect(x,y,w,h); };
  const sc = 150/40000;
  function frame(){
    if(location.hash!=='#balance' || !document.body.contains(cv)) return;
    if(!stB.drag){ const t=trayH(); if(t!==TH){ TH=t; cv.style.height=(440+TH)+'px'; fit(); } }
    const css=getComputedStyle(document.documentElement), tx=css.getPropertyValue('--text').trim()||'#222', mu=css.getPropertyValue('--muted').trim()||'#666', ln=css.getPropertyValue('--line').trim()||'#ccc', bg=css.getPropertyValue('--surface2').trim()||'#eee';
    // poids et inclinaison (amortie, comme un vrai fléau)
    const wt = s => Object.entries(stB.blocks).filter(([k])=>BI[k].s===s).reduce((a,[,v])=>a+v,0) + stB.jet.filter(j=>j.side===(s==='A'?'L':'R')).reduce((a,j)=>a+j.v,0);
    const diff = wt('P')-wt('A'); const target=Math.max(-.26,Math.min(.26,diff/8000*.2));
    stB.vel += (target-stB.ang)*.06; stB.vel*=.82; stB.ang+=stB.vel;
    ctx.clearRect(0,0,W,H);
    const g=geo();
    // pied
    ctx.fillStyle=ln; ctx.fillRect(g.px-5,g.py,10,H-TH-90-g.py); ctx.beginPath(); ctx.moveTo(g.px-70,H-TH-90); ctx.lineTo(g.px+70,H-TH-90); ctx.lineTo(g.px+40,H-TH-105); ctx.lineTo(g.px-40,H-TH-105); ctx.fill();
    // fléau
    ctx.strokeStyle=tx; ctx.lineWidth=7; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(g.lx,g.ly); ctx.lineTo(g.rx,g.ry); ctx.stroke();
    ctx.fillStyle=Math.abs(diff)<1?'#2f9e44':'#e8590c'; ctx.beginPath(); ctx.arc(g.px,g.py,11,0,7); ctx.fill();
    ctx.fillStyle='#fff'; ctx.font='700 12px system-ui'; ctx.textAlign='center'; ctx.fillText(Math.abs(diff)<1?'✓':'!',g.px,g.py+4);
    // plateaux
    [[g.lx,g.ly,g.plY[0],'L',"Ce que la boulangerie a"],[g.rx,g.ry,g.plY[1],'R',"D'où ça vient"]].forEach(([ex,ey,plY,side,lab])=>{
      ctx.strokeStyle=mu; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(ex,ey); ctx.lineTo(ex-g.pw/2,plY); ctx.moveTo(ex,ey); ctx.lineTo(ex+g.pw/2,plY); ctx.stroke();
      // blocs validés, empilés vers le haut depuis le plateau
      let y=plY; const keys=Object.keys(stB.blocks).filter(k=>(BI[k].s==='A')===(side==='L') && stB.blocks[k]>0);
      keys.forEach(k=>{ const h=Math.max(20,stB.blocks[k]*sc); y-=h; ctx.fillStyle=BI[k].col; rr(ex-g.pw/2+8,y,g.pw-16,h-2,6); ctx.fill();
        const fr=(stB.fresh||[]).find(f=>f.k===k);
        if(fr){ const a=.55+.45*Math.sin((performance.now()-stB.freshT)/180); ctx.save(); ctx.strokeStyle=`rgba(255,255,255,${a})`; ctx.lineWidth=4; ctx.shadowColor=BI[k].col; ctx.shadowBlur=18; rr(ex-g.pw/2+6,y-2,g.pw-12,h+2,8); ctx.stroke(); ctx.restore();
          ctx.fillStyle=fr.v>0?'#2f9e44':'#e03131'; ctx.font='800 12px system-ui'; ctx.textAlign=side==='L'?'left':'right'; ctx.fillText(sgnB(fr.v), side==='L'?ex+g.pw/2+4:ex-g.pw/2-4, y+h/2+4); }
        ctx.fillStyle='#fff'; ctx.textAlign='center'; const lab=`${BI[k].n} · ${stB.blocks[k].toLocaleString('fr-FR')} €`; ctx.font='700 12px system-ui';
        if(ctx.measureText(lab).width<g.pw-24) ctx.fillText(lab, ex, y+h/2+4);
        else if(h>=30){ ctx.font='700 11px system-ui'; ctx.fillText(BI[k].n, ex, y+h/2-2); ctx.fillText(stB.blocks[k].toLocaleString('fr-FR')+' €', ex, y+h/2+11); }
        else { ctx.font='700 11px system-ui'; ctx.fillText(stB.blocks[k].toLocaleString('fr-FR')+' €', ex, y+h/2+4); } });
      // jetons posés, en attente de validation
      stB.jet.filter(j=>j.side===side && stB.drag!==j).forEach(j=>{ const p=pill(j); y-=p.h+4; j.x=ex-p.w/2; j.y=y; j.w=p.w; j.h=p.h; drawPill(j,true); });
      ctx.fillStyle=ln; rr(ex-g.pw/2,plY,g.pw,10,5); ctx.fill();
      ctx.fillStyle=mu; ctx.font='600 13px system-ui'; ctx.textAlign='center'; ctx.fillText(lab, ex, plY+30);
      const tot = wt(side==='L'?'A':'P'); ctx.fillStyle=tx; ctx.font='800 14px system-ui'; ctx.fillText(`${tot.toLocaleString('fr-FR')} €`, ex, plY+48);
    });
    // plateau de jetons
    ctx.fillStyle=bg; ctx.fillRect(0,H-TH,W,TH); ctx.fillStyle=mu; ctx.font='600 12px system-ui'; ctx.textAlign='left';
    ctx.fillText(stB.done?'Bilan final de la boulangerie':stB.won?'Bien joué ! Les blocs qui brillent viennent d’arriver.':'Jetons disponibles : fais-les glisser sur un plateau', 16, H-TH+16);
    layoutTray(); stB.jet.filter(j=>!j.side && stB.drag!==j).forEach(j=>drawPill(j,false));
    if(stB.drag) drawPill(stB.drag,true,true);
    requestAnimationFrame(frame);
  }
  function drawPill(j,placed,lift){
    ctx.save(); if(lift){ ctx.shadowColor='rgba(0,0,0,.3)'; ctx.shadowBlur=14; ctx.shadowOffsetY=6; }
    const it=BI[j.k], neg=j.v<0;
    ctx.fillStyle=neg?'#fff':it.col; ctx.strokeStyle=it.col; ctx.lineWidth=2.5; if(neg) ctx.setLineDash([6,4]);
    rr(j.x,j.y,j.w,j.h,15); ctx.fill(); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    ctx.fillStyle=neg?it.col:'#fff'; ctx.font='600 13px system-ui'; ctx.textAlign='left'; ctx.fillText(pill(j).t, j.x+13, j.y+19.5);
  }
  const hit = (x,y) => [...stB.jet].reverse().find(j=>x>=j.x&&x<=j.x+j.w&&y>=j.y&&y<=j.y+j.h);
  const pos = e => { const r=cv.getBoundingClientRect(); return [e.clientX-r.left, e.clientY-r.top]; };
  cv.onpointerdown = e => { if(stB.done) return; const [x,y]=pos(e); const j=hit(x,y); if(!j) return;
    stB.drag=j; j.dx=x-j.x; j.dy=y-j.y; j.from=j.side; j.sx=x; j.sy=y; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => { const [x,y]=pos(e); if(stB.drag){ stB.drag.x=x-stB.drag.dx; stB.drag.y=y-stB.drag.dy; } else cv.style.cursor=hit(x,y)?'grab':'default'; };
  cv.onpointerup = e => { const j=stB.drag; if(!j) return; stB.drag=null; const [x,y]=pos(e);
    const moved=Math.hypot(x-j.sx,y-j.sy)>6;
    if(!moved){ if(j.from) j.side=null; return; }
    j.side = y < H-TH ? (x<W/2?'L':'R') : null;
    stB.fb=null; showFbB(); };
  requestAnimationFrame(frame);
}

