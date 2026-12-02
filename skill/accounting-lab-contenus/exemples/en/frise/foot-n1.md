---
jeu: frise
theme: foot
theme_titre: Men's football
titre: End of season: which year does each transaction belong to?
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102) · Sage 50 default nominal codes (accounts with no default code shown by name)
carte: A sponsor paid in advance, season tickets sold in May, a play-off bonus still to pay… At Riverside Town FC, the financial year ends on 30 June.
description: Seven transactions at a fictional club around its 30 June year end: prepayment, deferred income, accrual, accrued income, or nothing to do.
frise_debut: 03/N
frise_fin: 05/N+1
cloture: 30/06/N
---

At **Riverside Town FC** (a fictional Championship club), as at most English clubs, the financial year follows the **season**: it runs from 1 July to 30 June. Here, **year N** ends on **30 June N**; everything after that belongs to the following year.

Under the accruals concept, an expense or income belongs to the year in which it is **used up or earned**, not the year in which the cash moves. For each transaction, the bar shows the period it covers; the coin shows when the money or the invoice arrives.

## @choix
- Prepayment
- Deferred income
- Accrual
- Accrued income
- No adjustment needed

## @bilan
With a 30 June year end, the “calendar year” reflex is a trap: a one-year contract signed in the spring is cut in two, and season tickets sold in the spring almost always belong to the following season. The question stays the same: **when is the service delivered, or the expense used up?**

## Sleeve sponsor
debut: 01/03/N
fin: 28/02/N+1
paiement: 01/03/N
libelle_paiement: received
montant: 120000
montant_n: 40000
reponse: Deferred income

Hartwell Motors, the sleeve sponsor, pays £120,000 excl. VAT on 1 March N for a one-year deal (1 March N → 28 February N+1). The whole amount was posted as income.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 4000 | Sales – sponsorship | 80000 |  |
|  | Deferred income (no Sage default code) |  | 80000 |

March, April, May, June: 4 months out of 12 before 30 June, so £40,000 is earned in N. The £80,000 for July N to February N+1 is a liability: the club still owes the sponsor the promised visibility on its shirt sleeves.

## Next season's season tickets
debut: 01/08/N
fin: 31/05/N+1
paiement: 15/05/N
libelle_paiement: received
montant: 270000
montant_n: 0
reponse: Deferred income

In May N, the club sells 1,800 season tickets at £150 each for next season (matches from August N to May N+1): £270,000 excl. VAT received and posted as income.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 4000 | Sales – season tickets | 270000 |  |
|  | Deferred income (no Sage default code) |  | 270000 |

Not a single match covered by these season tickets is played before 30 June: nothing is earned in N. It all becomes deferred income. If the season were cancelled, the club would have to refund the fans: it really is a liability.

## Players' play-off bonus
debut: 01/03/N
fin: 03/05/N
paiement: 25/09/N
libelle_paiement: paid
montant: 80000
montant_n: 80000
reponse: Accrual

On 3 May N, on the last day of the regular season, the team clinches a play-off place after a winning run since March. The bonus promised to the players, £80,000, will be paid with the September N payroll. Nothing has been recorded at 30 June.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 7000 | Gross Wages | 80000 |  |
| 2109 | Accruals |  | 80000 |

The play-off place was secured during year N: the bonus is an expense of N, even though it's paid in September. (To keep it simple, we've left out the employer's NI on the bonus, which would also be accrued: 7006 Employers N.I.)

## Stadium insurance
debut: 01/04/N
fin: 31/03/N+1
paiement: 01/04/N
libelle_paiement: paid
montant: 12000
montant_n: 3000
reponse: Prepayment

On 1 April N, the club pays a £12,000 insurance premium for one year (1 April N → 31 March N+1). The whole amount was posted as an expense.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 1103 | Prepayments | 9000 |  |
| 7104 | Premises Insurance |  | 9000 |

April, May, June: 3 months out of 12 relate to N, so £3,000. The £9,000 covering July N to March N+1 is taken out of N's expenses and shown as a current asset.

## July pre-season training camp
debut: 05/07/N
fin: 15/07/N
paiement: 20/06/N
libelle_paiement: paid
montant: 30000
montant_n: 0
reponse: Prepayment

On 20 June N, the club pays £30,000 to the hotel that will host its pre-season training camp from 5 to 15 July N. The invoice was posted as an expense.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 1103 | Prepayments | 30000 |  |
| 7402 | Hotels |  | 30000 |

Paid in June, used in July: the camp prepares the following season. The whole expense belongs to N+1, so it all has to come out of N.

## Final instalment of the season's TV money
debut: 01/03/N
fin: 31/05/N
paiement: 15/09/N
libelle_paiement: paid out
montant: 300000
montant_n: 300000
reponse: Accrued income

On 15 September N, the League will pay the final instalment of broadcasting money for the season that has just ended: £300,000 for the matches from March to May N. The club hasn't recorded anything yet.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
|  | Accrued income (no Sage default code) | 300000 |  |
| 4000 | Sales – broadcasting |  | 300000 |

The matches were played and broadcast during year N: the income is earned, even though the cash arrives in September. VAT is ignored here to keep it simple.

## June hire of the training pitch
debut: 01/06/N
fin: 30/06/N
paiement: 30/06/N
libelle_paiement: paid
montant: 2500
montant_n: 2500
reponse: No adjustment needed

The hire of the council's training pitch for June N (£2,500) was invoiced, recorded and paid on 30 June N.

### Correction
June invoice, pitch used in June, recorded in June: everything is already in the right year. No adjustment. Even at the end of the season, sometimes there's nothing to do.
