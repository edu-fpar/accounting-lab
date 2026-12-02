---
jeu: erreur
theme: entreprise
theme_titre: Une PME
titre: Erreur d'abord
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Quatre écritures équilibrées, acceptées par le logiciel… et fausses. Trouve la ligne fautive et explique pourquoi.
description: Quatre écritures saisies par un stagiaire, équilibrées mais fausses : immobilisation, remise sur facture, salaire, TVA d'une opération exonérée.
---

Chaque écriture ci-dessous a été saisie par un stagiaire. Elle est **équilibrée** et le logiciel l'a acceptée. Pourtant, elle est fausse. À toi de trouver où, et pourquoi.

## @bilan
Point commun des quatre écritures : elles étaient toutes équilibrées. L'équilibre débit = crédit ne prouve rien sur la justesse d'une écriture ; c'est le choix des comptes et des montants qui demande un raisonnement.

## Achat d'un ordinateur
Le 12 mars, l'entreprise achète un ordinateur portable pour le service comptable : 1 200 € HT, TVA 20 %. Paiement immédiat par virement.

| compte | intitulé | débit | crédit | fautive |
|---|---|---|---|---|
| 6063 | Fournitures d'entretien et de petit équipement | 1200 |  | x |
| 44566 | TVA déductible sur autres biens et services | 240 |  | x |
| 512 | Banque |  | 1440 |  |

- [ ] L'écriture n'est pas équilibrée : le total des débits ne correspond pas au crédit.
- [x] Un ordinateur de 1 200 € HT, utilisé plusieurs années, est une immobilisation, pas une charge ; la TVA correspondante est donc une TVA sur immobilisations.
- [ ] La TVA aurait dû être enregistrée au crédit, puisqu'elle est payée au fournisseur.
- [ ] Il fallait passer par le compte fournisseur 401 avant de payer.

### Indice
Demande-toi combien de temps l'entreprise va se servir de cet ordinateur, et ce que cela change pour le résultat de l'année.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 2183 | Matériel de bureau et matériel informatique | 1200 |  |
| 44562 | TVA déductible sur immobilisations | 240 |  |
| 512 | Banque |  | 1440 |

Un bien destiné à servir durablement l'entreprise est inscrit à l'actif, puis amorti sur sa durée d'utilisation. En charge, il réduirait le résultat de 1 200 € d'un coup et disparaîtrait du bilan. L'administration fiscale tolère de passer en charge le petit matériel de moins de 500 € HT ; ce n'est pas le cas ici. Note : l'écriture fautive est parfaitement équilibrée. Un logiciel l'aurait acceptée sans rien dire.

## Vente avec remise
Vente de marchandises à un client : prix catalogue 5 000 € HT, remise de 10 % accordée sur la facture, TVA 20 %. Le client paiera à 30 jours.

| compte | intitulé | débit | crédit | fautive |
|---|---|---|---|---|
| 411 | Clients | 5400 |  |  |
| 709 | Rabais, remises et ristournes accordés | 500 |  | x |
| 707 | Ventes de marchandises |  | 5000 | x |
| 44571 | TVA collectée |  | 900 |  |

- [ ] La TVA est mal calculée : elle aurait dû porter sur 5 000 €.
- [ ] Le client aurait dû être crédité, puisqu'il nous doit de l'argent.
- [x] Une remise accordée sur la facture d'origine ne s'enregistre pas : la vente est comptabilisée directement pour le montant net (4 500 €).
- [ ] La remise est une charge financière, à enregistrer en 665.

### Indice
Le compte 709 sert aux réductions accordées après coup, sur une facture d'avoir. Ici, quand la remise a-t-elle été accordée ?

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 411 | Clients | 5400 |  |
| 707 | Ventes de marchandises |  | 4500 |
| 44571 | TVA collectée |  | 900 |

Les réductions commerciales qui figurent sur la facture initiale ne sont pas comptabilisées : on enregistre le net commercial. Le compte 709 est réservé aux réductions obtenues hors facture (avoir, ristourne de fin d'année). Le chiffre d'affaires de l'écriture fautive (5 000 €) est surévalué ; le résultat, lui, est identique. C'est ce genre d'erreur qui fausse les ratios sans changer le bas du compte de résultat.

## Salaire du mois
Le salaire de mars d'une employée : salaire brut 2 000 €, cotisations salariales retenues 440 €, net à payer 1 560 €. (On ne traite ici que la part salariale.)

| compte | intitulé | débit | crédit | fautive |
|---|---|---|---|---|
| 641 | Rémunérations du personnel | 1560 |  | x |
| 421 | Personnel – rémunérations dues |  | 1560 |  |

- [x] La charge de personnel est le salaire brut (2 000 €). Les cotisations retenues sont une dette envers les organismes sociaux (431), pas une économie pour l'entreprise.
- [ ] Il fallait enregistrer la charge en 421 et la dette en 641.
- [ ] Le net à payer devrait être porté directement en banque.
- [ ] L'écriture est juste : l'entreprise ne verse que 1 560 € à l'employée.

### Indice
Les 440 € de cotisations disparaissent-ils vraiment ? Qui va les recevoir ?

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 641 | Rémunérations du personnel | 2000 |  |
| 431 | Sécurité sociale |  | 440 |
| 421 | Personnel – rémunérations dues |  | 1560 |

L'entreprise retient 440 € sur le salaire, mais elle devra les reverser à l'URSSAF : le coût pour elle est bien de 2 000 €. En ne comptant que le net, on sous-estime les charges et on oublie une dette. Erreur fréquente chez les étudiants qui raisonnent « argent sorti de la banque ».

## Facture de formation
L'entreprise est un organisme de formation déclaré. Elle facture une formation professionnelle de 3 000 € à un client. Ce type de formation est exonéré de TVA. La saisie a été faite avec le code TVA par défaut du logiciel (20 %).

| compte | intitulé | débit | crédit | fautive |
|---|---|---|---|---|
| 411 | Clients | 3600 |  | x |
| 706 | Prestations de services |  | 3000 |  |
| 44571 | TVA collectée |  | 600 | x |

- [ ] Le compte 706 est faux : une formation est une vente de marchandises (707).
- [ ] La TVA aurait dû être déductible (44566), pas collectée.
- [ ] L'écriture est juste : le logiciel applique automatiquement le bon taux.
- [x] L'opération est exonérée : il n'y a pas de TVA à collecter, et le client ne doit que 3 000 €. Le code TVA par défaut ne convenait pas à cette opération.

### Indice
Le logiciel a appliqué la règle qu'on lui a donnée. Était-ce la bonne règle pour cette opération ?

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 411 | Clients | 3000 |  |
| 706 | Prestations de services |  | 3000 |

C'est une erreur de paramétrage, pas de calcul : le logiciel a fait exactement ce qu'on lui demandait. Conséquences : une facture fausse envoyée au client (600 € de trop) et une TVA déclarée à tort. Savoir cliquer ne suffit pas : il faut savoir quel code choisir, et pourquoi.
