# swipe — Charge ou immobilisation ?

Des factures défilent une par une ; l'étudiant les fait glisser vers **charge** (gauche), **immobilisation** (droite) ou **ça dépend** (haut).

- En-tête : `montants: TTC` si l'entité ne récupère pas la TVA (association, micro-entreprise en franchise) ; sinon les montants sont affichés hors taxes.
- Introduction (avant la première section) : consigne affichée à côté du téléphone.
- `## @bilan` : texte affiché sous le récapitulatif final.
- Une section `## Objet de la facture` par carte :

| Champ | Obligatoire | Rôle |
|---|---|---|
| `fournisseur` | non | nom du fournisseur |
| `montant` | oui | montant hors taxes (ou TTC avec `montants: TTC` dans l'en-tête) |
| `icone` | non | pictogramme : `laptop`, `print`, `box`, `truck`, `wrench`, `cog`, `key`, `cloud`, `users`, `building`, `globe`, `coin`, `bank` |
| `contexte` | non | une phrase d'indice sous le montant |
| `reponse` | oui | `charge`, `immo` ou `depend` |
| `aussi` | non | autres réponses **défendables** (comptées « défendable », pas fausses) |
| `compte` | non | compte ou traitement attendu, affiché dans la correction |
| texte libre | conseillé | explication affichée au verso de la carte |

Étapes (`?etape=n`) : la n-ième carte.

```markdown
## Ordinateur portable pour la comptabilité
fournisseur: Boulanger Pro
montant: 1100
icone: laptop
contexte: Il servira 3 à 4 ans.
reponse: immo
compte: 2183 Matériel de bureau et informatique

Un bien qui sert plusieurs années et dépasse 500 € HT s'inscrit à l'actif, puis s'amortit.
```
