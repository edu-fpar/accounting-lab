# tours — Les tours du bilan

Plusieurs bilans en 3D : pour chaque année, une tour d'actif et une tour de passif, les années alignées en profondeur. L'étudiant fait tourner la scène, touche un étage pour voir ses montants d'une année à l'autre, et lit des questions avec leur réponse.

- Introduction (avant la première section) : texte affiché sous le titre.
- En-tête, champs facultatifs propres au jeu :

| Champ | Rôle |
|---|---|
| `actif` | légende d'un poste d'actif sélectionné (par défaut « Actif : ce que l'entreprise a ») |
| `passif` | légende d'un poste de passif (par défaut « Passif : d'où ça vient ») |
| `echelle` | total qui correspond à la hauteur maximale d'une tour (par défaut : plus gros total, arrondi au millier supérieur) |

- `## @postes` : un tableau des postes, dans l'ordre d'empilement (du bas vers le haut).

| Colonne | Rôle |
|---|---|
| `cle` | identifiant court, un mot |
| `nom` | nom affiché sur l'étage, dans la légende et dans le tableau |
| `cote` | `A` (actif) ou `P` (passif) |
| `couleur` | couleur de l'étage (`#5b7cfa`) |

- `## @annees` : un tableau, une ligne par poste (sa `cle` ou son `nom`), **une colonne par année** ; l'en-tête de chaque colonne est le libellé de l'année (`N-2`, `2024`…). Un poste absent vaut 0. Pour chaque année, le total de l'actif doit être égal au total du passif.
- Une section `## Question ?` par question : le titre est la question, le texte libre la réponse (dépliable).

Étapes : pas d'étapes.

```markdown
## @postes
| cle | nom | cote | couleur |
|---|---|---|---|
| immo | Immobilisations | A | #5b7cfa |
| treso | Trésorerie | A | #2f9e6a |
| cp | Capitaux propres | P | #8b5cf6 |
| emprunt | Emprunts | P | #e0607e |

## @annees
| poste | N-1 | N |
|---|---|---|
| immo | 2000 | 11600 |
| treso | 8000 | 400 |
| cp | 4000 | 12000 |
| emprunt | 6000 | 0 |

## En quelle année le four a-t-il été acheté ?

En N : l'étage des immobilisations grimpe d'un coup.
```
