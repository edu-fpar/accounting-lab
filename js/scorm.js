/* =========================================================
   Accounting Lab — export d'un jeu et de son contenu en paquet SCORM 1.2 (.zip)
   ---------------------------------------------------------
   Le paquet contient l'appli (index.html, css, js), le contenu choisi
   (js/scorm-data.js : intégré, importé par l'enseignant ou par l'étudiant)
   et le dialogue avec la plateforme (js/scorm-runtime.js).
   Dans le paquet, seul le jeu exporté est affiché (pas de menu).
   Aucune dépendance : le zip est écrit ici (repris de Capital Lab).
   ========================================================= */
(function(){
'use strict';
/* ---------- zip ---------- */
const CRC = (() => { const tb = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; tb[n] = c >>> 0; } return tb; })();
const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
async function deflate(b){ if(!window.CompressionStream) return null;
  try{ return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); }catch(e){ return null; } }
/** files : [{name, data (texte ou Uint8Array)}] → Blob zip */
AL.zip = async function(files){
  const enc = new TextEncoder(), parts = [], central = [];
  const d = new Date(), time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
  const date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  let offset = 0;
  for (const f of files) {
    const name = enc.encode(f.name), raw = typeof f.data === 'string' ? enc.encode(f.data) : f.data;
    const crc = crc32(raw), z = await deflate(raw), useZ = z && z.length < raw.length, body = useZ ? z : raw;
    const head = (sig, extra) => { const h = new DataView(new ArrayBuffer(extra ? 46 : 30)); let p = 0;
      const u32 = v => { h.setUint32(p, v, true); p += 4; }, u16 = v => { h.setUint16(p, v, true); p += 2; };
      u32(sig); if (extra) u16(20); u16(20); u16(0x0800); u16(useZ ? 8 : 0); u16(time); u16(date);
      u32(crc); u32(body.length); u32(raw.length); u16(name.length); u16(0);
      if (extra) { u16(0); u16(0); u16(0); u32(0); u32(offset); }
      return new Uint8Array(h.buffer); };
    const local = head(0x04034b50, false);
    parts.push(local, name, body); central.push(head(0x02014b50, true), name);
    offset += local.length + name.length + body.length;
  }
  const cdSize = central.reduce((s, b) => s + b.length, 0), end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
  end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
  return new Blob(parts.concat(central, [new Uint8Array(end.buffer)]), { type: 'application/zip' });
};

/* ---------- manifeste SCORM 1.2 ---------- */
const xml = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
AL.scormManifest = (title, files) => `<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="accounting-lab-${Date.now().toString(36)}" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>
  <organizations default="ORG">
    <organization identifier="ORG"><title>${xml(title)}</title>
      <item identifier="ITEM" identifierref="RES"><title>${xml(title)}</title><adlcp:masteryscore>50</adlcp:masteryscore></item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="RES" type="webcontent" adlcp:scormtype="sco" href="index.html">
${files.map(f => `      <file href="${xml(f)}"/>`).join('\n')}
    </resource>
  </resources>
</manifest>
`;

/* ---------- paquet ---------- */
/** Lit un fichier de l'appli : à côté de la page, sinon sur le site public (page ouverte depuis le disque). */
async function fetchText(p){
  for (const b of ['', AL.publicBase]) {
    try { const r = await fetch(b + p, { cache: 'no-cache' }); if (r.ok) return await r.text(); } catch (e) { /* base suivante */ }
  }
  throw new Error(t("Fichier introuvable : {f}. Ouvre l'appli depuis son site (ou node tools/serve.js) pour exporter.", { f: p }));
}
/** g : jeu (null pour un thème), p : contenu de départ, portee : 'niveau' | 'jeu' | 'theme',
    packs : contenus embarqués (par défaut [p]) → Blob du paquet SCORM */
AL.scormPackage = async function(g, p, portee = 'niveau', packs = [p]){
  packs = [...new Map(packs.map(x => [x.id, x])).values()];   // messages et live partagent le même contenu
  let html = await fetchText('index.html');
  const assets = [];
  html.replace(/<(?:script|link)\b[^>]*(?:src|href)="((?:js|css)\/[^"?#]+)"/g, (m, f) => { assets.push(f); return m; });
  const title = portee === 'theme' ? `${p.meta.theme_titre}`
    : portee === 'jeu' ? `${t(g.titre)} · ${p.meta.theme_titre}`
    : `${p.meta.titre || t(g.titre)} · ${p.meta.theme_titre} · ${t(AL.NIVEAUX[p.meta.niveau])}`;
  html = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${xml(title)} — Accounting Lab</title>`)
    .replace(/<link rel="canonical"[^>]*>\n?/, '')
    .replace(/<html lang="[^"]*">/, `<html lang="${AL.lang}">`)
    .replace('<script src="js/core.js"></script>', `<script>try{localStorage.setItem('al-lang','${AL.lang}')}catch(e){}</script>\n<script src="js/core.js"></script>`)
    .replace('<script>AL.start();</script>', '<script src="js/scorm-data.js"></script>\n<script src="js/scorm-runtime.js"></script>\n<script>AL.start();</script>');
  const files = [{ name: 'index.html', data: html }];
  for (const f of assets.concat('js/scorm-runtime.js')) files.push({ name: f, data: await fetchText(f) });
  const data = { portee, jeu: g ? g.id : null, theme: p.meta.theme, depart: p.id, lang: AL.lang, titre: title, packs: packs.map(x => x.md) };
  files.push({ name: 'js/scorm-data.js', data: "/* Contenu embarqué par l'export SCORM d'Accounting Lab. */\nwindow.AL_SCORM_DATA = " + JSON.stringify(data) + ';\n' });
  return AL.zip([{ name: 'imsmanifest.xml', data: AL.scormManifest(title, files.map(f => f.name)) }].concat(files));
};
})();
