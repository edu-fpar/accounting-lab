# trio — Trio compta

Jeu de type « trois à la suite » : l'étudiant échange deux cases voisines pour aligner **trois éléments de la même famille** (actif, passif, charges, produits…). Les cases n'ont pas de couleur : il faut savoir à quelle famille appartient chaque élément.

- En-tête : paramètres facultatifs de la partie.

| Champ d'en-tête | Par défaut | Rôle |
|---|---|---|
| `taille` | `7` | nombre de cases par côté (5 à 9) |
| `coups` | `25` | nombre de coups de la partie |
| `objectif` | `9` | éléments à ranger dans **chaque** famille pour gagner |

- `## @astuce` (facultatif) : une phrase ajoutée à « Comment jouer » (les pièges du thème).
- `## @bilan` (facultatif) : texte affiché à la fin de la partie, gagnée ou perdue.
- Une section `## Nom de la famille` par famille (3 à 6 familles) :

| Champ | Obligatoire | Rôle |
|---|---|---|
| `document` | oui | document où la famille apparaît (`Bilan`, `Compte de résultat`…) ; le classeur regroupe les familles par document, dans l'ordre du fichier |
| `icone_document` | non | emoji placé devant le nom du document dans le classeur (📸, 🎬…) |
| `couleur` | oui | couleur de la famille, code hexadécimal (`#2f6fe0`) |
| liste `- emoji libellé` | oui | un élément par ligne : un emoji, une espace, puis le libellé |

Pas d'étapes (`?etape=`). Résultat (SCORM) : éléments rangés (au plus `objectif` par famille) sur `objectif` × nombre de familles.

Conseils : prévoir 4 à 6 éléments par famille ; glisser des **paires pièges** (« Loyer payé » / « Loyer reçu ») ; libellés courts (deux ou trois mots), car les cases sont petites sur téléphone.

```markdown
## @astuce
Attention aux pièges : « Loyer payé » et « Loyer reçu » ne sont pas de la même famille.

## Actif
document: Bilan
icone_document: 📸
couleur: #2f6fe0

- 🚚 Camionnette
- 💻 Ordinateur
- 📦 Stock de farine

## Charges
document: Compte de résultat
icone_document: 🎬
couleur: #e8590c

- 💡 Électricité
- 🏠 Loyer payé
```
