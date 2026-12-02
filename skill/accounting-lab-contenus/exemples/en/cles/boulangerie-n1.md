---
jeu: cles
theme: boulangerie
theme_titre: The bakery
titre: Allocation bases
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102) · management accounting (no account codes)
carte: One bakery, two loaves, shared overheads. Change the allocation basis and watch a loaf become “loss-making”.
description: The Rising Loaf bakery, two loaves and four shared overheads to allocate with four possible bases.
---

**The Rising Loaf** bakery makes two loaves. The ingredients are easy to trace to each loaf. But the oven, the rent, the bakers' wages and the admin serve both. How should these overheads be shared out? Change the basis and watch what happens to each loaf's profit.

## @produits
| code | produit | court | quantité | prix | directs |
|---|---|---|---|---|---|
| bag | White bloomer | Bloomer | 12000 | 1.20 | 0.30 |
| cam | Organic sourdough | Sourdough | 2000 | 4.50 | 0.90 |

## @cles
depart: qte

| code | clé | unité | bag | cam |
|---|---|---|---|---|
| mod | Labour hours | h | 220 | 180 |
| four | Oven hours | h | 160 | 90 |
| ca | Sales | devise | 14400 | 9000 |
| qte | Number of loaves made | loaves | 12000 | 2000 |

## @charges
| code | charge | montant |
|---|---|---|
| ener | Oven energy | 3000 |
| loyer | Bakehouse rent and upkeep | 2500 |
| sal | Bakers' wages | 6000 |
| adm | Admin and selling | 1500 |

## @libelles
entreprise: Whole bakery
produits: The two products (one month)
mesures: What we can measure for each loaf
directs: Ingredients / loaf
ligne_directs: − Ingredients (direct costs)
arreter: stop making this loaf
arrete: This loaf is no longer made. Its ingredients disappear, but not the oven, the rent or the bakers…
cout_unitaire: Full cost per loaf
avec_tous: Bakery profit with both loaves: {montant}.
invariant: Try every basis: the bakery's profit never moves. Only the way it is split between the loaves changes.

## With which basis does the bloomer seem to lose money? Does that mean it isn't profitable?
With the number of loaves made, the bloomer “receives” 86% of the shared overheads, simply because so many are made. Yet a bloomer uses far less oven time and labour than a big sourdough loaf. The “loss” comes from the basis chosen, not from the bloomer.

## Stop making the bloomer. What happens to the bakery's profit? Why?
It plunges (to about −£5,800). The bloomer's ingredients disappear, but the rent, the oven and the bakers still have to be paid. Each bloomer brought in more than its ingredients cost (contribution: £10,800): that's the contribution you lose. A full cost per unit isn't enough to decide to drop a product.

## Which basis would you choose for each overhead? Defend your choice.
There isn't one right answer, just choices that are more or less defensible. One approach: energy by oven hours, wages by labour hours, rent by space used (here, oven hours are an approximation), admin by sales. The test: the basis should reflect what *drives* the cost. A basis that's easy to measure but unrelated to the cost produces misleading costs.
