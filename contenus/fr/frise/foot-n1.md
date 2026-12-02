---
jeu: frise
theme: foot
theme_titre: Foot masculin
titre: Fin de saison : à quel exercice appartient chaque opération ?
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Sponsor payé d'avance, abonnements vendus en mai, prime de qualification à verser… Au FC Rivière, l'exercice se termine le 30 juin.
description: Sept opérations d'un club fictif autour de la clôture du 30 juin : charges et produits constatés d'avance, charge à payer, produit à recevoir, ou rien à faire.
frise_debut: 03/N
frise_fin: 05/N+1
cloture: 30/06/N
---

Au **FC Rivière** (club fictif), comme dans tous les clubs et à la FFF, l'exercice suit la **saison** : il va du 1er juillet au 30 juin. Ici, l'**exercice N** se termine le **30 juin N** ; tout ce qui vient après appartient à l'exercice suivant.

Une charge ou un produit appartient à l'exercice où il est **consommé ou gagné**, pas à celui où l'argent circule. Pour chaque opération, la barre montre la période concernée ; la pièce montre quand l'argent ou la facture arrive.

## @choix
- Charge constatée d'avance
- Produit constaté d'avance
- Charge à payer
- Produit à recevoir
- Aucune régularisation

## @bilan
Avec une clôture au 30 juin, le réflexe « année civile » est un piège : un contrat d'un an signé au printemps est coupé en deux, et les abonnements vendus au printemps appartiennent presque toujours à la saison suivante. La question reste la même : **quand le service est-il rendu, la charge consommée ?**

## Sponsor maillot
debut: 01/03/N
fin: 28/02/N+1
paiement: 01/03/N
libelle_paiement: encaissé
montant: 120000
montant_n: 40000
reponse: Produit constaté d'avance

Le Garage Martel, sponsor maillot, verse 120 000 € HT le 1er mars N pour un contrat d'un an (1er mars N → 28 février N+1). La totalité a été enregistrée en produit.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 706 | Prestations de services (sponsoring) | 80000 |  |
| 487 | Produits constatés d'avance |  | 80000 |

Mars, avril, mai, juin : 4 mois sur 12 avant le 30 juin, soit 40 000 € gagnés en N. Les 80 000 € de juillet N à février N+1 sont une dette : le club doit encore la visibilité promise sur son maillot.

## Abonnements de la saison suivante
debut: 01/08/N
fin: 31/05/N+1
paiement: 15/05/N
libelle_paiement: encaissés
montant: 270000
montant_n: 0
reponse: Produit constaté d'avance

En mai N, le club vend 1 800 abonnements à 150 € pour la saison suivante (matchs d'août N à mai N+1), soit 270 000 € HT encaissés et enregistrés en produit.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 706 | Prestations de services (billetterie) | 270000 |  |
| 487 | Produits constatés d'avance |  | 270000 |

Aucun match de ces abonnements n'est joué avant le 30 juin : rien n'est gagné en N. Tout passe en produit constaté d'avance. Si la saison était annulée, il faudrait rembourser : c'est bien une dette.

## Prime de qualification des joueurs
debut: 01/03/N
fin: 25/05/N
paiement: 25/09/N
libelle_paiement: versée
montant: 80000
montant_n: 80000
reponse: Charge à payer

Le 25 mai N, l'équipe se qualifie pour les barrages d'accession grâce à une série de victoires depuis mars. La prime promise aux joueurs, 80 000 €, sera versée avec la paie de septembre N. Rien n'est enregistré au 30 juin.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 641 | Rémunérations du personnel | 80000 |  |
| 4286 | Personnel – autres charges à payer |  | 80000 |

La qualification est acquise pendant l'exercice N : la prime est une charge de N, même payée en septembre. (On simplifie : il faudrait aussi constater les charges sociales à payer, 645 / 4386.)

## Assurance du stade
debut: 01/04/N
fin: 31/03/N+1
paiement: 01/04/N
libelle_paiement: payée
montant: 12000
montant_n: 3000
reponse: Charge constatée d'avance

Le 1er avril N, le club paie 12 000 € de prime d'assurance pour un an (1er avril N → 31 mars N+1). La totalité a été enregistrée en charge.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 486 | Charges constatées d'avance | 9000 |  |
| 616 | Primes d'assurance |  | 9000 |

Avril, mai, juin : 3 mois sur 12 concernent N, soit 3 000 €. Les 9 000 € qui couvrent juillet N à mars N+1 sont retirés des charges de N et placés à l'actif.

## Stage de préparation en juillet
debut: 05/07/N
fin: 15/07/N
paiement: 20/06/N
libelle_paiement: payé
montant: 30000
montant_n: 0
reponse: Charge constatée d'avance

Le 20 juin N, le club paie 30 000 € à l'hôtel qui accueillera le stage de pré-saison du 5 au 15 juillet N. La facture a été enregistrée en charge.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 486 | Charges constatées d'avance | 30000 |  |
| 625 | Déplacements, missions et réceptions |  | 30000 |

Payé en juin, consommé en juillet : le stage prépare la saison suivante. Toute la charge appartient à N+1, il faut la sortir entièrement de N.

## Solde des droits TV de la saison
debut: 01/03/N
fin: 31/05/N
paiement: 15/09/N
libelle_paiement: versé
montant: 300000
montant_n: 300000
reponse: Produit à recevoir

La Ligue versera le 15 septembre N le solde des droits audiovisuels de la saison qui vient de se terminer : 300 000 € HT pour les journées de mars à mai N. Le club n'a encore rien enregistré.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 4181 | Clients – factures à établir | 300000 |  |
| 706 | Prestations de services (droits audiovisuels) |  | 300000 |

Les matchs ont été joués et diffusés pendant l'exercice N : le produit est acquis, même encaissé en septembre. Ici, la TVA est ignorée pour simplifier.

## Location du terrain d'entraînement de juin
debut: 01/06/N
fin: 30/06/N
paiement: 30/06/N
libelle_paiement: payée
montant: 2500
montant_n: 2500
reponse: Aucune régularisation

La location du terrain d'entraînement à la commune pour juin N (2 500 €) a été facturée, enregistrée et payée le 30 juin N.

### Correction
Facture de juin, terrain utilisé en juin, enregistrée en juin : tout est déjà dans le bon exercice. Pas de régularisation. Même en fin de saison, il arrive qu'il n'y ait rien à faire.
