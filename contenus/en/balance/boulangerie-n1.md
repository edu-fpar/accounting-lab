---
jeu: balance
theme: boulangerie
theme_titre: The bakery
titre: The balance sheet scales
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102)
carte: Six of Sonia's transactions. Put the right tokens on the pans: if you're right, the scales stay level.
description: Six transactions from Sonia's bakery, to place on the two pans of the balance sheet.
gauche: What the bakery owns
droite: Where it came from
final: The bakery's final balance sheet
---

On the left, what the bakery **owns**. On the right, **where it came from** (what was put in or lent, and what was earned). For each transaction, drag the right tokens onto the pans, then check. Once the transaction is right, the scales must be level.

## @postes
| cle | nom | cote | couleur |
|---|---|---|---|
| banque | Cash at bank | A | #2f9e6a |
| materiel | Oven | A | #5b7cfa |
| stock | Flour in stock | A | #e8a33d |
| capital | Capital | P | #8b5cf6 |
| emprunt | Bank loan | P | #e0607e |
| fourn | Trade creditors | P | #d6336c |
| resultat | Profit | P | #f97316 |
| ventes | Sales | CR | #0ca678 |
| charges | Expenses | CR | #868e96 |

## Sonia puts in £20,000 of her savings to start the bakery.
| poste | montant | bon |
|---|---|---|
| banque | 20000 | oui |
| ventes | 20000 |  |
| capital | 20000 | oui |
| emprunt | 20000 |  |

The money arrives on the left (what the bakery owns) and it comes from Sonia, on the right (capital). Both pans go up together.

## She borrows £15,000 from the bank.
| poste | montant | bon |
|---|---|---|
| capital | 15000 |  |
| banque | 15000 | oui |
| banque | -15000 |  |
| emprunt | 15000 | oui |

More money on the left, and a debt on the right. The bakery isn't any richer: it owes this money.

## She buys an oven for £12,000, paid straight away by bank transfer.
| poste | montant | bon |
|---|---|---|
| charges | 12000 |  |
| materiel | 12000 | oui |
| emprunt | -12000 |  |
| banque | -12000 | oui |

Both tokens go on the SAME side! The money turns into an oven: the left changes shape, but its total doesn't move. The scales stay level.

## She buys £3,000 of flour, to be paid in 30 days.
| poste | montant | bon |
|---|---|---|
| stock | 3000 | oui |
| banque | -3000 |  |
| fourn | 3000 | oui |
| charges | 3000 |  |

She hasn't paid anything: the flour arrives on the left, and a debt to the supplier appears on the right.

## She repays £5,000 of her loan.
| poste | montant | bon |
|---|---|---|
| charges | 5000 |  |
| banque | -5000 | oui |
| capital | -5000 |  |
| emprunt | -5000 | oui |

Both pans go down together. Repaying a loan isn't an expense: the debt falls by as much as the cash.

## She sells £5,000 of bread for cash, made with £1,000 of flour from stock. Profit: £4,000.
| poste | montant | bon |
|---|---|---|
| ventes | 5000 |  |
| banque | 5000 | oui |
| stock | -1000 | oui |
| capital | 4000 |  |
| resultat | 4000 | oui |

Cash goes up, stock goes down, and the difference (£4,000) appears on the right: that's the profit. Sales, on the other hand, aren't on the balance sheet: they're in the profit and loss account, which explains where that figure comes from.
