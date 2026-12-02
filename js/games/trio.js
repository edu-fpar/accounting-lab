/* =========================================================
   7. TRIO COMPTA (jeu de type « trois à la suite »)
   ========================================================= */
const FAM3 = {A:{n:'Actif',doc:'Bilan',col:'#2f6fe0'}, P:{n:'Passif',doc:'Bilan',col:'#8b46d6'},
              C:{n:'Charges',doc:'Compte de résultat',col:'#e8590c'}, R:{n:'Produits',doc:'Compte de résultat',col:'#12a150'}};
const T3 = [
 {e:'🚚',l:'Camionnette',f:'A'},{e:'💻',l:'Ordinateur',f:'A'},{e:'📦',l:'Stock de farine',f:'A'},{e:'💳',l:'Argent en banque',f:'A'},{e:'🧾',l:'Clients à encaisser',f:'A'},
 {e:'🏦',l:'Emprunt',f:'P'},{e:'👑',l:'Capital',f:'P'},{e:'📮',l:'Fournisseurs à payer',f:'P'},{e:'🏛️',l:'Impôts dus',f:'P'},{e:'🤝',l:'Salaires dus',f:'P'},
 {e:'💡',l:'Électricité',f:'C'},{e:'🏠',l:'Loyer payé',f:'C'},{e:'👩‍🍳',l:'Salaires',f:'C'},{e:'💸',l:'Intérêts payés',f:'C'},{e:'📣',l:'Publicité',f:'C'},
 {e:'🥖',l:'Ventes de pain',f:'R'},{e:'🎂',l:'Ventes de gâteaux',f:'R'},{e:'💰',l:'Intérêts reçus',f:'R'},{e:'🔑',l:'Loyer reçu',f:'R'},{e:'🎁',l:'Subvention',f:'R'}];
const N3 = 7, MOVES3 = 25, GOAL3 = 9;
let g3 = null, uid3 = 0;
const rnd3 = () => ({it:Math.floor(Math.random()*T3.length), id:++uid3});
const fam3 = t => t ? T3[t.it].f : null;

