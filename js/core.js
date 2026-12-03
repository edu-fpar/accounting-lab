/* =========================================================
   Accounting Lab — socle commun
   ---------------------------------------------------------
   - utilitaires ($, ic, esc, wait, pick, store, phone)
   - langues : t() et formats monétaires selon la langue
   - lecteur markdown des contenus (AL.md.parse)
   - catalogue des contenus (packs) : jeu × thème × niveau × langue
   - routage et liens directs : ?lang=en#jeu/theme/niveau?etape=3
   - barre d'outils : thème, niveau, importer, partager, SCORM
   Documentation pour les développeurs : docs/developpeurs.md
   ========================================================= */
'use strict';
const AL = window.AL = window.AL || {};

/* ---------- utilitaires ---------- */
const $ = s => document.querySelector(s);
const ic = (id,cls='') => `<svg class="ic ${cls}"><use href="#i-${id}"/></svg>`;
const esc = s => String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const wait = ms => new Promise(r=>setTimeout(r,ms));
const pick = a => a[Math.floor(Math.random()*a.length)];
const store = {get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(e){}}, del(k){try{localStorage.removeItem(k)}catch(e){}}};
let keyHandler = null, chatTok = 0;
document.addEventListener('keydown', e => { if(keyHandler && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) keyHandler(e); });
/* cadre téléphone, commun aux exercices « façon appli » */
const phone = (head, body, foot='', id='') => `<div class="phone" ${id?`id="${id}"`:''}>
  <div class="phone-status"><span>9:41</span><span>● ● ▮</span></div>
  ${head?`<div class="phone-head">${head}</div>`:''}
  <div class="phone-body">${body}</div>
  ${foot?`<div class="phone-foot">${foot}</div>`:''}</div>`;

/* ---------- langue ---------- */
AL.LANGS = {fr:{nom:'Français', locale:'fr-FR', devise:'EUR'}, en:{nom:'English', locale:'en-GB', devise:'GBP'}, es:{nom:'Español', locale:'es-ES', devise:'EUR'}};
AL.lang = (()=>{ const q=new URLSearchParams(location.search).get('lang'); if(q && AL.LANGS[q]) { store.set('al-lang',q); return q; }
  const s=store.get('al-lang'); if(s && AL.LANGS[s]) return s;
  const n=(navigator.language||'fr').slice(0,2); return AL.LANGS[n]?n:'fr'; })();
document.documentElement.lang = AL.lang;
AL.ui = {};                       // AL.ui.en = { "Texte français": "English text" }
AL.addUI = (lang, dict) => { AL.ui[lang] = Object.assign(AL.ui[lang]||{}, dict); };
/** t("Texte français {n}", {n:3}) : traduit l'interface (la clé est le texte français). */
const t = (s, v) => { let r = (AL.lang!=='fr' && AL.ui[AL.lang] && AL.ui[AL.lang][s]) || s;
  return v ? r.replace(/\{(\w+)\}/g,(m,k)=>v[k]!=null?v[k]:m) : r; };
