/* =========================================================
   9. PHOTO OU FILM ? (bilan ou compte de résultat)
   Contenu : contenus/<langue>/photofilm/*.md — format : docs/format-contenus/photofilm.md
   Un contenu = plusieurs univers (« ## »), chacun avec ses moments (« ### »).
   Étapes (?etape=n) : numérotation continue des moments, univers après univers.
   ========================================================= */
(function(){
const PF_COL = {cash:'#2f9e6a', stock:'#e8a33d', matos:'#5b7cfa', creance:'#16a3b8', apport:'#8b5cf6', dette:'#e0607e', res:'#f97316'};
const PF_ACT = ['cash','stock','matos','creance'], PF_PAS = ['apport','dette','res'];
/* nom du poste dans le contenu → clé interne */
const POSTES = {tresorerie:'cash', stock:'stock', materiel:'matos', creance:'creance', apport:'apport', dette:'dette', resultat:'res'};
const lblDefaut = () => ({cash:t("Argent"), stock:t("Stock"), matos:t("Matériel"), creance:t("À recevoir"), apport:t("Ton apport"), dette:t("Dettes"), res:t("Résultat du mois")});
/** montant à deux décimales avec devise : 60,00 € */

let UNIS = [], D = {intro:''};
let stP = {u:null, i:0, ans:[], show:false};

/** Lecture du contenu : « ## » = un univers, « ### » = un moment, « ### @fin » = texte de fin de l'univers. */
function load(pack){
  const doc = pack.doc;
  UNIS = doc.items.map((it,k)=>{ const f = it.champs, nom = it.titre;
    const cols = AL.list(f.degrade).filter(c=>/^#[0-9a-f]{3,8}$/i.test(c));
    const lbl = lblDefaut();
    (it.tableaux[0]||[]).slice(1).forEach(([p,l])=>{ const key=POSTES[(p||'').toLowerCase()];
      if(!key) throw new Error(t("Univers « {u} » : poste inconnu « {p} » dans le tableau (tresorerie, stock, materiel, creance, apport, dette, resultat).",{u:nom,p}));
      if(l) lbl[key]=l; });
    const finB = it.sous.find(s=>s.titre.toLowerCase()==='@fin');
    const ev = it.sous.filter(s=>!s.titre.startsWith('@')).map((s,j)=>{ const c = s.champs, d = {};
      Object.entries(c).forEach(([k,v])=>{ const key=POSTES[k]; if(key && key!=='res'){ const x=AL.n(v); if(x) d[key]=x; } });
      if(c.resultat) throw new Error(t("Univers « {u} », moment {n} : le résultat se calcule à partir des lignes du film, ne l'indique pas.",{u:nom,n:j+1}));
      const film = s.liste.map(l=>{ const m=l.match(/^(.*\S)\s+:\s*([+\-−–]?\s*[\d\s.,]+)\s*\S{0,3}$/);
        if(!m) throw new Error(t("Univers « {u} », moment {n} : la ligne de film « {l} » doit avoir la forme « - Libellé : +75 ».",{u:nom,n:j+1,l}));
        return {l:m[1], v:AL.n(m[2])}; });
      const ok = (c.reponse || (film.length?'film':'photo')).toLowerCase();
      if(ok!=='photo' && ok!=='film') throw new Error(t("Univers « {u} », moment {n} : la réponse doit être photo ou film.",{u:nom,n:j+1}));
      if(ok==='film' && !film.length) throw new Error(t("Univers « {u} », moment {n} : la réponse est film, mais aucune ligne de film n'est indiquée.",{u:nom,n:j+1}));
      if(ok==='photo' && film.length) throw new Error(t("Univers « {u} », moment {n} : la réponse est photo, mais des lignes de film sont indiquées.",{u:nom,n:j+1}));
      if(!Object.keys(d).length) throw new Error(t("Univers « {u} », moment {n} : indique au moins un poste du bilan qui change (par exemple « tresorerie: +60 »).",{u:nom,n:j+1}));
      const act = PF_ACT.reduce((a,x)=>a+(d[x]||0),0), pas = (d.apport||0)+(d.dette||0)+film.reduce((a,x)=>a+x.v,0);
      if(Math.abs(act-pas)>0.005) throw new Error(t("Univers « {u} », moment {n} : la photo ne s'équilibre pas (variation de ce qu'on a : {a} ; de ce qu'on doit et du résultat : {b}).",{u:nom,n:j+1,a:act,b:pas}));
      return {e:c.emoji||'•', t:s.titre, d, film:film.length?film:null, ok, x:s.texte};
    });
    if(!ev.length) throw new Error(t("Univers « {u} » : ajoute au moins un moment (section « ### »).",{u:nom}));
    return {titre:nom, sous:f.sous_titre||'', emo:f.emoji||'📸',
      grad: cols.length>=2 ? `linear-gradient(135deg,${cols[0]},${cols[1]})` : cols.length ? cols[0] : 'linear-gradient(135deg,#475569,#1e293b)',
      lbl, ev, fin: finB ? finB.texte : ''};
  });
  if(!UNIS.length) throw new Error(t("Aucun univers : ajoute au moins une section « ## »."));
  D = {intro: doc.intro.texte};
  stP = {u:null, i:0, ans:[], show:false};
  return {UNIS, D};
}
/* numérotation continue des étapes : univers 1 = moments 1…n1, univers 2 = n1+1…, etc. */
const debut = u => UNIS.slice(0,u).reduce((a,U)=>a+U.ev.length,0);
function fromEtape(n){ let k=n-1; for(let u=0;u<UNIS.length;u++){ if(k<UNIS[u].ev.length) return {u, i:k}; k-=UNIS[u].ev.length; } return null; }

function pfState(U, n){
  const s={cash:0,stock:0,matos:0,creance:0,apport:0,dette:0,res:0}, film=[];
  U.ev.slice(0,n).forEach(e=>{ Object.entries(e.d).forEach(([k,v])=>s[k]+=v); (e.film||[]).forEach(f=>{ s.res+=f.v; film.push(f); }); });
  return {s, film};
}
function renderPF(){
  if(stP.u==null){
    AL.setEtape(null);
    $('#app').innerHTML = `<h1>${ic('camera')} ${esc(AL.pack.meta.titre||t("Photo ou film ?"))}</h1>
      <p class="lead">${D.intro?AL.md.inline(D.intro.replace(/\s*\n\s*/g,' ')):t("Le <b>bilan</b>, c'est une <b>photo</b> : ce que tu as et ce que tu dois, à un instant précis. Le <b>compte de résultat</b>, c'est un <b>film</b> : tout ce qui t'a enrichi ou appauvri pendant la période. Choisis ton univers, et regarde ce qui bouge.")}</p>
      <div class="pf-unis">${UNIS.map((U,k)=>`<button class="pf-uni" data-u="${k}" style="background:${U.grad}"><span class="big">${esc(U.emo)}</span><h2>${esc(U.titre)}</h2><p>${esc(U.sous)}</p><span class="go">${t("{n} moments · c'est parti",{n:U.ev.length})} ${ic('right')}</span></button>`).join('')}</div>`;
    document.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{ stP={u:+b.dataset.u,i:0,ans:[],show:false}; renderPF(); scrollTo(0,0); });
    return;
  }
  const U=UNIS[stP.u], n=U.ev.length, fini=stP.i>=n;
  AL.setEtape(fini ? null : debut(stP.u)+stP.i+1);
  const upto = fini ? n : stP.i + (stP.show?1:0);
  const {s, film} = pfState(U, upto);
  const cur = !fini ? U.ev[stP.i] : null;
  const changed = stP.show && cur ? new Set([...Object.keys(cur.d), ...(cur.film?['res']:[])]) : new Set();
  let max=1; for(let k=0;k<=n;k++){ const st=pfState(U,k).s; max=Math.max(max, PF_ACT.reduce((a,x)=>a+Math.max(0,st[x]),0), st.apport+st.dette+Math.max(0,st.res)); }
  const sc = (matchMedia('(max-width:700px)').matches?240:290)/max;
  const blk = (k,v,label) => v>0 ? `<div class="ph-blk ${changed.has(k)?'flash':''} ${k==='res'&&changed.has('res')?'bridge':''}" style="height:${Math.max(26,v*sc)}px;background:${PF_COL[k]}">${label}<span>${eur2(v)}</span></div>` : '';
  const act = PF_ACT.map(k=>blk(k,s[k],esc(U.lbl[k]))).join('');
  const neg = s.res<0;
  const pas = blk('apport', neg ? s.apport+s.res : s.apport, neg ? t("{poste} ({montant}) moins la perte",{poste:esc(U.lbl.apport), montant:eur2(s.apport)}) : esc(U.lbl.apport)) + blk('dette',s.dette,esc(U.lbl.dette)) + (neg?'':blk('res',s.res,esc(U.lbl.res)));
  const totA = PF_ACT.reduce((a,k)=>a+s[k],0);
  const signe = v => (v>=0?'+':'−')+eur2(Math.abs(v));
  const frames = film.length ? film.map((f,i)=>`<div class="frame" style="${i<film.length-(stP.show&&cur&&cur.film?cur.film.length:0)?'animation:none':''}"><span>🎞️</span><span>${esc(f.l)}</span><span class="v ${f.v>=0?'p':'n'}">${signe(f.v)}</span></div>`).join('') : `<div class="frame empty">${t("Rien ne s'est encore passé dans le film")}</div>`;
  let top;
  if(fini){
    const bons = stP.ans.filter((a,i)=>a===U.ev[i].ok).length;
    if(!stP.rapporte){ stP.rapporte=true; AL.result({score:bons, max:n, done:true}); }
    top = `<div class="pf-event"><h2>${t("🎬 Fin du mois")}</h2>${U.fin?AL.md.html(U.fin):''}
      <p>${t("<b>{a} / {n}</b> bonnes réponses.",{a:bons,n})}</p>
      <p class="muted" style="font-size:.9rem">${t("À retenir : la <b>photo</b> (bilan) montre ce que tu as et ce que tu dois à un instant. Le <b>film</b> (compte de résultat) raconte comment tu t'es enrichi ou appauvri. Leur seul point commun : le <b>résultat</b>, qui est le total du film et une ligne de la photo.")}</p>
      <div class="actions"><button class="btn primary" id="pf-other">${ic('left')} ${t("Un autre univers")}</button><button class="btn" id="pf-again">${ic('reset')} ${t("Recommencer")}</button></div></div>`;
  } else {
    const a=stP.ans[stP.i], ok=a===cur.ok;
    const rep = cur.ok==='film' ? t("🎬 photo et film") : t("📸 photo seulement");
    top = `<div class="pf-event"><div class="pf-prog">${U.ev.map((_,i)=>`<i class="${i<=stP.i?'on':''}"></i>`).join('')}</div>
      <div class="ev"><span class="em">${esc(cur.e)}</span><span>${AL.md.inline(cur.t)}</span></div>
      <div class="pf-dock">${!stP.show ? `<p class="muted pf-q" style="margin:.7rem 0 0">${t("Est-ce que ça t'enrichit ou t'appauvrit ce mois-ci ?")}</p>
        <div class="pf-choices"><button class="pf-btn" data-a="photo"><span class="em">📸</span><b>${t("Photo seulement")}</b><small>${t("ça change juste la forme de ce que j'ai ou je dois")}</small></button>
        <button class="pf-btn" data-a="film"><span class="em">🎬</span><b>${t("Aussi dans le film")}</b><small>${t("je gagne ou je perds quelque chose ce mois-ci")}</small></button></div>`
      : `<div class="fb ${ok?'ok':'ko'}"><h3>${ic(ok?'check':'x')} ${ok?t("Exact : {r}",{r:rep}):t("Pas tout à fait : {r}",{r:rep})}</h3><p>${AL.md.inline(cur.x).replace(/\n/g,'<br>')}</p></div>
        <div class="actions"><button class="btn primary" id="pf-next">${stP.i===n-1?t("Voir la fin du mois"):t("Moment suivant")} ${ic('right')}</button></div>`}</div></div>`;
  }
  const cap = (fini ? t("📸 La photo (le bilan) · fin du mois") : t("📸 La photo (le bilan) · en ce moment")) + (neg ? ' · '+t("perte de {m}",{m:eur2(-s.res)}) : '');
  $('#app').innerHTML = `
    <div class="pf-hero" style="background:${U.grad}"><span class="big">${esc(U.emo)}</span><div><h1>${esc(U.titre)}</h1><small>${t("Photo ou film ? · {sous}",{sous:esc(U.sous)})}</small></div><span style="flex:1"></span><button class="btn" id="pf-back" style="background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.4)">${ic('left')} ${t("Univers")}</button></div>
    ${top}
    <div class="pf-stage">
      <div class="polaroid"><div class="ph-cols">
        <div class="ph-col"><h4>${t("Ce que tu as")}</h4><div class="ph-stack">${act||''}</div><div class="ph-total">${eur2(totA)}</div></div>
        <div class="ph-col"><h4>${t("D'où ça vient")}</h4><div class="ph-stack">${pas||''}</div><div class="ph-total">${eur2(s.apport+s.dette+s.res)}</div></div></div>
        <div class="cap">${cap}</div></div>
      <div class="film"><h3>${t("🎬 Le film du mois (le compte de résultat)")}</h3><div class="frames">${frames}</div>
        <div class="film-total ${changed.has('res')?'bridge':''}"><span>${t("Résultat du mois")}</span><span>${signe(s.res)}</span></div>
        <p style="font-size:.75rem;opacity:.7;margin:.5rem 0 0">${t("Le résultat est la seule ligne qu'on retrouve dans le film <b>et</b> dans la photo.")}</p></div>
    </div><div class="pf-spacer"></div>`;
  // sur téléphone, la barre de choix est fixée en bas de l'écran : on réserve sa place, et le film montre ses dernières images
  const dk=document.querySelector('.pf-dock'), sp=document.querySelector('.pf-spacer');
  if(dk && sp && getComputedStyle(dk).position==='fixed') sp.style.height=(dk.offsetHeight+12)+'px';
  const fr=document.querySelector('.frames'); if(fr) fr.scrollTop=fr.scrollHeight;
  document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ stP.ans[stP.i]=b.dataset.a; stP.show=true; renderPF(); });
  if($('#pf-next')) $('#pf-next').onclick=()=>{ stP.i++; stP.show=false; renderPF(); };
  if($('#pf-again')) $('#pf-again').onclick=()=>{ stP={u:stP.u,i:0,ans:[],show:false}; renderPF(); };
  if($('#pf-other')) $('#pf-other').onclick=()=>{ stP={u:null}; renderPF(); };
  $('#pf-back').onclick=()=>{ stP={u:null}; renderPF(); };
}

AL.game('photofilm', {
  icon:'camera', section:'fun', ordre:13,
  titre:"Photo ou film ?",
  carte:"Le bilan, c'est une photo. Le compte de résultat, c'est un film. Vérifie-le en suivant un mois de ta vie, moment après moment.",
  duree:"≈ 5 min · bilan et compte de résultat",
  load,
  render(ctx){
    if(ctx.etape){ const p=fromEtape(ctx.etape); if(p && (stP.u!==p.u || stP.i!==p.i)){ stP={u:p.u, i:p.i, ans:stP.u===p.u?stP.ans:[], show:false}; } }
    renderPF();
  }
});
})();
