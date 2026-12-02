/* =========================================================
   8. WEBTOON : OÙ EST PASSÉ L'ARGENT ?
   ========================================================= */
/* Petite banque de dessins : personnages composés de pièces (coiffure, tenue, expression) et décors */
function perso(o={}, vb='0 0 120 150'){
  const {skin='#f6d3b3', hair='court', hc='#3b2a20', shirt='#3d6bd9', expr='neutre', acc=[], flip=false} = o;
  const S='stroke="#2a1b14" stroke-width="2.6" stroke-linecap="round" fill="none"';
  let back='', bodyAcc='', front='', face='';
  if(hair==='long') back=`<path d="M27 60 Q24 112 40 124 L80 124 Q96 112 93 60 Q90 22 60 22 Q30 22 27 60Z" fill="${hc}"/>`;
  if(hair==='chignon') back=`<circle cx="60" cy="21" r="13" fill="${hc}"/>`;
  const body=`<path d="M12 152 Q12 110 60 102 Q108 110 108 152Z" fill="${shirt}"/>`;
  if(acc.includes('hoodie')) bodyAcc+=`<path d="M30 110 Q60 132 90 110 Q88 99 60 97 Q32 99 30 110Z" fill="rgba(0,0,0,.18)"/><path d="M52 114v18M68 114v18" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`;
  if(acc.includes('tablier')) bodyAcc+=`<path d="M38 152 V124 Q60 116 82 124 V152Z" fill="#fff"/><path d="M41 124 L47 106 M79 124 L73 106" stroke="#fff" stroke-width="4"/><rect x="52" y="132" width="16" height="8" rx="2" fill="#f0e6da"/>`;
  if(acc.includes('blazer')) bodyAcc+=`<path d="M48 104 L60 128 L72 104 Z" fill="#fff"/><path d="M46 104 L58 140 M74 104 L62 140" stroke="rgba(0,0,0,.25)" stroke-width="3"/>`;
  const neck=`<rect x="51" y="86" width="18" height="22" rx="7" fill="${skin}"/>`;
  const head=`<circle cx="30" cy="62" r="6" fill="${skin}"/><circle cx="90" cy="62" r="6" fill="${skin}"/><ellipse cx="60" cy="60" rx="30" ry="33" fill="${skin}"/>`;
  const H={
    court:`<path d="M30 57 Q27 24 60 23 Q93 24 90 57 Q85 39 72 37 Q60 46 46 37 Q35 41 30 57Z" fill="${hc}"/>`,
    long:`<path d="M30 60 Q30 25 60 24 Q90 25 90 60 Q80 35 60 33 Q41 35 30 60Z" fill="${hc}"/>`,
    chignon:`<path d="M30 55 Q32 27 60 26 Q88 27 90 55 Q78 37 60 36 Q42 37 30 55Z" fill="${hc}"/>`,
    boucles:[[33,46],[42,32],[56,26],[71,28],[83,37],[89,51],[31,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="${hc}"/>`).join(''),
    foulard:`<path d="M28 57 Q28 21 60 21 Q92 21 92 57 Q80 41 60 41 Q40 41 28 57Z" fill="#e4572e"/>${[[42,32],[56,27],[70,30],[82,40],[50,38],[66,37]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/>`).join('')}<path d="M89 44 l15 -7 l-4 13z M89 44 l12 6 l-11 4z" fill="#c9431f"/>`};
  front = H[hair]||'';
  const eyes=(dx=0,dy=0)=>`<ellipse cx="${48+dx}" cy="${62+dy}" rx="3.3" ry="4.3" fill="#222"/><ellipse cx="${72+dx}" cy="${62+dy}" rx="3.3" ry="4.3" fill="#222"/>`;
  const blush=`<circle cx="40" cy="74" r="5" fill="#ff7a7a" opacity=".35"/><circle cx="80" cy="74" r="5" fill="#ff7a7a" opacity=".35"/>`;
  const sweat=`<path d="M92 38 q5 9 0 12 q-5-3 0-12z" fill="#7cc7ff"/>`;
  const F={
    neutre: eyes()+`<path d="M42 51h11M67 51h11" ${S}/><path d="M53 81 q7 3 14 0" ${S}/>`,
    content:`<path d="M43 63 q5-6 10 0 M67 63 q5-6 10 0" ${S}/><path d="M42 49 q5-3 11 0 M67 49 q5-3 11 0" ${S}/><path d="M47 77 Q60 93 73 77 Z" fill="#7a2e2e"/><path d="M53 85 q7 4 14 0" stroke="#ff9a9a" stroke-width="3" fill="none"/>`+blush,
    choc:`<circle cx="48" cy="61" r="6.5" fill="#fff" stroke="#222" stroke-width="1.6"/><circle cx="48" cy="61" r="2.6" fill="#222"/><circle cx="72" cy="61" r="6.5" fill="#fff" stroke="#222" stroke-width="1.6"/><circle cx="72" cy="61" r="2.6" fill="#222"/><path d="M41 46 q6-5 12 0 M67 46 q6-5 12 0" ${S}/><ellipse cx="60" cy="84" rx="6" ry="8" fill="#5a1d1d"/>`+sweat,
    inquiet: eyes()+`<path d="M42 54 L53 49 M78 54 L67 49" ${S}/><path d="M50 85 q5-4 10 0 q5 4 10 0" ${S}/>`+sweat,
    pense: eyes(4,-3)+`<path d="M42 51h11 M67 47 q5-3 11 0" ${S}/><path d="M54 84 q8-3 13 1" ${S}/>`};
  face = F[expr]||F.neutre;
  const glasses = acc.includes('lunettes') ? `<g fill="rgba(255,255,255,.15)" stroke="#1d1d1d" stroke-width="2.2"><circle cx="48" cy="62" r="8.5"/><circle cx="72" cy="62" r="8.5"/></g><path d="M56.5 62h7" stroke="#1d1d1d" stroke-width="2.2"/>` : '';
  return `<svg viewBox="${vb}" class="perso${flip?' flip':''}" xmlns="http://www.w3.org/2000/svg">${back}${body}${bodyAcc}${neck}${head}${face}${front}${glasses}</svg>`;
}
const tete = o => perso(o, '24 16 72 72');
function decor(type){
  const V='viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice"';
  if(type==='boulangerie') return `<svg class="wt-bg" ${V}><rect width="400" height="260" fill="#f7e4c6"/>
    ${Array.from({length:10},(_,i)=>`<rect x="${i*40}" y="0" width="20" height="20" fill="#c0392b"/><rect x="${i*40+20}" y="0" width="20" height="20" fill="#fff"/>`).join('')}
    <rect x="16" y="66" width="368" height="8" fill="#8a5a3b"/><rect x="16" y="130" width="368" height="8" fill="#8a5a3b"/>
    ${Array.from({length:8},(_,i)=>`<g transform="rotate(-10 ${44+i*45} 56)"><rect x="${26+i*45}" y="48" width="38" height="13" rx="6.5" fill="#d99a4e"/><path d="M${32+i*45} 52l5 5M${42+i*45} 52l5 5M${52+i*45} 52l5 5" stroke="#b8742f" stroke-width="2"/></g>`).join('')}
    ${Array.from({length:7},(_,i)=>`<ellipse cx="${46+i*52}" cy="118" rx="19" ry="12" fill="#c98a42"/><path d="M${36+i*52} 114q10-6 20 0" stroke="#a86a2a" stroke-width="2" fill="none"/>`).join('')}
    <rect y="186" width="400" height="74" fill="#9b6a45"/><rect y="178" width="400" height="12" fill="#c48a5c"/></svg>`;
  if(type==='nuit') return `<svg class="wt-bg" ${V}><rect width="400" height="260" fill="#1b2540"/>
    <rect x="240" y="26" width="128" height="96" fill="#2c3d6b" stroke="#0f1628" stroke-width="7"/><path d="M304 26v96M240 74h128" stroke="#0f1628" stroke-width="5"/>
    <circle cx="336" cy="52" r="13" fill="#f8f1c4"/>${[[260,40],[285,58],[352,92],[262,100],[320,104]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')}
    <circle cx="110" cy="110" r="110" fill="#ffcf70" opacity=".13"/><path d="M95 0v40" stroke="#555" stroke-width="2"/><path d="M80 40h30l-6 14h-18z" fill="#ffcf70"/>
    <rect y="186" width="400" height="74" fill="#3a2a22"/><rect y="178" width="400" height="12" fill="#5a4030"/></svg>`;
  if(type==='bureau') return `<svg class="wt-bg" ${V}><rect width="400" height="260" fill="#e8eef7"/>
    <rect x="22" y="22" width="124" height="92" fill="#bfe3ff" stroke="#fff" stroke-width="7"/><path d="M84 22v92" stroke="#fff" stroke-width="5"/><ellipse cx="60" cy="62" rx="18" ry="8" fill="#fff"/>
    <rect x="236" y="40" width="150" height="7" fill="#b9a48a"/>${['#e85d75','#3d6bd9','#f0b64f','#2fb38a','#8b5cf6','#e85d75'].map((c,i)=>`<rect x="${244+i*22}" y="${12+(i%2)*4}" width="16" height="${28-(i%2)*4}" rx="2" fill="${c}"/>`).join('')}
    <path d="M190 120 q-12-30 8-40 q4 22-8 40z M196 120 q16-26 30-20 q-14 16-30 20z" fill="#3e9b5b"/><rect x="186" y="118" width="20" height="18" rx="3" fill="#c96f45"/>
    <rect y="196" width="400" height="64" fill="#c9a77f"/><rect y="190" width="400" height="9" fill="#d9bb94"/></svg>`;
  if(type==='flash') return `<svg class="wt-bg" ${V}><rect width="400" height="260" fill="#fff4d6"/>
    ${Array.from({length:28},(_,i)=>{const a=i*Math.PI*2/28, b=a+.07; return `<path d="M200 140 L${200+Math.cos(a)*400} ${140+Math.sin(a)*400} L${200+Math.cos(b)*400} ${140+Math.sin(b)*400}Z" fill="#ffcf3d" opacity=".7"/>`}).join('')}</svg>`;
  return `<svg class="wt-bg" ${V}><rect width="400" height="260" fill="#fff"/></svg>`;
}
const SONIA = {skin:'#f1c7a1', hair:'foulard', hc:'#6b3e26', shirt:'#f0a35e', acc:['tablier']};
const INES  = {skin:'#c99272', hair:'chignon', hc:'#1f1a17', shirt:'#2f3e5c', acc:['lunettes','blazer']};
const LOOKS = [{skin:'#f6d3b3',hair:'court',hc:'#4a3426',shirt:'#3d6bd9',acc:['hoodie']},
               {skin:'#d9a77c',hair:'long',hc:'#1f1a17',shirt:'#20a16b',acc:['hoodie']},
               {skin:'#7a4a2e',hair:'boucles',hc:'#151515',shirt:'#8b46d6',acc:['hoodie']}];
let stW = {look:null, name:'', f1:new Set(), t1:new Set(), c2:null, t2:new Set(), c3:null, shown:0};
const P = (o,expr,flip) => ({...o, expr, flip});
function panel(bg, ps, bubs, cap, extra=''){
  return `<div class="wt-panel">${decor(bg)}
    ${ps.map(p=>`<div class="wt-p" style="left:${p.x}%;width:${p.w||30}%">${perso(p.o)}</div>`).join('')}
    ${cap?`<div class="wt-cap">${cap}</div>`:''}
    ${bubs.map(b=>`<div class="wt-bub ${b.k||''}" style="left:${b.x}%;top:${b.y}%;--tx:${b.t||25}%;${b.w?`max-width:${b.w}%`:''}">${b.h}</div>`).join('')}${extra}</div>`;
}
function cascade(steps, reel){
  const W=400, H=240, top=34, bot=50, n=steps.length, bw=W/n*.62, gap=W/n;
  let cum=0; const bars=steps.map(s=>{ let a,b; if(s.k==='start'){a=0;b=s.v;cum=s.v;} else if(s.k==='end'){a=0;b=cum;} else {a=cum;b=cum+s.v;cum=b;} return {...s,a,b}; });
  const vals=bars.flatMap(b=>[b.a,b.b]).concat([0, reel??0]); const mx=Math.max(...vals), mn=Math.min(...vals);
  const y=v=>top+(mx-v)/(mx-mn)*(H-top-bot);
  const col=b=>b.k==='start'?'#3d6bd9':b.k==='end'?(reel!=null&&Math.abs(b.b-reel)>1?'#e03131':'#2f9e44'):b.v>=0?'#2f9e44':'#e8590c';
  const f=v=>(v>0?'+':v<0?'−':'')+Math.abs(v).toLocaleString('fr-FR');
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui" >
    <line x1="0" x2="${W}" y1="${y(0)}" y2="${y(0)}" stroke="#111" stroke-width="1.5"/>
    ${reel!=null?`<line x1="0" x2="${W}" y1="${y(reel)}" y2="${y(reel)}" stroke="#2f9e44" stroke-width="2" stroke-dasharray="6 4"/><text x="4" y="${y(reel)+14}" text-anchor="start" font-size="11" font-weight="700" fill="#2f9e44">réalité : ${f(reel)} €</text>`:''}
    ${bars.map((b,i)=>{ const x=i*gap+(gap-bw)/2, y1=y(Math.max(b.a,b.b)), h=Math.max(2,Math.abs(y(b.a)-y(b.b)));
      return `<rect x="${x}" y="${y1}" width="${bw}" height="${h}" rx="3" fill="${col(b)}" stroke="#111" stroke-width="1.5"/>
      <text x="${x+bw/2}" y="${y1-5}" text-anchor="middle" font-size="11" font-weight="800" fill="#111">${f(b.k==='d'?b.v:b.b)}</text>
      <text x="${x+bw/2}" y="${H-bot+16}" text-anchor="middle" font-size="10.5" fill="#111">${b.l.split('|')[0]}</text>
      <text x="${x+bw/2}" y="${H-bot+29}" text-anchor="middle" font-size="10.5" fill="#111">${b.l.split('|')[1]||''}</text>`; }).join('')}
  </svg>`;
}
const W1 = [
 {t:"Le nouveau four, payé 12 000 € comptant", ok:true, r:"Bien vu ! Il a été payé 12 000 € cette année, mais il va servir 5 ans : il n'est pas compté en charge d'un seul coup."},
 {t:"Le salaire de ses deux vendeuses", r:"Non : les salaires sont des charges. Ils ont déjà été retirés pour calculer le bénéfice."},
 {t:"Les restaurants qui ne l'ont pas encore payée (4 000 €)", ok:true, r:"Exactement. Une vente compte dans le bénéfice dès qu'elle est facturée. L'argent, lui, n'est pas encore arrivé."},
 {t:"Une erreur de la banque", r:"La banque n'y est pour rien : le relevé correspond à toutes les opérations de l'année."},
 {t:"Le remboursement de 6 000 € de son emprunt", ok:true, r:"Oui ! Rembourser une dette n'est pas une charge : elle rend l'argent qu'on lui avait prêté. Mais il sort bien du compte."},
 {t:"La farine achetée toute l'année", r:"Non : la farine est une charge, elle est déjà déduite du bénéfice."}];
const W2 = [
 {t:"Sonia a caché de l'argent sous son matelas", r:"Ha ! Non, Sonia est honnête. Cherche plutôt dans les charges…"},
 {t:"Une partie du four est comptée en charge chaque année : 2 400 €", ok:true},
 {t:"C'est une erreur d'arrondi", r:"2 400 €, ça fait beaucoup pour un arrondi !"}];
const W3 = [
 {t:"Relancer les restaurants qui lui doivent 4 000 €", ok:true, e:'content', r:"Oh oui ! C'est de l'argent qui m'appartient déjà. Je les appelle demain matin ! 📞"},
 {t:"Faire moins de bénéfice l'an prochain", e:'choc', r:"Pardon ?! Le bénéfice n'est pas le problème… c'est ce que je fais de l'argent !"},
 {t:"Changer de banque", e:'pense', r:"Mais… la banque n'y est pour rien. L'argent n'a pas disparu, il s'est transformé !"}];
function renderWebtoon(){
  const N = esc(stW.name.trim()||'Sam'), ME = e => P(LOOKS[stW.look??0], e);
  const out = [];
  out.push(`<div class="wt-panel">${decor('flash')}<div class="wt-title">OÙ EST PASSÉ<br>L'ARGENT ?</div>
    <div class="wt-p" style="left:35%;width:30%">${perso(P(SONIA,'choc'))}</div><div class="wt-ep">ÉPISODE 1</div></div>`);
  if(stW.look===null || !stW.started){
    out.push(`<div class="wt-free"><h2>Choisis ton personnage</h2><p>Dans cette histoire, c'est toi le ou la stagiaire du cabinet comptable.</p>
      <div class="looks">${LOOKS.map((l,i)=>`<button class="look ${stW.look===i?'on':''}" data-look="${i}">${tete(P(l,'content'))}</button>`).join('')}</div>
      <input id="wt-name" maxlength="16" placeholder="Ton prénom (facultatif)" value="${esc(stW.name)}">
      <button class="wt-go" id="wt-start" ${stW.look===null?'disabled':''}>Commencer l'épisode ↓</button></div>`);
    return finishWT(out);
  }
  out.push(panel('nuit',[{x:36,w:30,o:P(SONIA,'choc')}],[{x:6,y:24,w:44,t:80,h:"18 000 € de bénéfice… et 400 € sur mon compte ?!",k:'cri'}],"Décembre, 22 h. La boulangerie est fermée."));
  out.push(`<div class="wt-panel">${decor('flash')}<div class="wt-cap">Le bilan de l'année vient d'arriver du cabinet.</div>
    <div style="position:absolute;left:8%;top:22%;width:38%;background:#fff;border:2.5px solid #111;border-radius:6px;padding:.5rem;font-size:clamp(.6rem,2.4vw,.8rem);transform:rotate(-4deg);box-shadow:4px 4px 0 #111;font-family:system-ui;color:#111"><b>Au Bon Levain</b><br>Résultat de l'année<br><span style="font-size:1.5em;font-weight:900;color:#2f9e44">+ 18 000 €</span></div>
    <div style="position:absolute;right:9%;top:16%;width:34%;aspect-ratio:9/16;max-height:78%;background:#111;border-radius:16px;padding:6px;transform:rotate(5deg);box-shadow:4px 4px 0 #555"><div style="background:linear-gradient(135deg,#1d3fb8,#6a3fd1);color:#fff;height:100%;border-radius:11px;padding:.5rem;font-family:system-ui;font-size:clamp(.55rem,2.2vw,.75rem)">Ma Banque Pro<br><br>Solde<br><span style="font-size:1.6em;font-weight:900">400,00 €</span></div></div></div>`);
  out.push(panel('bureau',[{x:4,w:30,o:P(INES,'neutre')},{x:64,w:30,o:ME('pense')}],
    [{x:2,y:6,w:46,t:30,h:`${N}, Sonia est en panique. Elle pense qu'on s'est trompés dans ses comptes.`},{x:52,y:12,w:44,t:70,k:'pense',h:"Un bénéfice… sans argent ? C'est possible, ça ?"}],null));
  out.push(panel('bureau',[{x:4,w:30,o:P(INES,'content')},{x:64,w:30,o:ME('neutre')}],
    [{x:2,y:16,w:58,t:20,h:"Tout à fait possible. Le bénéfice, c'est ce qu'elle a <b>gagné</b>. Le compte en banque, c'est ce qu'elle a <b>en poche</b>."}],"Au 1er janvier, Sonia avait 2 000 € sur son compte. Au 31 décembre : 400 €."));
  const ines = h => `<div class="wt-rep"><div class="head">${tete(P(INES,'pense'))}</div><div class="txt">${h}</div></div>`;
  out.push(`<div class="wt-free"><h2>🔎 À toi de jouer</h2><p>Fouille l'année de Sonia : trouve les <b>3 opérations</b> qui ont fait sortir de l'argent <b>sans faire baisser le bénéfice</b> (ou presque).</p>
    <p><span class="wt-count">Fuites trouvées : ${stW.f1.size} / 3</span></p>
    ${W1.map((o,i)=>{ const ok=stW.f1.has(i), ko=stW.t1.has(i); return `<button class="wt-opt ${ok?'ok':ko?'ko':''}" data-w1="${i}" ${ok||ko||stW.f1.size>=3?'disabled':''}>${ok?'✅ ':ko?'❌ ':''}${o.t}</button>${ok||ko?ines(o.r):''}`; }).join('')}</div>`);
  if(stW.f1.size<3) return finishWT(out);
  out.push(panel('bureau',[{x:4,w:30,o:P(INES,'pense')},{x:64,w:30,o:ME('content')}],
    [{x:44,y:6,w:52,t:70,h:"J'ai trouvé : le four, les restaurants qui n'ont pas payé et le remboursement de l'emprunt !"},{x:3,y:44,w:34,t:30,h:"Fais le calcul…"}],null));
  out.push(`<div class="wt-chart"><div class="wt-cap" style="position:static;display:inline-block;margin-bottom:.4rem">Le calcul de ${N}</div>${cascade([{l:'Bénéfice|',v:18000,k:'start'},{l:'Four|',v:-12000,k:'d'},{l:'Restaurants|non payés',v:-4000,k:'d'},{l:'Emprunt|remboursé',v:-6000,k:'d'},{l:'Variation|calculée',k:'end'}],-1600)}</div>`);
  out.push(panel('bureau',[{x:64,w:30,o:ME('choc')}],[{x:6,y:14,w:56,t:85,k:'cri',h:"Ça ne colle pas ! Le compte n'a baissé que de 1 600 €. Il me manque 2 400 € !"}],null));
  out.push(`<div class="wt-free"><h2>🤔 D'où viennent ces 2 400 € ?</h2>
    ${W2.map((o,i)=>{ const ok=stW.c2===i, ko=stW.t2.has(i); return `<button class="wt-opt ${ok?'ok':ko?'ko':''}" data-w2="${i}" ${ok||ko||stW.c2!=null?'disabled':''}>${ok?'✅ ':ko?'❌ ':''}${o.t}</button>${ko?ines(o.r):''}`; }).join('')}</div>`);
  if(stW.c2==null) return finishWT(out);
  out.push(panel('bureau',[{x:4,w:30,o:P(INES,'content')},{x:64,w:30,o:ME('pense')}],
    [{x:2,y:5,w:62,t:18,h:"Le four a coûté 12 000 € mais il va durer 5 ans. Chaque année, on n'en compte qu'un cinquième en charge : <b>2 400 €</b>. C'est l'amortissement."},{x:54,y:60,w:42,t:60,k:'pense',h:"Une charge… qui ne fait pas sortir un centime cette année !"}],null));
  out.push(`<div class="wt-chart"><div class="wt-cap" style="position:static;display:inline-block;margin-bottom:.4rem">Le vrai calcul</div>${cascade([{l:'Bénéfice|',v:18000,k:'start'},{l:'Amortissement|(sans argent)',v:2400,k:'d'},{l:'Four|payé',v:-12000,k:'d'},{l:'Restaurants|non payés',v:-4000,k:'d'},{l:'Emprunt|remboursé',v:-6000,k:'d'},{l:'Variation|du compte',k:'end'}],-1600)}<p style="margin:.3rem 0 0;font-size:.85rem;color:#111"><b>2 000 € − 1 600 € = 400 €.</b> Tout est expliqué ✅</p></div>`);
  out.push(panel('boulangerie',[{x:3,w:30,o:P(SONIA,'content')},{x:66,w:30,o:ME('content')}],
    [{x:2,y:22,w:47,t:20,h:"Donc je n'ai rien perdu… Mon argent est devenu un four, des factures à encaisser et moins de dettes !"},{x:55,y:30,w:43,t:75,h:"Exactement. Ton bénéfice est bien là. Juste pas sur ton compte."}],"Le lendemain matin, à la boulangerie."));
  out.push(`<div class="wt-free"><h2>💬 Un conseil pour Sonia ?</h2>
    ${W3.map((o,i)=>`<button class="wt-opt ${stW.c3===i?(o.ok?'ok':'ko'):''}" data-w3="${i}" ${stW.c3!=null?'disabled':''}>${o.t}</button>`).join('')}</div>`);
  if(stW.c3==null) return finishWT(out);
  const r=W3[stW.c3];
  out.push(panel('boulangerie',[{x:36,w:30,o:P(SONIA,r.e)}],[{x:4,y:10,w:48,t:80,h:r.r,k:r.ok?'':'cri'}],null));
  out.push(`<div class="wt-free"><h2>FIN DE L'ÉPISODE 1</h2>
    <p>📈 Le <b>bénéfice</b> (compte de résultat), c'est ce que Sonia a <b>gagné</b> dans l'année.</p>
    <p>💳 La <b>trésorerie</b>, c'est l'argent qu'elle a <b>en poche</b>, à un instant donné.</p>
    <p>Entre les deux : ce qu'on achète pour durer, ce qu'on attend des clients, et les dettes qu'on rembourse.</p>
    ${r.ok?'':'<p><i>Psst : le meilleur conseil, c\'était de relancer les restaurants. Fais défiler vers le haut pour changer d\'avis… ou relis l\'épisode.</i></p>'}
    <button class="wt-go" id="wt-restart">↺ Relire l'épisode</button></div>`);
  return finishWT(out);
}
function finishWT(out){
  const y=scrollY;
  $('#app').innerHTML = `<div class="wt">${out.join('')}</div>`;
  const els=[...document.querySelectorAll('.wt>*')];
  els.forEach((el,i)=>{ if(i<stW.shown) el.classList.add('in'); });
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.15});
  els.forEach((el,i)=>{ if(i>=stW.shown) io.observe(el); });
  const prev=stW.shown; stW.shown=els.length;
  if(prev) scrollTo(0,y);
  if(prev && els.length>prev) setTimeout(()=>els[prev].scrollIntoView({behavior:'smooth',block:'start'}),120);
  document.querySelectorAll('[data-look]').forEach(b=>b.onclick=()=>{ stW.look=+b.dataset.look; stW.name=$('#wt-name').value; stW.shown=0; renderWebtoon(); });
  if($('#wt-name')) $('#wt-name').oninput=e=>stW.name=e.target.value;
  if($('#wt-start')) $('#wt-start').onclick=()=>{ stW.started=true; stW.shown=1; renderWebtoon(); };
  document.querySelectorAll('[data-w1]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.w1; (W1[i].ok?stW.f1:stW.t1).add(i); stW.shown=Math.min(stW.shown,els.indexOf(b.closest('.wt-free'))+1); renderWebtoonKeep(); });
  document.querySelectorAll('[data-w2]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.w2; if(W2[i].ok) stW.c2=i; else stW.t2.add(i); renderWebtoonKeep(); });
  document.querySelectorAll('[data-w3]').forEach(b=>b.onclick=()=>{ stW.c3=+b.dataset.w3; renderWebtoonKeep(); });
  if($('#wt-restart')) $('#wt-restart').onclick=()=>{ stW={look:stW.look,name:stW.name,started:true,f1:new Set(),t1:new Set(),c2:null,t2:new Set(),c3:null,shown:1}; scrollTo(0,0); renderWebtoon(); };
}
function renderWebtoonKeep(){ const y=scrollY; renderWebtoon(); scrollTo(0,y); }