AL.t = t;
/* formats : la devise vient du contenu (champ devise), sinon de la langue */
AL.devise = () => (AL.pack && AL.pack.meta.devise) || AL.LANGS[AL.lang].devise;
AL.locale = () => AL.LANGS[AL.lang].locale;
/** montant arrondi à l'unité, avec devise : 1 200 € / £1,200 */
const eur = n => new Intl.NumberFormat(AL.locale(),{style:'currency',currency:AL.devise(),maximumFractionDigits:0}).format(n);
/** montant à deux décimales sans devise, vide si 0 (tableaux d'écritures) */
/** eur2(1520) → « 1 520,00 € » : montant au centime avec devise (relevés, écritures). */
const eur2 = n => new Intl.NumberFormat(AL.locale(),{style:'currency',currency:AL.devise(),minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
const num = n => n ? new Intl.NumberFormat(AL.locale(),{minimumFractionDigits:2,maximumFractionDigits:2}).format(n) : '';
/** nombre entier séparé par milliers, sans devise */
const fmt = n => new Intl.NumberFormat(AL.locale(),{maximumFractionDigits:0}).format(n);
/** montant signé, pour les canevas : −1 200 € */
const eurS = n => (n<0?'−':'')+eur(Math.abs(n));
/** symbole de la devise seul */
const curSym = () => (new Intl.NumberFormat(AL.locale(),{style:'currency',currency:AL.devise()}).formatToParts(0).find(p=>p.type==='currency')||{}).value||'€';
/** tableEcriture([{c:'512',l:'Banque',d:100,cr:0}…], {cls:i=>'…'}) : tableau HTML d'une écriture, avec totaux. */
function tableEcriture(lignes, opts={}){
  const td=lignes.reduce((a,x)=>a+(x.d||0),0), tc=lignes.reduce((a,x)=>a+(x.cr||0),0);
  return `<table><thead><tr><th>${t('Compte')}</th><th>${t('Intitulé')}</th><th class="num">${t('Débit')}</th><th class="num">${t('Crédit')}</th></tr></thead><tbody>
  ${lignes.map((x,i)=>`<tr data-i="${i}" class="${opts.cls?opts.cls(i):''}"><td class="acc">${esc(x.c)}</td><td>${esc(x.l)}</td><td class="num">${num(x.d)}</td><td class="num">${num(x.cr)}</td></tr>`).join('')}
  <tr><td></td><td class="muted">${t('Totaux')}</td><td class="num"><b>${num(td)}</b></td><td class="num"><b>${num(tc)}</b></td></tr></tbody></table>`;
}
AL.tableEcriture = tableEcriture;

/* ---------- thème jour / nuit ---------- */
function setTheme(th){document.documentElement.dataset.theme=th;store.set('al-theme',th);const b=$('#theme');if(b)b.innerHTML=ic(th==='dark'?'sun':'moon');}
setTheme(new URLSearchParams(location.search).get('theme') || store.get('al-theme') || (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));

/* =========================================================
   Lecteur markdown des contenus
   ========================================================= */
AL.md = {};
/** Valeur numérique tolérante : "1 200,50", "1200.5", "−300", "12 %" */
AL.n = v => { if(typeof v==='number') return v; if(v==null||v==='') return 0;
  const s=String(v).replace(/[\s  €£$%]/g,'').replace(/[−–]/g,'-');
  return parseFloat(/,\d{1,2}$/.test(s) ? s.replace(/\./g,'').replace(',','.') : s.replace(/,/g,'')) || 0; };
/** Liste : "a, b ; c" → ['a','b','c'] */
AL.list = v => String(v||'').split(/[,;]/).map(x=>x.trim()).filter(Boolean);
/** Vrai / faux : oui, yes, sí, true, x, 1 */
AL.bool = v => /^(oui|yes|si|sí|true|vrai|x|1)$/i.test(String(v||'').trim());
/** Markdown en ligne → HTML sûr : **gras**, *italique*, `code`, [lien](https://…) */
AL.md.inline = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*]*?)\*/g,'$1<i>$2</i>')
  .replace(/`([^`]+)`/g,'<code>$1</code>')
  .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
/** Bloc markdown → HTML : paragraphes et listes */
AL.md.html = s => String(s||'').trim().split(/\n\s*\n/).map(p=>{
  const L=p.split('\n'); if(L.every(l=>/^\s*[-*]\s+/.test(l))) return `<ul>${L.map(l=>`<li>${AL.md.inline(l.replace(/^\s*[-*]\s+/,''))}</li>`).join('')}</ul>`;
  return `<p>${L.map(AL.md.inline).join('<br>')}</p>`; }).join('');
/** Analyse d'un bloc : champs, choix, tableaux, liste, texte */
function parseBlock(lines){
  const b = {champs:{}, choix:[], tableaux:[], liste:[], texte:'', sous:[]};
  const txt=[]; let tab=null, cur=null;
  const flushTab = () => { if(tab){ b.tableaux.push(tab); tab=null; } };
  for(let i=0;i<lines.length;i++){
    const l=lines[i];
    if(/^\s*\|/.test(l)){ cur=null; const cells=l.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(c=>c.trim());
      if(cells.every(c=>/^:?-{2,}:?$/.test(c))) continue; (tab=tab||[]).push(cells); continue; }
    flushTab();
    let m;
    if((m=l.match(/^\s*[-*]\s+\[( |x|X)\]\s+(.*)$/))){ cur={t:m[2].trim(), ok:m[1]!==' ', x:''}; b.choix.push(cur); continue; }
    if(cur && (/^\s{2,}\S/.test(l) || /^\s*>/.test(l))){ cur.x += (cur.x?'\n':'') + l.replace(/^\s*>?\s*/,''); continue; }
    cur=null;
    if((m=l.match(/^\s*[-*]\s+(.*)$/))){ b.liste.push(m[1].trim()); continue; }
    if((m=l.match(/^([a-z][a-z0-9_]*)\s*:\s*(.*)$/))){ b.champs[m[1]]=m[2].trim(); continue; }
    txt.push(l);
  }
  flushTab();
  b.texte = txt.join('\n').replace(/^\s+|\s+$/g,'');
  return b;
}
/** Découpe en sections : "## Titre" (ou "### Titre" à l'intérieur). Les sections "## @nom" sont spéciales (aide, bilan…). */
function splitSections(lines, mark){
  const out=[], head=[]; let cur=null;
  lines.forEach(l=>{ if(l.startsWith(mark+' ')){ cur={titre:l.slice(mark.length+1).trim(), lignes:[]}; out.push(cur); } else (cur?cur.lignes:head).push(l); });
  return {head, sections:out};
}
/** Analyse un contenu complet : en-tête (front matter), introduction, sections. */
AL.md.parse = text => {
  text = String(text||'').replace(/\r\n?/g,'\n').replace(/^﻿/,'');
  const meta = {}; let body = text;
  const fm = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if(fm){ body=text.slice(fm[0].length); fm[1].split('\n').forEach(l=>{ const m=l.match(/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/); if(m) meta[m[1].toLowerCase()]=m[2].trim().replace(/^(["'])(.*)\1$/,'$2'); }); }
  const lines = body.split('\n');
  const {head, sections} = splitSections(lines, '##');
  // un "# Titre" en tête remplace le titre de l'en-tête s'il manque
  const h1 = head.findIndex(l=>/^#\s+/.test(l)); if(h1>=0){ if(!meta.titre) meta.titre=head[h1].replace(/^#\s+/,'').trim(); head.splice(h1,1); }
  const special = {}, items = [];
  sections.forEach(s=>{
    const {head:h, sections:sub} = splitSections(s.lignes, '###');
    const blk = parseBlock(h); blk.titre = s.titre;
    blk.sous = sub.map(x=>Object.assign(parseBlock(x.lignes),{titre:x.titre}));
    blk.sousParNom = n => blk.sous.find(x=>x.titre.toLowerCase().startsWith(n.toLowerCase()));
    if(s.titre.startsWith('@')) special[s.titre.slice(1).trim().toLowerCase()] = blk; else items.push(blk);
  });
  return {meta, intro: parseBlock(head), special, items};
};

/* =========================================================
   Catalogue des contenus (packs)
   ========================================================= */
AL.games = {};      // jeux enregistrés par AL.game()
AL.packs = [];      // contenus disponibles : {id, meta, md, doc, origine}
AL.NIVEAUX = {1:'Découverte', 2:'Entraînement', 3:'Expert'};
const slug = s => String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'theme';
/** Ajoute un contenu (texte markdown). Renvoie le pack, ou lève une erreur lisible. */
AL.addPack = (md, origine='integre') => {
  const doc = AL.md.parse(md), m = doc.meta;
  if(!m.jeu) throw new Error(t("L'en-tête doit indiquer le jeu (ligne « jeu: … »)."));
  m.jeu = m.jeu.toLowerCase();
  if(!Object.values(AL.games).some(g=>g.pack===m.jeu)) throw new Error(t("Jeu inconnu : « {j} ».",{j:m.jeu}));
  m.langue = (m.langue||'fr').toLowerCase().slice(0,2);
  m.niveau = Math.max(1,Math.min(3,parseInt(m.niveau)||1));
  m.theme = slug(m.theme || m.theme_titre || 'perso');
  m.theme_titre = m.theme_titre || m.theme;
  const id = `${m.jeu}/${m.theme}/${m.niveau}/${m.langue}`;
  const p = {id, meta:m, md, doc, origine};
  // un contenu importé remplace un contenu de même identifiant
  const i = AL.packs.findIndex(x=>x.id===id); if(i>=0) AL.packs[i]=p; else AL.packs.push(p);
  return p;
};
AL.addPacks = list => list.forEach(md=>{ try{ AL.addPack(md,'integre'); }catch(e){ console.warn('Contenu ignoré :', e.message); } });
/** Contenus d'un type de jeu, dans la langue courante (sinon en français). */
AL.packsFor = jeu => { const all=AL.packs.filter(p=>p.meta.jeu===jeu);
  const inLang=all.filter(p=>p.meta.langue===AL.lang); return inLang.length?inLang:all.filter(p=>p.meta.langue==='fr'); };
/** Thèmes de la langue courante (un thème absent de cette langue est pris en français) :
    [{id, titre, langue, jeux:[{g, packs:[…par niveau]}]}], les thèmes les plus fournis d'abord. */
AL.themes = () => {
  const G = AL.visibles().filter(g=>!g.sansContenu).sort((a,b)=>(a.ordre||0)-(b.ordre||0)), T = new Map();
  for(const g of G) for(const p of AL.packsFor(g.pack)){
    const th = T.get(p.meta.theme) || {id:p.meta.theme, titre:p.meta.theme_titre, langue:p.meta.langue, importe:false, jeux:[]};
    let j = th.jeux.find(x=>x.g===g); if(!j){ j={g, packs:[]}; th.jeux.push(j); }
    j.packs.push(p); j.packs.sort((a,b)=>a.meta.niveau-b.meta.niveau);
    // un jeu pris en français (pas encore traduit) ne donne ni son titre ni son accroche au thème d'une autre langue
    if(p.meta.langue===AL.lang && th.langue!==AL.lang){ th.titre=p.meta.theme_titre; th.langue=p.meta.langue; th.accroche=undefined; }
    if(p.meta.theme_accroche && !th.accroche && p.meta.langue===th.langue) th.accroche=p.meta.theme_accroche;
    if(p.origine==='importe') th.importe=true; T.set(p.meta.theme, th); }
  return [...T.values()].sort((a,b)=>b.jeux.length-a.jeux.length);
};
/* contenus importés : gardés dans le navigateur */
AL.imports = { list(){ try{ return JSON.parse(store.get('al-imports')||'[]'); }catch(e){ return []; } },
  save(md){ const L=AL.imports.list(); const id=AL.addPack(md,'importe').id; const k=L.findIndex(x=>x.id===id); if(k>=0) L[k]={id,md}; else L.push({id,md}); store.set('al-imports',JSON.stringify(L)); return id; },
  remove(id){ store.set('al-imports',JSON.stringify(AL.imports.list().filter(x=>x.id!==id))); AL.packs=AL.packs.filter(p=>!(p.id===id&&p.origine==='importe')); } };

/* =========================================================
   Jeux : AL.game(id, définition)
   ---------------------------------------------------------
   définition = {
     icon, section ('classique'|'mobile'|'fun'|'canevas'), ordre,
     titre, carte, duree    : textes français (traduits par t())
     pack                   : type de contenu lu (par défaut l'id du jeu)
     load(pack) → données   : lit pack.doc et remet l'état du jeu à zéro
     render(ctx)            : dessine dans #app ; ctx = {pack, data, etape}
     sansContenu            : vrai si le jeu n'a pas (encore) de contenu importable
     masque                 : vrai pour une variante gardée mais absente des accueils et du menu
                              (son lien direct marche toujours ; un contenu partagé ouvre la variante visible)
   }
   ========================================================= */
AL.game = (id, def) => { def.id=id; def.pack=def.pack||id; AL.games[id]=def; return def; };
/** Jeux visibles (menu, accueil, thèmes), et jeu qui ouvre un type de contenu : la variante visible d'abord. */
AL.visibles = () => Object.values(AL.games).filter(g=>!g.masque);
AL.jeuPour = jeu => { const L=Object.values(AL.games).filter(g=>g.pack===jeu); return L.find(g=>!g.masque)||L[0]; };
AL.SECTIONS = [['fun',"Pour s'amuser (et comprendre)"],['mobile',"Façon appli mobile"],['canevas',"Canevas 2D et 3D"],['classique',"Exercices"]];   // les exercices classiques en dernier

/* ---------- route : #jeu/theme/niveau?etape=3&src=https://… ---------- */
AL.parseHash = () => { const h=decodeURIComponent((location.hash||'').replace(/^#\/?/,'')); const [path,q]=h.split('?');
  const [jeu,theme,niveau]=path.split('/'); const qs=new URLSearchParams(q||'');
  return {jeu:jeu||'accueil', theme:theme||null, niveau:niveau?parseInt(niveau):null, etape:qs.get('etape')?parseInt(qs.get('etape')):null, src:qs.get('src')}; };
AL.hashFor = (jeu, pack, etape) => `#${jeu}${pack?`/${pack.meta.theme}/${pack.meta.niveau}`:''}${etape?`?etape=${etape}`:''}`;
/** Le jeu signale l'étape en cours : le lien partagé y mène directement. */
AL.setEtape = n => { AL.etape=n; const g=AL.current; if(!g) return; history.replaceState(null,'',location.pathname+location.search+AL.hashFor(g.id,AL.pack,n)); };
/** Le jeu signale un résultat (utilisé par le paquet SCORM). */
AL.result = r => { AL.lastResult=r; if(window.AL_SCORM && AL_SCORM.report) AL_SCORM.report(r); };

