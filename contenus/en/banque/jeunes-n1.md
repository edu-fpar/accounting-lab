---
jeu: banque
theme: jeunes
theme_titre: Your student life
titre: The banking app
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102) · Sage 50 default nominal codes
carte: Jade's business account doesn't add up: a late platform payout, hidden fees, Grandma's cheque not cleared yet. Find out why.
description: November bank reconciliation for the business account of a student who resells trainers and sells beats: nine transactions at the bank, nine in nominal account 1200.
---

End of November. **Jade**, a student, resells trainers online and sells beats as a self-employed sole trader; we play as if she kept full books. On the left, her business account app, just like on your phone. On the right, nominal account **1200 Bank Current Account** in her books. The two balances aren't equal: find out why.

## @releve
banque: Neo Business
sous_titre: Jade · November
couleur: #0f9d8a
solde_initial: 1200
date_debut: 01/11
date_fin: 30/11

| id | date | libelle | type | montant | avatar | couleur |
|---|---|---|---|---|---|---|
| B1 | 03/11 | FPI RESALE PLATFORM | Faster Payment in | 240 | RP | #09b1ba |
| B2 | 05/11 | FPO CLEARANCE WHOLESALE | Faster Payment out | -450 | CW | #c27c0e |
| B3 | 08/11 | DD BEATCLOUD | Direct Debit | -15 | BC | #7c3aed |
| B4 | 12/11 | FPI PAYMOOV | Faster Payment in | 58 | PM | #1f5fbf |
| B5 | 14/11 | FPI LUCAS B | Faster Payment in | 25 | LB | #2f9e6a |
| B6 | 18/11 | CARD SOCIAL ADS | Card payment | -30 | SA | #db2777 |
| B7 | 20/11 | DD MOBILE NETWORK | Direct Debit | -20 | MN | #6a5acd |
| B8 | 26/11 | DD HMRC SELF ASSESSMENT | Direct Debit | -48 | HM | #d6453d |
| B9 | 30/11 | BUSINESS PLAN FEE | Bank charges | -6 | £ | #7a8599 |

## @grand-livre
compte: 1200
intitule: Bank Current Account

| id | date | libelle | debit | credit | banque |
|---|---|---|---|---|---|
| L1 | 03/11 | Platform payout (late October sales) | 240 |  | B1 |
| L2 | 05/11 | Wholesaler, bundle of trainers |  | 450 | B2 |
| L3 | 08/11 | Music software subscription, November |  | 15 | B3 |
| L4 | 12/11 | Beat sold to a rapper (payment app) | 60 |  | B4 |
| L5 | 14/11 | Private tutoring for Lucas | 25 |  | B5 |
| L6 | 18/11 | Social media ads |  | 30 | B6 |
| L7 | 20/11 | Phone contract, November |  | 20 | B7 |
| L8 | 28/11 | Payout sent by the platform (sales 10–24/11) | 310 |  |  |
| L9 | 29/11 | Grandma's cheque paid in (loan for stock) | 200 |  |  |

## @bilan
Both sides reach the same balance: the bank and the books tell the same story. The entries above must be posted in the books; the platform payout and Grandma's cheque will clear by themselves in early December.

## Platform payout (sales 10–24/11)
source: compta
montant: 310
reponse: attendre

The platform did send the payout on 28/11, but it always pays a few days late. It will arrive in early December: the books are right, leave them alone.

## Grandma's cheque paid in
source: compta
montant: 200
reponse: attendre

A lodgement not yet credited: Jade paid the cheque in on 29/11 and the bank will credit it in a few days. Nothing to correct, just be patient (and say thank you to Grandma).

## Beat sold: £60 in the books, £58 at the bank
source: ecart
montant: -2
reponse: corriger

The rapper did pay £60, but the payment app kept £2 commission. The sale stays at £60; the £2 is an expense Jade forgot.

| compte | intitule | debit | credit |
|---|---|---|---|
| 7901 | Bank Charges | 2 |  |
| 1200 | Bank Current Account |  | 2 |

## HMRC Self Assessment direct debit
source: banque
montant: -48
reponse: corriger

Jade pays towards her next Self Assessment bill (income tax and Class 4 National Insurance) by monthly direct debit, and forgot to record it. Trap: for a sole trader, her own tax and NI are not business expenses. They are **drawings**: money she takes out of the business for herself.

| compte | intitule | debit | credit |
|---|---|---|---|
| 3260 | Drawings | 48 |  |
| 1200 | Bank Current Account |  | 48 |

## Business plan fee
source: banque
montant: -6
reponse: corriger

The business account isn't free: you only find out about the fee by reading the statement, so it needs recording.

| compte | intitule | debit | credit |
|---|---|---|---|
| 7901 | Bank Charges | 6 |  |
| 1200 | Bank Current Account |  | 6 |
