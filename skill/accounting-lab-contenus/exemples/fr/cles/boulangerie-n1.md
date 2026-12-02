---
jeu: cles
theme: boulangerie
theme_titre: La boulangerie
theme_accroche: Tu dis chocolatine ou pain au chocolat ?
titre: Clés de répartition
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Une boulangerie, deux pains, des charges communes. Change la clé de répartition et regarde un pain devenir « déficitaire ».
description: La boulangerie Au Bon Levain, deux pains et quatre charges communes à répartir avec quatre clés possibles.
---

La boulangerie **Au Bon Levain** fabrique deux pains. Les ingrédients se rattachent facilement à chaque pain. Mais le four, le loyer, les salaires des boulangers et l'administration servent aux deux. Comment partager ces charges ? Change la clé et regarde ce qui arrive au résultat de chaque pain.

## @produits
| code | produit | court | quantité | prix | directs |
|---|---|---|---|---|---|
| bag | Baguette tradition | Baguette | 12000 | 1,20 | 0,30 |
| cam | Pain de campagne bio | Campagne | 2000 | 4,50 | 0,90 |

## @cles
depart: qte

| code | clé | unité | bag | cam |
|---|---|---|---|---|
| mod | Heures de main-d'œuvre | h | 220 | 180 |
| four | Heures de four | h | 160 | 90 |
| ca | Chiffre d'affaires | devise | 14400 | 9000 |
| qte | Nombre de pains produits | pains | 12000 | 2000 |

## @charges
| code | charge | montant |
|---|---|---|
| ener | Énergie du four | 3000 |
| loyer | Loyer et entretien du fournil | 2500 |
| sal | Salaires des boulangers | 6000 |
| adm | Administration et vente | 1500 |

## @libelles
entreprise: Toute la boulangerie
produits: Les deux produits (un mois)
mesures: Ce qu'on sait mesurer pour chaque pain
directs: Ingrédients / pain
ligne_directs: − Ingrédients (charges directes)
arreter: arrêter ce pain
arrete: Ce pain n'est plus fabriqué. Ses ingrédients disparaissent, mais pas le four, ni le loyer, ni les boulangers…
cout_unitaire: Coût de revient d'un pain
avec_tous: Résultat de la boulangerie avec les deux pains : {montant}.
invariant: Essaie toutes les clés : le résultat de la boulangerie ne bouge jamais. Seul son partage entre les pains change.

## Avec quelle clé la baguette semble-t-elle perdre de l'argent ? Est-ce que ça veut dire qu'elle n'est pas rentable ?
Avec le nombre de pains produits, la baguette « reçoit » 86 % des charges communes, simplement parce qu'on en fabrique beaucoup. Or une baguette mobilise bien moins de four et de main-d'œuvre qu'un gros pain de campagne. Le « déficit » vient de la clé choisie, pas de la baguette.

## Arrête la baguette. Que devient le résultat de la boulangerie ? Pourquoi ?
Il plonge (environ −5 800 €). Les ingrédients de la baguette disparaissent, mais le loyer, le four et les boulangers restent à payer. Chaque baguette rapportait plus qu'elle ne coûtait en ingrédients (marge sur coûts directs : 10 800 €) : c'est cette contribution qu'on perd. Un coût de revient complet ne suffit pas pour décider d'abandonner un produit.

## Quelle clé choisirais-tu pour chaque charge ? Défends ton choix.
Il n'y a pas une seule bonne réponse, mais des choix plus ou moins défendables. Une piste : l'énergie selon les heures de four, les salaires selon les heures de main-d'œuvre, le loyer selon l'occupation (ici, les heures de four sont une approximation), l'administration selon le chiffre d'affaires. Le critère : la clé doit refléter ce qui *cause* la charge. Une clé facile à mesurer mais sans lien avec la charge produit des coûts trompeurs.
