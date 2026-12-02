/* =========================================================
   10. CANEVAS 2D : LA BALANCE DU BILAN (balance)
   Contenu : contenus/<langue>/balance/*.md — format : docs/format-contenus/balance.md
   ========================================================= */
(function(){
let BI = {}, BOPS = [], D = null, stB = null;
const COTES = {a:'A', actif:'A', asset:'A', assets:'A', activo:'A', p:'P', passif:'P', liability:'P', liabilities:'P', pasivo:'P',
  cr:'CR', resultat:'CR', 'résultat':'CR', 'compte de resultat':'CR', 'compte de résultat':'CR', pl:'CR', 'p&l':'CR', pyg:'CR'};
/** montant signé d'un jeton : + 20 000 € / − 12 000 € */
const sgnB = v => (v>0?'+ ':'− ')+eur(Math.abs(v));
/** introduction du contenu, en paragraphes « lead » */
const lead = s => String(s||'').trim().split(/\n\s*\n/).filter(Boolean).map(p=>`<p class="lead">${p.split('\n').map(AL.md.inline).join('<br>')}</p>`).join('');
/** arrondi « joli » vers le haut, à un chiffre significatif : 37 000 → 40 000 */
const ceil1 = v => { if(v<=0) return 1; const p=Math.pow(10,Math.floor(Math.log10(v))); return Math.ceil(v/p)*p; };

/** Lecture du contenu : ## @postes (tableau), puis une section « ## » par opération. */
function load(pack){
  const doc = pack.doc, m = pack.meta;
  const P = doc.special.postes;
  if(!P || !P.tableaux.length) throw new Error(t("Il manque la section « ## @postes » avec le tableau des postes (cle, nom, cote, couleur)."));
  const bi = {};
  P.tableaux[0].slice(1).forEach((r,i)=>{ const [k,n,s,col]=r; const key=(k||'').trim().toLowerCase();
    if(!key) throw new Error(t("Postes, ligne {n} : la clé est vide.",{n:i+1}));
    const side = COTES[String(s||'').trim().toLowerCase()];
    if(!side) throw new Error(t("Poste « {k} » : la cote doit être A (actif), P (passif) ou CR (compte de résultat).",{k:key}));
    bi[key] = {n:n||key, s:side, col:(col||'').trim()||'#868e96'}; });
  if(!Object.keys(bi).length) throw new Error(t("Le tableau des postes est vide."));
  const ops = doc.items.map((it,k)=>{
    const tab = it.tableaux[0];
    if(!tab || tab.length<2) throw new Error(t("Opération {n} (« {x} ») : il manque le tableau des jetons (poste, montant, bon).",{n:k+1,x:it.titre}));
    const j=[], ok=[];
    tab.slice(1).forEach(r=>{ const key=(r[0]||'').trim().toLowerCase();
      if(!bi[key]) throw new Error(t("Opération {n} : le poste « {p} » n'est pas dans la section @postes.",{n:k+1,p:r[0]}));
      const v = AL.n(r[1]); if(!v) throw new Error(t("Opération {n} : le jeton « {p} » n'a pas de montant.",{n:k+1,p:r[0]}));
      if(AL.bool(r[2])) ok.push(j.length);
      j.push([key, v]); });
    if(!ok.length) throw new Error(t("Opération {n} : aucun jeton n'est marqué bon (colonne « bon » : oui).",{n:k+1}));
    const sum = s => ok.filter(i=>bi[j[i][0]].s===s).reduce((a,i)=>a+j[i][1],0);
    if(ok.some(i=>bi[j[i][0]].s==='CR')) throw new Error(t("Opération {n} : un bon jeton ne peut pas être un poste du compte de résultat (CR).",{n:k+1}));
    if(Math.abs(sum('A')-sum('P'))>0.001) throw new Error(t("Opération {n} : les bons jetons ne s'équilibrent pas (actif {a}, passif {p}).",{n:k+1,a:eurS(sum('A')),p:eurS(sum('P'))}));
    return {t:it.titre, j, ok, x:it.texte}; });
  if(!ops.length) throw new Error(t("Aucune opération : ajoute au moins une section « ## »."));
  // échelle : le plus haut plateau atteint au fil des opérations
  let bl={}, top=0;
  ops.forEach(o=>{ o.ok.forEach(i=>{ const [k,v]=o.j[i]; bl[k]=(bl[k]||0)+v; });
    ['A','P'].forEach(s=>{ top=Math.max(top, Object.entries(bl).filter(([k,v])=>bi[k].s===s&&v>0).reduce((a,[,v])=>a+v,0)); }); });
  const dd = {intro: doc.intro.texte, gauche: m.gauche||t("Ce que l'entreprise a"), droite: m.droite||t("D'où ça vient"), final: m.final||t("Bilan final"),
       echelle: AL.n(m.echelle)||ceil1(top), bilan: doc.special.bilan ? doc.special.bilan.texte : ''};
  BI = bi; BOPS = ops; D = dd; stB = null;
  return {BI, BOPS, D};
}

function initBal(){ stB = {op:0, blocks:{}, jet:[], tries:0, fb:null, done:false, won:false, fresh:[], ang:0, vel:0, drag:null, alone:0}; loadOpB(); }
function loadOpB(){ const o=BOPS[stB.op]; stB.jet=o.j.map(([k,v],i)=>({i,k,v,side:null,x:0,y:0})); stB.tries=0; stB.fb=null; }
/** Lien direct vers l'opération n : les blocs des opérations précédentes sont déjà posés, comme si elles étaient résolues. */
function goOp(n){ initBal(); stB.op=Math.max(0,Math.min(BOPS.length-1,n-1));
  for(let k=0;k<stB.op;k++) BOPS[k].ok.forEach(i=>{ const [key,v]=BOPS[k].j[i]; stB.blocks[key]=(stB.blocks[key]||0)+v; });
  loadOpB(); }

function renderBalance(){
  if(!stB) initBal();
  AL.setEtape(stB.done ? null : stB.op+1);
  const o = BOPS[Math.min(stB.op,BOPS.length-1)];
  $('#app').innerHTML = `
  <h1>${ic('scale')} ${esc(AL.pack.meta.titre||t("La balance du bilan"))}</h1>
  ${lead(D.intro)}
  <div class="card" style="padding:.8rem 1rem">
    ${stB.done?`<h2>${ic('check')} ${t("{n} opérations, et la balance est toujours droite",{n:BOPS.length})}</h2><p style="margin:.2rem 0">${t("C'est le principe de la partie double : chaque opération touche au moins deux endroits, et les deux plateaux pèsent toujours le même poids. Le bilan est toujours équilibré, par construction.")}</p>${D.bilan?`<div class="muted" style="font-size:.9rem">${AL.md.html(D.bilan)}</div>`:''}`
    :`<div class="pf-prog">${BOPS.map((_,i)=>`<i class="${i<=stB.op?'on':''}"></i>`).join('')}</div><h2 style="margin:0">${stB.won?`<span style="color:var(--ok)">${ic('check')}</span> `:''}${t("Opération {n} · {x}",{n:stB.op+1,x:AL.md.inline(o.t)})}</h2>`}
  </div>
  <div class="card" style="padding:0;overflow:hidden"><canvas id="bal" style="display:block;width:100%;height:540px;touch-action:none"></canvas></div>
  <div id="balfb"></div>
  <div class="actions">${stB.done?`<button class="btn primary" id="b-again">${ic('reset')} ${t("Recommencer")}</button>`:stB.won?`<button class="btn primary" id="b-next">${stB.op===BOPS.length-1?t("Voir le bilan final"):t("Opération suivante")} ${ic('right')}</button><span class="muted" style="font-size:.85rem">${t("Prends le temps de regarder ce qui a bougé sur la balance.")}</span>`:`
    <button class="btn primary" id="b-ok">${ic('check')} ${t("Valider")}</button>
    <button class="btn" id="b-back">${ic('reset')} ${t("Remettre les jetons")}</button>
    ${stB.tries>=2?`<button class="btn" id="b-sol">${ic('bulb')} ${t("Voir la solution")}</button>`:''}
    <span class="muted" style="font-size:.85rem">${t("Touche un jeton posé pour le reprendre.")}</span>`}</div>`;
  showFbB();
  if($('#b-ok')) $('#b-ok').onclick=validB;
  if($('#b-back')) $('#b-back').onclick=()=>{ stB.jet.forEach(j=>j.side=null); stB.fb=null; showFbB(); };
  if($('#b-sol')) $('#b-sol').onclick=()=>{ stB.jet.forEach(j=>j.side=o.ok.includes(j.i)?(BI[j.k].s==='A'?'L':'R'):null); stB.sol=true; validB(); };
  if($('#b-again')) $('#b-again').onclick=()=>{ initBal(); renderBalance(); };
  if($('#b-next')) $('#b-next').onclick=()=>{ stB.won=false; stB.fresh=[]; stB.fb=null;
    if(stB.op>=BOPS.length-1){ stB.done=true; stB.jet=[]; AL.result({score:stB.alone, max:BOPS.length, done:true}); } else { stB.op++; loadOpB(); }
    renderBalance(); $('#bal').scrollIntoView({block:'nearest',behavior:'smooth'}); };
  startCanvasB();
}
function showFbB(){ const f=$('#balfb'); if(!f) return; f.innerHTML = stB.fb ? `<div class="fb ${stB.fb.ok?'ok':'ko'}" style="margin-top:0"><h3>${ic(stB.fb.ok?'check':'x')} ${stB.fb.t}</h3>${stB.fb.h}</div>` : ''; }
function validB(){
  const o=BOPS[stB.op], placed=stB.jet.filter(j=>j.side);
  const errs=[];
  placed.forEach(j=>{ const it=BI[j.k];
    if(it.s==='CR') errs.push(t("« {n} » n'a pas sa place dans le bilan : c'est le film de l'année (le compte de résultat), pas la photo.",{n:esc(it.n)}));
    else if(!o.ok.includes(j.i)) errs.push(t("« {m} {n} » ne correspond pas à cette opération.",{m:sgnB(j.v),n:esc(it.n)}));
    else if((it.s==='A'?'L':'R')!==j.side) errs.push(it.s==='A'
      ? t("« {n} » est du mauvais côté : c'est quelque chose que l'entreprise a (à gauche).",{n:esc(it.n)})
      : t("« {n} » est du mauvais côté : c'est une ressource, d'où vient l'argent (à droite).",{n:esc(it.n)})); });
  const miss=o.ok.filter(i=>!placed.some(j=>j.i===i)).length;
  if(miss) errs.push(miss===1?t("Il manque un jeton."):t("Il manque {n} jetons.",{n:miss}));
  if(!errs.length){
    if(!stB.sol) stB.alone++; stB.sol=false;
    placed.forEach(j=>stB.blocks[j.k]=(stB.blocks[j.k]||0)+j.v);
    // temps de célébration : la balance reste affichée avec le corrigé, l'étudiant passe à la suite quand il veut
    stB.fresh=placed.map(j=>({k:j.k,v:j.v})); stB.freshT=performance.now(); stB.jet=[]; stB.won=true;
    stB.fb={ok:true,t:t("Juste ! La balance est droite."),h:`<p style="margin:.2rem 0 .4rem">${placed.map(j=>`<span class="chip" style="background:${BI[j.k].col};color:#fff">${BI[j.k].s==='A'?t("{m} {n} (à gauche)",{m:sgnB(j.v),n:esc(BI[j.k].n)}):t("{m} {n} (à droite)",{m:sgnB(j.v),n:esc(BI[j.k].n)})}</span>`).join(' ')}</p>${AL.md.html(o.x)}`};
    renderBalance(); setTimeout(()=>$('#balfb')?.scrollIntoView({block:'nearest',behavior:'smooth'}),50); return;
  }
  stB.sol=false;
  stB.tries++; stB.fb={ok:false,t:t("Pas encore"),h:`<ul style="margin:.3rem 0;padding-left:1.2rem">${errs.map(e=>`<li>${e}</li>`).join('')}</ul>`};
  renderBalance();
}
function startCanvasB(){
  const cv=$('#bal'); if(!cv) return; const ctx=cv.getContext('2d');
  let W=0,H=0; const fit=()=>{ const r=cv.getBoundingClientRect(), d=devicePixelRatio||1; W=r.width; H=r.height; cv.width=W*d; cv.height=H*d; ctx.setTransform(d,0,0,d,0,0); };
  fit(); addEventListener('resize', fit);
  const pill = (j) => { ctx.font='600 13px system-ui'; const tx=`${sgnB(j.v)}  ${BI[j.k].n}`; return {t:tx, w:ctx.measureText(tx).width+26, h:30}; };
  const trayH = () => { let x=16, rows=1; stB.jet.filter(j=>!j.side).forEach(j=>{ const p=pill(j); if(x+p.w>W-16){x=16;rows++;} x+=p.w+10; }); return stB.won||stB.done ? 40 : 34+rows*38; };
  let TH=100;
  const layoutTray = () => { let x=16, y=H-TH+28; stB.jet.filter(j=>!j.side).forEach(j=>{ const p=pill(j); if(x+p.w>W-16){x=16;y+=38;} if(stB.drag!==j){ j.x=x; j.y=y; } j.w=p.w; j.h=p.h; x+=p.w+10; }); };
  const geo = () => { const pw=Math.min(W*.4,250), px=W/2, py=118, L=Math.min(W-pw-24,660), a=stB.ang;
    const lx=px-Math.cos(a)*L/2, ly=py-Math.sin(a)*L/2, rx=px+Math.cos(a)*L/2, ry=py+Math.sin(a)*L/2;
    return {px,py,L,lx,ly,rx,ry,pw, plY:[ly+150, ry+150]}; };
  const rr=(x,y,w,h,r)=>{ ctx.beginPath(); ctx.roundRect?ctx.roundRect(x,y,w,h,r):ctx.rect(x,y,w,h); };
  const sc = 150/D.echelle, tilt = D.echelle/5;
  function frame(){
    if(!(AL.current && AL.current.id==='balance') || !document.body.contains(cv)) return;
    if(!stB.drag){ const th=trayH(); if(th!==TH){ TH=th; cv.style.height=(440+TH)+'px'; fit(); } }
    const css=getComputedStyle(document.documentElement), tx=css.getPropertyValue('--text').trim()||'#222', mu=css.getPropertyValue('--muted').trim()||'#666', ln=css.getPropertyValue('--line').trim()||'#ccc', bg=css.getPropertyValue('--surface2').trim()||'#eee';
    // poids et inclinaison (amortie, comme un vrai fléau)
    const wt = s => Object.entries(stB.blocks).filter(([k])=>BI[k].s===s).reduce((a,[,v])=>a+v,0) + stB.jet.filter(j=>j.side===(s==='A'?'L':'R')).reduce((a,j)=>a+j.v,0);
    const diff = wt('P')-wt('A'); const target=Math.max(-.26,Math.min(.26,diff/tilt*.2));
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
    [[g.lx,g.ly,g.plY[0],'L',D.gauche],[g.rx,g.ry,g.plY[1],'R',D.droite]].forEach(([ex,ey,plY,side,lab])=>{
      ctx.strokeStyle=mu; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(ex,ey); ctx.lineTo(ex-g.pw/2,plY); ctx.moveTo(ex,ey); ctx.lineTo(ex+g.pw/2,plY); ctx.stroke();
      // blocs validés, empilés vers le haut depuis le plateau
      let y=plY; const keys=Object.keys(stB.blocks).filter(k=>(BI[k].s==='A')===(side==='L') && stB.blocks[k]>0);
      keys.forEach(k=>{ const h=Math.max(20,stB.blocks[k]*sc); y-=h; ctx.fillStyle=BI[k].col; rr(ex-g.pw/2+8,y,g.pw-16,h-2,6); ctx.fill();
        const fr=(stB.fresh||[]).find(f=>f.k===k);
        if(fr){ const a=.55+.45*Math.sin((performance.now()-stB.freshT)/180); ctx.save(); ctx.strokeStyle=`rgba(255,255,255,${a})`; ctx.lineWidth=4; ctx.shadowColor=BI[k].col; ctx.shadowBlur=18; rr(ex-g.pw/2+6,y-2,g.pw-12,h+2,8); ctx.stroke(); ctx.restore();
          ctx.fillStyle=fr.v>0?'#2f9e44':'#e03131'; ctx.font='800 12px system-ui'; ctx.textAlign=side==='L'?'left':'right'; ctx.fillText(sgnB(fr.v), side==='L'?ex+g.pw/2+4:ex-g.pw/2-4, y+h/2+4); }
        ctx.fillStyle='#fff'; ctx.textAlign='center'; const lb=`${BI[k].n} · ${eur(stB.blocks[k])}`; ctx.font='700 12px system-ui';
        if(ctx.measureText(lb).width<g.pw-24) ctx.fillText(lb, ex, y+h/2+4);
        else if(h>=30){ ctx.font='700 11px system-ui'; ctx.fillText(BI[k].n, ex, y+h/2-2); ctx.fillText(eur(stB.blocks[k]), ex, y+h/2+11); }
        else { ctx.font='700 11px system-ui'; ctx.fillText(eur(stB.blocks[k]), ex, y+h/2+4); } });
      // jetons posés, en attente de validation
      stB.jet.filter(j=>j.side===side && stB.drag!==j).forEach(j=>{ const p=pill(j); y-=p.h+4; j.x=ex-p.w/2; j.y=y; j.w=p.w; j.h=p.h; drawPill(j,true); });
      ctx.fillStyle=ln; rr(ex-g.pw/2,plY,g.pw,10,5); ctx.fill();
      ctx.fillStyle=mu; ctx.font='600 13px system-ui'; ctx.textAlign='center'; ctx.fillText(lab, ex, plY+30);
      const tot = wt(side==='L'?'A':'P'); ctx.fillStyle=tx; ctx.font='800 14px system-ui'; ctx.fillText(eur(tot), ex, plY+48);
    });
    // plateau de jetons
    ctx.fillStyle=bg; ctx.fillRect(0,H-TH,W,TH); ctx.fillStyle=mu; ctx.font='600 12px system-ui'; ctx.textAlign='left';
    ctx.fillText(stB.done?D.final:stB.won?t("Bien joué ! Les blocs qui brillent viennent d’arriver."):t("Jetons disponibles : fais-les glisser sur un plateau"), 16, H-TH+16);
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

AL.game('balance', {
  icon:'scale', section:'canevas', ordre:30,
  titre:"La balance du bilan", court:"Balance",
  carte:"Des opérations à poser sur les deux plateaux du bilan : si les bons jetons sont du bon côté, la balance reste droite.",
  duree:"≈ 6 min · canevas 2D, glisser-déposer",
  load,
  render(ctx){
    if(ctx.etape && (!stB || stB.done || ctx.etape!==stB.op+1)) goOp(ctx.etape);
    renderBalance();
  }
});
})();
