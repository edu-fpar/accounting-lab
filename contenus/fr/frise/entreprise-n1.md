---
jeu: frise
theme: entreprise
theme_titre: Une PME
titre: Fin d'exercice : à quelle année appartient chaque opération ?
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Assurance payée d'avance, facture en retard, loyer encaissé… Place chaque opération dans la bonne année.
description: Cinq opérations autour de la clôture du 31 décembre : charges et produits constatés d'avance, charge à payer, produit à recevoir, ou rien à faire.
frise_debut: 07/N
frise_fin: 09/N+1
cloture: 31/12/N
---

L'exercice N se termine le 31 décembre. Une charge ou un produit appartient à l'année où il est **consommé ou gagné**, pas à celle où l'argent circule. Pour chaque opération, la barre montre la période concernée ; la pièce montre quand l'argent ou la facture arrive.

## @choix
- Charge constatée d'avance
- Produit constaté d'avance
- Charge à payer
- Produit à recevoir
- Aucune régularisation

## @bilan
Retiens la question à se poser : « quand la charge est-elle consommée, ou le produit gagné ? ». La date du paiement ou de la facture ne compte pas. Les quatre régularisations ne sont que les quatre réponses possibles quand ces deux dates ne tombent pas dans la même année.

## Assurance des locaux
debut: 01/10/N
fin: 30/09/N+1
paiement: 01/10/N
libelle_paiement: payée
montant: 1200
montant_n: 300
reponse: Charge constatée d'avance

Le 1er octobre N, l'entreprise paie 1 200 € de prime d'assurance pour un an (1er octobre N → 30 septembre N+1). La totalité a été enregistrée en charge.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 486 | Charges constatées d'avance | 900 |  |
| 616 | Primes d'assurance |  | 900 |

3 mois sur 12 concernent N : 300 €. Les 900 € qui couvrent l'année N+1 sont retirés des charges de N et placés à l'actif, en attendant l'an prochain.

## Électricité de décembre
debut: 01/12/N
fin: 31/12/N
paiement: 15/01/N+1
libelle_paiement: facture reçue
montant: 400
montant_n: 400
reponse: Charge à payer

La facture d'électricité de décembre N (400 € HT, TVA 20 %) n'arrive que le 15 janvier N+1. Rien n'est enregistré au 31 décembre.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 6061 | Fournitures non stockables (eau, énergie) | 400 |  |
| 44586 | TVA sur factures non parvenues | 80 |  |
| 408 | Fournisseurs – factures non parvenues |  | 480 |

L'électricité a été consommée en décembre : c'est une charge de N, même si la facture arrive plus tard. On l'enregistre dès la clôture, avec une dette envers le fournisseur.

## Loyer encaissé d'avance
debut: 01/12/N
fin: 28/02/N+1
paiement: 01/12/N
libelle_paiement: encaissé
montant: 3000
montant_n: 1000
reponse: Produit constaté d'avance

L'entreprise loue un local à une autre société. Le 1er décembre N, elle encaisse 3 000 € de loyer pour décembre, janvier et février. La totalité a été enregistrée en produit.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 7083 | Locations diverses | 2000 |  |
| 487 | Produits constatés d'avance |  | 2000 |

Seul le mois de décembre (1 000 €) est gagné en N. Les 2 000 € de janvier et février sont retirés des produits de N et deviennent une dette : l'entreprise doit encore mettre le local à disposition.

## Intérêts d'un placement
debut: 01/07/N
fin: 30/06/N+1
paiement: 30/06/N+1
libelle_paiement: versés
montant: 600
montant_n: 300
reponse: Produit à recevoir

L'entreprise a placé de l'argent sur un compte à terme le 1er juillet N. Les intérêts, 600 € pour un an, seront versés le 30 juin N+1. Rien n'est enregistré au 31 décembre.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 5188 | Intérêts courus à recevoir | 300 |  |
| 768 | Autres produits financiers |  | 300 |

De juillet à décembre, l'argent a déjà « travaillé » 6 mois : 300 € d'intérêts sont acquis en N, même s'ils ne seront versés qu'en juin N+1.

## Abonnement logiciel
debut: 01/12/N
fin: 31/12/N
paiement: 31/12/N
libelle_paiement: payé
montant: 50
montant_n: 50
reponse: Aucune régularisation

L'abonnement mensuel au logiciel de facturation de décembre N (50 €) a été facturé, enregistré et payé le 31 décembre N.

### Correction
Facture de décembre, service consommé en décembre, enregistrée en décembre : tout est déjà rattaché au bon exercice. Pas de régularisation. Savoir dire « rien à faire » fait aussi partie du métier.
