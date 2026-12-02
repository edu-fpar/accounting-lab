---
jeu: webtoon
theme: boulangerie
theme_titre: The bakery
titre: Webtoon: where did the money go?
titre_affiche: WHERE DID / THE MONEY GO?
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102)
carte: Sonia made £18,000 profit and has only £400 left in her account. Investigate, panel by panel.
description: Episode 1: profit and cash, with an oven paid upfront, customers who haven't paid, a loan repaid and depreciation.
entreprise: The Rising Loaf
lieu: boulangerie
client: Sonia
client_coiffure: foulard
client_peau: #f1c7a1
client_cheveux: #6b3e26
client_tenue: #f0a35e
client_accessoires: tablier
conseiller: Inès
benefice: 18000
tresorerie_debut: 2000
tresorerie_fin: 400
---

Sonia, a baker, made a healthy profit… and her account is almost empty. You, the trainee at the accountancy firm, investigate.

## @debut
c1_bulle: £18,000 profit… and £400 in my account?!
c1_legende: December, 10 pm. The bakery is closed.
c2_legende: The year's accounts have just arrived from the accountants.
c2_resultat: Profit for the year
c2_banque: My Business Bank
c3_conseiller: {nom}, Sonia is panicking. She thinks we've made a mistake in her accounts.
c3_moi: A profit… with no money? Is that even possible?
c4_conseiller: Perfectly possible. Profit is what she has **earned**. The bank account is what she has **in her pocket**.
c4_legende: On 1 January, Sonia had £2,000 in her account. On 31 December: £400.

## @fuites
titre: 🔎 Your turn
texte: Dig into Sonia's year: find the **3 transactions** that took money out **without reducing profit** (or hardly).
moi: Got it: the oven, the restaurants that haven't paid, and the loan repayment!
conseiller: Do the maths…
calcul_titre: {nom}'s calculation
moi_choc: That doesn't add up! The account only fell by £1,600. I'm £2,400 short!

- [x] The new oven, paid £12,000 upfront
  Well spotted! £12,000 was paid this year, but it will be used for 5 years: it isn't expensed all at once.
- [ ] Wages for her two shop assistants
  No: wages are expenses. They've already been deducted to work out the profit.
- [x] The restaurants that haven't paid her yet (£4,000)
  Exactly. A sale counts towards profit as soon as it's invoiced. The money itself hasn't arrived yet.
- [ ] A bank error
  It's not the bank's fault: the statement matches every transaction of the year.
- [x] Repaying £6,000 of her loan
  Yes! Repaying a debt isn't an expense: she's giving back money she was lent. But it does leave the account.
- [ ] Flour bought throughout the year
  No: flour is an expense, it's already been deducted from profit.

| ligne 1 | ligne 2 | montant |
|---|---|---|
| Oven | paid | -12000 |
| Restaurants | not paid | -4000 |
| Loan | repaid | -6000 |

## @ecart
titre: 🤔 Where does that £2,400 come from?
ligne1: Depreciation
ligne2: (no cash)
conseiller: The oven cost £12,000 but it will last 5 years. Each year, only a fifth of it goes through as an expense: **£2,400**. That's depreciation.
moi: An expense… that doesn't take a single penny out this year!
calcul_titre: The real calculation
bilan: **£2,000 − £1,600 = £400.** All explained ✅

- [ ] Sonia has hidden money under her mattress
  Ha! No, Sonia is honest. Look at the expenses instead…
- [x] Part of the oven is charged as an expense each year: £2,400
- [ ] It's a rounding error
  £2,400 is a lot for rounding!

## @conseil
titre: 💬 Any advice for Sonia?
legende: The next morning, at the bakery.
client: So I haven't lost anything… My money has turned into an oven, invoices to collect and less debt!
moi: Exactly. Your profit is all there. Just not in your account.

- [x] Chase the restaurants that owe her £4,000
  Oh yes! That money's already mine. I'll ring them first thing tomorrow! 📞
- [ ] Make less profit next year
  Sorry?! Profit isn't the problem… it's what I do with the money!
- [ ] Switch banks
  But… it's not the bank's fault. The money hasn't vanished, it's changed form!

## @fin
titre: END OF EPISODE 1
psst: Psst: the best advice was to chase the restaurants. Scroll up to change your mind… or read the episode again.

- 📈 **Profit** (profit and loss account) is what Sonia **earned** during the year.
- 💳 **Cash** is the money she has **in her pocket** at a given moment.
- In between: what you buy to last, what customers still owe you, and the debts you repay.
