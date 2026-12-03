/* Accounting Lab – vidéo de présentation (intro.html) dans l'application (même principe que Capital Lab).
 *
 * - Bouton « 🎬 » dans le bandeau, à côté des réglages : revoir la vidéo à tout moment.
 * - Première visite : la vidéo s'ouvre d'elle-même, une seule fois (clé accounting-lab.introSeen).
 *   Jamais quand on arrive par un lien précis (#swipe/…, #theme/…, ?src=…), ni dans un paquet SCORM,
 *   ni avec ?intro=0, ni sous un navigateur piloté (captures, tests).
 * - La vidéo est affichée dans une iframe (intro.html?embed=app), dans la langue de l'appli,
 *   en 9:16 sur un téléphone tenu droit. Elle demande sa fermeture par postMessage
 *   ({ accountingLab: "intro-close" }) : « Passer l'introduction », « Commencer » ou Échap.
 */
(function (global) {
  'use strict';
  if (global.AL_SCORM_DATA) return;   // paquet SCORM : pas de vidéo

  const KEY = 'accounting-lab.introSeen';
  const t = (s) => (global.AL && global.AL.t ? global.AL.t(s) : s);
  const lang = () => (global.AL && global.AL.lang) || 'fr';
  let overlay = null, opener = null;

  function open(from) {
    if (overlay) return;
    opener = from || document.activeElement;
    try { global.localStorage.setItem(KEY, '1'); } catch (e) { /* stockage indisponible */ }
    overlay = document.createElement('div');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', t('Vidéo de présentation'));
    overlay.style.cssText = 'position:fixed;inset:0;z-index:10000;background:#10163a';
    const portrait = global.innerHeight > global.innerWidth * 1.15;
    const frame = document.createElement('iframe');
    frame.src = 'intro.html?embed=app&lang=' + lang() + (portrait ? '&format=9x16' : '');
    frame.title = t('Vidéo de présentation');
    frame.allow = 'autoplay; fullscreen';
    frame.style.cssText = 'width:100%;height:100%;border:0;display:block';
    overlay.appendChild(frame);
    document.body.appendChild(overlay);
    document.documentElement.style.overflow = 'hidden';
    frame.addEventListener('load', () => { try { frame.contentWindow.focus(); } catch (e) { /* rien */ } });
  }

  function close() {
    if (!overlay) return;
    overlay.remove(); overlay = null;
    document.documentElement.style.overflow = '';
    if (opener && opener.focus) opener.focus();
  }

  global.addEventListener('message', (e) => {
    const same = e.origin === global.location.origin || (global.location.protocol === 'file:' && e.origin === 'null');
    if (same && e.data && e.data.accountingLab === 'intro-close') close();
  });
  global.addEventListener('keydown', (e) => { if (overlay && e.key === 'Escape') close(); });

  function addButton() {
    const ref = document.getElementById('reglages');
    if (!ref || document.getElementById('btn-intro')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'btn-intro'; b.className = 'icon-btn intro-btn';
    b.title = t('Revoir la vidéo de présentation');
    b.setAttribute('aria-label', b.title);
    b.textContent = '🎬';
    b.addEventListener('click', () => open(b));
    ref.parentNode.insertBefore(b, ref);
  }

  function shouldAutoOpen() {
    try { if (global.localStorage.getItem(KEY)) return false; } catch (e) { return false; }
    if (global.navigator.webdriver) return false;
    const h = global.location.hash;
    if (h && h.length > 1 && h !== '#accueil') return false;
    const p = new URLSearchParams(global.location.search);
    return !p.has('src') && p.get('intro') !== '0';
  }

  function start() { addButton(); if (shouldAutoOpen()) open(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  global.AccountingLabIntro = { open, close };
})(window);