AL.choosePack = (g, r) => {
  const L = AL.packsFor(g.pack); if(!L.length) return null;
  let p = null;
  if(r.theme){ const T=L.filter(x=>x.meta.theme===r.theme); p = T.find(x=>x.meta.niveau===r.niveau) || T.sort((a,b)=>a.meta.niveau-b.meta.niveau)[0]; }
  if(!p){ const sid=store.get('al-pack-'+g.pack); p=L.find(x=>x.id===sid) || L.find(x=>x.id.replace(/\/\w+$/,'')===String(sid).replace(/\/\w+$/,'')); }
  return p || L.slice().sort((a,b)=>(a.origine==='integre'?0:1)-(b.origine==='integre'?0:1)||a.meta.niveau-b.meta.niveau)[0];
};
const loaded = {};   // données déjà lues, par jeu
async function route(){
  const r = AL.parseHash(); keyHandler = null;
  if(r.src){ try{ const md=await (await fetch(r.src)).text(); const id=AL.imports.save(md); const p=AL.packs.find(x=>x.id===id);
      location.replace(location.pathname+location.search+AL.hashFor(r.jeu!=='accueil'?r.jeu:AL.jeuPour(p.meta.jeu).id,p,r.etape)); return; }
    catch(e){ alert(t("Impossible de charger le contenu : {e}",{e:e.message})); } }
  const g = AL.games[r.jeu];
  document.querySelectorAll('nav.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.r===(g?g.id:'accueil')));
  AL.current = g || null;
  if(!g){ AL.pack=null; $('#bar').innerHTML=''; if(r.jeu==='theme' && r.theme) AL.renderTheme(r.theme); else AL.renderHome(); scrollTo(0,0); return; }
  const p = g.sansContenu ? null : AL.choosePack(g, r);
  AL.pack = p; if(p) store.set('al-pack-'+g.pack, p.id);
  const key = g.id+'|'+(p?p.id+'|'+p.md.length:'');
  let data = loaded[g.id] && loaded[g.id].key===key ? loaded[g.id].data : null;
  if(!data){ try{ data = g.load ? g.load(p) : null; }catch(e){ console.error(e); $('#bar').innerHTML=''; $('#app').innerHTML=`<div class="fb ko"><h3>${ic('x')} ${t("Ce contenu ne peut pas être lu")}</h3><p>${esc(e.message)}</p></div>`; return; }
    loaded[g.id] = {key, data}; }
  AL.etape = r.etape;
  renderBar(g, p);
  g.render({pack:p, data, etape:r.etape});
  if(!r.etape) scrollTo(0,0);
}
AL.route = route;
AL.reload = () => { if(AL.current) delete loaded[AL.current.id]; route(); };

/* ---------- barre d'outils des jeux ---------- */
function renderBar(g, p){
  const B=$('#bar'); if(!g || g.sansContenu || !p){ B.innerHTML=''; return; }
  const L=AL.packsFor(g.pack), themes=[...new Map(L.map(x=>[x.meta.theme,x.meta.theme_titre])).entries()];
  const nivs=L.filter(x=>x.meta.theme===p.meta.theme).map(x=>x.meta.niveau).sort();
  const fb = p.meta.langue!==AL.lang ? `<span class="tag" title="${esc(t("Ce contenu n'existe pas encore dans ta langue"))}">${p.meta.langue.toUpperCase()}</span>` : '';
  B.innerHTML = `<div class="al-bar">
    <a class="btn al-b al-th" href="#theme/${esc(p.meta.theme)}" title="${esc(t("Tous les jeux du thème"))}">${ic('grid')}<span class="sr">${t("Tous les jeux du thème")}</span></a>
    <label class="al-sel al-sel-theme">${ic('book')}<span class="sr">${t("Thème")}</span><select id="al-theme">${themes.map(([k,n])=>`<option value="${esc(k)}" ${k===p.meta.theme?'selected':''}>${esc(n)}${L.some(x=>x.meta.theme===k&&x.origine==='importe')?' ★':''}</option>`).join('')}</select></label>
    ${nivs.length>1?`<label class="al-sel">${ic('up')}<span class="sr">${t("Niveau")}</span><select id="al-niv">${nivs.map(n=>`<option value="${n}" ${n===p.meta.niveau?'selected':''}>${t(AL.NIVEAUX[n])}</option>`).join('')}</select></label>`:`<span class="tag">${t(AL.NIVEAUX[p.meta.niveau])}</span>`}
    ${fb}<span style="flex:1"></span>
    <button class="btn al-b" id="al-import" title="${esc(t("Importer un contenu (markdown)"))}">${ic('up')}<span>${t("Importer")}</span></button>
    <button class="btn al-b" id="al-share" title="${esc(t("Partager, télécharger, exporter"))}">${ic('link')}<span>${t("Partager")}</span></button>
  </div>`;
  const go = pk => { location.hash = AL.hashFor(g.id, pk); };
  $('#al-theme').onchange = e => { const T=L.filter(x=>x.meta.theme===e.target.value).sort((a,b)=>a.meta.niveau-b.meta.niveau); go(T[0]); };
  if($('#al-niv')) $('#al-niv').onchange = e => go(L.find(x=>x.meta.theme===p.meta.theme&&x.meta.niveau===+e.target.value));
  $('#al-import').onclick = () => AL.importDialog(g);
  $('#al-share').onclick = () => AL.shareDialog(g, p);
}

/* ---------- fenêtres (import, partage) ---------- */
AL.dialog = (html, onOpen) => {
  let d=$('#al-dialog'); if(!d){ d=document.createElement('dialog'); d.id='al-dialog'; d.className='al-dialog'; document.body.appendChild(d); }
  d.innerHTML = `<button class="icon-btn al-close" aria-label="${esc(t("Fermer"))}">${ic('x')}</button>${html}`;
  d.querySelector('.al-close').onclick = () => d.close();
  d.onclick = e => { if(e.target===d) d.close(); };
  if(!d.open) d.showModal(); if(onOpen) onOpen(d); return d;
};
const download = (name, data, type='text/markdown') => { const a=document.createElement('a'); a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type:type+';charset=utf-8'})); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500); };
AL.download = download;
AL.importDialog = g => {   // g absent (accueil) : n'importe quel jeu, déduit de l'en-tête « jeu: »
  const mine = AL.imports.list().filter(x=>!g || x.id.startsWith(g.pack+'/'));
  AL.dialog(`<h2>${ic('up')} ${t("Importer un contenu")}</h2>
    <p class="muted" style="margin-top:0">${t("Un contenu est un fichier markdown : un en-tête (jeu, thème, niveau, langue), puis une section « ## » par question. Le plus simple : télécharger le contenu actuel comme modèle, le modifier (ou le faire écrire par une IA), puis le coller ici.")}</p>
    <div class="seg al-tabs"><button class="on" data-tab="coller">${t("Coller")}</button><button data-tab="fichier">${t("Fichier")}</button><button data-tab="adresse">${t("Adresse web")}</button></div>
    <div data-pane="coller"><textarea id="al-md" rows="10" placeholder="---&#10;jeu: ${g?g.pack:'...'}&#10;theme: ...&#10;---&#10;## ..."></textarea></div>
    <div data-pane="fichier" hidden><input type="file" id="al-file" accept=".md,.markdown,.txt,text/markdown,text/plain" multiple></div>
    <div data-pane="adresse" hidden><input type="url" id="al-url" placeholder="https://…/mon-contenu.md"><p class="muted" style="font-size:.85rem">${t("Le fichier doit être public (GitHub, site web…). Le lien partagé chargera ce contenu automatiquement.")}</p></div>
    <div id="al-imp-msg"></div>
    <div class="actions"><button class="btn primary" id="al-imp-go">${ic('check')} ${t("Importer")}</button>
      ${g?`<button class="btn" id="al-model">${ic('book')} ${t("Télécharger le modèle")}</button>`:''}</div>
    ${mine.length?`<h3>${t("Mes contenus importés")}</h3><ul class="al-mine">${mine.map(x=>`<li><span>${esc(x.id)}</span><button class="btn" data-del="${esc(x.id)}">${ic('x')} ${t("Retirer")}</button></li>`).join('')}</ul>`:''}`,
  d => {
    let tab='coller';
    d.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{ tab=b.dataset.tab; d.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x===b)); d.querySelectorAll('[data-pane]').forEach(p=>p.hidden=p.dataset.pane!==tab); });
    const msg = (ok, h) => d.querySelector('#al-imp-msg').innerHTML = `<div class="fb ${ok?'ok':'ko'}" style="margin:.6rem 0 0">${h}</div>`;
    const take = (texts, url) => { const ids=[];
      for(const md of texts){ try{ const p=AL.addPack(md,'test'); const gg=AL.jeuPour(p.meta.jeu); if(gg.load){ gg.load(p); delete loaded[gg.id]; } AL.packs=AL.packs.filter(x=>x!==p); ids.push(AL.imports.save(md)); }
        catch(e){ msg(false, `<b>${t("Contenu refusé")}</b> : ${esc(e.message)}`); return; } }
      if(!ids.length) return;
      const p=AL.packs.find(x=>x.id===ids[0]), gg=AL.jeuPour(p.meta.jeu);
      d.close(); location.hash = AL.hashFor(gg.id,p) + (url?`?src=${encodeURIComponent(url)}`:''); if(!url) AL.reload(); };
    d.querySelector('#al-imp-go').onclick = async () => {
      if(tab==='coller'){ const v=d.querySelector('#al-md').value.trim(); if(!v) return msg(false,t("Colle d'abord un contenu.")); take([v]); }
      else if(tab==='fichier'){ const F=[...d.querySelector('#al-file').files]; if(!F.length) return msg(false,t("Choisis un fichier .md.")); take(await Promise.all(F.map(f=>f.text()))); }
      else { const u=d.querySelector('#al-url').value.trim(); if(!/^https?:\/\//.test(u)) return msg(false,t("Indique une adresse qui commence par https://"));
        try{ const md=await (await fetch(u)).text(); take([md], u); }catch(e){ msg(false, t("Impossible de charger le contenu : {e}",{e:e.message})); } }
    };
    if(d.querySelector('#al-model')) d.querySelector('#al-model').onclick = () => { const p=AL.pack; if(p) download(`${p.meta.jeu}-${p.meta.theme}-n${p.meta.niveau}-${p.meta.langue}.md`, p.md); };
    d.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{ AL.imports.remove(b.dataset.del); d.close(); AL.reload(); });
  });
};
AL.publicBase = 'https://edu-fpar.github.io/accounting-lab/';
AL.link = (withEtape=true) => { const base = location.protocol.startsWith('http') ? location.origin+location.pathname : AL.publicBase;
  return `${base}?lang=${AL.lang}${AL.hashFor(AL.current.id, AL.pack, withEtape?AL.etape:null)}`; };
