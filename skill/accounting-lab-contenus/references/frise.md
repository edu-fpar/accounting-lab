# frise — Fin d'exercice

Chaque opération est dessinée sur une frise de mois autour de la date de clôture : la barre montre la période concernée, la pièce le paiement ou la facture. L'étudiant indique le montant qui concerne l'exercice N et l'écriture de régularisation à passer.

**Dates relatives** : l'année s'écrit `N`, `N+1` ou `N-1`. Une date complète s'écrit `jj/mm/N` (`15/01/N+1`), un mois `mm/N` (`07/N`). Février compte 28 jours.

En-tête (en plus des champs communs) :

| Champ | Par défaut | Rôle |
|---|---|---|
| `frise_debut` | `07/N` | premier mois affiché |
| `frise_fin` | `09/N+1` | dernier mois affiché |
| `cloture` | `31/12/N` | date de clôture (trait rouge, textes « au 31/12/N ») |

- Introduction (avant la première section) : texte affiché sous le titre.
- `## @choix` : liste `- …` des écritures proposées (par défaut : charge constatée d'avance, produit constaté d'avance, charge à payer, produit à recevoir, aucune régularisation). On l'adapte au vocabulaire du pays.
- `## @bilan` : texte affiché sous le score final.
- Une section `## Titre de l'opération` par opération :

| Champ | Obligatoire | Rôle |
|---|---|---|
| `debut` | oui | début de la période concernée (début de ce jour) |
| `fin` | oui | fin de la période concernée (fin de ce jour) |
| `paiement` | non | date du paiement ou de la facture (pièce sur la frise, placée au début de ce jour) |
| `libelle_paiement` | non | mot sous la pièce : `payée`, `facture reçue`… |
| `montant` | non | montant total de l'opération (pour mémoire) |
| `montant_n` | oui | montant qui concerne l'exercice N (réponse attendue, à 0,50 près) |
| `reponse` | oui | l'écriture attendue, recopiée exactement depuis `## @choix` |
| texte libre | conseillé | énoncé de l'opération |
| `### Correction` | conseillé | tableau `compte / intitulé / débit / crédit` de l'écriture d'inventaire (à omettre quand il n'y a rien à faire), puis l'explication |

Étapes (`?etape=n`) : la page défile jusqu'à la n-ième opération ; travailler sur une opération met le lien à jour. Résultat (SCORM) : nombre d'opérations entièrement justes, quand toutes sont vérifiées.

```markdown
## Assurance des locaux
debut: 01/10/N
fin: 30/09/N+1
paiement: 01/10/N
libelle_paiement: payée
montant: 1200
montant_n: 300
reponse: Charge constatée d'avance

Le 1er octobre N, l'entreprise paie 1 200 € de prime d'assurance pour un an. La totalité a été enregistrée en charge.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 486 | Charges constatées d'avance | 900 |  |
| 616 | Primes d'assurance |  | 900 |

3 mois sur 12 concernent N : 300 €.
```
