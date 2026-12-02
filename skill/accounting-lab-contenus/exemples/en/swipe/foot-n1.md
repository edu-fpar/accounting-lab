---
jeu: swipe
theme: foot
theme_titre: Men's football
titre: Expense or fixed asset?
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102) · Sage 50 default nominal codes (accounts with no default code shown by name)
carte: A striker, a hybrid pitch, a set of kits, an agent… Twelve invoices from a Championship club to sort with a swipe.
description: Twelve invoices from Riverside Town FC, a fictional Championship club, to classify as an expense, a fixed asset or “it depends”.
---

Invoices arrive one at a time at **Riverside Town FC** (a fictional Championship club). For each one, a single question: is it an **expense** (used up during the season) or a **fixed asset** (an item or a right that will serve the club for several years)?

Sometimes the real answer is **“it depends”**: on exactly what the money was spent on, or on a choice the club makes. That's a proper answer, not a way of kicking the ball into touch.

## @bilan
A football club uses the same tests as any other business: does the spending **serve several seasons**? Does the club actually **hold** the right or the item (a registration bought, a licence) or is it only paying for a service (a loan, a subscription)? Does it **restore** an asset or **improve** it? The player himself is never an asset: it's his **registration**, bought from another club, that goes on the balance sheet.

## Transfer fee for a striker
fournisseur: Vauxbridge Albion FC (selling club)
montant: 1200000
icone: key
contexte: 3-season contract signed with the player.
reponse: immo
compte: Intangible assets – player registrations (no Sage default code)

The club buys the right to the player's services for 3 seasons: an intangible fixed asset, amortised over the length of the contract (£400,000 a season). You don't capitalise a person, you capitalise his registration.

## Players' wages for October
fournisseur: Payroll
montant: 380000
icone: users
contexte: First-team squad, gross pay.
reponse: charge
compte: 7000 Gross Wages

Even for stars, wages pay for the month's work: they're used up straight away. An expense, with PAYE and employee's NI deducted at source and employer's NI going to 7006 Employers N.I.

## Agent's fee for that transfer
fournisseur: Touchline Sports Agency Ltd
montant: 120000
icone: coin
contexte: Fee paid for bringing the striker to the club.
reponse: immo
compte: Intangible assets – player registrations (no Sage default code), in the cost of the registration

Under FRS 102 (section 18), the cost of an intangible asset bought separately includes the costs directly attributable to acquiring it: the agent's fee is added to the transfer fee and amortised over the contract. No option to expense it, unlike in some other countries. A fee for advice that isn't linked to acquiring or extending a registration would, on the other hand, be an expense (7602 Consultancy Fees).

## Laying a hybrid pitch at the stadium
fournisseur: Green Sport Pitches Ltd
montant: 650000
icone: building
contexte: Expected useful life: 8 to 10 years.
reponse: immo
compte: 0010 Freehold Property (pitch improvements; 0011 Leasehold Property if the ground is leased)

An improvement that serves many seasons is capitalised and depreciated. If the stadium belongs to the council and the club leases it, it's a leasehold improvement: still capitalised, depreciated over its useful life or the remaining lease, whichever is shorter.

## Sets of match kit for the season
fournisseur: Kalio Sportswear UK
montant: 18000
icone: box
contexte: Printed with names and numbers, worn for one season then replaced.
reponse: charge
compte: Kit and small equipment (expense, no Sage default code)

The kits only last a season (and the sponsor often changes the design): an expense. What's used up within the year isn't capitalised.

## Subscription to the online ticketing platform
fournisseur: TicketGoal
montant: 9000
icone: cloud
contexte: Annual access to the software, plus a commission on each ticket sold.
reponse: charge
compte: 8201 Subscriptions (and the commissions as an expense)

The club doesn't own the software: it pays for a service used over the season. An expense. A licence bought outright would, on the other hand, be an intangible fixed asset.

## LED big screen in the stand
fournisseur: StadiumVision Ltd
montant: 180000
icone: laptop
contexte: For replays and announcements, expected to last 7 years.
reponse: immo
compte: 0020 Plant and Machinery

A durable item, used in the club's business for several seasons: a tangible fixed asset. Showing the replay of a dodgy penalty doesn't change the accounting.

## 200 training balls
fournisseur: Pro Sports Supplies
montant: 6000
icone: box
contexte: £30 each, worn out (or lost in the river behind the stand) within a season.
reponse: charge
compte: Small equipment (expense below the capitalisation threshold, no Sage default code)

The total looks big, but you reason item by item: a £30 ball is small equipment that wears out fast, well below any sensible capitalisation threshold. An expense.

## Replacing broken seats in the stand
fournisseur: Stand Services Ltd
montant: 4500
icone: wrench
contexte: After a slightly lively derby. The seats are back to their original condition.
reponse: charge
compte: 7800 Repairs and Renewals

A repair that restores an asset to its previous condition, without increasing its value or its useful life, is an expense.

## Coach for the away trip to Port Avon
fournisseur: Severn Coaches Ltd
montant: 3800
icone: truck
contexte: Return trip for the team for a league match.
reponse: charge
compte: 7400 Travelling

A transport service used up on matchday: an expense. The club doesn't buy the coach, it pays for the journey.

## Loan fee for a midfielder
fournisseur: Delmont Rovers FC
montant: 150000
icone: users
contexte: The player is on a season-long loan, with no option to buy.
reponse: charge
compte: Player loan fees (expense, no Sage default code)

Trap: it looks like a transfer. But the club doesn't acquire his registration; it borrows the player's services for one season. No lasting right acquired: it's an expense of the season (spread over the months of the loan if the season straddles the year end).

## Refurbishing the dressing rooms
fournisseur: Riverside Builders Ltd
montant: 85000
icone: building
contexte: Repainted, new lockers, showers and heating completely replaced.
reponse: depend
compte: Depends on the work: 7800 Repairs and Renewals (painting) or 0010 Freehold Property / 0040 Furniture and Fixtures (showers, heating, lockers)

One invoice, several answers: the painting restores the rooms (expense); the new showers and heating are new components that will last for years (fixed asset, and the old ones are derecognised), and so are the lockers. You have to split the invoice: you can't decide for the whole amount at once.
