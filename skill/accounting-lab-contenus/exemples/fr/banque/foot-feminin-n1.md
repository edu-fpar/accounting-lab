---
jeu: banque
theme: foot-feminin
theme_titre: Foot féminin
titre: L'appli bancaire
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Cotisations, buvette, subvention de la mairie, minibus… Le compte de l'AS Val-de-Loue ne tombe pas juste en septembre. À toi de trouver pourquoi.
description: Rapprochement bancaire de septembre de l'AS Val-de-Loue, club amateur fictif : huit opérations à la banque, huit dans le compte 512.
---

Fin septembre, début de saison à l'**AS Val-de-Loue** (club amateur fictif). À gauche, l'appli de la banque du club. À droite, le compte **512 Banque** tenu par la trésorière, bénévole. Les deux soldes ne sont pas égaux : trouve pourquoi.

## @releve
banque: Banque du Val
sous_titre: AS Val-de-Loue · septembre
couleur: #0f766e
solde_initial: 4200
date_debut: 01/09
date_fin: 30/09

| id | date | libelle | type | montant | avatar | couleur |
|---|---|---|---|---|---|---|
| B1 | 03/09 | REMISE CHQ COTISATIONS | Remise de chèques | 2750 | CO | #2f9e6a |
| B2 | 08/09 | VIR MAIRIE DE VAL-DE-LOUE | Virement reçu | 1500 | MA | #1f5fbf |
| B3 | 12/09 | PRLV DISTRICT FOOTBALL | Prélèvement | -340 | DF | #6a5acd |
| B4 | 15/09 | VERSEMENT ESPECES | Dépôt d'espèces | 415 | € | #2f9e6a |
| B5 | 19/09 | VIR BOULANGERIE MOREL | Virement reçu | 800 | BM | #c27c0e |
| B6 | 22/09 | CB STATION DU PONT | Paiement carte | -85 | SP | #d6453d |
| B7 | 26/09 | CB SPORT 2000 | Paiement carte | -264 | S2 | #d6453d |
| B8 | 30/09 | FRAIS TENUE DE COMPTE | Frais bancaires | -12 | € | #7a8599 |

## @grand-livre
compte: 512
intitule: Banque

| id | date | libelle | debit | credit | banque |
|---|---|---|---|---|---|
| L1 | 02/09 | Cotisations (11 chèques de 250 €) | 2750 |  | B1 |
| L2 | 08/09 | Subvention de la mairie | 1500 |  | B2 |
| L3 | 11/09 | Arbitrage, district (septembre) |  | 430 | B3 |
| L4 | 14/09 | Recette buvette, match des seniors F | 415 |  | B4 |
| L5 | 22/09 | Carburant du minibus |  | 85 | B6 |
| L6 | 25/09 | Ballons et chasubles, Sport 2000 |  | 264 | B7 |
| L7 | 27/09 | Chèque n° 2107, Garage du Pont (révision du minibus) |  | 320 |  |
| L8 | 30/09 | Remise de chèques, cotisations (6 chèques de 250 €) | 1500 |  |  |

## @bilan
Les deux côtés arrivent au même solde : la banque et la compta du club racontent la même histoire. Les écritures ci-dessus sont à passer ; le chèque du garage et la dernière remise de cotisations se régleront tout seuls en octobre.

## Chèque n° 2107 au Garage du Pont
source: compta
montant: -320
reponse: attendre

La révision du minibus a été payée par chèque et enregistrée, mais le garage ne l'a pas encore déposé. La banque le passera en octobre : la compta est juste, on n'y touche pas.

## Remise des 6 chèques de cotisations
source: compta
montant: 1500
reponse: attendre

Chèques déposés le 30/09 au guichet, crédités par la banque début octobre. Rien à corriger.

## Virement de la Boulangerie Morel
source: banque
montant: 800
reponse: corriger

Le partenaire local a payé son panneau au bord du terrain, mais personne ne l'a saisi. On l'enregistre en recette de partenariat (le club offre une visibilité en échange : c'est du parrainage, pas un don).

| compte | intitule | debit | credit |
|---|---|---|---|
| 512 | Banque | 800 |  |
| 706 | Prestations de services (partenariat) |  | 800 |

## Frais de tenue de compte
source: banque
montant: -12
reponse: corriger

On les découvre en lisant le relevé : il faut les enregistrer, même pour 12 €.

| compte | intitule | debit | credit |
|---|---|---|---|
| 627 | Services bancaires | 12 |  |
| 512 | Banque |  | 12 |

## Arbitrage : 340 € à la banque, 430 € en compta
source: ecart
montant: 90
reponse: corriger

Les chiffres 3 et 4 ont été inversés à la saisie. Astuce de pro : un écart divisible par 9 (90 = 9 × 10) trahit souvent une inversion de chiffres. Le relevé du district confirme 340 € : la compta a enregistré 90 € de trop.

| compte | intitule | debit | credit |
|---|---|---|---|
| 512 | Banque | 90 |  |
| 6228 | Frais d'arbitrage |  | 90 |
