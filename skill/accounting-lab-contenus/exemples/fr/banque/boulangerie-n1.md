---
jeu: banque
theme: boulangerie
theme_titre: La boulangerie
theme_accroche: Tu dis chocolatine ou pain au chocolat ?
titre: L'appli bancaire
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
description: Rapprochement bancaire de décembre de la boulangerie Au Bon Levain : neuf opérations à la banque, huit dans le compte 512.
---

Fin décembre. À gauche, l'appli de la banque de la boulangerie, comme sur ton téléphone. À droite, le compte **512 Banque** tenu dans la compta. Les deux soldes ne sont pas égaux : trouve pourquoi.

## @releve
banque: Ma Banque Pro
sous_titre: Au Bon Levain · décembre
couleur: #1d3fb8
solde_initial: 8000
date_debut: 01/12
date_fin: 31/12

| id | date | libelle | type | montant | avatar | couleur |
|---|---|---|---|---|---|---|
| B1 | 02/12 | VIR MARTIN SARL | Virement reçu | 2400 | MS | #2f9e6a |
| B2 | 06/12 | PRLV FARINOR | Prélèvement | -1520 | FA | #c27c0e |
| B3 | 10/12 | PRLV SCI DES LILAS | Prélèvement | -900 | SL | #6a5acd |
| B4 | 16/12 | REMISE CHQ DUBOIS | Remise de chèque | 650 | DU | #2f9e6a |
| B5 | 22/12 | VIR M. PETIT | Virement reçu | 1100 | PE | #2f9e6a |
| B6 | 27/12 | PRLV AXA ASSURANCES | Prélèvement | -150 | AX | #1f5fbf |
| B9 | 29/12 | CB TOTAL ENERGIES | Paiement carte | -150 | TE | #d6453d |
| B7 | 31/12 | FRAIS TENUE DE COMPTE | Frais bancaires | -18 | € | #7a8599 |
| B8 | 31/12 | VIR BERNARD TRAITEUR | Virement reçu | 300 | BT | #2f9e6a |

## @grand-livre
compte: 512
intitule: Banque

| id | date | libelle | debit | credit | banque |
|---|---|---|---|---|---|
| L1 | 02/12 | Règlement client Martin | 2400 |  | B1 |
| L2 | 05/12 | Fournisseur Farinor, facture F-881 |  | 1250 | B2 |
| L3 | 10/12 | Loyer de décembre |  | 900 | B3 |
| L4 | 15/12 | Chèque client Dubois | 650 |  | B4 |
| L5 | 18/12 | Chèque n° 4512, Garage Lemoine |  | 380 |  |
| L6 | 22/12 | Règlement client Petit | 1100 |  | B5 |
| L7 | 28/12 | Assurance AXA, décembre |  | 150 | B6 |
| L8 | 30/12 | Remise chèque client Roux | 500 |  |  |

## @bilan
Les deux côtés arrivent au même solde : la banque et la compta racontent la même histoire. Les écritures ci-dessus sont à passer dans la compta ; le reste se réglera tout seul en janvier.

## Chèque n° 4512 au Garage Lemoine
source: compta
montant: -380
reponse: attendre

Chèque émis et enregistré, mais le garage ne l'a pas encore déposé. La banque le passera en janvier : la compta est juste, on ne la touche pas.

## Remise du chèque client Roux
source: compta
montant: 500
reponse: attendre

Chèque déposé le 30/12, crédité par la banque début janvier. Rien à corriger dans la compta.

## Frais de tenue de compte
source: banque
montant: -18
reponse: corriger

On découvre les frais en lisant le relevé : il faut les enregistrer.

| compte | intitule | debit | credit |
|---|---|---|---|
| 627 | Services bancaires | 18 |  |
| 512 | Banque |  | 18 |

## Virement reçu de Bernard Traiteur
source: banque
montant: 300
reponse: corriger

Un client a payé, mais personne ne l'a saisi.

| compte | intitule | debit | credit |
|---|---|---|---|
| 512 | Banque | 300 |  |
| 411 | Clients – Bernard Traiteur |  | 300 |

## Carte bancaire Total Énergies
source: banque
montant: -150
reponse: corriger

Même montant que l'assurance, mais ce n'est pas la même opération : un plein de carburant payé par carte, jamais enregistré (TVA ignorée pour simplifier).

| compte | intitule | debit | credit |
|---|---|---|---|
| 6061 | Fournitures non stockables (carburant) | 150 |  |
| 512 | Banque |  | 150 |

## Farinor : 1 520 € à la banque, 1 250 € en compta
source: ecart
montant: -270
reponse: corriger

Les chiffres 5 et 2 ont été inversés à la saisie. Astuce de pro : un écart divisible par 9 (270 = 9 × 30) trahit souvent une inversion de chiffres. La facture Farinor confirme 1 520 €.

| compte | intitule | debit | credit |
|---|---|---|---|
| 401 | Fournisseurs – Farinor | 270 |  |
| 512 | Banque |  | 270 |