function find3(){
  const runs=[], B=g3.b;
  for(let r=0;r<N3;r++){ let c=0; while(c<N3){ let k=c+1; while(k<N3 && fam3(B[r][k])===fam3(B[r][c])) k++; if(k-c>=3 && B[r][c]) runs.push({f:fam3(B[r][c]),cells:Array.from({length:k-c},(_,i)=>[r,c+i])}); c=k; } }
  for(let c=0;c<N3;c++){ let r=0; while(r<N3){ let k=r+1; while(k<N3 && fam3(B[k][c])===fam3(B[r][c])) k++; if(k-r>=3 && B[r][c]) runs.push({f:fam3(B[r][c]),cells:Array.from({length:k-r},(_,i)=>[r+i,c])}); r=k; } }
  return runs;
}
const swap3 = (a,b) => { const t=g3.b[a[0]][a[1]]; g3.b[a[0]][a[1]]=g3.b[b[0]][b[1]]; g3.b[b[0]][b[1]]=t; };
function hasMove3(){
  for(let r=0;r<N3;r++) for(let c=0;c<N3;c++) for(const [dr,dc] of [[0,1],[1,0]]){
    const r2=r+dr, c2=c+dc; if(r2>=N3||c2>=N3) continue;
    swap3([r,c],[r2,c2]); const ok=find3().length>0; swap3([r,c],[r2,c2]); if(ok) return [[r,c],[r2,c2]];
  }
  return null;
}
function fill3(){
  for(let r=0;r<N3;r++){ g3.b[r]=[]; for(let c=0;c<N3;c++){ let t;
    do { t=rnd3(); } while((c>=2&&fam3(g3.b[r][c-1])===fam3(t)&&fam3(g3.b[r][c-2])===fam3(t))||(r>=2&&fam3(g3.b[r-1][c])===fam3(t)&&fam3(g3.b[r-2][c])===fam3(t)));
    g3.b[r][c]=t; } }
  if(!hasMove3()) fill3();
}
function newGame3(){
  const easy = g3 ? g3.easy : false, fast = g3 ? g3.fast : false;
  if(g3) clearTimeout(g3.hintT);
  g3 = {b:[], moves:MOVES3, score:0, cnt:{A:0,P:0,C:0,R:0}, seen:{}, sel:null, busy:false, loupe:3, loupeOn:false, easy, fast, over:null, hintT:null};
  fill3();
}
const tileEl = id => document.querySelector(`#m3b .m3t[data-id="${id}"]`);
function draw3(){
  const B=$('#m3b'); if(!B) return;
  const seen=new Set();
  for(let r=0;r<N3;r++) for(let c=0;c<N3;c++){
    const t=g3.b[r][c]; if(!t) continue; seen.add(String(t.id));
    let el=tileEl(t.id);
    const it=T3[t.it];
    if(!el){ el=document.createElement('div'); el.className='m3t'; el.dataset.id=t.id;
      el.innerHTML=`<div class="in"><span class="em">${it.e}</span><span class="lb">${it.l}</span><span class="ft">${FAM3[it.f].n}</span></div>`;
      el.style.setProperty('--fc',FAM3[it.f].col);
      el.style.left=(c*100/N3)+'%'; el.style.top=((t.from!=null?t.from:r)*100/N3)+'%';
      B.appendChild(el); el.getBoundingClientRect(); delete t.from; }
    el.style.left=(c*100/N3)+'%'; el.style.top=(r*100/N3)+'%';
    el.dataset.r=r; el.dataset.c=c;
    el.classList.toggle('sel', !!(g3.sel && g3.sel[0]===r && g3.sel[1]===c));
    el.classList.toggle('peek', !!t.peek);
  }
  B.querySelectorAll('.m3t').forEach(el=>{ if(!seen.has(el.dataset.id) && !el.classList.contains('pop')) el.remove(); });
  B.classList.toggle('m3-easy', g3.easy);
}
function hud3(bump){
  const H=$('#m3hud'); if(!H) return;
  H.innerHTML = `<div class="m3-stat"><b>${g3.moves}</b>coups</div><div class="m3-stat"><b>${g3.score}</b>points</div>
    ${Object.entries(FAM3).map(([k,f])=>`<div class="m3-goal ${g3.cnt[k]>=GOAL3?'done':''} ${bump&&bump.includes(k)?'bump':''}" style="background:${f.col}">${f.n} ${Math.min(g3.cnt[k],GOAL3)}/${GOAL3}</div>`).join('')}`;
  const L=$('#m3loupe'); if(L){ L.innerHTML=`🔍 Loupe (${g3.loupe})`; L.disabled=!g3.loupe; L.classList.toggle('on',g3.loupeOn); }
  const C=$('#classeur'); if(C) C.innerHTML = classeur3();
}
function classeur3(){
  const fam = k => `<div class="fam" style="color:${FAM3[k].col}">${FAM3[k].n}</div><ul>${T3.filter(t=>t.f===k).map(t=>{const i=T3.indexOf(t); return g3.seen[i]?`<li>${t.e} ${t.l} <span class="muted">×${g3.seen[i]}</span></li>`:`<li class="unk">${t.e} ???</li>`}).join('')}</ul>`;
  return `<div class="doc"><h3>📸 Bilan</h3>${fam('A')}${fam('P')}</div><div class="doc"><h3>🎬 Compte de résultat</h3>${fam('C')}${fam('R')}</div>`;
}
function fx3(cls, html, pos, col, dur=1400){
  const B=$('#m3b'); if(!B) return; const d=document.createElement('div'); d.className=cls; d.innerHTML=html;
  if(pos){ d.style.left=((pos[1]+.5)*100/N3)+'%'; d.style.top=((pos[0]+.5)*100/N3)+'%'; }
  if(col) d.style.background=col;
  B.appendChild(d); setTimeout(()=>d.remove(), dur);
}
function clearHint3(){ clearTimeout(g3.hintT); document.querySelectorAll('#m3b .hint').forEach(e=>e.classList.remove('hint')); }
function armHint3(){ clearHint3(); g3.hintT=setTimeout(()=>{ if(location.hash!=='#trio'||g3.busy||g3.over) return; const m=hasMove3(); if(m) m.forEach(([r,c])=>tileEl(g3.b[r][c].id)?.classList.add('hint')); }, 8000); }
async function resolve3(){
  let combo=0;
  while(true){
    const runs=find3(); if(!runs.length) break; combo++;
    const cells=new Map(); runs.forEach(run=>run.cells.forEach(([r,c])=>cells.set(r+','+c,run.f)));
    // révéler chaque trio, case après case, pour avoir le temps de mémoriser l'association
    const slow=!g3.fast, step=slow?(combo>1?170:300):60, hold=slow?(combo>1?650:1100):150;
    for(const run of runs){
      const F=FAM3[run.f], items=run.cells.map(([r,c])=>g3.b[r][c]).filter(Boolean);
      for(const t of items){ const el=tileEl(t.id); if(el) el.classList.add('match'); await wait(step); }
      const L=$('#m3last'); if(L){ L.style.borderColor=F.col; L.innerHTML=`<span class="fam" style="background:${F.col}">${F.n}</span> ${items.map(t=>`<span class="it">${T3[t.it].e} ${T3[t.it].l}</span>`).join('<span class="plus">+</span>')} <span class="doc">→ ${F.doc}</span>`; L.classList.remove('flash'); void L.offsetWidth; L.classList.add('flash'); }
      const mid=run.cells[Math.floor(run.cells.length/2)]; fx3('m3-float', `${F.n} → ${F.doc}`, mid, F.col, slow?1700:1100);
      await wait(hold);
    }
    const longest=Math.max(...runs.map(r=>r.cells.length));
    const big = combo>=4?'EXPERT-COMPTABLE !!!':combo===3?'Bilan-tastique !':combo===2?'Partie double !':longest>=5?'Quinté comptable !':longest===4?'Carré d\'as !':runs.length>1?'Doublé !':null;
    if(big) fx3('m3-big', big); else if(Math.random()<.6) fx3('m3-big small', pick(['Bien vu !','Nickel !','Propre !','Ça balance !']));
    const bump=[];
    cells.forEach((f,key)=>{ const [r,c]=key.split(',').map(Number); const t=g3.b[r][c]; if(!t) return;
      g3.cnt[f]++; bump.push(f); g3.seen[t.it]=(g3.seen[t.it]||0)+1; g3.score+=10*combo;
      const el=tileEl(t.id); if(el) el.classList.add('pop'); g3.b[r][c]=null; });
    hud3(bump); await wait(390);
    document.querySelectorAll('#m3b .m3t.pop').forEach(e=>e.remove());
    for(let c=0;c<N3;c++){
      const col=[]; for(let r=N3-1;r>=0;r--) if(g3.b[r][c]) col.push(g3.b[r][c]);
      let r=N3-1; for(const t of col){ g3.b[r][c]=t; r--; }
      let k=0; for(;r>=0;r--){ const t=rnd3(); k++; t.from=-k; g3.b[r][c]=t; }
    }
    draw3(); await wait(380);
  }
}
function shuffle3(){
  const all=g3.b.flat();
  do { for(let i=all.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [all[i],all[j]]=[all[j],all[i]]; }
       for(let r=0;r<N3;r++) for(let c=0;c<N3;c++) g3.b[r][c]=all[r*N3+c];
  } while(find3().length || !hasMove3());
}
function over3(win){
  g3.over = win?'win':'lose'; clearHint3();
  const stars = win ? (g3.moves>=10?3:g3.moves>=5?2:1) : 0;
  const B=$('#m3b'); const d=document.createElement('div'); d.className='m3-over';
  d.innerHTML = `<div class="box"><div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
    <h2>${win?'Niveau réussi !':'Plus de coups…'}</h2>
    <p>${win?`Les quatre familles sont complètes, avec <b>${g3.moves}</b> coups d'avance.`:`Il te manquait : ${Object.entries(FAM3).filter(([k])=>g3.cnt[k]<GOAL3).map(([k,f])=>`${f.n} (${GOAL3-g3.cnt[k]})`).join(', ')}.`}</p>
    <p class="muted" style="font-size:.85rem">Regarde ton classeur : à gauche ce qu'on <b>a</b> et ce qu'on <b>doit</b> (le bilan), à droite ce qu'on a <b>dépensé</b> et <b>gagné</b> dans l'année (le compte de résultat).</p>
    <button class="btn primary" id="m3-again">${ic('reset')} Rejouer</button></div>`;
  B.appendChild(d); $('#m3-again').onclick=()=>{ newGame3(); renderTrio(); };
}
async function trySwap3(a,b){
  if(g3.busy||g3.over) return;
  g3.busy=true; g3.sel=null; clearHint3();
  swap3(a,b); draw3(); await wait(240);
  if(!find3().length){
    swap3(a,b); draw3();
    [a,b].forEach(([r,c])=>{ const el=tileEl(g3.b[r][c].id); if(el){ el.classList.add('shake'); setTimeout(()=>el.classList.remove('shake'),320);} });
    fx3('m3-toast','Pas de trio de la même famille ici… 🤔'); await wait(260); g3.busy=false; armHint3(); return;
  }
  g3.moves--; hud3(); await resolve3(); hud3();
  if(Object.keys(FAM3).every(k=>g3.cnt[k]>=GOAL3)) { g3.busy=false; return over3(true); }
  if(g3.moves<=0) { g3.busy=false; return over3(false); }
  if(!hasMove3()){ fx3('m3-toast','Plus aucun coup possible : on mélange ! 🔀'); await wait(500); shuffle3(); draw3(); }
  g3.busy=false; armHint3();
}
function renderTrio(){
  if(!g3) newGame3();
  $('#app').innerHTML = `
  <h1>${ic('grid')} Trio compta</h1>
  <p class="lead">Aligne <b>trois éléments de la même famille</b> en échangeant deux cases voisines. Les familles : <b style="color:${FAM3.A.col}">Actif</b>, <b style="color:${FAM3.P.col}">Passif</b>, <b style="color:${FAM3.C.col}">Charges</b>, <b style="color:${FAM3.R.col}">Produits</b>. Les cases n'ont pas de couleur : c'est à toi de savoir. Objectif : ${GOAL3} éléments de chaque famille en ${MOVES3} coups.</p>
  <div class="m3-wrap">
    <div>
      <div class="m3-hud" id="m3hud"></div>
      <div class="m3-last" id="m3last"><span class="muted">Ton dernier trio s'affichera ici, pour que tu aies le temps de le relire.</span></div>
      <div class="m3-board" id="m3b"></div>
      <div class="m3-tools">
        <button class="btn" id="m3loupe" title="Révèle la famille d'une case">🔍 Loupe</button>
        <label class="switch"><input type="checkbox" id="m3easy" ${g3.easy?'checked':''}> Mode facile (couleurs visibles)</label>
        <label class="switch"><input type="checkbox" id="m3fast" ${g3.fast?'checked':''}> Animations rapides</label>
        <span style="flex:1"></span>
        <button class="btn" id="m3new">${ic('reset')} Nouvelle partie</button>
      </div>
    </div>
    <div>
      <div class="card"><h2>📒 Ton classeur</h2>
        <p class="muted" style="font-size:.85rem;margin-top:0">Chaque trio réussi range ses éléments ici. Les « ??? » sont ceux que tu n'as pas encore rangés.</p>
        <div class="classeur" id="classeur"></div></div>
      <div class="card side-note"><h2>${ic('bulb')} Comment jouer</h2>
        <ul style="font-size:.9rem"><li>Fais glisser une case vers sa voisine, ou touche deux cases voisines l'une après l'autre.</li>
        <li>L'échange n'est gardé que s'il forme une ligne ou une colonne de 3 (ou plus) de la même famille.</li>
        <li>Attention aux pièges : « Loyer payé » et « Loyer reçu », « Salaires » et « Salaires dus » ne sont pas de la même famille.</li>
        <li>La <b>loupe</b> révèle la famille d'une case (3 fois par partie). Sans idée pendant 8 secondes ? Un coup possible se met à bouger.</li></ul></div>
    </div>
  </div>`;
  draw3(); hud3(); if(g3.over) over3(g3.over==='win');
  const B=$('#m3b'); let start=null;
  B.onpointerdown = e => { const el=e.target.closest('.m3t'); if(!el||g3.busy||g3.over) return; start={r:+el.dataset.r,c:+el.dataset.c,x:e.clientX,y:e.clientY,moved:false}; B.setPointerCapture(e.pointerId); };
  B.onpointermove = e => { if(!start||start.moved) return; const dx=e.clientX-start.x, dy=e.clientY-start.y, lim=B.clientWidth/N3*.35;
    if(Math.max(Math.abs(dx),Math.abs(dy))<lim) return; start.moved=true;
    const [dr,dc]=Math.abs(dx)>Math.abs(dy)?[0,Math.sign(dx)]:[Math.sign(dy),0]; const r2=start.r+dr, c2=start.c+dc;
    if(r2>=0&&r2<N3&&c2>=0&&c2<N3) trySwap3([start.r,start.c],[r2,c2]); };
  B.onpointerup = () => { if(!start) return; const s=start; start=null; if(s.moved||g3.busy||g3.over) return;
    if(g3.loupeOn){ g3.b[s.r][s.c].peek=true; g3.loupe--; g3.loupeOn=false; draw3(); hud3(); return; }
    if(g3.sel && Math.abs(g3.sel[0]-s.r)+Math.abs(g3.sel[1]-s.c)===1){ trySwap3(g3.sel,[s.r,s.c]); return; }
    g3.sel = (g3.sel && g3.sel[0]===s.r && g3.sel[1]===s.c) ? null : [s.r,s.c]; draw3(); };
  $('#m3loupe').onclick=()=>{ if(!g3.loupe) return; g3.loupeOn=!g3.loupeOn; hud3(); };
  $('#m3easy').onchange=e=>{ g3.easy=e.target.checked; draw3(); };
  $('#m3fast').onchange=e=>{ g3.fast=e.target.checked; };
  $('#m3new').onclick=()=>{ newGame3(); renderTrio(); };
  armHint3();
}

