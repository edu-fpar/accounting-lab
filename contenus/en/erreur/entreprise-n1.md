---
jeu: erreur
theme: entreprise
theme_titre: A small business
titre: Spot the error
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102) · Sage 50 default nominal codes
carte: Four balanced entries, accepted by the software… and wrong. Find the faulty line and explain why.
description: Four entries posted by a trainee, balanced but wrong: fixed asset, trade discount, payroll, VAT on a zero-rated sale.
---

Each entry below was posted by a trainee. It **balances** and the software accepted it. Yet it's wrong. Your job: find where, and why.

## @bilan
What the four entries have in common: they all balanced. Debits = credits proves nothing about whether an entry is right; choosing the accounts and the amounts is what takes reasoning.

## Buying a computer
On 12 March, the company buys a laptop for the accounts team: £1,200 excl. VAT, VAT at 20%. Paid immediately by bank transfer. The company's capitalisation policy: items over £500 that last more than a year are capitalised.

| compte | intitulé | débit | crédit | fautive |
|---|---|---|---|---|
| 7504 | Office Stationery | 1200 |  | x |
| 2201 | Purchase Tax Control Account | 240 |  |  |
| 1200 | Bank Current Account |  | 1440 |  |

- [ ] The entry doesn't balance: total debits don't match the credit.
- [x] A £1,200 laptop used for several years is a fixed asset, not an expense: it belongs in 0030 Office Equipment.
- [ ] The VAT should have been credited, since it is paid to the supplier.
- [ ] It should have gone through 2100 Creditors Control Account before being paid.

### Indice
Ask yourself how long the company will use this laptop, and what that changes for this year's profit.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 0030 | Office Equipment | 1200 |  |
| 2201 | Purchase Tax Control Account | 240 |  |
| 1200 | Bank Current Account |  | 1440 |

An item meant to serve the business for years goes on the balance sheet as a tangible fixed asset, then is depreciated over its useful life. As an expense, it would cut profit by £1,200 in one go and vanish from the balance sheet. The UK has no legal threshold: the £500 limit is the company's own capitalisation policy, and this laptop is well above it. The input VAT line was right: in the UK, reclaimable VAT goes to the same control account whether the purchase is an expense or an asset. Note: the faulty entry balances perfectly. The software would have accepted it without a word.

## Sale with a trade discount
Goods sold to a customer: list price £5,000 excl. VAT, 10% trade discount shown on the invoice, VAT at 20%. The customer will pay in 30 days.

| compte | intitulé | débit | crédit | fautive |
|---|---|---|---|---|
| 1100 | Debtors Control Account | 5400 |  |  |
| 4009 | Discounts Allowed | 500 |  | x |
| 4000 | Sales |  | 5000 | x |
| 2200 | Sales Tax Control Account |  | 900 |  |

- [ ] The VAT is wrong: it should have been calculated on £5,000.
- [ ] The customer should have been credited, since they owe us money.
- [x] A trade discount shown on the original invoice isn't recorded separately: the sale is recorded straight at the net amount (£4,500).
- [ ] The discount is a finance cost and should go to 7900 Bank Interest Paid.

### Indice
Discounts Allowed is for reductions given afterwards, such as a credit note or an early-payment discount. Here, when was the discount given?

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 1100 | Debtors Control Account | 5400 |  |
| 4000 | Sales |  | 4500 |
| 2200 | Sales Tax Control Account |  | 900 |

Under FRS 102 (section 23), revenue is measured net of trade discounts: you record the net invoice amount. Discounts Allowed is kept for reductions granted outside the invoice (credit note, early settlement). Turnover in the faulty entry (£5,000) is overstated; profit, on the other hand, is the same. That's the kind of error that distorts ratios without changing the bottom line.

## Monthly payroll
An employee's March pay: gross pay £2,000, income tax (PAYE) deducted £190, employee's National Insurance deducted £76, net pay £1,734. (Only the employee's side is dealt with here.)

| compte | intitulé | débit | crédit | fautive |
|---|---|---|---|---|
| 7000 | Gross Wages | 1734 |  | x |
| 2220 | Net Wages |  | 1734 |  |

- [x] The staff cost is the gross pay (£2,000). The PAYE and NI deducted are a debt to HMRC (2210, 2211), not a saving for the business.
- [ ] The expense should have been posted to 2220 and the liability to 7000.
- [ ] Net pay should be posted straight to the bank.
- [ ] The entry is right: the business only pays £1,734 to the employee.

### Indice
Do the £266 of deductions really disappear? Who will receive them?

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 7000 | Gross Wages | 2000 |  |
| 2210 | P.A.Y.E. |  | 190 |
| 2211 | National Insurance |  | 76 |
| 2220 | Net Wages |  | 1734 |

The business withholds £266 from the pay, but it must pass it on to HMRC: the cost to the business really is £2,000. Recording only the net pay understates expenses and leaves out a liability. A common mistake for students who think in terms of “money leaving the bank”.

## Invoice for books
The company publishes guidebooks. It invoices a bookshop £3,000 for printed books. In the UK, printed books are zero-rated for VAT. The entry was posted with the software's default tax code (T1, standard rate 20%).

| compte | intitulé | débit | crédit | fautive |
|---|---|---|---|---|
| 1100 | Debtors Control Account | 3600 |  | x |
| 4000 | Sales |  | 3000 |  |
| 2200 | Sales Tax Control Account |  | 600 | x |

- [ ] Account 4000 is wrong: selling books should go to 4900 Miscellaneous Income.
- [ ] The VAT should have been input VAT (2201), not output VAT.
- [ ] The entry is right: the software automatically applies the correct rate.
- [x] The sale is zero-rated: there is no VAT to charge, and the customer only owes £3,000. The default T1 code was wrong for this sale (T0 was needed).

### Indice
The software applied the rule it was given. Was it the right rule for this sale?

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 1100 | Debtors Control Account | 3000 |  |
| 4000 | Sales |  | 3000 |

It's a set-up error, not a calculation error: the software did exactly what it was told. The consequences: a wrong invoice sent to the customer (£600 too much) and VAT wrongly declared on the VAT return. Knowing where to click isn't enough: you need to know which code to choose, and why.