AL.shareDialog = (g, p) => {
  const niveaux = AL.packsFor(g.pack).filter(x=>x.meta.theme===p.meta.theme).sort((a,b)=>a.meta.niveau-b.meta.niveau);
  const theme = AL.themes().find(x=>x.id===p.meta.theme);
  AL.dialog(`<h2>${ic('link')} ${t("Partager ce jeu")}</h2>
    <p class="muted" style="margin-top:0"><b>${esc(t(g.titre))}</b> · ${esc(p.meta.theme_titre)} · ${t(AL.NIVEAUX[p.meta.niveau])}</p>
    <label class="al-field">${t("Lien direct")}<input id="al-lnk" readonly value="${esc(AL.link(false))}"></label>
    ${AL.etape?`<label class="al-field">${t("Lien vers l'étape en cours ({n})",{n:AL.etape})}<input id="al-lnk2" readonly value="${esc(AL.link(true))}"></label>`:''}
    ${p.origine==='importe'?`<p class="fb info" style="font-size:.85rem">${t("Ce contenu est importé : il n'existe que dans ce navigateur. Pour un lien qui marche partout, dépose le fichier .md en ligne et importe-le par son adresse web.")}</p>`:''}
    <div class="actions">
      <button class="btn primary" id="al-copy">${ic('link')} ${t("Copier le lien")}</button>
      <button class="btn" id="al-md-dl">${ic('book')} ${t("Télécharger le contenu (.md)")}</button>
    </div>
    <fieldset class="al-field"><legend>${ic('box')} ${t("Paquet SCORM (.zip) pour Moodle ou une autre plateforme")}</legend>
      <label class="al-opt"><input type="radio" name="al-portee" value="niveau" checked><span><b>${t("Ce niveau")}</b><small>${esc(t(AL.NIVEAUX[p.meta.niveau]))}</small></span></label>
      ${niveaux.length>1?`<label class="al-opt"><input type="radio" name="al-portee" value="jeu"><span><b>${t("Ce jeu, tous ses niveaux")}</b><small>${niveaux.map(x=>esc(t(AL.NIVEAUX[x.meta.niveau]))).join(', ')}</small></span></label>`:''}
      ${theme && theme.jeux.length>1?`<label class="al-opt"><input type="radio" name="al-portee" value="theme"><span><b>${t("Tout le thème « {th} »",{th:esc(theme.titre)})}</b><small>${t("{n} jeux", {n:theme.jeux.length})}</small></span></label>`:''}
      <button class="btn" id="al-scorm">${ic('box')} ${t("Télécharger le paquet SCORM")}</button>
      <p class="muted" style="font-size:.82rem;margin:.4rem 0 0">${t("La plateforme reçoit la note (moyenne des meilleurs scores de chaque contenu, en %), la réussite à partir de 50 %, et l'endroit où l'on s'est arrêté pour reprendre.")}</p>
    </fieldset><div id="al-share-msg"></div>`,
  d => {
    const msg = h => d.querySelector('#al-share-msg').innerHTML = `<p class="muted" style="font-size:.88rem">${h}</p>`;
    d.querySelector('#al-copy').onclick = async () => { const v=(d.querySelector('#al-lnk2')||d.querySelector('#al-lnk')).value; try{ await navigator.clipboard.writeText(v); msg(t("Lien copié.")); }catch(e){ d.querySelector('#al-lnk').select(); msg(t("Sélectionne le lien et copie-le.")); } };
    d.querySelector('#al-md-dl').onclick = () => download(`${p.meta.jeu}-${p.meta.theme}-n${p.meta.niveau}-${p.meta.langue}.md`, p.md);
    d.querySelector('#al-scorm').onclick = async () => { if(!AL.scormPackage){ msg(t("Export SCORM indisponible.")); return; } msg(t("Préparation du paquet…"));
      const portee = (d.querySelector('[name=al-portee]:checked')||{}).value || 'niveau';
      const packs = portee==='theme' ? theme.jeux.flatMap(j=>j.packs) : portee==='jeu' ? niveaux : [p];
      const nom = portee==='theme' ? `theme-${p.meta.theme}` : portee==='jeu' ? `${g.id}-${p.meta.theme}` : `${g.id}-${p.meta.theme}-n${p.meta.niveau}`;
      try{ const blob=await AL.scormPackage(g, p, portee, packs); download(`accounting-lab-${nom}-${p.meta.langue}-scorm.zip`, blob); msg(t("Paquet SCORM téléchargé : dépose-le tel quel dans Moodle (activité « Paquetage SCORM »).")); }
      catch(e){ msg(esc(e.message)); } };
  });
};

