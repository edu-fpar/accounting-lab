---
jeu: banque
theme: foot-feminin
theme_titre: Women's football
titre: The banking app
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102) · Sage 50 default nominal codes
carte: Subs, the tea hut, a council grant, the minibus… Marlbrook Rovers' bank account doesn't add up in September. Your job: find out why.
description: September bank reconciliation for Marlbrook Rovers FC, a fictional grassroots club: eight transactions at the bank, eight in nominal account 1200.
---

End of September, the new season is under way at **Marlbrook Rovers FC** (a fictional grassroots club). On the left, the club's banking app. On the right, nominal account **1200 Bank Current Account**, kept by the treasurer, a volunteer. The two balances aren't equal: find out why.

## @releve
banque: Community Bank
sous_titre: Marlbrook Rovers FC · September
couleur: #0f766e
solde_initial: 3500
date_debut: 01/09
date_fin: 30/09

| id | date | libelle | type | montant | avatar | couleur |
|---|---|---|---|---|---|---|
| B1 | 03/09 | CHQS PAID IN SUBS | Cheques paid in | 2200 | SU | #2f9e6a |
| B2 | 08/09 | MARLBROOK TOWN COUNCIL | Faster Payment in | 1500 | TC | #1f5fbf |
| B3 | 12/09 | DD MARLSHIRE WOMENS LGE | Direct Debit | -340 | WL | #6a5acd |
| B4 | 15/09 | CASH PAID IN | Cash paid in | 385 | £ | #2f9e6a |
| B5 | 19/09 | FPI THE CROWN AND ANCHOR | Faster Payment in | 750 | CA | #c27c0e |
| B6 | 22/09 | CARD BRIDGE SERVICE STN | Card payment | -70 | BS | #d6453d |
| B7 | 26/09 | CARD PITCHSIDE SPORTS | Card payment | -220 | PS | #d6453d |
| B8 | 30/09 | ACCOUNT FEE | Bank charges | -6 | £ | #7a8599 |

## @grand-livre
compte: 1200
intitule: Bank Current Account

| id | date | libelle | debit | credit | banque |
|---|---|---|---|---|---|
| L1 | 02/09 | Subs (11 cheques of £200) | 2200 |  | B1 |
| L2 | 08/09 | Community grant, Town Council | 1500 |  | B2 |
| L3 | 11/09 | Referees' fees, women's league (September) |  | 430 | B3 |
| L4 | 14/09 | Tea hut takings, women's first team home game | 385 |  | B4 |
| L5 | 22/09 | Fuel for the minibus |  | 70 | B6 |
| L6 | 25/09 | Balls and bibs, Pitchside Sports |  | 220 | B7 |
| L7 | 27/09 | Cheque no. 000214, Hartley Motors (minibus service) |  | 280 |  |
| L8 | 30/09 | Cheques paid in, subs (6 cheques of £200) | 1200 |  |  |

## @bilan
Both sides reach the same balance: the bank and the club's books tell the same story. The entries above must be posted; the garage's cheque and the last batch of subs will clear by themselves in October.

## Cheque no. 000214 to Hartley Motors
source: compta
montant: -280
reponse: attendre

The minibus service was paid by cheque and recorded, but the garage hasn't paid it in yet. The bank will process it in October: the books are right, leave them alone.

## Subs paid in: 6 cheques
source: compta
montant: 1200
reponse: attendre

Cheques paid in at the counter on 30/09, credited by the bank in early October. Nothing to correct.

## Faster Payment from The Crown and Anchor
source: banque
montant: 750
reponse: corriger

The local pub has paid for its advertising board by the pitch, but nobody entered it. It's recorded as sponsorship income: the club gives the pub visibility in return, so it's a sale of advertising, not a donation.

| compte | intitule | debit | credit |
|---|---|---|---|
| 1200 | Bank Current Account | 750 |  |
| 4900 | Miscellaneous Income – sponsorship |  | 750 |

## Monthly account fee
source: banque
montant: -6
reponse: corriger

You only find out about it by reading the statement: it needs recording, even for £6.

| compte | intitule | debit | credit |
|---|---|---|---|
| 7901 | Bank Charges | 6 |  |
| 1200 | Bank Current Account |  | 6 |

## Referees: £340 at the bank, £430 in the books
source: ecart
montant: 90
reponse: corriger

The digits 3 and 4 were swapped when posting (a transposition error). Pro tip: a difference divisible by 9 (90 = 9 × 10) often gives away a transposition. The league's statement confirms £340: the books recorded £90 too much.

| compte | intitule | debit | credit |
|---|---|---|---|
| 1200 | Bank Current Account | 90 |  |
| – | Referees' fees (no Sage default code) |  | 90 |
