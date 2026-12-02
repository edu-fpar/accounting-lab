---
jeu: webtoon
theme: foot
theme_titre: Men's football
titre: Webtoon: where did the club's money go?
titre_affiche: WHERE DID THE / CLUB'S MONEY GO?
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102)
carte: Riverside Town FC ends the season with a £1.2m profit… and £300,000 in the bank. The chairman is panicking. Investigate, panel by panel.
description: Football episode: profit and cash at a fictional Championship club, with a transfer fee paid upfront, TV money not yet received, a loan repaid and the amortisation of a player's registration.
entreprise: Riverside Town FC
lieu: stade
client: Mark
client_coiffure: court
client_peau: #e0b48c
client_cheveux: #9a9a9a
client_tenue: #1d3557
client_accessoires: blazer
conseiller: Inès
benefice: 1200000
tresorerie_debut: 3400000
tresorerie_fin: 300000
---

Riverside Town FC (a fictional Championship club, year end 30 June) has made a healthy profit… and its bank account is almost empty. You, the trainee at the club's accountants, investigate.

## @debut
c1_bulle: £1.2 million profit… and £300,000 in the bank?! Has someone nicked the match ball or what?
c1_legende: 30 June, midnight. The stadium is empty, the chairman is still in his office.
c2_legende: The season's accounts have just arrived from the accountants.
c2_resultat: Profit for the season
c2_banque: Club bank account
c3_conseiller: {nom}, Mark, the chairman, is panicking. He thinks we've made a mistake in the club's accounts.
c3_moi: A profit… with no money? Is that even possible?
c4_conseiller: Perfectly possible. Profit is what the club has **earned** over the season. The bank is what it has **in the account**.
c4_legende: On 1 July, the club had £3.4m in the bank. On 30 June: £300,000.

## @fuites
titre: 🔎 Your turn
texte: Dig into the club's season: find the **3 transactions** that took money out (or stopped it coming in) **without reducing profit** (or hardly).
moi: Got it: the striker's transfer fee, the TV money that hasn't arrived and the loan repayment!
conseiller: Do the maths…
calcul_titre: {nom}'s calculation
moi_choc: That doesn't add up! The bank only fell by £3.1m. I'm £1m short!

- [x] The striker's transfer fee, £3m paid upfront
  Well spotted! The club bought his registration, on a three-year contract. That registration is an intangible asset: it isn't expensed all at once.
- [ ] The players' wages
  No: wages are expenses. They've already been deducted to work out the profit.
- [x] The last quarter's TV money, not yet paid by the League (£1.5m)
  Exactly. It was earned this season, so it's in the profit. But the cash hasn't arrived yet.
- [ ] A fine from the League that emptied the account
  No fine this season: the bank statement matches every transaction.
- [x] Repaying £800,000 of the training ground loan
  Yes! Repaying a debt isn't an expense: the club is giving back money it was lent. But it does leave the bank.
- [ ] Win bonuses after that unbeaten run
  No: bonuses are staff costs, already deducted from profit.

| ligne 1 | ligne 2 | montant |
|---|---|---|
| Transfer fee | paid | -3000000 |
| TV money | receivable | -1500000 |
| Loan | repaid | -800000 |

## @ecart
titre: 🤔 Where does that million come from?
ligne1: Amortisation
ligne2: (no cash)
conseiller: The transfer fee was £3m for a three-year contract. Each season, only a third of it goes through as an expense: **£1m**. That's the amortisation of the player's registration.
moi: An expense… that doesn't take a single penny out this season!
calcul_titre: The real calculation
bilan: **£3.4m − £3.1m = £300,000.** All explained ✅

- [ ] The chairman bought himself gold-plated boots
  Ha! No, Mark is a serious man. Look at the expenses instead…
- [x] Part of the transfer fee is charged as an expense each season: £1m
- [ ] It's a rounding error
  A million quid is a lot for rounding!

## @conseil
titre: 💬 Any advice for the chairman?
legende: The next day, on the touchline.
client: So the club hasn't lost anything… The money has turned into a striker, TV money to collect and less debt!
moi: Exactly. The profit's all there. Just not in the bank yet.

- [x] Wait for the TV money to arrive before paying cash upfront for another signing
  Fair point… The transfer window can wait till the end of the month. Better a patient club than an overdrawn one! 📆
- [ ] Make less profit next season
  Sorry?! Profit isn't the problem… it's when the money comes in and goes out!
- [ ] Sell the floodlights
  And play by torchlight? The money hasn't vanished, it's changed form!

## @fin
titre: END OF EPISODE
psst: Psst: the best advice was to wait for the TV money before paying for another signing. Scroll up to change your mind… or read the episode again.

- 📈 **Profit** (profit and loss account) is what the club **earned** during the season.
- 💳 **Cash** is the money it has **in the bank** at a given moment.
- In between: player registrations bought for several seasons, money the League still owes, and the debts being repaid.