/* =========================================================
   Démarrage : menu, langue, accueil
   ========================================================= */
AL.start = () => {
  document.documentElement.lang = AL.lang;
  if (!window.AL_SCORM_DATA) document.title = t("Accounting Lab — exercices de comptabilité");
  const G = AL.visibles().sort((a,b)=>(a.ordre||0)-(b.ordre||0));
  $('#nav').innerHTML = `<a href="#accueil" data-r="accueil" title="${esc(t("Accueil"))}">${ic('home')}<span>${t("Accueil")}</span></a>` +
    AL.SECTIONS.map(([s],i)=>(i?'<span class="sep"></span>':'')+G.filter(g=>g.section===s).map(g=>`<a href="#${g.id}" data-r="${g.id}" title="${esc(t(g.titre))}">${ic(g.icon)}<span>${t(g.court||g.titre)}</span></a>`).join('')).join('');
  $('#lang').innerHTML = Object.entries(AL.LANGS).map(([k,v])=>`<option value="${k}" ${k===AL.lang?'selected':''}>${k.toUpperCase()}</option>`).join('');
  $('#lang').title = t("Langue");
  $('#lang').onchange = e => { store.set('al-lang', e.target.value); const u=new URL(location.href); u.searchParams.set('lang', e.target.value); location.href=u.toString(); };
  $('#theme').onclick = () => setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'); setTheme(document.documentElement.dataset.theme);
  $('#theme').title = t("Mode jour / nuit");
  if($('#reglages')){ $('#reglages').onclick = () => AL.reglages(); $('#reglages').title = t("Réglages"); }
  $('#foot').innerHTML = AL.footer();
  if(!window.AL_SCORM_DATA) AL.imports.list().forEach(x=>{ try{ AL.addPack(x.md,'importe'); }catch(e){} });
  addEventListener('hashchange', route); route();
};
/* =========================================================
   Auteur : pied de page de toutes les pages (masqué dans un paquet SCORM)
   Les mêmes liens sont dans les README (fr, en, es) et dans intro.html.
   ========================================================= */
