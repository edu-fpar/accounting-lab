/* =========================================================
   Accounting Lab — réglages et animations comiques (AL.prefs, AL.fx)
   ---------------------------------------------------------
   Réglages (bouton ⚙ de l'en-tête, mémorisés dans ce navigateur) :
     animations : 'oui' | 'non'      (par défaut : 'non' si l'appareil demande moins de mouvement)
     humour     : 'sobre' | 'fun' | 'trash'   (par défaut : 'trash' ; 'fun' dans un paquet SCORM)
   Effets, utilisables par tous les jeux :
     AL.fx.essai(el, n, ok)  → réaction à la n-ième tentative sur l'élément el (bonne ou mauvaise)
     AL.fx.confettis(force)  → 1 : simple, 3 : triple
     AL.fx.crotte(el)        → un chien passe et laisse un souvenir sur el (humour trash)
     AL.fx.penaud(texte)     → un smiley s'en va avec une pancarte
     AL.fx.secoue(el)        → petit refus visuel
   Tout est dessiné dans un calque au-dessus de la page (aucune image, que des emojis et du CSS).
   ========================================================= */
(function(){
'use strict';
const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
AL.prefs = Object.assign({ animations: reduit ? 'non' : 'oui' }, store.get('al-prefs') || {});
const save = () => store.set('al-prefs', AL.prefs);
const anim = () => AL.prefs.animations !== 'non';
const humour = () => AL.prefs.humour || (window.AL_SCORM_DATA ? 'fun' : 'trash');   // scorm-data.js est chargé après ce fichier

/* ---------- calque ---------- */
function layer(){
  let l = document.getElementById('al-fx');
  if(!l){ l = document.createElement('div'); l.id = 'al-fx'; l.setAttribute('aria-hidden', 'true'); document.body.appendChild(l); }
  return l;
}
const el = (cls, html, css) => { const d = document.createElement('div'); d.className = cls; if(html != null) d.innerHTML = html; if(css) Object.assign(d.style, css); layer().appendChild(d); return d; };
const after = (d, ms) => setTimeout(() => d.remove(), ms);
const centre = n => { const r = n.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r }; };

/* ---------- effets ---------- */
const COULEURS = ['#ef4444','#f59e0b','#10b981','#3b82f6','#8b5cf6','#ec4899','#facc15'];
function confettis(force = 1, origine){
  if(!anim()) return;
  const n = 40 * force, W = innerWidth, H = innerHeight;
  for(let i = 0; i < n; i++){
    const o = origine || { x: W * (0.2 + 0.6 * Math.random()), y: H * 0.35 };
    const a = Math.random() * Math.PI * 2, v = 120 + Math.random() * 260 * Math.min(force, 2);
    const p = el('al-conf', null, { left: o.x + 'px', top: o.y + 'px', background: COULEURS[i % COULEURS.length],
      width: (6 + Math.random() * 6) + 'px', height: (8 + Math.random() * 10) + 'px' });
    const dx = Math.cos(a) * v, dy = Math.sin(a) * v - 220, rot = (Math.random() * 720 - 360) | 0, ms = 1300 + Math.random() * 900;
    p.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 },
               { transform: `translate(${dx}px,${dy}px) rotate(${rot / 2}deg)`, opacity: 1, offset: 0.35 },
               { transform: `translate(${dx * 1.3}px,${dy + H * 0.7}px) rotate(${rot}deg)`, opacity: 0 }],
      { duration: ms, easing: 'cubic-bezier(.2,.7,.4,1)', delay: (i / n) * 250 * force });
    after(p, ms + 300 * force);
  }
}
function secoue(n){
  if(!n || !anim()) return;
  n.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(0)' }], { duration: 380 });
}
/** Le chien arrive, s'arrête au-dessus de l'élément, et repart en laissant la crotte posée dessus. */
function crotte(n){
  if(!n) return;
  const { x, r } = centre(n);
  // la crotte reste sur l'élément (même sans animation), jusqu'au prochain affichage
  const poop = document.createElement('span'); poop.className = 'al-poop'; poop.textContent = '💩';
  if(getComputedStyle(n).position === 'static') n.style.position = 'relative';
  if(!anim()){ n.appendChild(poop); return; }
  const depuisGauche = x > innerWidth / 2, sx = depuisGauche ? -80 : innerWidth + 20, y = r.top - 46;
  const dog = el('al-dog', '🐕', { left: sx + 'px', top: y + 'px', transform: depuisGauche ? 'scaleX(-1)' : '' });
  const go = (x0, x1, ms) => dog.animate([{ left: x0 + 'px' }, { left: x1 + 'px' }], { duration: ms, fill: 'forwards', easing: 'ease-in-out' }).finished;
  go(sx, x - 24, 700).then(() => {
    dog.animate([{ transform: dog.style.transform + ' translateY(0)' }, { transform: dog.style.transform + ' translateY(6px)' }, { transform: dog.style.transform + ' translateY(0)' }], { duration: 400, iterations: 2 });
    return new Promise(ok => setTimeout(ok, 800));
  }).then(() => {
    n.appendChild(poop);
    poop.animate([{ transform: 'translateY(-30px) scale(.4)', opacity: 0 }, { transform: 'translateY(0) scale(1)', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.3,1.6,.5,1)' });
    const sortie = depuisGauche ? innerWidth + 40 : -100;
    dog.style.transform = depuisGauche ? '' : 'scaleX(-1)';
    return go(x - 24, sortie, 900);
  }).then(() => dog.remove());
}
/** Un smiley traverse l'écran avec une pancarte. */
function penaud(texte){
  if(!anim()) return;
  const y = innerHeight * 0.55;
  const s = el('al-penaud', `<span class="al-pancarte">${esc(texte)}</span><span class="al-tete">😅</span>`, { left: (innerWidth / 2 - 60) + 'px', top: y + 'px' });
  s.animate([{ transform: 'translate(0,20px)', opacity: 0 }, { transform: 'translate(0,0)', opacity: 1, offset: 0.15 },
             { transform: 'translate(0,0) rotate(-4deg)', offset: 0.45 }, { transform: `translate(${innerWidth}px,10px) rotate(6deg)`, opacity: 1 }],
    { duration: 3200, easing: 'ease-in', fill: 'forwards' });
  after(s, 3300);
}
const BRAVO = ["Bravo !", "Du premier coup !", "Propre !", "Masterclass."];
function bulle(n, texte){
  if(!anim() || !n) return;
  const { x, r } = centre(n);
  const b = el('al-bulle', esc(texte), { left: x + 'px', top: (r.top - 8) + 'px' });
  b.animate([{ transform: 'translate(-50%,0) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-22px) scale(1)', opacity: 1, offset: 0.25 }, { transform: 'translate(-50%,-50px)', opacity: 0 }], { duration: 1500 });
  after(b, 1500);
}
/**
 * Réaction standard à une tentative.
 * Bonne réponse : 1er essai → triple confettis ; 2e → confettis ; 3e et plus → smiley penaud « Enfin ! ».
 * Mauvaise : humour trash → crotte du chien sur la réponse ; sinon l'élément tremble.
 */
function essai(n, num, ok){
  const h = humour();
  if(ok){
    if(h === 'sobre') return;
    const o = n ? centre(n) : null;
    if(num <= 1){ confettis(3, o); bulle(n, t(pick(BRAVO))); }
    else if(num === 2) confettis(1, o);
    else penaud(t("Enfin !"));
  } else {
    if(h === 'trash') crotte(n); else secoue(n);
  }
}
AL.fx = { essai, confettis, crotte, penaud, secoue, bulle, actif: anim, humour };

/* ---------- réglages ---------- */
AL.reglages = () => {
  const radio = (nom, val, titre, detail) => `<label class="al-opt"><input type="radio" name="${nom}" value="${val}" ${(nom === 'humour' ? humour() : AL.prefs[nom]) === val ? 'checked' : ''}>
    <span><b>${titre}</b><small>${detail}</small></span></label>`;
  AL.dialog(`<h2>${ic('gear')} ${t("Réglages")}</h2>
    <fieldset class="al-field"><legend>${t("Animations")}</legend>
      ${radio('animations', 'oui', t("Oui"), t("Confettis, chien, smiley et autres apparitions."))}
      ${radio('animations', 'non', t("Non"), t("Rien ne bouge (conseillé si les mouvements gênent)."))}
    </fieldset>
    <fieldset class="al-field"><legend>${t("Humour")}</legend>
      ${radio('humour', 'sobre', t("Sobre"), t("Juste la correction."))}
      ${radio('humour', 'fun', t("Fun"), t("Confettis quand c'est juste, la réponse tremble quand c'est faux."))}
      ${radio('humour', 'trash', t("Trash"), t("Un chien laisse un souvenir sur les mauvaises réponses. Âmes sensibles, s'abstenir."))}
    </fieldset>
    <p class="muted" style="font-size:.85rem">${t("Les réglages restent dans ce navigateur.")} <b id="fx-ok" role="status" style="color:var(--ok,#2f9e44)"></b></p>
    <div style="display:flex;gap:.5rem;flex-wrap:wrap"><button class="btn" id="fx-test">${t("Essayer")}</button></div>`, d => {
    d.querySelectorAll('input[type=radio]').forEach(r => r.onchange = () => { AL.prefs[r.name] = r.value; save();
      const ok = d.querySelector('#fx-ok'); ok.textContent = '✓ ' + t("Réglage enregistré. « Essayer » montre l'effet."); });
    d.querySelector('#fx-test').onclick = e => { const b = e.currentTarget; const n = (b._n = (b._n || 0) + 1) % 4;
      if(n === 1) essai(b, 1, true); else if(n === 2) essai(b, 1, false); else if(n === 3) essai(b, 2, true); else essai(b, 3, true); };
  });
};
})();
