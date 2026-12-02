# roue — La roue des comptes

Une roue à alvéoles, entourée de **tuyaux** (un par compte ou catégorie). Des **billes** (postes comptables) sortent du centre et se logent dans les alvéoles. L'étudiant fait tourner la roue (doigt, souris ou flèches du clavier), amène une bille face au bon tuyau et l'envoie d'une pichenette vers l'extérieur (ou d'un tap / clic quand elle est alignée, ou `Entrée`).

- Bille juste : 10 points (5 si elle avait déjà été mal placée), explication affichée.
- Bille fausse : elle revient plus tard (remise dans la file), avec la bonne réponse et l'explication.
- **Bonus** (+20) quand la règle de bonus de la manche est respectée.
- Un fichier contient une ou plusieurs **manches**, qui s'enchaînent automatiquement quand l'objectif est atteint. À la fin du fichier, le niveau suivant du même thème s'ouvre tout seul (après un compte à rebours qu'on peut arrêter).

## Structure

- Introduction (avant la première section) : l'histoire, affichée sous le titre.
- `## @bilan` : texte affiché à la fin du niveau (facultatif).
- Une section `## Titre de la manche` par manche, dans l'ordre :

| Champ | Obligatoire | Rôle |
|---|---|---|
| `tuyaux` | oui | 2 à 8 noms de tuyaux, séparés par des virgules. Le premier est en haut, les autres suivent dans le sens des aiguilles d'une montre |
| `bonus` | non | règle de bonus (voir ci-dessous) |
| `bonus_texte` | non | texte affiché quand le bonus tombe (par défaut « Bonus ! ») |
| `objectif` | non | nombre de billes justes pour finir la manche (par défaut : toutes) |
| texte libre | conseillé | consigne de la manche, affichée à côté de la roue |
| tableau | oui | les billes, une ligne par bille |

Colonnes du tableau (la première ligne est l'en-tête, l'ordre des colonnes est libre) :

| Colonne | Obligatoire | Rôle |
|---|---|---|
| `bille` | oui | texte de la bille (court : 2 lignes d'environ 15 caractères sur téléphone) |
| `tuyau` | oui | le bon tuyau : son nom, ou son premier mot (`6` pour `6 Charges`) ; majuscules et accents indifférents |
| `montant` | non | montant, ajouté au total du tuyau quand la bille y entre (nécessaire pour un bonus qui compare des tuyaux) |
| `explication` | conseillé | phrase courte affichée après la réponse, juste ou fausse |

Les billes sortent dans l'ordre du tableau ; trois au plus sont sur la roue en même temps, l'étudiant choisit laquelle envoyer.

## Règles de bonus

| Règle | Bonus quand… |
|---|---|
| `Actif = Passif` | la condition **devient** vraie après une bille juste (totaux des montants par tuyau) |
| `Actif immobilisé + Actif circulant = Capitaux propres + Dettes` | idem, avec des sommes de tuyaux |
| `Produits > Charges` | idem ; opérateurs `=`, `>`, `<`, `>=`, `<=` |
| `serie 5` | toutes les 5 billes justes d'affilée |
| `aucun` | jamais |

Sans ligne `bonus:` : équilibre des deux tuyaux (`Premier = Second`) s'il y a exactement deux tuyaux et un montant pour chaque bille ; sinon pas de bonus.

Pour que l'équilibre tombe de temps en temps, choisir des montants qui s'équilibrent par petits groupes (ex. capital 30 000 = four 18 000 + banque 12 000).

Étapes (`?etape=n`) : la n-ième manche.

```markdown
## Actif ou passif ?
tuyaux: Actif, Passif
bonus: Actif = Passif
bonus_texte: Bilan équilibré !

Ce que la boulangerie possède, ou ce qu'elle doit ?

| bille | tuyau | montant | explication |
|---|---|---|---|
| Apport de Léa (capital) | Passif | 30000 | Le capital est une ressource : passif. |
| Four à pain | Actif | 18000 | Un bien qui sert plusieurs années : actif. |
| Argent sur le compte bancaire | Actif | 12000 | L'argent disponible est un actif. |
```

Progression conseillée : niveau 1 = 2 tuyaux (actif / passif, charges / produits, débit / crédit) ; niveau 2 = 4 tuyaux (parties du bilan ou du compte de résultat) ; niveau 3 = 6 à 8 tuyaux (classes ou comptes du plan comptable).