AL.AUTEUR = {
  nom: 'François Parlant',
  site: 'https://edu-fpar.github.io',
  depot: 'https://github.com/edu-fpar/accounting-lab',
  liens: [
    ['linkedin',  'LinkedIn',  'https://www.linkedin.com/in/francois-parlant/'],
    ['facebook',  'Facebook',  'https://www.facebook.com/Edu.fpar/'],
    ['instagram', 'Instagram', 'https://www.instagram.com/edu.fpar/'],
    ['youtube',   'YouTube',   'https://www.youtube.com/c/enparlantdebureautiqueformezvous'],
    ['orcid',     'ORCID',     'https://orcid.org/0009-0002-8059-6408'],
    ['osf',       'OSF',       'https://osf.io/user/czqkv'],
    ['zenodo',    'Zenodo',    'https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A%220009-0002-8059-6408%22'],
  ],
};
AL.footer = () => { const A = AL.AUTEUR, ext = 'target="_blank" rel="noopener me"';
  return `<div class="auteur">
    <p class="auteur-nom">${t("Conçu par")} <b>${esc(A.nom)}</b> · <a href="${A.site}" ${ext}>edu-fpar.github.io</a> · <a href="${A.depot}" ${ext}>${t("code source")}</a></p>
    <p class="auteur-liens">${A.liens.map(([id,nom,url])=>`<a class="soc soc-${id}" href="${url}" ${ext} title="${esc(nom)}"><svg class="ic" aria-hidden="true"><use href="#s-${id}"/></svg><span>${nom}</span></a>`).join('')}</p>
    <p class="auteur-note">${t("Prototype de démonstration : contenu à valider par un enseignant de comptabilité. Aucune donnée n'est envoyée : tout tourne dans le navigateur.")} ${t("Une remarque, une erreur ? Écris-moi sur LinkedIn ou Facebook avec #AccountingLab.")}</p>
  </div>`; };
