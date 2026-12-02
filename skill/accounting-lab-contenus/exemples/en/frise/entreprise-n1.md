---
jeu: frise
theme: entreprise
theme_titre: A small business
titre: Year end: which year does each transaction belong to?
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102) · Sage 50 default nominal codes (accounts with no default code shown by name)
carte: Insurance paid in advance, a late invoice, rent received early… Put each transaction in the right year.
description: Five transactions around the 31 December year end: prepayment, deferred income, accrual, accrued income, or nothing to do.
frise_debut: 07/N
frise_fin: 09/N+1
cloture: 31/12/N
---

Financial year N ends on 31 December. Under the accruals concept, an expense or income belongs to the year in which it is **used up or earned**, not the year in which the cash moves. For each transaction, the bar shows the period it covers; the coin shows when the money or the invoice arrives.

## @choix
- Prepayment
- Deferred income
- Accrual
- Accrued income
- No adjustment needed

## @bilan
Remember the question to ask: “when is the expense used up, or the income earned?”. The date of the payment or the invoice doesn't matter. The four adjustments are just the four possible answers when those two dates don't fall in the same year.

## Premises insurance
debut: 01/10/N
fin: 30/09/N+1
paiement: 01/10/N
libelle_paiement: paid
montant: 1200
montant_n: 300
reponse: Prepayment

On 1 October N, the business pays a £1,200 insurance premium for one year (1 October N → 30 September N+1). The whole amount was posted as an expense.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 1103 | Prepayments | 900 |  |
| 7104 | Premises Insurance |  | 900 |

3 months out of 12 relate to N: £300. The £900 covering year N+1 is taken out of N's expenses and shown as a current asset until next year.

## December electricity
debut: 01/12/N
fin: 31/12/N
paiement: 15/01/N+1
libelle_paiement: invoice received
montant: 400
montant_n: 400
reponse: Accrual

The electricity bill for December N (£400 excl. VAT) only arrives on 15 January N+1. Nothing has been recorded at 31 December.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 7200 | Electricity | 400 |  |
| 2109 | Accruals |  | 400 |

The electricity was used in December: it's an expense of year N, even though the invoice comes later. It is recorded at the year end as an accrual (a liability). The accrual is net of VAT: the input VAT will only be reclaimed once the VAT invoice is received.

## Rent received in advance
debut: 01/12/N
fin: 28/02/N+1
paiement: 01/12/N
libelle_paiement: received
montant: 3000
montant_n: 1000
reponse: Deferred income

The business sublets a unit to another company. On 1 December N, it receives £3,000 of rent for December, January and February. The whole amount was posted as income.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 4904 | Rent Income | 2000 |  |
|  | Deferred income (no Sage default code) |  | 2000 |

Only December (£1,000) is earned in N. The £2,000 for January and February is taken out of N's income and becomes a liability: the business still has to provide the unit.

## Interest on a deposit account
debut: 01/07/N
fin: 30/06/N+1
paiement: 30/06/N+1
libelle_paiement: paid out
montant: 600
montant_n: 300
reponse: Accrued income

The business put money into a fixed-term deposit account on 1 July N. The interest, £600 for one year, will be paid on 30 June N+1. Nothing has been recorded at 31 December.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
|  | Accrued income (no Sage default code) | 300 |  |
|  | Interest receivable (no Sage default code) |  | 300 |

From July to December, the money has already been “working” for 6 months: £300 of interest is earned in N, even though it will only be paid in June N+1.

## Software subscription
debut: 01/12/N
fin: 31/12/N
paiement: 31/12/N
libelle_paiement: paid
montant: 50
montant_n: 50
reponse: No adjustment needed

The monthly subscription to the invoicing software for December N (£50) was invoiced, recorded and paid on 31 December N.

### Correction
December invoice, service used in December, recorded in December: everything is already in the right year. No adjustment. Being able to say “nothing to do” is part of the job too.
