/* =========================================================
   14. CANEVAS 2D : LA ROUE DES COMPTES (roue)
   Une roue à alvéoles qu'on fait tourner au doigt ; des billes (postes comptables)
   sortent du centre ; on amène chaque bille face au bon tuyau (compte) et on l'expulse
   d'une pichenette vers l'extérieur (ou d'un tap quand elle est alignée).
   Contenu : contenus/<langue>/roue/*.md — format : docs/format-contenus/roue.md
   ========================================================= */
(function(){
let MAN = [], D = null, st = null, G = null, onResize = null, endTimer = null;
const PTS = 10, PTS2 = 5, BONUS = 20, MAXB = 3;
const TCOL = ['#e8590c','#1c7ed6','#2f9e44','#ae3ec9','#f08c00','#0c8599','#d6336c','#5f3dc4'];
const BCOL = ['#ff6b6b','#ffa94d','#fcc419','#51cf66','#20c997','#339af0','#845ef7','#f06595'];
const TAU = Math.PI*2;
const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’`]/g,"'").replace(/\s+/g,' ').trim();
/* noms de colonnes acceptés dans le tableau des billes (fr, en, es) */
const COLS = {
  bille:['bille','billes','poste','element','ball','item','bola','partida'],
  tuyau:['tuyau','tube','pipe','compte','reponse','account','answer','tubo','cuenta','respuesta'],
  montant:['montant','amount','importe','monto'],
  explication:['explication','pourquoi','explanation','why','explicacion','porque'],
};
const OPS = {'=':(a,b)=>Math.abs(a-b)<0.5, '>':(a,b)=>a>b+0.0001, '<':(a,b)=>a<b-0.0001, '>=':(a,b)=>a>=b-0.5, '≥':(a,b)=>a>=b-0.5, '<=':(a,b)=>a<=b+0.5, '≤':(a,b)=>a<=b+0.5};
const inl = s => String(s||'').trim().split(/\n\s*\n/).filter(Boolean).map(p=>p.split('\n').map(AL.md.inline).join('<br>'));
const anim = () => !AL.fx || AL.fx.actif();
const humour = () => (AL.fx && AL.fx.humour) ? AL.fx.humour() : 'fun';

/** index du tuyau nommé v : nom exact (sans accents ni majuscules), sinon premier mot (« 6 » → « 6 Charges ») */
function findTuyau(v, tuy){
  const n = norm(v); if(!n) return -1;
  let k = tuy.findIndex(q=>norm(q)===n); if(k>=0) return k;
  return tuy.findIndex(q=>norm(q).split(' ')[0]===n);
}
/** règle de bonus : « Actif = Passif », « A + B = C + D », « Produits > Charges », « serie 5 », « aucun » */
function parseBonus(src, tuy, n, montants){
  const s = String(src==null?'':src).trim();
  if(!s) return tuy.length===2 && montants ? {type:'cmp', l:[0], op:'=', r:[1]} : null;
  if(/^(aucun|none|ninguno|non|no|-)$/i.test(s)) return null;
  let m = s.match(/^(?:serie|série|streak|racha)\s+(\d+)$/i);
  if(m) return {type:'serie', n:Math.max(2,parseInt(m[1]))};
  m = s.match(/^(.+?)\s*(>=|<=|≥|≤|=|>|<)\s*(.+)$/);
  if(!m) throw new Error(t("Manche {n} : la règle de bonus « {b} » n'est pas lisible (exemples : « Actif = Passif », « serie 5 », « aucun »).",{n,b:s}));
  const side = x => x.split('+').map(nm=>{ const k=findTuyau(nm,tuy);
    if(k<0) throw new Error(t("Manche {n} : le bonus parle de « {nom} », qui n'est pas un tuyau.",{n,nom:nm.trim()})); return k; });
  if(!montants) throw new Error(t("Manche {n} : un bonus qui compare des tuyaux demande un montant pour chaque bille.",{n}));
  return {type:'cmp', l:side(m[1]), op:m[2], r:side(m[3])};
}

/** Lecture du contenu : une section « ## » par manche (tuyaux, bonus, objectif, tableau des billes). */
function load(pack){
  const doc = pack.doc;
  const man = doc.items.map((it,i)=>{
    const n = i+1, c = it.champs;
    const tuy = AL.list(c.tuyaux||c.tubes||c.pipes||c.tubos);
    if(tuy.length<2 || tuy.length>8) throw new Error(t("Manche {n} : il faut de 2 à 8 tuyaux (ligne « tuyaux: Actif, Passif »).",{n}));
    if(new Set(tuy.map(norm)).size!==tuy.length) throw new Error(t("Manche {n} : deux tuyaux ont le même nom.",{n}));
    const tab = it.tableaux[0];
    if(!tab || tab.length<2) throw new Error(t("Manche {n} : il manque le tableau des billes (| bille | tuyau | montant | explication |).",{n}));
    const head = tab[0].map(norm), col = key => head.findIndex(h=>COLS[key].includes(h));
    const cb=col('bille'), ct=col('tuyau'), cm=col('montant'), cx=col('explication');
    if(cb<0 || ct<0) throw new Error(t("Manche {n} : le tableau doit avoir au moins les colonnes « bille » et « tuyau ».",{n}));
    const billes = tab.slice(1).map(r=>{
      const lab = String(r[cb]||'').trim();
      if(!lab) throw new Error(t("Manche {n} : une bille n'a pas de nom.",{n}));
      const k = findTuyau(r[ct], tuy);
      if(k<0) throw new Error(t("Manche {n}, bille « {b} » : le tuyau « {tu} » n'existe pas (tuyaux : {l}).",{n,b:lab,tu:r[ct]||'',l:tuy.join(', ')}));
      const mt = cm>=0 && String(r[cm]||'').trim()!=='' ? AL.n(r[cm]) : null;
      return {lab, k, m:mt, x: cx>=0 ? String(r[cx]||'').trim() : ''};
    });
    const montants = billes.every(b=>b.m!=null);
    const bonus = parseBonus(c.bonus, tuy, n, montants);
    const obj = c.objectif ? Math.max(1, Math.min(billes.length, parseInt(c.objectif)||billes.length)) : billes.length;
    return {titre:it.titre, texte:it.texte, tuy, billes, bonus, bonusTxt:c.bonus_texte||'', obj, montants};
  });
  if(!man.length) throw new Error(t("Aucune manche : ajoute au moins une section « ## » avec ses tuyaux et son tableau de billes."));
  MAN = man; D = {intro: doc.intro.texte, bilan: doc.special.bilan ? doc.special.bilan.texte : ''}; st = null; G = null;
  return {MAN, D};
}

/* ---------- état ---------- */
const newG = () => ({pts:0, first:0, nb:0, bonus:0, end:false});
function initMan(mi){
  const M = MAN[mi], nT = M.tuy.length;
  const A = nT<=4 ? (nT===3 ? 9 : 8) : nT*2;          // nombre d'alvéoles : multiple du nombre de tuyaux
  st = {mi, M, A, step:TAU/A, slots:Array(A).fill(null),
    queue: M.billes.map((b,i)=>Object.assign({}, b, {id:i, col:BCOL[i%BCOL.length], faux:0, busy:0})),
    placed:0, tot:M.tuy.map(()=>0), streak:0, fautes:0, rot:0, om:0, target:0, sel:-1,
    msg:{cls:'info', html:t("Fais tourner la roue, puis envoie chaque bille dans le bon tuyau.")},
    fini:false, lastEmit:0, fly:[], parts:[], floats:[], shake:0, flash:{}, tok:(st?st.tok:0)+1};
  // premier tuyau en haut ; décalé d'un demi-secteur à 4 et 8 tuyaux (diagonales : plus de place pour les étiquettes)
  st.th0 = -Math.PI/2 + (nT===4||nT===8 ? Math.PI/nT : 0);
}
const tuyAng = k => st.th0 + k*TAU/st.M.tuy.length;
const slotAng = i => st.th0 + st.rot + i*st.step;
const angDiff = (a,b) => { let d=(a-b)%TAU; if(d>Math.PI) d-=TAU; if(d<-Math.PI) d+=TAU; return d; };
/** tuyau en face de l'alvéole i (ou -1) */
const alignedK = i => { const a=slotAng(i); for(let k=0;k<st.M.tuy.length;k++) if(Math.abs(angDiff(a,tuyAng(k)))<st.step*0.3) return k; return -1; };
const cmpVal = side => side.reduce((s,k)=>s+st.tot[k],0);
const bonusOk = () => { const b=st.M.bonus; return b && b.type==='cmp' && OPS[b.op](cmpVal(b.l), cmpVal(b.r)); };
const ruleTxt = b => b.type==='serie' ? t("série de {n} billes justes d'affilée",{n:b.n})
  : `${b.l.map(k=>st.M.tuy[k]).join(' + ')} ${b.op} ${b.r.map(k=>st.M.tuy[k]).join(' + ')}`;

/* ---------- actions ---------- */
function say(cls, html){ st.msg = {cls, html}; updSide(); }
function emit(now){
  const qi = st.queue.findIndex(b=>!(b.busy>now)); if(qi<0) return;
  const occ = st.slots.map((b,i)=>b?i:-1).filter(i=>i>=0), free = st.slots.map((b,i)=>b?-1:i).filter(i=>i>=0);
  if(!free.length) return;
  // l'alvéole libre la plus éloignée des billes déjà posées (étiquettes moins serrées)
  const dist = i => occ.length ? Math.min(...occ.map(j=>{ const d=Math.abs(i-j)%st.A; return Math.min(d, st.A-d); })) : 0;
  const best = Math.max(...free.map(dist)), cand = free.filter(i=>dist(i)===best);
  const i = cand[Math.floor(Math.random()*cand.length)];
  const b = st.queue.splice(qi,1)[0]; b.born = now; st.slots[i] = b; st.lastEmit = now; updLegend();
}
function expel(i){
  const b = st.slots[i]; if(!b || st.fini) return;
  const k = alignedK(i), now = performance.now();
  if(k<0){ st.sel = i; st.shake = anim() ? 1 : 0;
    say('info', t("<b>{b}</b> : tourne d'abord la roue pour amener cette bille face à un tuyau.",{b:esc(b.lab)})); return; }
  st.slots[i] = null; st.sel = -1; updLegend();
  const ok = b.k===k, M = st.M, P = mouth(k);
  if(anim()) st.fly.push({b, a0:slotAng(i), k, ok, t0:now});
  if(ok){
    const p = b.faux ? PTS2 : PTS; G.pts += p; G.nb++; if(!b.faux) G.first++;
    st.placed++; st.streak++; st.flash[k] = now;
    const avant = bonusOk(); if(b.m!=null) st.tot[k] += b.m; const apres = bonusOk();
    const bonus = M.bonus && (M.bonus.type==='serie' ? st.streak % M.bonus.n === 0 : (!avant && apres));
    let html = `✅ ${t("<b>{b}</b> va bien dans « {k} ».",{b:esc(b.lab), k:esc(M.tuy[k])})} <b>${t("+{p} points",{p})}</b>`;
    if(b.x) html += `<br><span class="rw-x">${AL.md.inline(b.x)}</span>`;
    if(bonus){ G.pts += BONUS; G.bonus++;
      html += `<br><b class="rw-bonus-txt">🎁 ${esc(M.bonusTxt||t("Bonus !"))} ${t("+{p} points",{p:BONUS})}</b>`;
      floatTxt(V.cx, V.cy, M.bonusTxt||t("Bonus !"), '#f08c00', 18, 1600);
      if(humour()!=='sobre' && AL.fx){ const r=V.cv.getBoundingClientRect(); AL.fx.confettis(1, {x:r.left+V.cx, y:r.top+V.cy}); }
    }
    floatTxt(P.x, P.y, '+'+p, '#2f9e44', 16, 1100);
    burst(P.x, P.y, TCOL[k%TCOL.length], 26);
    say('ok', html);
    if(st.placed>=M.obj) finManche();
  } else {
    b.faux++; st.fautes++; st.streak = 0; b.busy = now + 1500;
    st.queue.splice(Math.min(2, st.queue.length), 0, b);          // la bille reviendra plus tard
    let html = `❌ ${t("<b>{b}</b> ne va pas dans « {k} » : sa place est « {ok} ». Elle reviendra plus tard.",{b:esc(b.lab), k:esc(M.tuy[k]), ok:esc(M.tuy[b.k])})}`;
    if(b.x) html += `<br><span class="rw-x">${AL.md.inline(b.x)}</span>`;
    say('ko', html);
    const h = humour();
    if(h==='trash') floatTxt(P.x, P.y-6, '💩', null, 30, 1500);
    else if(h!=='sobre') st.shake = anim() ? 1 : 0;
  }
}
function finManche(){
  st.fini = true; const tok = st.tok;
  const ok = () => st && st.tok===tok && AL.current && AL.current.id==='roue';
  setTimeout(()=>{ if(!ok()) return;
    floatTxt(V.cx, V.cy-30, st.mi+1<MAN.length ? t("Manche réussie !") : t("Niveau terminé !"), '#2f9e44', 20, 1600);
    if(AL.fx && V.cv && document.body.contains(V.cv)) AL.fx.essai(V.cv, st.fautes ? 2 : 1, true);
    setTimeout(()=>{ if(ok()) suite(); }, 1700);
  }, 650);
}
/** manche suivante, ou fin du niveau */
function suite(){
  if(G.end) return;
  if(st.mi+1<MAN.length){ initMan(st.mi+1); AL.setEtape(st.mi+1); renderRoue(); }
  else { G.end = true; AL.setEtape(null); AL.result({score:G.first, max:MAN.reduce((s,M)=>s+M.obj,0), done:true}); renderEnd(); }
}
function rotStep(d){ const base = Math.round(st.rot/st.step)*st.step;
  st.target = (st.target!=null && Math.abs(st.target-st.rot)>1e-3 ? st.target : base) + d*st.step; st.om = 0;
  if(!anim()) st.rot = st.target; }

/* ---------- effets dessinés dans le canevas ---------- */
let V = {};
function floatTxt(x,y,txt,col,size,ms){ if(!anim() && txt!=='💩') return; st.floats.push({x,y,txt,col,size,ms,t0:performance.now()}); }
function burst(x,y,col,n){ if(!anim()) return; for(let i=0;i<n;i++){ const a=Math.random()*TAU, v=60+Math.random()*160;
  st.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,life:1,col:i%3?col:pick(BCOL),r:2+Math.random()*3}); } }
const mouth = k => { const a=tuyAng(k), d=V.Rw+V.L; return {x:V.cx+Math.cos(a)*d, y:V.cy+Math.sin(a)*d}; };

const letter = b => b.id<26 ? String.fromCharCode(65+b.id) : String(b.id+1);
/** légende des billes posées sur la roue (mode compact) */
function updLegend(){
  const E = $('#rw-legend'); if(!E || !st) return;
  E.hidden = !V.compact; if(!V.compact) return;
  const L = st.slots.filter(Boolean).sort((x,y)=>x.id-y.id);
  E.innerHTML = L.length ? L.map(b=>`<span><i style="background:${b.col}">${letter(b)}</i>${esc(b.lab)}</span>`).join('') : `<span class="muted">…</span>`;
}

/* ---------- affichage ---------- */
function renderRoue(){
  if(!G) G = newG();
  if(!st) initMan(0);
  const M = st.M;
  $('#app').innerHTML = `
  <h1>${ic('wheel')} ${esc(AL.pack.meta.titre||t("La roue des comptes"))}</h1>
  <p class="lead">${inl(D.intro).join('</p><p class="lead">')}</p>
  <div class="rw-grid">
    <div class="rw-main">
      <div class="rw-stats" id="rw-stats"></div>
      <div class="card rw-card"><canvas id="rw-cv" tabindex="0" aria-label="${esc(t("Roue des comptes : flèches pour tourner, Entrée pour envoyer la bille alignée."))}"></canvas></div>
      <div id="rw-legend" class="rw-legend" hidden></div>
      <div id="rw-msg" class="fb info rw-msg" aria-live="polite"></div>
    </div>
    <div class="card rw-side">
      <h2>${t("Manche {i} / {n}",{i:st.mi+1,n:MAN.length})} · ${AL.md.inline(M.titre)}</h2>
      ${M.texte?AL.md.html(M.texte):''}
      <div class="rw-prog" aria-hidden="true"><div id="rw-bar"></div></div>
      <div id="rw-bonus"></div>
      <ul class="muted rw-help">
        <li class="only-mob">${t("Fais tourner la roue avec le doigt, puis donne une pichenette vers l'extérieur sur la bille (ou touche-la) quand elle est face au bon tuyau.")}</li>
        <li class="only-desk">${t("Fais tourner la roue à la souris, puis tire la bille vers l'extérieur (ou clique dessus) quand elle est face au bon tuyau.")}</li>
        <li class="only-desk">${t("Au clavier : <span class=\"kbd\">←</span> <span class=\"kbd\">→</span> pour tourner, <span class=\"kbd\">Entrée</span> pour envoyer la bille alignée.")}</li>
        <li>${t("Une bille mal placée revient plus tard. Juste du premier coup : {a} points ; après une erreur : {b} points ; bonus : {c} points.",{a:PTS,b:PTS2,c:BONUS})}</li>
      </ul>
    </div>
  </div>`;
  updSide();
  keyHandler = e => {
    if(!st || st.fini) return;
    if(e.key==='ArrowLeft'||e.key==='ArrowUp'){ e.preventDefault(); rotStep(-1); }
    else if(e.key==='ArrowRight'||e.key==='ArrowDown'){ e.preventDefault(); rotStep(1); }
    else if(e.key==='Enter'||e.key===' '){ e.preventDefault();
      const al = st.slots.map((b,i)=>b && alignedK(i)>=0 ? i : -1).filter(i=>i>=0);
      if(al.length) expel(al.includes(st.sel) ? st.sel : al[0]);
      else say('info', t("Aucune bille n'est face à un tuyau : tourne la roue avec les flèches.")); }
  };
  startCanvas();
}
function updSide(){
  const M = st.M, S = $('#rw-stats'); if(!S) return;
  S.innerHTML = `<span class="tag">${t("Manche {i} / {n}",{i:st.mi+1,n:MAN.length})}</span>
    <span class="rw-pts">★ ${t("{p} points",{p:fmt(G.pts)})}</span>
    <span class="muted">${t("{n} bille(s) à placer",{n:Math.max(0,M.obj-st.placed)})}</span>`;
  const m = $('#rw-msg'); m.className = `fb ${st.msg.cls==='bonus'?'ok':st.msg.cls} rw-msg`; m.innerHTML = st.msg.html;
  $('#rw-bar').style.width = (100*st.placed/M.obj)+'%';
  const B = $('#rw-bonus'), b = M.bonus;
  if(!b){ B.innerHTML = ''; return; }
  let det = '';
  if(b.type==='cmp'){ const ok = bonusOk() && st.placed>0;
    det = `<div class="rw-tots">${M.tuy.map((n,k)=>`<span><i style="background:${TCOL[k%TCOL.length]}"></i>${esc(n)} <b>${eur(st.tot[k])}</b></span>`).join('')}</div>
      <div class="${ok?'rw-ok':'muted'}">${ok?'✓':'✗'} ${eur(cmpVal(b.l))} ${b.op} ${eur(cmpVal(b.r))}</div>`; }
  else det = `<div class="muted">${t("Série en cours : {s} / {n}",{s:st.streak % b.n, n:b.n})}</div>`;
  B.innerHTML = `<div class="rw-bonus"><b>🎁 ${t("Bonus : {r}",{r:esc(ruleTxt(b))})}</b>${det}</div>`;
}
function renderEnd(){
  if(endTimer){ clearInterval(endTimer); endTimer = null; }
  const L = AL.packsFor('roue').filter(x=>x.meta.theme===AL.pack.meta.theme && x.meta.langue===AL.pack.meta.langue).sort((a,b)=>a.meta.niveau-b.meta.niveau);
  const next = L.find(x=>x.meta.niveau>AL.pack.meta.niveau), first = L[0];
  const max = MAN.reduce((s,M)=>s+M.obj,0);
  $('#app').innerHTML = `
  <h1>${ic('wheel')} ${esc(AL.pack.meta.titre||t("La roue des comptes"))}</h1>
  <div class="card rw-end">
    <h2>🎉 ${t("Niveau terminé !")}</h2>
    <p class="rw-big">${t("{p} points",{p:fmt(G.pts)})}</p>
    <p>${t("{a} billes sur {b} placées du premier coup · {c} bonus",{a:G.first,b:max,c:G.bonus})}</p>
    ${D.bilan?`<div class="fb info">${AL.md.html(D.bilan)}</div>`:''}
    ${next?`<p class="fb ok" id="rw-next">${t("Niveau suivant dans {s} s…",{s:'<b id="rw-s">6</b>'})}</p>`:`<p class="fb ok">${t("Tu as terminé le dernier niveau de ce thème. Bravo !")}</p>`}
    <div class="actions">
      ${next?`<button class="btn primary" id="rw-go">${ic('right')} ${t("Niveau suivant")}</button><button class="btn" id="rw-stay">${t("Rester ici")}</button>`:''}
      <button class="btn" id="rw-again">${ic('reset')} ${t("Rejouer ce niveau")}</button>
      ${!next && first && first!==AL.pack?`<button class="btn primary" id="rw-n1">${t("Recommencer au premier niveau")}</button>`:''}
    </div>
  </div>`;
  const go = p => { if(endTimer){ clearInterval(endTimer); endTimer=null; } location.hash = AL.hashFor('roue', p); };
  $('#rw-again').onclick = () => { if(endTimer){ clearInterval(endTimer); endTimer=null; } G = newG(); st = null; initMan(0); AL.setEtape(1); renderRoue(); };
  if($('#rw-n1')) $('#rw-n1').onclick = () => go(first);
  if(next){
    $('#rw-go').onclick = () => go(next);
    $('#rw-stay').onclick = () => { clearInterval(endTimer); endTimer = null; $('#rw-next').remove(); $('#rw-stay').remove(); };
    let s = 6;
    endTimer = setInterval(()=>{ const el = $('#rw-s');
      if(!el || !(AL.current && AL.current.id==='roue')){ clearInterval(endTimer); endTimer = null; return; }
      s--; el.textContent = s; if(s<=0) go(next); }, 1000);
  }
  keyHandler = null;
}

/* ---------- canevas ---------- */
function wrap(ctx, txt, maxW, maxL){
  // un mot trop long pour la largeur est coupé avec un tiret (« Immobili- sations »)
  const words = [];
  for(const w of String(txt).split(/\s+/)){ let s = w;
    while(s.length>4 && ctx.measureText(s).width>maxW){ let n = Math.max(3, s.length-3); while(n>3 && ctx.measureText(s.slice(0,n)+'-').width>maxW) n--; if(s.length-n<5 && n>=Math.ceil(s.length/2)) n = Math.ceil(s.length/2); words.push(s.slice(0,n)+'-'); s = s.slice(n); }
    words.push(s); }
  const lines = []; let cur = '';
  for(const w of words){ const tst = cur ? cur+' '+w : w;
    if(ctx.measureText(tst).width<=maxW || !cur) cur = tst; else { lines.push(cur); cur = w; } }
  if(cur) lines.push(cur);
  if(lines.length>maxL){ lines.length = maxL; lines[maxL-1] += '…'; }
  return lines.map(l=>{ if(ctx.measureText(l).width<=maxW) return l; let s=l; while(s.length>1 && ctx.measureText(s+'…').width>maxW) s=s.slice(0,-1); return s+'…'; });
}
function rrect(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }

function startCanvas(){
  const cv = $('#rw-cv'); if(!cv) return; const ctx = cv.getContext('2d');
  V = {cv, ctx};
  const fit = () => { if(!document.body.contains(cv)) return;
    const W = cv.parentElement.clientWidth, mob = W<600, H = mob ? Math.round(Math.min(W*1.16, 470)) : 520, d = devicePixelRatio||1;
    cv.style.height = H+'px'; cv.width = W*d; cv.height = H*d; ctx.setTransform(d,0,0,d,0,0);
    Object.assign(V, {W, H, mob, cx:W/2, cy:H/2}); geo(); };
  if(onResize) removeEventListener('resize', onResize);
  onResize = fit; addEventListener('resize', fit); fit();
  let col = {}, fc = 0, last = performance.now();
  const readCol = () => { const css = getComputedStyle(document.documentElement), g = n => css.getPropertyValue(n).trim();
    col = {tx:g('--text'), mu:g('--muted'), ln:g('--line'), sf:g('--surface'), s2:g('--surface2'), dark:document.documentElement.dataset.theme==='dark'}; };
  readCol();

  function frame(now){
    if(!(AL.current && AL.current.id==='roue') || !document.body.contains(cv) || !st) return;
    const dt = Math.min(0.05, (now-last)/1000); last = now;
    if(++fc%30===0) readCol();
    if(V.nT!==st.M.tuy.length) geo();
    physics(dt, now);
    draw(now);
    requestAnimationFrame(frame);
  }
  function physics(dt, now){
    const A = anim();
    if(!drag){
      if(A && Math.abs(st.om)>0.8){ st.rot += st.om*dt; st.om *= Math.exp(-2.6*dt); st.target = null; }
      else { st.om = 0; if(st.target==null) st.target = Math.round(st.rot/st.step)*st.step;
        const d = st.target-st.rot; st.rot = A && Math.abs(d)>1e-3 ? st.rot + d*Math.min(1, dt*14) : st.target; }
    }
    if(!st.fini && st.slots.filter(Boolean).length<MAXB && st.queue.length && (!A || now-st.lastEmit>650)) emit(now);
    if(st.shake>0) st.shake = Math.max(0, st.shake-dt*2.5);
    st.parts.forEach(p=>{ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=260*dt; p.life-=dt*1.4; }); st.parts = st.parts.filter(p=>p.life>0);
    st.floats = st.floats.filter(f=>now-f.t0<f.ms);
    st.fly = st.fly.filter(f=>now-f.t0<(f.ok?450:950));
  }

  /* géométrie : rayon de la roue selon la place laissée aux étiquettes des tuyaux */
  function geo(){
    if(!st) return; const nT = st.M.tuy.length, {W,H,mob} = V;
    let cx=0, sy=0; for(let k=0;k<nT;k++){ const a=tuyAng(k); cx=Math.max(cx,Math.abs(Math.cos(a))); sy=Math.max(sy,Math.abs(Math.sin(a))); }
    const side = mob ? 76 : Math.min(140, W*0.2), vert = mob ? 58 : 66;
    const Rw = Math.max(70, Math.min(W/2 - 10 - cx*side, H/2 - 10 - sy*vert, mob ? 999 : 220));
    const br = Math.max(11, Math.min(mob?19:22, (Rw-8)*Math.sin(st.step/2)*0.8));
    const R = Rw-br-7, hub = Math.max(15, R*0.2);
    // petite roue (téléphone, beaucoup de tuyaux) : lettres sur les billes et légende sous la roue, plutôt que des étiquettes qui se chevauchent
    const compact = R-br-9-hub < 48;
    Object.assign(V, {nT, Rw, br, R, L:mob?10:14, hub, compact});
    updLegend();
  }

  function draw(now){
    const {W,H,cx,cy,Rw,R,br,L} = V, M = st.M, nT = M.tuy.length, A = anim();
    ctx.clearRect(0,0,W,H);
    const sh = st.shake>0 ? Math.sin(now/30)*6*st.shake : 0;
    // tuyaux (sous la roue) et étiquettes, toujours droites
    const alignedSet = new Set(); st.slots.forEach((b,i)=>{ if(b){ const k=alignedK(i); if(k>=0) alignedSet.add(k); } });
    for(let k=0;k<nT;k++){
      const a = tuyAng(k), c = TCOL[k%TCOL.length], ca = Math.cos(a), sa = Math.sin(a);
      const x0 = cx+ca*(Rw-6), y0 = cy+sa*(Rw-6), x1 = cx+ca*(Rw+L), y1 = cy+sa*(Rw+L);
      const fl = st.flash[k] && now-st.flash[k]<500 ? 1-(now-st.flash[k])/500 : 0;
      ctx.lineCap='round';
      if(alignedSet.has(k) || fl){ ctx.strokeStyle = c+'55'; ctx.lineWidth = 2*br+22+fl*14; ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x1,y1); ctx.stroke(); }
      ctx.strokeStyle = c; ctx.lineWidth = 2*br+10; ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x1,y1); ctx.stroke();
      ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.lineWidth = 2*br; ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x1,y1); ctx.stroke();
      // étiquette
      ctx.font = `800 ${V.mob?11.5:13}px system-ui`;
      const ax = cx+ca*(Rw+L+br+4), ay = cy+sa*(Rw+L+br+4);
      let maxW = V.mob ? 120 : 170;
      // tuyau sur le côté : l'étiquette peut recouvrir le bout du tuyau (le cadrage la repousse vers la roue), jamais la roue
      if(Math.abs(ca)>0.3) maxW = Math.max(54, Math.min(maxW, (ca>0 ? W-(cx+ca*(Rw+5)) : cx+ca*(Rw+5)) - 4));
      const pad = V.mob ? 10 : 14, lines = wrap(ctx, M.tuy[k], maxW-pad, 3), lh = V.mob?14:16;
      const w = Math.max(...lines.map(l=>ctx.measureText(l).width))+pad, h = lines.length*lh+8;
      let bx = ax + ca*w/2 - w/2, by = ay + sa*h/2 - h/2;
      bx = Math.max(4, Math.min(W-w-4, bx)); by = Math.max(4, Math.min(H-h-4, by));
      ctx.fillStyle = c; rrect(ctx,bx,by,w,h,8); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.textAlign='center'; ctx.textBaseline='middle';
      lines.forEach((l,j)=>ctx.fillText(l, bx+w/2, by+4+lh*(j+.5)));
      const fz = st.flash[k] && now-st.flash[k]<700;
      if(fz){ ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; rrect(ctx,bx,by,w,h,8); ctx.stroke(); }
    }
    ctx.textBaseline='alphabetic';
    // roue
    ctx.save(); ctx.translate(cx+sh, cy);
    const gr = ctx.createRadialGradient(0,0,R*0.2,0,0,Rw);
    gr.addColorStop(0, col.dark?'#2a3346':'#ffffff'); gr.addColorStop(1, col.dark?'#1d2433':'#e7ecf6');
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0,0,Rw,0,TAU); ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = col.dark?'#3b4760':'#c7d0e0'; ctx.stroke();
    // anneau coloré
    for(let i=0;i<st.A;i++){ const a0 = slotAng(i)-st.step/2;
      ctx.strokeStyle = BCOL[i%BCOL.length]+(col.dark?'88':'66'); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0,0,Rw-4,a0+0.02,a0+st.step-0.02); ctx.stroke(); }
    // rayons et alvéoles
    for(let i=0;i<st.A;i++){ const a = slotAng(i), x = Math.cos(a)*R, y = Math.sin(a)*R;
      ctx.strokeStyle = col.dark?'#333e54':'#dbe2ee'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(Math.cos(a)*V.hub, Math.sin(a)*V.hub); ctx.lineTo(Math.cos(a)*(R-br-3), Math.sin(a)*(R-br-3)); ctx.stroke();
      ctx.fillStyle = col.dark?'rgba(0,0,0,.35)':'rgba(30,45,80,.10)'; ctx.beginPath(); ctx.arc(x,y,br+3,0,TAU); ctx.fill();
      if(alignedK(i)>=0){ ctx.strokeStyle = col.dark?'#56627a':'#b5c0d4'; ctx.lineWidth = 1.5; ctx.setLineDash([3,3]); ctx.beginPath(); ctx.arc(x,y,br+3,0,TAU); ctx.stroke(); ctx.setLineDash([]); }
    }
    // moyeu
    const hg = ctx.createRadialGradient(-V.hub*0.3,-V.hub*0.3,2,0,0,V.hub);
    hg.addColorStop(0,'#ffe066'); hg.addColorStop(1,'#f08c00');
    ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(0,0,V.hub,0,TAU); ctx.fill(); ctx.strokeStyle='#fff'; ctx.lineWidth=3; ctx.stroke();
    ctx.fillStyle = '#4a2800'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.font = `900 ${Math.round(V.hub*0.8)}px system-ui`;
    ctx.fillText(String(st.queue.length), 0, 1);
    ctx.textBaseline='alphabetic';
    ctx.restore();
    // billes
    const pos = [];
    st.slots.forEach((b,i)=>{ if(!b) return; const a = slotAng(i);
      const p = A && b.born ? Math.min(1,(now-b.born)/380) : 1, e = 1-Math.pow(1-p,3), r = V.hub*0.6 + (R-V.hub*0.6)*e;
      const x = cx+sh+Math.cos(a)*r, y = cy+Math.sin(a)*r, k = alignedK(i);
      if(k>=0){ ctx.strokeStyle = TCOL[k%TCOL.length]; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x,y,br+4+(A?Math.sin(now/160)*1.5:0),0,TAU); ctx.stroke(); }
      if(st.sel===i){ ctx.strokeStyle = col.tx; ctx.lineWidth = 2; ctx.setLineDash([4,3]); ctx.beginPath(); ctx.arc(x,y,br+7,0,TAU); ctx.stroke(); ctx.setLineDash([]); }
      ball(x,y,br*(0.5+0.5*e),b.col);
      if(V.compact && e>0.6){ ctx.fillStyle = '#1b2333'; ctx.font = `900 ${Math.round(br*1.05)}px system-ui`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(letter(b), x, y+1); ctx.textBaseline='alphabetic'; }
      pos.push({b,i,x,y,a,e});
    });
    // billes en vol
    st.fly.forEach(f=>{ const dur = f.ok?450:950, p = Math.min(1,(now-f.t0)/dur), ak = tuyAng(f.k), out = Rw+L+br*0.5;
      let a, r, s = 1, al = 1;
      if(f.ok){ a = f.a0 + angDiff(ak,f.a0)*Math.min(1,p*2); r = R + (out+br-R)*p; al = p>0.7 ? 1-(p-0.7)/0.3 : 1; }
      else if(p<0.45){ const q=p/0.45; a = f.a0 + angDiff(ak,f.a0)*q; r = R + (Rw+L*0.5-R)*q; }
      else { const q=(p-0.45)/0.55; a = ak; r = (Rw+L*0.5)*(1-q); s = 1-0.6*q; al = 1-q*0.6; }
      ctx.globalAlpha = Math.max(0,al); ball(cx+Math.cos(a)*r, cy+Math.sin(a)*r, br*s, f.b.col); ctx.globalAlpha = 1; });
    // étiquettes des billes, droites, vers le centre
    ctx.font = `700 ${V.mob?11:12.5}px system-ui`;
    const lh = V.mob?13:15, maxW0 = Math.min(V.mob?118:150, R*1.05), room = R-br-9-V.hub;
    if(!V.compact) pos.forEach(({b,i,x,y,a,e})=>{ if(e<0.6) return;
      // étiquette côté centre : plus étroite (sur 3 lignes) quand la bille est à gauche ou à droite, pour ne pas couvrir le moyeu
      const cx2 = Math.abs(Math.cos(a)), maxW = cx2>0.5 ? Math.max(V.mob?70:78, Math.min(maxW0, room/cx2)) : maxW0;
      const lines = wrap(ctx, b.lab, maxW-12, maxW<maxW0?3:2), w = Math.max(...lines.map(l=>ctx.measureText(l).width))+12, h = lines.length*lh+6;
      const ux = -Math.cos(a), uy = -Math.sin(a), ext = Math.abs(ux)*w/2 + Math.abs(uy)*h/2, d = br+5+ext;
      const px = x+ux*d, py = y+uy*d, k = alignedK(i);
      ctx.fillStyle = col.sf || '#fff'; ctx.globalAlpha = .95; rrect(ctx,px-w/2,py-h/2,w,h,7); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = k>=0 ? TCOL[k%TCOL.length] : b.col; ctx.lineWidth = k>=0?2.5:1.5; rrect(ctx,px-w/2,py-h/2,w,h,7); ctx.stroke();
      ctx.fillStyle = col.tx || '#1b2333'; ctx.textAlign='center'; ctx.textBaseline='middle';
      lines.forEach((l,j)=>ctx.fillText(l, px, py-h/2+3+lh*(j+.5)));
      ctx.textBaseline='alphabetic';
    });
    // particules et textes flottants
    st.parts.forEach(p=>{ ctx.globalAlpha = Math.max(0,p.life); ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,TAU); ctx.fill(); });
    ctx.globalAlpha = 1;
    st.floats.forEach(f=>{ const p = (now-f.t0)/f.ms, rise = A ? p*34 : 0;
      ctx.globalAlpha = p>0.7 ? Math.max(0,1-(p-0.7)/0.3) : 1;
      ctx.font = `900 ${f.size}px system-ui`; ctx.textAlign='center'; ctx.textBaseline='middle';
      if(f.col){ ctx.lineWidth = 4; ctx.strokeStyle = col.sf||'#fff'; ctx.strokeText(f.txt, f.x, f.y-rise); ctx.fillStyle = f.col; }
      const sc = f.txt==='💩' && A ? Math.min(1, p*5) : 1;
      if(sc!==1){ ctx.save(); ctx.translate(f.x,f.y); ctx.scale(sc,sc); ctx.fillText(f.txt,0,0); ctx.restore(); }
      else ctx.fillText(f.txt, f.x, f.y-rise);
      ctx.globalAlpha = 1; ctx.textBaseline='alphabetic'; });
  }
  function ball(x,y,r,c){
    const g = ctx.createRadialGradient(x-r*0.35,y-r*0.4,r*0.1,x,y,r);
    g.addColorStop(0,'#ffffff'); g.addColorStop(0.25,c); g.addColorStop(1,c);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1.2; ctx.stroke();
  }

  /* ---------- doigt / souris ---------- */
  let drag = null;
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX-r.left, e.clientY-r.top]; };
  const hit = (x,y) => { let best=-1, bd=1e9;
    st.slots.forEach((b,i)=>{ if(!b) return; const a=slotAng(i), d=Math.hypot(x-(V.cx+Math.cos(a)*V.R), y-(V.cy+Math.sin(a)*V.R)); if(d<V.br+12 && d<bd){ bd=d; best=i; } });
    return best; };
  cv.onpointerdown = e => { if(!st || st.fini) return; const [x,y] = pos(e), i = hit(x,y);
    drag = {x0:x, y0:y, i, mode: i>=0 ? '?' : 'rot', a:Math.atan2(y-V.cy, x-V.cx), tm:performance.now(), moved:0};
    st.om = 0; st.target = null; try{ cv.setPointerCapture(e.pointerId); }catch(err){} };
  cv.onpointermove = e => { if(!drag) return; const [x,y] = pos(e), dx = x-drag.x0, dy = y-drag.y0;
    if(drag.mode==='?' || drag.mode==='flick'){
      const a = slotAng(drag.i), rad = dx*Math.cos(a)+dy*Math.sin(a), tan = -dx*Math.sin(a)+dy*Math.cos(a);
      if(drag.mode==='?'){ if(Math.hypot(dx,dy)<9) return; drag.mode = rad>0 && rad>Math.abs(tan)*1.1 ? 'flick' : 'rot'; }
      if(drag.mode==='flick'){ if(rad>=18){ expel(drag.i); drag.mode='done'; } return; }
    }
    if(drag.mode!=='rot' || Math.hypot(x-V.cx, y-V.cy)<14) return;
    const a = Math.atan2(y-V.cy, x-V.cx), d = angDiff(a, drag.a), now = performance.now(), dt = Math.max(0.008,(now-drag.tm)/1000);
    st.rot += d; drag.a = a; st.om = Math.max(-14, Math.min(14, st.om*0.5 + (d/dt)*0.5)); drag.tm = now; drag.moved = 1; };
  cv.onpointerup = cv.onpointercancel = e => { if(!drag) return; const g = drag; drag = null;
    if(!st || st.fini) return;
    if(g.mode==='?' && e.type==='pointerup'){ if(alignedK(g.i)>=0) expel(g.i); else { st.sel = g.i; const b = st.slots[g.i];
      say('info', t("<b>{b}</b> : tourne d'abord la roue pour amener cette bille face à un tuyau.",{b:esc(b.lab)})); } }
    if(g.mode==='rot' && (!anim() || performance.now()-g.tm>90)) st.om = 0;
    st.target = null; };
  requestAnimationFrame(frame);
}

AL.game('roue', {
  icon:'wheel', section:'fun', ordre:25,
  titre:"La roue des comptes", court:"Roue",
  carte:"Fais tourner la roue et envoie chaque bille dans le bon tuyau : actif ou passif, charge ou produit, puis les comptes du plan comptable.",
  duree:"≈ 5 min par niveau · tourner, pichenette",
  load,
  render(ctx){
    if(endTimer){ clearInterval(endTimer); endTimer = null; }
    if(!G) G = newG();
    if(ctx.etape){ const mi = Math.max(0, Math.min(MAN.length-1, ctx.etape-1));
      if(!st || st.mi!==mi || G.end){ if(G.end) G = newG(); initMan(mi); } }
    else if(!st) initMan(0);
    if(G.end){ renderEnd(); return; }
    if(st.fini){ suite(); return; }          // on revient pendant la transition : on passe à la suite
    AL.setEtape(st.mi+1);
    renderRoue();
  }
});
})();