/** Page d'un thème : ses jeux et leurs niveaux, export SCORM du thème entier. */
AL.renderTheme = id => {
  const th = AL.themes().find(x=>x.id===id);
  if(!th){ $('#app').innerHTML = `<div class="fb ko"><h3>${ic('x')} ${t("Thème introuvable : « {j} ».",{j:id})}</h3><p><a href="#accueil">${t("Accueil")}</a></p></div>`; return; }
  const scorm = !!window.AL_SCORM_DATA, fait = id => window.AL_SCORM && AL_SCORM.fait && AL_SCORM.fait(id);
  const titre = (g,p) => p.meta['carte_titre_'+g.id] || (g.pack===g.id && p.meta.carte_titre) || t(g.titre);
  const texte = (g,p) => p.meta['carte_'+g.id] || (g.pack===g.id && p.meta.carte) || t(g.carte);
  const L = AL.themeLook(th.id), j0 = th.jeux[0];
  const niveaux = [...new Set(th.jeux.flatMap(j=>j.packs.map(p=>p.meta.niveau)))].sort();
  const gameCard = ({g,packs},i) => { const p0=packs[0], h=AL.hashFor(g.id,p0);
    return `<div class="card home-card game-card tg-card" data-sec="${esc(g.section||'')}" style="--i:${i}">
      <a href="${h}" class="tg-main"><span class="big">${ic(g.icon)}</span><span class="tg-txt"><h2>${esc(titre(g,p0))}</h2>${g.duree?`<span class="tg-dur">${esc(t(g.duree))}</span>`:''}</span></a>
      <p>${esc(texte(g,p0))}</p>
      <div class="niv-links">${packs.map(p=>`<a class="niv-pill n${p.meta.niveau}" href="${AL.hashFor(g.id,p)}">${t(AL.NIVEAUX[p.meta.niveau])}${fait(p.id)?' ✓':''}</a>`).join('')}</div></div>`; };
  let k = 0;
  $('#app').innerHTML = `<section class="th-hero" style="--g:${L.g}">
      <span class="th-emo" aria-hidden="true">${L.e}</span><span class="th-deco d1" aria-hidden="true">${L.d[0]}</span><span class="th-deco d2" aria-hidden="true">${L.d[1]}</span>
      ${scorm?'':`<a class="th-back" href="#accueil">${ic('left')} ${t("Accueil")}</a>`}
      ${th.accroche?`<p class="th-kicker">${esc(th.titre)}</p>`:''}
      <h1>${esc(th.accroche||th.titre)}</h1>
      <p class="th-lead">${t("Les jeux de ce thème. Chaque niveau propose d'autres questions : on peut rejouer un jeu plusieurs fois.")}</p>
      <div class="th-chips"><span>${(th.jeux.length>1?t("{n} jeux", {n: th.jeux.length}):t("1 jeu"))}</span>${niveaux.map(n=>`<span>${t(AL.NIVEAUX[n])}</span>`).join('')}</div>
      ${j0?`<a class="hero-btn primary th-start" href="${AL.hashFor(j0.g.id,j0.packs[0])}">▶ ${t("Commencer par « {j} »",{j:esc(titre(j0.g,j0.packs[0]))})}</a>`:''}
    </section>
    ${AL.SECTIONS.map(([s,n])=>{ const J=th.jeux.filter(j=>j.g.section===s); return J.length?`<div class="section-sub">${t(n)}</div><div class="grid3">${J.map(j=>gameCard(j,k++)).join('')}</div>`:''; }).join('')}
    ${(()=>{ const J=th.jeux.filter(j=>!AL.SECTIONS.some(([s])=>s===j.g.section)); return J.length?`<div class="grid3">${J.map(j=>gameCard(j,k++)).join('')}</div>`:''; })()}
    ${scorm?'':`<div class="actions th-scorm"><button class="btn" id="al-scorm-theme">${ic('box')} ${t("Tout le thème en paquet SCORM (.zip)")}</button><span id="al-th-msg" class="muted"></span></div>`}`;
  document.documentElement.classList.toggle('al-calme', !!(AL.fx && !AL.fx.actif()));
  const b = $('#al-scorm-theme');
  if(b) b.onclick = async () => { const m=$('#al-th-msg'); m.textContent=t("Préparation du paquet…");
    try{ const packs=th.jeux.flatMap(j=>j.packs); download(`accounting-lab-theme-${th.id}-${AL.lang}-scorm.zip`, await AL.scormPackage(null, packs[0], 'theme', packs)); m.textContent=t("Paquet SCORM téléchargé : dépose-le tel quel dans Moodle (activité « Paquetage SCORM »)."); }
    catch(e){ m.textContent=e.message; } };
};
/* Univers visuel de chaque thème (accueil) : dégradé, emoji principal et deux emojis de décor.
   Un thème importé ou inconnu prend une couleur stable tirée de son identifiant. */
AL.THEME_LOOK = {
  boulangerie:   {e:'🥐', d:['🥖','🍞'], g:'linear-gradient(135deg,#ffb347 0%,#ff7a45 45%,#e8505b 100%)'},
  foot:          {e:'⚽', d:['🥅','🏟️'], g:'linear-gradient(135deg,#34c26a 0%,#16924a 50%,#0b5e33 100%)'},
  'foot-feminin':{e:'⚽', d:['🥅','🏅'], g:'linear-gradient(135deg,#b06cff 0%,#ec4899 100%)'},
  startup:       {e:'👟', d:['🛍️','📦'], g:'linear-gradient(135deg,#7c3aed 0%,#c026d3 55%,#f43f5e 100%)'},
  jeunes:        {e:'🎧', d:['📱','🎮'], g:'linear-gradient(135deg,#22d3ee 0%,#3b82f6 60%,#4f46e5 100%)'},
  entreprise:    {e:'🏢', d:['📊','💼'], g:'linear-gradient(135deg,#64748b 0%,#2f5bea 100%)'},
  fff:           {e:'🏆', d:['💶','🏟️'], g:'linear-gradient(135deg,#1e3a8a 0%,#2f5bea 55%,#dc2626 100%)'},
};
AL.themeLook = id => { if(AL.THEME_LOOK[id]) return AL.THEME_LOOK[id];
  let h=0; for(const c of String(id)) h=(h*31+c.charCodeAt(0))%360;
  return {e:'📒', d:['✨','📎'], g:`linear-gradient(135deg,hsl(${h} 75% 55%),hsl(${(h+40)%360} 70% 42%))`}; };
