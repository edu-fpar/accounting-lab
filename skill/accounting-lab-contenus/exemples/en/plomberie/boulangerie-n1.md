---
jeu: plomberie
theme: boulangerie
theme_titre: The bakery
titre: Cash flow plumbing
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102)
carte: Profit flows to the bank, but taps add or take money out on the way. Three missions to see that profit ≠ cash.
description: A year at Sonia's bakery as pipes: three missions to see that profit and cash in the bank don't go hand in hand.
tresorerie_depart: 2000
benefice: 18000
benefice_min: -5000
benefice_max: 30000
benefice_detail: what the bakery earned
bouton_depart: Back to Sonia's year
---

To start with, it's Sonia's year, the one from the webtoon.

## @robinets
| cle | nom | detail | sens | max | depart |
|---|---|---|---|---|---|
| amortissement | Depreciation | an expense with no cash going out | entree | 6000 | 2400 |
| clients | Trade debtors | sales not yet paid for | sortie | 12000 | 4000 |
| fournisseurs | Trade creditors | purchases not yet paid | entree | 8000 | 0 |
| stock | Stock | extra flour bought | sortie | 6000 | 0 |
| emprunt | New loan | new bank loan received | entree | 20000 | 0 |
| investissements | Capital expenditure | long-term purchases (the oven…) | sortie | 20000 | 12000 |
| remboursement | Loan repayments | paying back the loan | sortie | 10000 | 6000 |
| prelevements | Money taken out | what Sonia pays herself (dividends) | sortie | 12000 | 0 |

## Sonia wants to end the year with at least £5,000 in the bank, without touching her profit (£18,000) or giving up the oven (£12,000).
condition: profit = 18000 and investissements >= 12000 and bank >= 5000

Well done: without earning a penny more, you can keep cash in the bank by getting customers to pay faster, paying suppliers a little later, or financing the oven with a loan.

## Can you make zero profit (£0) and still have £10,000 in the bank at the end of the year?
condition: profit = 0 and bank >= 10000

Yes: a loan or suppliers not yet paid fill up the tank without any profit at all. Money in the bank doesn't prove you're making money.

## And the other way round: at least £25,000 of profit… and an overdraft at the end of the year?
condition: profit >= 25000 and bank < 0

That's possible too: heavy capital expenditure, customers who don't pay or large amounts taken out empty the tank, even with a very good profit. It's Sonia's story, only worse.
