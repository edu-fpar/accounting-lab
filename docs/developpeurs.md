# Accounting Lab — notes pour les développeurs

Application 100 % navigateur, sans dépendance ni étape de compilation (sauf `node tools/build.js` pour recopier les contenus).
Ouvrir `index.html` directement, ou `node tools/serve.js` → http://localhost:8765/.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | page, pictogrammes SVG (`<symbol id="i-…">`), ordre de chargement des scripts |
| `css/app.css` | styles (jour / nuit via `[data-theme="dark"]`) |
| `js/core.js` | socle : utilitaires, langues, lecteur markdown, catalogue des contenus, routage, barre d'outils, import, partage |
| `js/games/<jeu>.js` | un jeu par fichier, enregistré par `AL.game()` |
| `js/i18n-en.js`, `js/i18n-es.js` | traductions de l'interface (clé = texte français) |
| `js/packs.js` | **généré** : contenus intégrés (copie de `contenus/`) |
| `js/scorm.js` | export d'un jeu + contenu en paquet SCORM |
| `contenus/<langue>/<jeu>/<theme>-n<niveau>.md` | contenus intégrés (source) |
| `docs/format-contenus/` | format des contenus, un fichier par jeu |
| `tools/` | `build.js` (contenus → js/packs.js), `verifier.js` (vérifie les contenus sans navigateur), `serve.js`, `i18n-check.js` (textes à traduire), `captures.mjs` (captures par langue), `skill.js` (met à jour la skill et son archive) |
| `skill/accounting-lab-contenus/` | skill pour qu'une IA écrive des contenus (références et exemples recopiés par `node tools/skill.js`) |
| `en/`, `es/` | pages d'entrée avec aperçu Open Graph par langue, qui renvoient vers `../?lang=xx` |

## Écrire un jeu

Modèle : `js/games/swipe.js`. Tout le fichier est dans une fonction anonyme `(function(){ … })();` : rien ne fuit dans l'espace global.

```js
AL.game('swipe', {
  icon:'hand',              // pictogramme de index.html
  section:'mobile',         // 'classique' | 'mobile' | 'fun' | 'canevas'
  ordre:10,                 // ordre dans le menu et l'accueil
  titre:"Charge ou immo ?", // textes FRANÇAIS : traduits à l'affichage par t()
  court:"Charge ou immo ?", // libellé court du menu (facultatif)
  carte:"…", duree:"≈ 5 min · glisser",
  pack:'swipe',             // type de contenu lu (par défaut : l'identifiant du jeu)
  load(pack){ … },          // lit pack.doc, remplit les données du jeu, REMET L'ÉTAT À ZÉRO ; lève une Error lisible si le contenu est faux
  render(ctx){ … },         // dessine dans #app ; ctx = {pack, data, etape}
  sansContenu:false,        // vrai pour un jeu sans contenu importable
});
```

### Contenu lu : `pack.doc`

`AL.md.parse(md)` renvoie :

```js
{ meta:{jeu, theme, theme_titre, niveau, langue, titre, devise, …},
  intro:{texte, champs, choix, tableaux, liste},          // avant la première section
  special:{bilan:{…}, aide:{…}},                          // sections « ## @nom »
  items:[{titre, champs:{cle:'valeur'}, choix:[{t, ok, x}], tableaux:[[cellules…]…], liste:[…], texte, sous:[{titre, …}], sousParNom(nom)}] }
```

Aides : `AL.n(v)` (nombre tolérant), `AL.list(v)` (liste « a, b »), `AL.bool(v)`, `AL.md.html(texte)` (paragraphes et listes → HTML sûr), `AL.md.inline(texte)`.

### Règles

- **Tous les textes d'interface passent par `t("Texte français")`**, avec des variables `t("Carte {i} sur {n}", {i, n})`. Pas de concaténation de morceaux de phrase : une phrase entière par clé (l'ordre des mots change selon la langue). Le HTML simple est permis dans la clé (`<b>`).
- **Ne jamais nommer une variable locale `t`** : elle masquerait la fonction de traduction (erreur « Cannot access 't' before initialization »). Pour le temps : `tm`, `time`.
- Textes **propres au thème** (noms, histoire, explications, commentaires de Max…) : dans le contenu markdown, pas dans le code.
- Montants : `eur(n)` (devise de la langue ou du contenu, arrondi), `eur2(n)` (au centime, avec devise), `eurS(n)` (signé), `num(n)` (2 décimales, vide si 0), `fmt(n)` (entier sans devise), `curSym()`. Jamais `' €'` ni `toLocaleString('fr-FR')` en dur.
- Étapes : si le jeu a des étapes, appeler `AL.setEtape(n)` (1, 2, 3… ; `null` à la fin) quand l'étape change, et lire `ctx.etape` dans `render`.
- Résultat (SCORM) : `AL.result({score, max, done:true})` quand le jeu est fini.
- Jeu actif : `AL.current && AL.current.id==='balance'` (ne pas comparer `location.hash`, qui contient maintenant thème, niveau et étape).
- Clavier : affecter `keyHandler = e => {…}` (remis à `null` à chaque changement de page).
- Ne pas toucher à `#bar` (barre d'outils) ; dessiner uniquement dans `#app`.
- Réactions comiques : `AL.fx.essai(element, numeroEssai, juste)` (confettis triples au 1er essai, simples au 2e, smiley « Enfin ! » ensuite ; mauvaise réponse : le chien en humour « trash », sinon l'élément tremble). Respecte les réglages (`AL.prefs` : animations, humour) ; autres effets : `AL.fx.confettis(n)`, `crotte(el)`, `penaud(texte)`, `secoue(el)`.

## Traductions

`node tools/i18n-check.js` liste les clés `t("…")` du code absentes de `js/i18n-en.js` / `js/i18n-es.js`.
Les contenus se traduisent en recopiant le fichier dans `contenus/en/…` ou `contenus/es/…`, en changeant `langue:` et en **adaptant la comptabilité au pays** (plan comptable espagnol PGC 2007 ; Royaume-Uni : FRS 102, intitulés de comptes sans numéros).
