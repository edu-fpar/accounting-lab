---
jeu: banque
theme: startup
theme_titre: Une marque de mode en ligne
theme_accroche: Ta marque de streetwear
titre: L'appli bancaire
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Versements de la plateforme de paiement, pub, atelier au Portugal : la banque et la compta d'Ourlet ne disent pas la même chose. Trouve pourquoi.
description: Rapprochement bancaire de décembre d'Ourlet, marque de streetwear en ligne : neuf opérations à la banque, huit dans le compte 512.
---

Fin décembre chez **Ourlet**. À gauche, l'appli de la banque de la marque, comme sur ton téléphone. À droite, le compte **512 Banque** tenu par Yanis dans la compta. Les deux soldes ne sont pas égaux : trouve pourquoi.

## @releve
banque: Banque des Pros
sous_titre: Ourlet SAS · décembre
couleur: #111827
solde_initial: 9800
date_debut: 01/12
date_fin: 31/12

| id | date | libelle | type | montant | avatar | couleur |
|---|---|---|---|---|---|---|
| B1 | 01/12 | PRLV BOUTIQUECLOUD ABONNEMENT | Prélèvement | -58.80 | BC | #0f766e |
| B2 | 03/12 | VIR PLATEFORME DE PAIEMENT | Virement reçu | 1444 | PP | #2f9e6a |
| B3 | 05/12 | VIR ATELIER RIBEIRA LDA | Virement émis | -8800 | AR | #c27c0e |
| B4 | 08/12 | PRLV APPLI PUB | Prélèvement | -750 | AP | #d6453d |
| B5 | 10/12 | VIR PERM L. ET Y. PRET HONNEUR | Virement émis | -167 | LY | #6a5acd |
| B6 | 15/12 | VIR PLATEFORME DE PAIEMENT | Virement reçu | 3216 | PP | #2f9e6a |
| B7 | 18/12 | PRLV TRANSCOLIS EXPRESS | Prélèvement | -312 | TC | #1f5fbf |
| B8 | 22/12 | VIR LA FRICHE CONCEPT STORE | Virement reçu | 720 | LF | #2f9e6a |
| B9 | 29/12 | VIR PLATEFORME DE PAIEMENT | Virement reçu | 2105 | PP | #2f9e6a |

## @grand-livre
compte: 512
intitule: Banque

| id | date | libelle | debit | credit | banque |
|---|---|---|---|---|---|
| L1 | 01/12 | Abonnement boutique en ligne, décembre |  | 58.80 | B1 |
| L2 | 03/12 | Versement plateforme, ventes du 27/11 au 01/12 | 1470 |  | B2 |
| L3 | 05/12 | Atelier Ribeira, 400 sweats payés d'avance |  | 8800 | B3 |
| L4 | 15/12 | Versement plateforme, ventes du 09/12 au 13/12 (net) | 3216 |  | B6 |
| L5 | 18/12 | TransColis, étiquettes de novembre |  | 312 | B7 |
| L6 | 29/12 | Versement plateforme, ventes du 22/12 au 26/12 (net) | 2105 |  | B9 |
| L7 | 30/12 | Remise de chèques, stand du marché de Noël | 350 |  |  |
| L8 | 31/12 | Remboursement d'un retour, Mme Kader |  | 60 |  |

## @bilan
Les deux côtés arrivent au même solde : la banque et la compta racontent la même histoire. Les écritures ci-dessus sont à passer dans la compta ; le reste se réglera tout seul début janvier. Leçon du mois : la plateforme de paiement verse toujours **moins** que les ventes, et c'est le net qui arrive en banque.

## Versement du 03/12 : 1 444 € à la banque, 1 470 € en compta
source: ecart
montant: -26
reponse: corriger

Yanis a saisi le total des ventes (1 470 €), mais la plateforme garde sa commission avant de verser : seuls 1 444 € arrivent. Les versements suivants ont été saisis nets ; celui-ci, non. Les 26 € manquants sont une charge.

| compte | intitule | debit | credit |
|---|---|---|---|
| 627 | Services bancaires et assimilés (commissions) | 26 |  |
| 512 | Banque |  | 26 |

## Prélèvement de l'appli de pub
source: banque
montant: -750
reponse: corriger

La campagne du drop est prélevée directement sur le compte, sans que personne l'ait saisie. C'est une charge de publicité. (L'appli facture hors TVA depuis un autre pays de l'Union : la TVA est autoliquidée, on la laisse de côté ici.)

| compte | intitule | debit | credit |
|---|---|---|---|
| 623 | Publicité, publications, relations publiques | 750 |  |
| 512 | Banque |  | 750 |

## Échéance du prêt d'honneur
source: banque
montant: -167
reponse: corriger

Le prêt d'honneur a été accordé à Léa et Yanis personnellement, qui ont prêté les 10 000 € à Ourlet (compte courant d'associés). Chaque mois, un virement permanent leur rend de quoi payer leur échéance ; il a été oublié dans la compta. Rembourser une dette n'est pas une charge : on diminue ce qu'Ourlet leur doit.

| compte | intitule | debit | credit |
|---|---|---|---|
| 455 | Associés – Comptes courants | 167 |  |
| 512 | Banque |  | 167 |

## Virement de La Friche Concept Store
source: banque
montant: 720
reponse: corriger

La boutique qui revend les sweats d'Ourlet a réglé sa facture de novembre (600 € HT + 120 € de TVA). La facture était enregistrée, mais pas le paiement.

| compte | intitule | debit | credit |
|---|---|---|---|
| 512 | Banque | 720 |  |
| 411 | Clients – La Friche Concept Store |  | 720 |

## Remise des chèques du marché de Noël
source: compta
montant: 350
reponse: attendre

Chèques déposés le 30/12, crédités par la banque début janvier. La compta est juste : rien à corriger.

## Remboursement d'un retour à Mme Kader
source: compta
montant: -60
reponse: attendre

Le virement a été émis le 31/12 pour un sweat renvoyé ; la banque le passera début janvier. La compta est juste : on attend.
