# balance — La balance du bilan

Une balance à deux plateaux : à gauche ce que l'entreprise **a** (actif), à droite **d'où ça vient** (passif). Pour chaque opération, l'étudiant fait glisser les bons jetons sur le bon plateau, puis valide ; si c'est juste, la balance reste droite et les blocs s'empilent d'une opération à l'autre.

- Introduction (avant la première section) : consigne affichée sous le titre.
- En-tête, champs facultatifs propres au jeu :

| Champ | Rôle |
|---|---|
| `gauche` | légende du plateau de gauche (par défaut « Ce que l'entreprise a ») |
| `droite` | légende du plateau de droite (par défaut « D'où ça vient ») |
| `final` | texte du bandeau une fois toutes les opérations faites (par défaut « Bilan final ») |
| `echelle` | montant qui correspond à 150 px de hauteur de bloc (par défaut : calculé d'après le plateau le plus chargé) |

- `## @postes` : un tableau des postes que peuvent porter les jetons.

| Colonne | Rôle |
|---|---|
| `cle` | identifiant court, un mot (`banque`, `capital`…), repris dans les opérations |
| `nom` | nom affiché sur le jeton et sur le bloc |
| `cote` | `A` (actif, à gauche), `P` (passif, à droite) ou `CR` (compte de résultat : un piège, il n'a pas sa place dans le bilan) |
| `couleur` | couleur du jeton et du bloc (`#2f9e6a`) |

- `## @bilan` (facultatif) : texte ajouté au message final.
- Une section `## Énoncé de l'opération` par opération, avec un tableau des jetons proposés, dans l'ordre d'affichage :

| Colonne | Rôle |
|---|---|
| `poste` | clé d'un poste de `@postes` |
| `montant` | montant signé : `20000`, `-12000` (un jeton négatif est dessiné en pointillés) |
| `bon` | `oui` pour les jetons à poser ; vide pour les leurres |

Le texte libre sous le tableau est l'explication affichée quand l'opération est juste.
Vérifications à la lecture : au moins un bon jeton, aucun bon jeton `CR`, et les bons jetons s'équilibrent (somme côté actif = somme côté passif).

Étapes (`?etape=n`) : la n-ième opération, avec les blocs des opérations précédentes déjà posés.
Résultat (SCORM) : nombre d'opérations réussies sans « Voir la solution », sur le nombre d'opérations.

```markdown
## @postes
| cle | nom | cote | couleur |
|---|---|---|---|
| banque | Argent en banque | A | #2f9e6a |
| materiel | Four | A | #5b7cfa |
| emprunt | Emprunt | P | #e0607e |
| charges | Charges | CR | #868e96 |

## Elle achète un four à 12 000 €, payé tout de suite par virement.
| poste | montant | bon |
|---|---|---|
| charges | 12000 | |
| materiel | 12000 | oui |
| emprunt | -12000 | |
| banque | -12000 | oui |

Les deux jetons vont du MÊME côté ! L'argent devient un four : la gauche change de forme, son total ne bouge pas.
```