AL.renderHome = () => {
  const G = AL.visibles().sort((a,b)=>(a.ordre||0)-(b.ordre||0));
  const card = g => { const p = g.sansContenu?null:AL.choosePack(g,{});
    return `<a class="card home-card game-card" data-sec="${esc(g.section||'')}" href="#${g.id}"><div class="big">${ic(g.icon)}</div><h2>${esc((p&&(p.meta['carte_titre_'+g.id]||(g.pack===g.id&&p.meta.carte_titre)))||t(g.titre))}</h2><p>${esc((p&&(p.meta['carte_'+g.id]||(g.pack===g.id&&p.meta.carte)))||t(g.carte))}</p><span class="tag">${esc(t(g.duree))}</span></a>`; };
  const T = AL.themes();
  const themeCard = (th,i) => { const L = AL.themeLook(th.id);
    const niv = [...new Set(th.jeux.flatMap(j=>j.packs.map(p=>p.meta.niveau)))].sort().map(n=>t(AL.NIVEAUX[n])).join(', ');
    return `<a class="th-card" href="#theme/${esc(th.id)}" style="--g:${L.g};--i:${i}">
    <div class="th-cover"><span class="th-emo" aria-hidden="true">${L.e}</span><span class="th-deco d1" aria-hidden="true">${L.d[0]}</span><span class="th-deco d2" aria-hidden="true">${L.d[1]}</span>
      ${th.accroche?`<p class="th-kicker">${esc(th.titre)}</p>`:''}<h2>${esc(th.accroche||th.titre)}${th.importe?' ★':''}${th.langue!==AL.lang?` <span class="th-lang">${th.langue.toUpperCase()}</span>`:''}</h2></div>
    <div class="th-body"><div class="th-games">${th.jeux.map(j=>`<span title="${esc(t(j.g.titre))}">${ic(j.g.icon)}</span>`).join('')}</div>
      <div class="th-foot"><span>${(th.jeux.length>1?t("{n} jeux", {n: th.jeux.length}):t("1 jeu"))} · ${niv}</span><span class="th-go">${t("C'est parti")} ${ic('right')}</span></div></div></a>`; };
  const intro = !window.AL_SCORM_DATA;   // js/intro-launcher.js est chargé après AL.start()
  $('#app').innerHTML = `<section class="al-hero">
      <div class="al-hero-txt">
        <p class="al-hero-kick">Accounting Lab</p>
        <h1>${t("La compta,")}<br><em>${t("ça se joue.")}</em></h1>
        <p class="al-hero-sub">${t("Des exercices courts pour s'entraîner à ce que le logiciel comptable ne fait pas à ta place : <b>repérer une erreur</b>, <b>choisir et défendre une méthode</b>, <b>rattacher une opération à la bonne année</b>.")}</p>
        <div class="al-hero-cta"><button class="hero-btn primary" type="button" id="al-hero-go">${t("Choisis un thème")} ${ic('down')}</button>
          ${intro?`<button class="hero-btn" type="button" id="al-hero-intro">🎬 ${t("Voir l'intro (28 s)")}</button>`:''}</div>
      </div>
      <div class="al-hero-art" aria-hidden="true">
        <div class="stk stk-card"><span class="stk-ico">💻</span><b>${t("Ordinateur portable")}</b><span class="stk-amt">${t("1 100 €")}</span><span class="stk-stamp">${t("Immo")} ✓</span></div>
        <div class="stk stk-max"><span class="stk-live">MAX · LIVE</span><span class="stk-rate">${t("❌ Raté")}</span><span>${t("LA FARINE ! C'est du 601 ! 😱")}</span></div>
        <div class="stk stk-bubble">${t("18 000 € de bénéfice… et 400 € sur mon compte ?!")}</div>
        <span class="stk stk-score">⭐ 3 / 3</span>
        <span class="stk-emo e1">🎡</span><span class="stk-emo e2">🥐</span><span class="stk-emo e3">⚽</span><span class="stk-emo e4">🔥</span>
      </div>
    </section>
    <h2 class="home-h" id="al-themes">${t("Choisis un thème")}</h2><div class="th-grid">${T.map(themeCard).join('')}</div>
    <h2 class="home-h">${t("Ou choisis un jeu")}</h2>
    ${AL.SECTIONS.map(([s,n],i)=>{ const L=G.filter(g=>g.section===s); return L.length?`<div class="section-sub">${t(n)}</div><div class="grid3">${L.map(card).join('')}</div>`:''; }).join('')}
    <div class="section-title">${t("Pour les enseignants")}</div>
    <div class="card prof-card"><h2>${ic('up')} ${t("Créer ou importer un contenu")}</h2>
      <p>${t("Chaque jeu lit un fichier markdown. Demande-le à ton IA avec la skill <a href=\"{skill}\" download>accounting-lab-contenus</a>, puis dépose-le ici : le jeu est reconnu tout seul (ligne « jeu: » de l'en-tête). Le contenu reste dans ce navigateur ; « Partager » donne ensuite un lien ou un paquet SCORM.",{skill:'skill/accounting-lab-contenus.skill'})}</p>
      <p>${t("Pour partir d'un exemple : ouvre un jeu, puis « Importer » › « Télécharger le modèle ».")}</p>
      <div class="actions"><button class="btn primary" id="al-home-import">${ic('up')} ${t("Importer un contenu")}</button></div></div>`;
  $('#al-home-import').onclick = () => AL.importDialog(null);
  $('#al-hero-go').onclick = () => $('#al-themes').scrollIntoView({behavior: AL.fx && AL.fx.actif() ? 'smooth' : 'auto'});
  if($('#al-hero-intro')) $('#al-hero-intro').onclick = e => { if(window.AccountingLabIntro) window.AccountingLabIntro.open(e.currentTarget); else location.href='intro.html?lang='+AL.lang; };
  document.documentElement.classList.toggle('al-calme', !!(AL.fx && !AL.fx.actif()));   // Réglages › Animations : non
};
