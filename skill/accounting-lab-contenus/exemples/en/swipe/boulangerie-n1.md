---
jeu: swipe
theme: boulangerie
theme_titre: The bakery
titre: Expense or fixed asset?
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102) · Sage 50 default nominal codes (accounts with no default code shown by name)
carte: Twelve invoices to sort with a swipe: left, right… or up when the real answer is “it depends”.
description: Twelve invoices from a UK bakery to classify as an expense, a fixed asset or “it depends”.
---

Invoices arrive one at a time at **The Rising Loaf**, a small bakery. For each one, a single question: is it an **expense** (used up during the year) or a **fixed asset** (something that will serve the business for several years)?

The bakery's **capitalisation policy**: items costing **more than £500** excl. VAT that will last more than a year are capitalised; anything cheaper goes straight to the profit and loss account.

Sometimes the real answer is **“it depends”**: on exactly what the money was spent on, or on an accounting policy the business chooses. That's a proper answer, not a way of dodging the question.

## @bilan
Three questions keep coming back: does the item **last** several years? Does the business actually **own** it (licence or subscription)? Does the spending **extend** the life of an asset (engine or door)? And sometimes it's an **accounting policy choice**, which must then be applied consistently.

## Laptop for the bookkeeping
fournisseur: TechPoint Business
montant: 950
icone: laptop
contexte: It will be used for 3 to 4 years.
reponse: immo
compte: 0030 Office Equipment

An item used for several years and above the £500 capitalisation threshold goes on the balance sheet as a tangible fixed asset, then is depreciated.

## Ink cartridges for the printer
fournisseur: OfficeHub
montant: 70
icone: print
contexte: Used up within a few weeks.
reponse: charge
compte: 7504 Office Stationery

Anything consumed quickly is an expense.

## Batch of soft drinks for resale
fournisseur: Northgate Cash & Carry
montant: 4000
icone: box
contexte: Sold as they are over the counter.
reponse: charge
compte: 5000 Materials Purchased

A large amount doesn't make it a fixed asset. Goods bought to be resold don't stay in the business: they are purchases (and any left at year end are stock).

## Second-hand delivery van
fournisseur: Hartley Motors
montant: 12000
icone: truck
contexte: To deliver to restaurants for the next 5 years.
reponse: immo
compte: 0050 Motor Vehicles

A durable asset used in the business: a tangible fixed asset, depreciated over its useful life.

## Repairing the shop door
fournisseur: Barker Joinery
montant: 380
icone: wrench
contexte: The door is back to its normal condition.
reponse: charge
compte: 7800 Repairs and Renewals

A repair that simply restores an asset, without increasing its value or its useful life, is an expense.

## Replacing the van's engine completely
fournisseur: Hartley Motors
montant: 5000
icone: cog
contexte: The van will now run for 3 years longer than planned.
reponse: immo
compte: 0050 Motor Vehicles (new component)

Trap: it looks like a repair. But the spending extends the useful life of the asset: under FRS 102 it is capitalised as a replacement component, and the old engine is derecognised.

## Perpetual licence for till software
fournisseur: GestPro Software Ltd
montant: 2500
icone: key
contexte: Bought once, can be used with no time limit.
reponse: immo
compte: Intangible assets – software (no Sage default code)

The business acquires a long-term right to use the software: an intangible fixed asset, amortised over its useful life.

## Annual subscription to online till software
fournisseur: TillCloud
montant: 1000
icone: cloud
contexte: If the subscription stops, access stops too.
reponse: charge
compte: 8201 Subscriptions

Compare with the previous card: same use, but here the business owns nothing. It pays for a service consumed over the year: that's an expense.

## Cordless drill for the workshop
fournisseur: ToolBarn
montant: 150
icone: wrench
contexte: It will last several years.
reponse: charge
aussi: depend, immo
compte: 7800 Repairs and Renewals (below the capitalisation threshold)

In principle, a durable item is a fixed asset. But UK law sets no threshold: it's the bakery's own capitalisation policy (£500) that sends small tools straight to expenses, as almost every business does for immaterial items. All three answers can be defended; expensing is the usual practice.

## Training the shop staff on the new till software
fournisseur: SkillUp Training
montant: 1200
icone: users
contexte: Linked to the licence bought earlier.
reponse: charge
compte: Staff training (expense, no Sage default code)

Even when it's linked to capitalised software, staff training is never part of the cost of a fixed asset (FRS 102, section 18): it's an expense.

## Interest on the loan financing the new bakehouse extension
fournisseur: Northern Counties Bank
montant: 3500
icone: building
contexte: Paid during the eight months of building work.
reponse: depend
aussi: immo, charge
compte: Policy choice: in the cost of the building (0010 Freehold Property) or 7903 Loan Interest Paid

Under FRS 102 (section 25), a business may choose a policy of capitalising borrowing costs directly attributable to building a qualifying asset, or of expensing all of them. It's an option, to be applied consistently to all such assets: the answer depends on that choice.

## Building the online ordering website
fournisseur: CrustWeb Agency
montant: 9000
icone: globe
contexte: Planning, mock-ups, development and going live.
reponse: depend
compte: Depends on the stage: expenses (planning, mock-ups) or intangible asset (development)

Planning and design costs are expenses; development costs for a website that will generate orders may be capitalised. You have to split the invoice: you can't decide for the whole amount at once.
