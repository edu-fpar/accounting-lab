---
jeu: banque
theme: startup
theme_titre: An online fashion brand
theme_accroche: Your streetwear brand
titre: The banking app
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102) · Sage 50 default nominal codes
carte: Payouts from the payment platform, ads, a workshop in Portugal: Ourlet's bank and its books don't say the same thing. Find out why.
description: December bank reconciliation for Ourlet, an online streetwear brand: nine transactions at the bank, eight in nominal account 1200.
---

End of December at **Ourlet Ltd**. On the left, the brand's banking app, just like on your phone. On the right, nominal account **1200 Bank Current Account**, kept in the books by Yanis. The two balances aren't equal: find out why.

## @releve
banque: Makers Business Bank
sous_titre: Ourlet Ltd · December
couleur: #111827
solde_initial: 9800
date_debut: 01/12
date_fin: 31/12

| id | date | libelle | type | montant | avatar | couleur |
|---|---|---|---|---|---|---|
| B1 | 01/12 | DD SHOPCLOUD SUBSCRIPTION | Direct Debit | -58.80 | SC | #0f766e |
| B2 | 03/12 | FPI PAYMENT PLATFORM PAYOUT | Faster Payment in | 1444 | PP | #2f9e6a |
| B3 | 05/12 | INTL PMT ATELIER RIBEIRA LDA | International payment | -8800 | AR | #c27c0e |
| B4 | 08/12 | DD AD APP | Direct Debit | -750 | AA | #d6453d |
| B5 | 10/12 | SO L & Y START UP LOAN | Standing order | -167 | LY | #6a5acd |
| B6 | 15/12 | FPI PAYMENT PLATFORM PAYOUT | Faster Payment in | 3216 | PP | #2f9e6a |
| B7 | 18/12 | DD PARCELLINK EXPRESS | Direct Debit | -312 | PL | #1f5fbf |
| B8 | 22/12 | FPI THE YARD CONCEPT STORE | Faster Payment in | 720 | TY | #2f9e6a |
| B9 | 29/12 | FPI PAYMENT PLATFORM PAYOUT | Faster Payment in | 2105 | PP | #2f9e6a |

## @grand-livre
compte: 1200
intitule: Bank Current Account

| id | date | libelle | debit | credit | banque |
|---|---|---|---|---|---|
| L1 | 01/12 | Online shop subscription, December |  | 58.80 | B1 |
| L2 | 03/12 | Platform payout, sales 27/11 to 01/12 | 1470 |  | B2 |
| L3 | 05/12 | Atelier Ribeira, 400 hoodies paid in advance |  | 8800 | B3 |
| L4 | 15/12 | Platform payout, sales 09/12 to 13/12 (net) | 3216 |  | B6 |
| L5 | 18/12 | ParcelLink, November shipping labels |  | 312 | B7 |
| L6 | 29/12 | Platform payout, sales 22/12 to 26/12 (net) | 2105 |  | B9 |
| L7 | 30/12 | Cheques paid in, Christmas market stall | 350 |  |  |
| L8 | 31/12 | Refund cheque for a return, Ms Kader |  | 60 |  |

## @bilan
Both sides reach the same balance: the bank and the books tell the same story. The entries above must be posted in the books; the rest will clear by itself in early January. Lesson of the month: the payment platform always pays out **less** than the sales, and it's the net amount that reaches the bank.

## Payout of 03/12: £1,444 at the bank, £1,470 in the books
source: ecart
montant: -26
reponse: corriger

Yanis entered the total sales (£1,470), but the platform keeps its fee before paying out: only £1,444 arrives. The later payouts were entered net; this one wasn't. The missing £26 is an expense.

| compte | intitule | debit | credit |
|---|---|---|---|
| 7901 | Bank Charges (payment processing fees) | 26 |  |
| 1200 | Bank Current Account |  | 26 |

## Direct Debit from the ad app
source: banque
montant: -750
reponse: corriger

The campaign for the latest drop is taken straight from the account, and nobody entered it. It's an advertising expense. (The app invoices without VAT from abroad: the reverse charge applies, and we leave it aside here.)

| compte | intitule | debit | credit |
|---|---|---|---|
| 6201 | Advertising | 750 |  |
| 1200 | Bank Current Account |  | 750 |

## Start Up Loan repayment
source: banque
montant: -167
reponse: corriger

Léa and Yanis took out a Start Up Loan in their own names and lent the £10,000 to Ourlet: the company owes it to them on their director's loan accounts. Each month, a standing order pays them back enough to cover their instalment; it was forgotten in the books. Repaying a debt isn't an expense: it reduces what Ourlet owes them.

| compte | intitule | debit | credit |
|---|---|---|---|
| 2300 | Loans – Directors' loan accounts | 167 |  |
| 1200 | Bank Current Account |  | 167 |

## Faster Payment from The Yard Concept Store
source: banque
montant: 720
reponse: corriger

The shop that resells Ourlet's hoodies has paid its November invoice (£600 + £120 VAT). The invoice was recorded, but not the payment.

| compte | intitule | debit | credit |
|---|---|---|---|
| 1200 | Bank Current Account | 720 |  |
| 1100 | Debtors Control Account – The Yard Concept Store |  | 720 |

## Christmas market cheques paid in
source: compta
montant: 350
reponse: attendre

A lodgement not yet credited: paid in on 30/12, it will show on the statement in early January. The books are right: nothing to correct.

## Refund cheque for a return, Ms Kader
source: compta
montant: -60
reponse: attendre

An unpresented cheque: written on 31/12 for a returned hoodie, it will reach the bank in January. The books are right: leave them alone.
