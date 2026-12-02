# webtoon — Où est passé l'argent ?

Une histoire en cases à faire défiler. Une entreprise a fait un **bénéfice**, mais son **compte en banque** a baissé. L'étudiant joue le ou la stagiaire du cabinet comptable et mène l'enquête en trois choix :

1. **@fuites** : trouver les opérations qui ont fait sortir de l'argent sans faire baisser le bénéfice (achat d'une immobilisation payée comptant, clients qui n'ont pas encore payé, stock pas encore vendu, emprunt remboursé…). Un premier graphique en cascade part du bénéfice et retire ces sorties d'argent : le compte « calculé » ne tombe pas juste.
2. **@ecart** : trouver d'où vient l'écart, une charge qui ne fait pas sortir d'argent (en général l'amortissement). Un second graphique en cascade tombe juste.
3. **@conseil** : donner un conseil au client ; il réagit.

Le déroulé est fixe. Le contenu fournit l'entreprise, les personnages, les montants et tous les textes.

## En-tête

En plus des champs communs (`jeu: webtoon`, `theme`, `theme_titre`, `titre`, `niveau`, `langue`, `devise`, `carte`, `description`…) :

| Champ | Obligatoire | Rôle |
|---|---|---|
| `benefice` | oui | bénéfice de l'exercice |
| `tresorerie_debut`, `tresorerie_fin` | oui | solde du compte en banque au début et à la fin |
| `titre_affiche` | non | titre de la première case ; ` / ` passe à la ligne (`OÙ EST PASSÉ / L'ARGENT ?`) |
| `episode` | non | étiquette sous le titre (par défaut « ÉPISODE 1 ») |
| `entreprise` | non | nom affiché sur le résultat de l'année |
| `lieu` | non | décor de l'entreprise : `boulangerie`, `stade`, `chambre`, `atelier` |
| `client`, `conseiller` | non | prénoms (utilisables dans les textes : `{client}`, `{conseiller}`) |
| `client_coiffure` | non | `court`, `long`, `chignon`, `boucles`, `foulard` |
| `client_peau`, `client_cheveux`, `client_tenue` | non | couleurs (`#f1c7a1`) |
| `client_accessoires` | non | liste parmi `tablier`, `blazer`, `hoodie`, `lunettes` |
| `conseiller_…` | non | mêmes champs pour la conseillère (par défaut : Inès, du cabinet) |

Dans tous les textes : `**gras**`, `*italique*`, et `{nom}` = prénom choisi par l'étudiant.

## Sections

- `## @debut` : les quatre premières cases.
  `c1_bulle`, `c1_legende` (le client, la nuit) · `c2_legende`, `c2_resultat`, `c2_banque` (le résultat et l'appli de la banque) · `c3_conseiller`, `c3_moi` · `c4_conseiller`, `c4_legende`.
- `## @fuites` : `titre`, `texte` ; les choix (`- [x]` pour une vraie fuite, `- [ ]` sinon), chacun avec sa réponse indentée sur la ligne suivante ; `moi`, `conseiller` (case après le choix) ; `calcul_titre` (titre du premier graphique) ; `moi_choc` (« ça ne colle pas ! ») ; un tableau **une ligne par fuite cochée** :

  ```markdown
  | ligne 1 | ligne 2 | montant |
  |---|---|---|
  | Four | payé | -12000 |
  ```
  Les montants sont négatifs (argent sorti ou pas encore rentré). Le jeu calcule l'écart : `tresorerie_fin − tresorerie_debut − (benefice + fuites)`. Il doit être différent de zéro.
- `## @ecart` : `titre` ; un seul bon choix `- [x]` ; `ligne1`, `ligne2` (libellé de l'écart dans le second graphique, par exemple `Amortissement` / `(sans argent)`) ; `conseiller`, `moi` ; `calcul_titre` ; `bilan` (phrase sous le graphique).
- `## @conseil` : `titre` ; `legende`, `client`, `moi` (case chez le client) ; les choix, au moins un `- [x]`, chacun avec la réplique du client indentée en dessous.
- `## @fin` : `titre`, `psst` (affiché si le conseil choisi n'était pas le bon) ; une liste `- …` de points à retenir.

Exemple complet : `contenus/fr/webtoon/boulangerie-n1.md` (autres épisodes : `foot`, `jeunes`, `startup`).
