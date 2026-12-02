# banque — L'appli bancaire (rapprochement bancaire)

À gauche, l'appli de la banque sur un téléphone ; à droite, le compte banque tenu dans la compta (512 en France). Les deux soldes diffèrent.

- **Étape 1 · Pointer** : l'étudiant relie chaque opération de la banque à la même opération de la compta.
- **Étape 2 · Que faire de ce qui reste ?** : pour chaque opération sans partenaire (ou écart sur une paire), il choisit **corriger la compta** ou **attendre la banque** ; puis l'état de rapprochement s'affiche, avec les écritures à passer.

## Sections

- Introduction (avant la première section) : consigne affichée sous le titre.
- `## @releve` : le relevé de la banque (champs + tableau).
- `## @grand-livre` : le compte banque de la compta (champs + tableau). La colonne `banque` donne les paires attendues.
- `## @bilan` (facultatif) : phrase affichée sous l'état de rapprochement.
- Une section `## Libellé de l'opération` par opération à traiter à l'étape 2.

### `## @releve`

| Champ | Obligatoire | Rôle |
|---|---|---|
| `solde_initial` | oui | solde de départ (le même dans la compta, sauf `solde_initial` dans `@grand-livre`) |
| `banque` | non | nom de la banque affiché dans l'appli |
| `sous_titre` | non | sous-titre de l'appli (entreprise · mois) |
| `couleur` | non | couleur de l'icône de la banque (`#1d3fb8`) |
| `date_debut`, `date_fin` | non | dates du solde de départ et du solde final (`01/12`, `31/12`) |

Tableau, une ligne par opération : `| id | date | libelle | type | montant | avatar | couleur |`

- `id` (obligatoire, unique : `B1`, `B2`…) ; `montant` signé : **+ l'argent entre**, **− l'argent sort** ;
- `type` : sous-titre (« Virement reçu », « Prélèvement »…) ; `avatar` (2 lettres) et `couleur` facultatifs.

### `## @grand-livre`

| Champ | Obligatoire | Rôle |
|---|---|---|
| `compte` | non (`512`) | numéro du compte banque |
| `intitule` | non (`Banque`) | intitulé du compte |
| `solde_initial` | non | si différent de celui du relevé |

Tableau, une ligne par écriture : `| id | date | libelle | debit | credit | banque |`

- `id` obligatoire et unique (`L1`…) ; `debit` = l'argent entre, `credit` = l'argent sort (ou une colonne `montant` signée) ;
- `banque` : identifiant de l'opération du relevé qui lui correspond (vide si elle n'en a pas). Une paire peut avoir deux montants différents (erreur de saisie) : c'est alors une opération « écart » de l'étape 2.

### Opération à traiter (étape 2)

| Champ | Obligatoire | Rôle |
|---|---|---|
| `source` | oui | `compta` (seulement en compta), `banque` (seulement à la banque) ou `ecart` (écart sur une paire) |
| `montant` | oui | effet sur le solde, signé (+ / −) |
| `reponse` | oui | `corriger` (corriger la compta) ou `attendre` (attendre la banque) |
| texte libre | conseillé | explication affichée après vérification |
| tableau | non | écriture à passer : `| compte | intitule | debit | credit |` (doit être équilibrée) |

Contrôle à la lecture : solde banque + opérations « attendre » = solde compta + opérations « corriger ». Sinon le contenu est refusé.

Étapes (`?etape=n`) : `1` pointer, `2` décider (les pointages sont alors faits automatiquement).

## Exemple

```markdown
## @releve
banque: Ma Banque Pro
sous_titre: Au Bon Levain · décembre
solde_initial: 8000
date_debut: 01/12
date_fin: 31/12

| id | date | libelle | type | montant | avatar | couleur |
|---|---|---|---|---|---|---|
| B1 | 02/12 | VIR MARTIN SARL | Virement reçu | 2400 | MS | #2f9e6a |
| B7 | 31/12 | FRAIS TENUE DE COMPTE | Frais bancaires | -18 | € | #7a8599 |

## @grand-livre
compte: 512
intitule: Banque

| id | date | libelle | debit | credit | banque |
|---|---|---|---|---|---|
| L1 | 02/12 | Règlement client Martin | 2400 |  | B1 |

## Frais de tenue de compte
source: banque
montant: -18
reponse: corriger

On découvre les frais en lisant le relevé : il faut les enregistrer.

| compte | intitule | debit | credit |
|---|---|---|---|
| 627 | Services bancaires | 18 |  |
| 512 | Banque |  | 18 |
```
