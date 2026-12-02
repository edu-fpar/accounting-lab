---
jeu: cles
theme: foot-feminin
theme_titre: Women's football
titre: Allocation bases: who pays for the pitch?
niveau: 1
langue: en
devise: GBP
referentiel: UK GAAP (FRS 102) · management accounting (no account codes)
carte: One grassroots club, three sections, a single pitch. Change the allocation basis and watch the women's section become “loss-making”… wrongly.
description: Marlbrook Rovers FC, a fictional grassroots club: the women and girls, the men and boys and the mini-soccer section share a pitch, changing rooms, coaches and a minibus.
---

**Marlbrook Rovers FC** (a fictional grassroots club, plausible figures for one season) runs three sections: **women and girls** (from the U13 girls to the women's first team), **men and boys** (from the U13s to the men's first team) and a mixed **mini-soccer** section (U7 to U11). The “price” is the income per registered player (subs, grants, sponsors). Some costs are easy to trace to a section: registration fees, kit, referees. But the pitch, the changing rooms, the coaches and the minibus serve everyone. How should they be shared?

Change the basis, section by section, and watch each section's result move. The club's result never changes.

## @produits
| code | produit | court | quantité | prix | directs |
|---|---|---|---|---|---|
| fem | Women and girls | Women | 60 | 250 | 80 |
| masc | Men and boys | Men | 180 | 220 | 100 |
| ecole | Mini-soccer | Mini-soccer | 120 | 160 | 50 |

## @cles
depart: lic

| code | clé | unité | fem | masc | ecole |
|---|---|---|---|---|---|
| lic | Registered players | players | 60 | 180 | 120 |
| terrain | Pitch hours | h | 200 | 560 | 240 |
| matchs | Matches and festivals | matches | 22 | 70 | 30 |
| educ | Coaching hours | h | 150 | 400 | 350 |
| km | Miles travelled | miles | 4200 | 6000 | 1800 |

## @charges
| code | charge | montant |
|---|---|---|
| terr | Pitch (upkeep, floodlights) | 14000 |
| vest | Changing rooms (water, heating, cleaning) | 6000 |
| edu | Coaches (expenses, coaching badges) | 12000 |
| bus | Minibus and travel | 8000 |

## @libelles
entreprise: Whole club
produits: The three sections (one season)
mesures: What we can measure for each section
directs: Direct / player
ligne_directs: − Registrations, kit, referees (direct costs)
arreter: close this section
arrete: This section closes. Its registrations, its shirts and its referees disappear, but not the pitch, the changing rooms or the minibus…
cout_unitaire: Full cost per registered player
avec_tous: Club result with all three sections: {montant}.
invariant: Try every basis: the club's result never moves. Only the way it is split between the sections changes.

## Income: where does the £250 per player come from?
Every section brings in subs; on top of that, the women's section gets a County FA grant for developing women's and girls' football and support from a local sponsor, hence slightly higher income per player. Its direct costs (registration, kit, referees) are £80 per player: each player brings in £170 more than she directly costs, or £10,200 for the section.

## Pick the “Miles travelled” basis for every cost. What happens to the women's section? Is that fair?
It gets 35% of the shared costs (£14,000) and shows a deficit of about £3,800. But miles only explain the **minibus**: they have nothing to do with the floodlights or heating the changing rooms. The players travel further because there are fewer women's teams, so the leagues cover a wider area: a structural cost of the game, not a failing of the section.

## And with a suitable basis for each cost?
One approach: the pitch and the changing rooms by pitch hours, the coaches by coaching hours, the minibus by miles. The women's section then gets £8,800 of shared costs and makes a surplus of about £1,400. Same section, same players, same money: only the split has changed.

## Close the women's section. Is the club better off?
No, it's worse off: its result drops by £10,200. The registrations and the shirts disappear, but the pitch, the changing rooms, the coaches and the minibus still have to be paid for, by the other two sections. A section that covers its direct costs **contributes** to the shared costs: closing it because of a full cost figure is scoring an own goal.

## With the number of registered players, mini-soccer barely looks loss-making. Should the children's subs go up?
Not on that basis alone. The “Registered players” basis gives mini-soccer a third of the shared costs, yet the children use the pitch less than their numbers suggest (24% of the hours for 33% of the players) and travel little (festivals close to home). On the other hand, they need lots of coaches. A basis should reflect what **drives** the cost, and a single basis for everything rarely tells the right story.
