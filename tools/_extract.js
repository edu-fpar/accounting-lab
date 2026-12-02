// Outil ponctuel de conversion : lit une constante JavaScript d'un fichier de jeu (tableau ou objet littéral).
// Usage : const SW = require('./tools/_extract.js')('js/games/swipe.js', 'SW');
const fs = require('fs');
module.exports = (file, name) => {
  const s = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const i = s.search(new RegExp('(const|let|var) ' + name + '\\s*='));
  if (i < 0) throw new Error(name + ' introuvable');
  const start = s.indexOf('=', i) + 1;
  let d = 0, j = start, q = null;
  for (; j < s.length; j++) {
    const c = s[j];
    if (q) { if (c === '\\') { j++; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if ('[{('.includes(c)) d++;
    else if (']})'.includes(c)) { d--; if (d === 0) { j++; break; } }
  }
  return eval('(' + s.slice(start, j) + ')');
};
