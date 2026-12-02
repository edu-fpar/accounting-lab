# cles — Clés de répartition

Une entreprise fabrique plusieurs produits et partage des **charges communes** entre eux. L'étudiant choisit une clé de répartition pour chaque charge (ou une seule pour tout), arrête un produit, et regarde le résultat de chaque produit changer… alors que celui de l'entreprise ne bouge pas.

Les données sont des **tableaux** dans des sections spéciales ; la colonne `code` est un identifiant court (lettres, sans espace) qui relie les tableaux entre eux.

- Introduction (avant la première section) : texte affiché sous le titre.
- `## @produits` (obligatoire, au moins deux produits) : `| code | produit | court | quantité | prix | directs |`
  - `court` : nom court en tête de colonne (facultatif, sinon le nom) ; `quantité` : quantité vendue sur la période ; `prix` : prix de vente unitaire ; `directs` : charges directes par unité (ingrédients, matières…).
- `## @cles` (obligatoire) : `| code | clé | unité | <code produit 1> | <code produit 2> | … |`, une colonne par produit, nommée par son code. `unité` : texte libre (`h`, `pains`…) ou `devise` pour afficher le symbole monétaire. Champ facultatif `depart: <code>` : clé choisie au départ pour toutes les charges (sinon la première).
- `## @charges` (obligatoire) : `| code | charge | montant |`.
- `## @libelles` (facultatif) : textes propres au thème, qui remplacent les libellés génériques :

| Champ | Texte générique remplacé |
|---|---|
| `produits` | titre du tableau des produits (« Les produits ») |
| `mesures` | titre du tableau des clés |
| `directs` | en-tête de colonne des charges directes par unité |
| `ligne_directs` | ligne « − Charges directes » du résultat d'un produit |
| `arreter` | case « arrêter ce produit » |
| `arrete` | phrase affichée quand le produit est arrêté |
| `cout_unitaire` | « Coût de revient d'une unité » |
| `entreprise` | barre du résultat global (« Toute l'entreprise ») |
| `avec_tous` | phrase quand un produit est arrêté ; `{montant}` = résultat avec tous les produits |
| `invariant` | phrase quand aucun produit n'est arrêté |

- Chaque section `## Question` ordinaire est une question de réflexion (repliable, numérotée automatiquement) ; son texte libre est la réponse.

Pas d'étapes : tout tient sur une page. Pas de score.

```markdown
## @produits
| code | produit | court | quantité | prix | directs |
|---|---|---|---|---|---|
| bag | Baguette tradition | Baguette | 12000 | 1,20 | 0,30 |
| cam | Pain de campagne bio | Campagne | 2000 | 4,50 | 0,90 |

## @cles
depart: qte

| code | clé | unité | bag | cam |
|---|---|---|---|---|
| four | Heures de four | h | 160 | 90 |
| ca | Chiffre d'affaires | devise | 14400 | 9000 |
| qte | Nombre de pains produits | pains | 12000 | 2000 |

## @charges
| code | charge | montant |
|---|---|---|
| ener | Énergie du four | 3000 |

## Arrête la baguette. Que devient le résultat de la boulangerie ?
Il plonge : le loyer, le four et les boulangers restent à payer.
```
