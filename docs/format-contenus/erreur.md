# erreur — Erreur d'abord

Des écritures **équilibrées**, acceptées par le logiciel… et fausses. L'étudiant clique sur la ou les lignes fautives, choisit un diagnostic, peut justifier en une phrase, puis voit l'écriture correcte.

- Introduction (avant la première section) : consigne affichée sous le titre.
- `## @bilan` : texte affiché sous le score final.
- Une section `## Titre du cas` par écriture :

| Élément | Obligatoire | Rôle |
|---|---|---|
| texte libre | conseillé | énoncé de l'opération (encadré au-dessus de l'écriture) |
| tableau `compte / intitulé / débit / crédit / fautive` | oui | l'écriture saisie par le stagiaire ; `x` dans la colonne `fautive` pour chaque ligne à repérer (au moins une) |
| `- [x]` / `- [ ]` | oui | les diagnostics proposés (au moins deux), **un seul** coché |
| `### Indice` | non | texte de l'indice (sans indice, le bouton n'apparaît pas) |
| `### Correction` | oui | tableau `compte / intitulé / débit / crédit` de l'écriture correcte, puis l'explication en texte libre |

Montants : case vide pour « rien », `1200`, `1 200` ou `1200,50`. Les numéros et intitulés de comptes appartiennent au contenu : on les adapte au plan comptable du pays.

Étapes (`?etape=n`) : le n-ième cas. Résultat (SCORM) : nombre de cas entièrement réussis (lignes et diagnostic), quand tous les cas sont vérifiés.

```markdown
## Achat d'un ordinateur
Le 12 mars, l'entreprise achète un ordinateur portable : 1 200 € HT, TVA 20 %. Paiement immédiat par virement.

| compte | intitulé | débit | crédit | fautive |
|---|---|---|---|---|
| 6063 | Fournitures d'entretien et de petit équipement | 1200 |  | x |
| 44566 | TVA déductible sur autres biens et services | 240 |  | x |
| 512 | Banque |  | 1440 |  |

- [ ] L'écriture n'est pas équilibrée.
- [x] Un ordinateur utilisé plusieurs années est une immobilisation, pas une charge.

### Indice
Combien de temps l'entreprise va-t-elle se servir de cet ordinateur ?

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 2183 | Matériel de bureau et matériel informatique | 1200 |  |
| 44562 | TVA déductible sur immobilisations | 240 |  |
| 512 | Banque |  | 1440 |

Un bien destiné à servir durablement l'entreprise est inscrit à l'actif, puis amorti.
```
