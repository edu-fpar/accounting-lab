---
jeu: banque
theme: jeunes
theme_titre: Ta vie d'étudiant
titre: L'appli bancaire
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Le compte pro de Jade ne tombe pas juste : virement de la plateforme en retard, frais cachés, chèque de mamie pas encore passé. Trouve pourquoi.
description: Rapprochement bancaire de novembre du compte pro d'une étudiante qui revend des sneakers et vend des prods : neuf opérations à la banque, neuf dans le compte 512.
---

Fin novembre. **Jade**, étudiante, revend des sneakers en ligne et vend des prods ; on fait comme si sa micro-entreprise tenait une vraie comptabilité. À gauche, l'appli de son compte pro, comme sur ton téléphone. À droite, le compte **512 Banque** de sa compta. Les deux soldes ne sont pas égaux : trouve pourquoi.

## @releve
banque: Néobanque Pro
sous_titre: Jade · novembre
couleur: #0f9d8a
solde_initial: 1200
date_debut: 01/11
date_fin: 30/11

| id | date | libelle | type | montant | avatar | couleur |
|---|---|---|---|---|---|---|
| B1 | 03/11 | VIR PLATEFORME REVENTE | Virement reçu | 240 | PR | #09b1ba |
| B2 | 05/11 | VIR GROSSISTE DESTOCK | Virement émis | -450 | GD | #c27c0e |
| B3 | 08/11 | PRLV BEATCLOUD | Prélèvement | -15 | BC | #7c3aed |
| B4 | 12/11 | VIR PAYMOOV | Virement reçu | 58 | PM | #1f5fbf |
| B5 | 14/11 | VIR INST LUCAS B. | Virement reçu | 25 | LB | #2f9e6a |
| B6 | 18/11 | CB REGIE PUB RESEAU | Paiement carte | -30 | RP | #db2777 |
| B7 | 20/11 | PRLV OPERATEUR MOBILE | Prélèvement | -20 | OM | #6a5acd |
| B8 | 26/11 | PRLV URSSAF | Prélèvement | -48 | UR | #d6453d |
| B9 | 30/11 | COTISATION OFFRE PRO | Frais bancaires | -6 | € | #7a8599 |

## @grand-livre
compte: 512
intitule: Banque

| id | date | libelle | debit | credit | banque |
|---|---|---|---|---|---|
| L1 | 03/11 | Versement plateforme (ventes fin octobre) | 240 |  | B1 |
| L2 | 05/11 | Grossiste, lot de sneakers |  | 450 | B2 |
| L3 | 08/11 | Abonnement logiciel de son, novembre |  | 15 | B3 |
| L4 | 12/11 | Prod vendue à un rappeur (appli de paiement) | 60 |  | B4 |
| L5 | 14/11 | Cours particulier de Lucas | 25 |  | B5 |
| L6 | 18/11 | Pub sur les réseaux |  | 30 | B6 |
| L7 | 20/11 | Forfait téléphone, novembre |  | 20 | B7 |
| L8 | 28/11 | Virement lancé par la plateforme (ventes du 10 au 24/11) | 310 |  |  |
| L9 | 29/11 | Remise du chèque de mamie (prêt pour le stock) | 200 |  |  |

## @bilan
Les deux côtés arrivent au même solde : la banque et la compta racontent la même histoire. Les écritures ci-dessus sont à passer dans la compta ; le virement de la plateforme et le chèque de mamie arriveront tout seuls début décembre.

## Virement de la plateforme (ventes du 10 au 24/11)
source: compta
montant: 310
reponse: attendre

La plateforme a bien lancé le virement le 28/11, mais elle verse toujours avec quelques jours de retard. Il arrivera début décembre : la compta est juste, on ne la touche pas.

## Remise du chèque de mamie
source: compta
montant: 200
reponse: attendre

Jade a déposé le chèque le 29/11 ; la banque le créditera dans quelques jours. Rien à corriger : il faut juste patienter (et dire merci à mamie).

## Prod vendue : 60 € en compta, 58 € à la banque
source: ecart
montant: -2
reponse: corriger

Le rappeur a bien payé 60 €, mais l'appli de paiement a gardé 2 € de commission. La vente reste de 60 € ; les 2 € sont une charge, que Jade avait oubliée.

| compte | intitule | debit | credit |
|---|---|---|---|
| 627 | Services bancaires et assimilés | 2 |  |
| 512 | Banque |  | 2 |

## Prélèvement Urssaf
source: banque
montant: -48
reponse: corriger

Les cotisations sociales calculées sur le chiffre d'affaires déclaré d'octobre. Jade a déclaré en ligne… puis a oublié de le noter. Ça coûte pareil, enregistré ou pas.

| compte | intitule | debit | credit |
|---|---|---|---|
| 646 | Cotisations sociales personnelles de l'exploitant | 48 |  |
| 512 | Banque |  | 48 |

## Cotisation de l'offre pro
source: banque
montant: -6
reponse: corriger

Le compte « pro » n'est pas gratuit : on découvre les frais en lisant le relevé, il faut les enregistrer.

| compte | intitule | debit | credit |
|---|---|---|---|
| 627 | Services bancaires et assimilés | 6 |  |
| 512 | Banque |  | 6 |
