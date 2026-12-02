/* =========================================================
   7. TRIO COMPTA (jeu de type « trois à la suite »)
   Contenu : contenus/<langue>/trio/*.md — format : docs/format-contenus/trio.md
   ========================================================= */
(function(){
/* Données lues dans le contenu : familles (nom, document, couleur) et éléments (emoji, libellé, famille) */
let FAM3 = [], T3 = [], N3 = 7, MOVES3 = 25, GOAL3 = 9, D = {astuce:'', bilan:''};
/* Préférences gardées d'une partie à l'autre */
const pref = {easy:false, fast:false};
let g3 = null, uid3 = 0;
const rnd3 = () => ({it:Math.floor(Math.random()*T3.length), id:++uid3});
const fam3 = tu => tu ? T3[tu.it].f : null;

/** Lecture du contenu : une section « ## » par famille, une ligne « - emoji libellé » par élément. */
function load(pack){
  const doc = pack.doc, m = doc.meta;
  FAM3 = []; T3 = [];
  doc.items.forEach((it,k)=>{ const f = it.champs;
    if(!/^#[0-9a-f]{3,8}$/i.test(f.couleur||'')) throw new Error(t("Famille {n} (« {x} ») : la couleur doit être un code comme #2f6fe0.",{n:k+1,x:it.titre}));
    if(!f.document) throw new Error(t("Famille {n} (« {x} ») : indique le document (ligne « document: Bilan » ou « document: Compte de résultat »).",{n:k+1,x:it.titre}));
    FAM3.push({n:it.titre, doc:f.document, ico:f.icone_document||'', col:f.couleur});
    if(!it.liste.length) throw new Error(t("Famille {n} (« {x} ») : ajoute ses éléments, un par ligne « - emoji libellé ».",{n:k+1,x:it.titre}));
    it.liste.forEach(l=>{ const s=l.trim(), i=s.indexOf(' ');
      if(i<1) throw new Error(t("Famille « {x} » : l'élément « {e} » doit commencer par un emoji suivi d'un espace.",{x:it.titre,e:s}));
      T3.push({e:s.slice(0,i), l:s.slice(i+1).trim(), f:k}); });
  });
  if(FAM3.length<3) throw new Error(t("Il faut au moins trois familles (une section « ## » par famille)."));
  if(FAM3.length>6) throw new Error(t("Six familles au plus : la grille deviendrait injouable."));
  N3 = m.taille ? Math.round(AL.n(m.taille)) : 7;
  MOVES3 = m.coups ? Math.round(AL.n(m.coups)) : 25;
  GOAL3 = m.objectif ? Math.round(AL.n(m.objectif)) : 9;
  if(N3<5 || N3>9) throw new Error(t("La taille de la grille doit être comprise entre 5 et 9."));
  if(MOVES3<1 || GOAL3<1) throw new Error(t("Le nombre de coups et l'objectif doivent être positifs."));
  D = {astuce: doc.special.astuce ? doc.special.astuce.texte : '', bilan: doc.special.bilan ? doc.special.bilan.texte : ''};
  if(g3) clearTimeout(g3.hintT);
  g3 = null;
  return {FAM3, T3, N3, MOVES3, GOAL3, D};
}

function find3(){
  const runs=[], B=g3.b;
  for(let r=0;r<N3;r++){ let c=0; while(c<N3){ let k=c+1; while(k<N3 && fam3(B[r][k])===fam3(B[r][c])) k++; if(k-c>=3 && B[r][c]) runs.push({f:fam3(B[r][c]),cells:Array.from({length:k-c},(_,i)=>[r,c+i])}); c=k; } }
  for(let c=0;c<N3;c++){ let r=0; while(r<N3){ let k=r+1; while(k<N3 && fam3(B[k][c])===fam3(B[r][c])) k++; if(k-r>=3 && B[r][c]) runs.push({f:fam3(B[r][c]),cells:Array.from({length:k-r},(_,i)=>[r+i,c])}); r=k; } }
  return runs;
}
const swap3 = (a,b) => { const tmp=g3.b[a[0]][a[1]]; g3.b[a[0]][a[1]]=g3.b[b[0]][b[1]]; g3.b[b[0]][b[1]]=tmp; };
function hasMove3(){
  for(let r=0;r<N3;r++) for(let c=0;c<N3;c++) for(const [dr,dc] of [[0,1],[1,0]]){
    const r2=r+dr, c2=c+dc; if(r2>=N3||c2>=N3) continue;
    swap3([r,c],[r2,c2]); const ok=find3().length>0; swap3([r,c],[r2,c2]); if(ok) return [[r,c],[r2,c2]];
  }
  return null;
}
function fill3(){
  for(let r=0;r<N3;r++){ g3.b[r]=[]; for(let c=0;c<N3;c++){ let tu;
    do { tu=rnd3(); } while((c>=2&&fam3(g3.b[r][c-1])===fam3(tu)&&fam3(g3.b[r][c-2])===fam3(tu))||(r>=2&&fam3(g3.b[r-1][c])===fam3(tu)&&fam3(g3.b[r-2][c])===fam3(tu)));
    g3.b[r][c]=tu; } }
  if(!hasMove3()) fill3();
}
function newGame3(){
  if(g3) clearTimeout(g3.hintT);
  g3 = {b:[], moves:MOVES3, score:0, cnt:FAM3.map(()=>0), seen:{}, sel:null, busy:false, loupe:3, loupeOn:false, over:null, hintT:null};
  fill3();
}
const tileEl = id => document.querySelector(`#m3b .m3t[data-id="${id}"]`);
function draw3(){
  const B=$('#m3b'); if(!B) return;
  const seen=new Set();
  for(let r=0;r<N3;r++) for(let c=0;c<N3;c++){
    const tu=g3.b[r][c]; if(!tu) continue; seen.add(String(tu.id));
    let el=tileEl(tu.id);
    const it=T3[tu.it];
    if(!el){ el=document.createElement('div'); el.className='m3t'; el.dataset.id=tu.id;
      el.innerHTML=`<div class="in"><span class="em">${esc(it.e)}</span><span class="lb">${esc(it.l)}</span><span class="ft">${esc(FAM3[it.f].n)}</span></div>`;
      el.style.setProperty('--fc',FAM3[it.f].col);
      if(N3!==7){ el.style.width=el.style.height=(100/N3)+'%'; }
      el.style.left=(c*100/N3)+'%'; el.style.top=((tu.from!=null?tu.from:r)*100/N3)+'%';
      B.appendChild(el); el.getBoundingClientRect(); delete tu.from; }
    el.style.left=(c*100/N3)+'%'; el.style.top=(r*100/N3)+'%';
    el.dataset.r=r; el.dataset.c=c;
    el.classList.toggle('sel', !!(g3.sel && g3.sel[0]===r && g3.sel[1]===c));
    el.classList.toggle('peek', !!tu.peek);
  }
  B.querySelectorAll('.m3t').forEach(el=>{ if(!seen.has(el.dataset.id) && !el.classList.contains('pop')) el.remove(); });
  B.classList.toggle('m3-easy', pref.easy);
}
function hud3(bump){
  const H=$('#m3hud'); if(!H) return;
  H.innerHTML = `<div class="m3-stat">${t("<b>{n}</b>coups",{n:g3.moves})}</div><div class="m3-stat">${t("<b>{n}</b>points",{n:g3.score})}</div>
    ${FAM3.map((f,k)=>`<div class="m3-goal ${g3.cnt[k]>=GOAL3?'done':''} ${bump&&bump.includes(k)?'bump':''}" style="background:${f.col}">${esc(f.n)} ${Math.min(g3.cnt[k],GOAL3)}/${GOAL3}</div>`).join('')}`;
  const L=$('#m3loupe'); if(L){ L.innerHTML=t("🔍 Loupe ({n})",{n:g3.loupe}); L.disabled=!g3.loupe; L.classList.toggle('on',g3.loupeOn); }
  const C=$('#classeur'); if(C) C.innerHTML = classeur3();
}
/** Classeur : les familles regroupées par document (bilan, compte de résultat…), dans l'ordre du contenu. */
function classeur3(){
  const fam = k => `<div class="fam" style="color:${FAM3[k].col}">${esc(FAM3[k].n)}</div><ul>${T3.map((it,i)=>[it,i]).filter(([it])=>it.f===k).map(([it,i])=>g3.seen[i]?`<li>${esc(it.e)} ${esc(it.l)} <span class="muted">×${g3.seen[i]}</span></li>`:`<li class="unk">${esc(it.e)} ???</li>`).join('')}</ul>`;
  const docs = [...new Set(FAM3.map(f=>f.doc))];
  return docs.map(d=>{ const ks=FAM3.map((f,k)=>k).filter(k=>FAM3[k].doc===d), ico=FAM3[ks[0]].ico;
    return `<div class="doc"><h3>${ico?esc(ico)+' ':''}${esc(d)}</h3>${ks.map(fam).join('')}</div>`; }).join('');
}
function fx3(cls, html, pos, col, dur=1400){
  const B=$('#m3b'); if(!B) return; const d=document.createElement('div'); d.className=cls; d.innerHTML=html;
  if(pos){ d.style.left=((pos[1]+.5)*100/N3)+'%'; d.style.top=((pos[0]+.5)*100/N3)+'%'; }
  if(col) d.style.background=col;
  B.appendChild(d); setTimeout(()=>d.remove(), dur);
}
function clearHint3(){ clearTimeout(g3.hintT); document.querySelectorAll('#m3b .hint').forEach(e=>e.classList.remove('hint')); }
function armHint3(){ clearHint3(); const g=g3; g3.hintT=setTimeout(()=>{ if(!(AL.current && AL.current.id==='trio')||g!==g3||g3.busy||g3.over) return; const m=hasMove3(); if(m) m.forEach(([r,c])=>tileEl(g3.b[r][c].id)?.classList.add('hint')); }, 8000); }
async function resolve3(){
  let combo=0; const g=g3;   // si une nouvelle partie commence pendant l'animation, on s'arrête
  while(true){
    const runs=find3(); if(!runs.length) break; combo++;
    const cells=new Map(); runs.forEach(run=>run.cells.forEach(([r,c])=>cells.set(r+','+c,run.f)));
    // révéler chaque trio, case après case, pour avoir le temps de mémoriser l'association
    const slow=!pref.fast, step=slow?(combo>1?170:300):60, hold=slow?(combo>1?650:1100):150;
    for(const run of runs){
      const F=FAM3[run.f], items=run.cells.map(([r,c])=>g3.b[r][c]).filter(Boolean);
      for(const tu of items){ const el=tileEl(tu.id); if(el) el.classList.add('match'); await wait(step); if(g!==g3) return; }
      const L=$('#m3last'); if(L){ L.style.borderColor=F.col; L.innerHTML=`<span class="fam" style="background:${F.col}">${esc(F.n)}</span> ${items.map(tu=>`<span class="it">${esc(T3[tu.it].e)} ${esc(T3[tu.it].l)}</span>`).join('<span class="plus">+</span>')} <span class="doc">→ ${esc(F.doc)}</span>`; L.classList.remove('flash'); void L.offsetWidth; L.classList.add('flash'); }
      const mid=run.cells[Math.floor(run.cells.length/2)]; fx3('m3-float', `${esc(F.n)} → ${esc(F.doc)}`, mid, F.col, slow?1700:1100);
      await wait(hold); if(g!==g3) return;
    }
    const longest=Math.max(...runs.map(r=>r.cells.length));
    const big = combo>=4?t("EXPERT-COMPTABLE !!!"):combo===3?t("Bilan-tastique !"):combo===2?t("Partie double !"):longest>=5?t("Quinté comptable !"):longest===4?t("Carré d'as !"):runs.length>1?t("Doublé !"):null;
    if(big) fx3('m3-big', big); else if(Math.random()<.6) fx3('m3-big small', pick([t("Bien vu !"),t("Nickel !"),t("Propre !"),t("Ça balance !")]));
    const bump=[];
    cells.forEach((f,key)=>{ const [r,c]=key.split(',').map(Number); const tu=g3.b[r][c]; if(!tu) return;
      g3.cnt[f]++; bump.push(f); g3.seen[tu.it]=(g3.seen[tu.it]||0)+1; g3.score+=10*combo;
      const el=tileEl(tu.id); if(el) el.classList.add('pop'); g3.b[r][c]=null; });
    hud3(bump); await wait(390); if(g!==g3) return;
    document.querySelectorAll('#m3b .m3t.pop').forEach(e=>e.remove());
    for(let c=0;c<N3;c++){
      const col=[]; for(let r=N3-1;r>=0;r--) if(g3.b[r][c]) col.push(g3.b[r][c]);
      let r=N3-1; for(const tu of col){ g3.b[r][c]=tu; r--; }
      let k=0; for(;r>=0;r--){ const tu=rnd3(); k++; tu.from=-k; g3.b[r][c]=tu; }
    }
    draw3(); await wait(380); if(g!==g3) return;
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
  const manque = FAM3.map((f,k)=>[f,k]).filter(([f,k])=>g3.cnt[k]<GOAL3).map(([f,k])=>`${esc(f.n)} (${GOAL3-g3.cnt[k]})`).join(', ');
  const B=$('#m3b'); const d=document.createElement('div'); d.className='m3-over';
  d.innerHTML = `<div class="box"><div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
    <h2>${win?t("Niveau réussi !"):t("Plus de coups…")}</h2>
    <p>${win?(FAM3.length===4?t("Les quatre familles sont complètes, avec <b>{n}</b> coups d'avance.",{n:g3.moves}):t("Toutes les familles sont complètes, avec <b>{n}</b> coups d'avance.",{n:g3.moves})):t("Il te manquait : {liste}.",{liste:manque})}</p>
    ${D.bilan?`<div class="muted" style="font-size:.85rem">${AL.md.html(D.bilan)}</div>`:''}
    <button class="btn primary" id="m3-again">${ic('reset')} ${t("Rejouer")}</button></div>`;
  B.appendChild(d); $('#m3-again').onclick=()=>{ newGame3(); renderTrio(); };
}
async function trySwap3(a,b){
  if(g3.busy||g3.over) return;
  const g=g3; g3.busy=true; g3.sel=null; clearHint3();
  swap3(a,b); draw3(); await wait(240);
  if(g!==g3) return;
  if(!find3().length){
    swap3(a,b); draw3();
    [a,b].forEach(([r,c])=>{ const el=tileEl(g3.b[r][c].id); if(el){ el.classList.add('shake'); setTimeout(()=>el.classList.remove('shake'),320);} });
    fx3('m3-toast',t("Pas de trio de la même famille ici… 🤔")); await wait(260); g3.busy=false; armHint3(); return;
  }
  g3.moves--; hud3(); await resolve3(); if(g!==g3) return; hud3();
  const fin = win => { const max=GOAL3*FAM3.length; AL.result({score:FAM3.reduce((s,f,k)=>s+Math.min(g3.cnt[k],GOAL3),0), max, done:true}); g3.busy=false; over3(win); };
  if(FAM3.every((f,k)=>g3.cnt[k]>=GOAL3)) return fin(true);
  if(g3.moves<=0) return fin(false);
  if(!hasMove3()){ fx3('m3-toast',t("Plus aucun coup possible : on mélange ! 🔀")); await wait(500); shuffle3(); draw3(); }
  g3.busy=false; armHint3();
}
function renderTrio(){
  if(!g3) newGame3();
  const familles = FAM3.map(f=>`<b style="color:${f.col}">${esc(f.n)}</b>`).join(', ');
  $('#app').innerHTML = `
  <h1>${ic('grid')} ${esc(AL.pack.meta.titre||t("Trio compta"))}</h1>
  <p class="lead">${t("Aligne <b>trois éléments de la même famille</b> en échangeant deux cases voisines. Les familles : {familles}. Les cases n'ont pas de couleur : c'est à toi de savoir. Objectif : {but} éléments de chaque famille en {coups} coups.",{familles, but:GOAL3, coups:MOVES3})}</p>
  <div class="m3-wrap">
    <div>
      <div class="m3-hud" id="m3hud"></div>
      <div class="m3-last" id="m3last"><span class="muted">${t("Ton dernier trio s'affichera ici, pour que tu aies le temps de le relire.")}</span></div>
      <div class="m3-board" id="m3b"></div>
      <div class="m3-tools">
        <button class="btn" id="m3loupe" title="${esc(t("Révèle la famille d'une case"))}">${t("🔍 Loupe")}</button>
        <label class="switch"><input type="checkbox" id="m3easy" ${pref.easy?'checked':''}> ${t("Mode facile (couleurs visibles)")}</label>
        <label class="switch"><input type="checkbox" id="m3fast" ${pref.fast?'checked':''}> ${t("Animations rapides")}</label>
        <span style="flex:1"></span>
        <button class="btn" id="m3new">${ic('reset')} ${t("Nouvelle partie")}</button>
      </div>
    </div>
    <div>
      <div class="card"><h2>${t("📒 Ton classeur")}</h2>
        <p class="muted" style="font-size:.85rem;margin-top:0">${t("Chaque trio réussi range ses éléments ici. Les « ??? » sont ceux que tu n'as pas encore rangés.")}</p>
        <div class="classeur" id="classeur"></div></div>
      <div class="card side-note"><h2>${ic('bulb')} ${t("Comment jouer")}</h2>
        <ul style="font-size:.9rem"><li>${t("Fais glisser une case vers sa voisine, ou touche deux cases voisines l'une après l'autre.")}</li>
        <li>${t("L'échange n'est gardé que s'il forme une ligne ou une colonne de 3 (ou plus) de la même famille.")}</li>
        ${D.astuce?`<li>${AL.md.inline(D.astuce.replace(/\s*\n\s*/g,' '))}</li>`:''}
        <li>${t("La <b>loupe</b> révèle la famille d'une case (3 fois par partie). Sans idée pendant 8 secondes ? Un coup possible se met à bouger.")}</li></ul></div>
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
  $('#m3easy').onchange=e=>{ pref.easy=e.target.checked; draw3(); };
  $('#m3fast').onchange=e=>{ pref.fast=e.target.checked; };
  $('#m3new').onclick=()=>{ newGame3(); renderTrio(); };
  armHint3();
}

AL.game('trio', {
  icon:'grid', section:'fun', ordre:21,
  titre:"Trio compta",
  carte:"Aligne trois éléments de la même famille : actif, passif, charges ou produits. Sans couleurs pour t'aider !",
  duree:"≈ 5 min · jeu",
  load,
  render(){ renderTrio(); }
});
})();
