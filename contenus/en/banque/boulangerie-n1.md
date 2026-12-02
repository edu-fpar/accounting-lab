---
jeu: banque
theme: boulangerie
theme_titre: The bakery
titre: The banking app
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102) · Sage 50 default nominal codes
description: December bank reconciliation for The Rising Loaf bakery: nine transactions at the bank, eight in nominal account 1200.
---

End of December. On the left, the bakery's banking app, just like on your phone. On the right, nominal account **1200 Bank Current Account** kept in the books. The two balances aren't equal: find out why.

## @releve
banque: My Business Bank
sous_titre: The Rising Loaf · December
couleur: #1d3fb8
solde_initial: 8000
date_debut: 01/12
date_fin: 31/12

| id | date | libelle | type | montant | avatar | couleur |
|---|---|---|---|---|---|---|
| B1 | 02/12 | FPI MARTIN CATERING LTD | Faster Payment in | 2400 | MC | #2f9e6a |
| B2 | 06/12 | DD FLOURMILL SUPPLIES | Direct Debit | -1520 | FS | #c27c0e |
| B3 | 10/12 | DD LILAC ESTATES LTD | Direct Debit | -900 | LE | #6a5acd |
| B4 | 16/12 | CHQ PAID IN DAWSON | Cheque paid in | 650 | DA | #2f9e6a |
| B5 | 22/12 | FPI M PETTIT | Faster Payment in | 1100 | MP | #2f9e6a |
| B6 | 27/12 | DD SHIELD INSURANCE | Direct Debit | -150 | SI | #1f5fbf |
| B9 | 29/12 | CARD FUELSTOP SERVICES | Card payment | -150 | FU | #d6453d |
| B7 | 31/12 | ACCOUNT FEE | Bank charges | -18 | £ | #7a8599 |
| B8 | 31/12 | FPI BERNARDS CATERING | Faster Payment in | 300 | BC | #2f9e6a |

## @grand-livre
compte: 1200
intitule: Bank Current Account

| id | date | libelle | debit | credit | banque |
|---|---|---|---|---|---|
| L1 | 02/12 | Receipt from Martin Catering | 2400 |  | B1 |
| L2 | 05/12 | Flourmill Supplies, invoice F-881 |  | 1250 | B2 |
| L3 | 10/12 | December rent |  | 900 | B3 |
| L4 | 15/12 | Cheque from customer Dawson | 650 |  | B4 |
| L5 | 18/12 | Cheque no. 104512, Hartley Motors |  | 380 |  |
| L6 | 22/12 | Receipt from customer Pettit | 1100 |  | B5 |
| L7 | 28/12 | Shield Insurance, December |  | 150 | B6 |
| L8 | 30/12 | Cheque paid in from customer Ross | 500 |  |  |

## @bilan
Both sides reach the same balance: the bank and the books tell the same story. The entries above must be posted in the books; the rest will clear by itself in January.

## Cheque no. 104512 to Hartley Motors
source: compta
montant: -380
reponse: attendre

An unpresented cheque: written and recorded, but the garage hasn't paid it in yet. The bank will process it in January: the books are right, leave them alone.

## Cheque paid in from customer Ross
source: compta
montant: 500
reponse: attendre

A lodgement not yet credited: paid in on 30/12, it will show on the statement in early January. Nothing to correct in the books.

## Monthly account fee
source: banque
montant: -18
reponse: corriger

You only find out about the fee by reading the statement: it needs recording.

| compte | intitule | debit | credit |
|---|---|---|---|
| 7901 | Bank Charges | 18 |  |
| 1200 | Bank Current Account |  | 18 |

## Faster Payment from Bernards Catering
source: banque
montant: 300
reponse: corriger

A customer has paid, but nobody entered it.

| compte | intitule | debit | credit |
|---|---|---|---|
| 1200 | Bank Current Account | 300 |  |
| 1100 | Debtors Control Account – Bernards Catering |  | 300 |

## Card payment at FuelStop
source: banque
montant: -150
reponse: corriger

Same amount as the insurance, but it isn't the same transaction: fuel for the delivery van paid by card, never recorded (VAT ignored to keep things simple).

| compte | intitule | debit | credit |
|---|---|---|---|
| 7300 | Fuel and Oil | 150 |  |
| 1200 | Bank Current Account |  | 150 |

## Flourmill: £1,520 at the bank, £1,250 in the books
source: ecart
montant: -270
reponse: corriger

The digits 5 and 2 were swapped when posting (a transposition error). Pro tip: a difference divisible by 9 (270 = 9 × 30) often gives away a transposition. The Flourmill invoice confirms £1,520.

| compte | intitule | debit | credit |
|---|---|---|---|
| 2100 | Creditors Control Account – Flourmill Supplies | 270 |  |
| 1200 | Bank Current Account |  | 270 |
