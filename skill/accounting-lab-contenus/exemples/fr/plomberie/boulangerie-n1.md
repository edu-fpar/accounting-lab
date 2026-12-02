---
jeu: plomberie
theme: boulangerie
theme_titre: La boulangerie
theme_accroche: Tu dis chocolatine ou pain au chocolat ?
titre: La plomberie de la trésorerie
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Le bénéfice coule vers la banque, mais des robinets en ajoutent ou en retirent en chemin. Trois missions pour comprendre bénéfice ≠ argent.
description: L'année de la boulangerie de Sonia en tuyaux : trois missions pour comprendre que bénéfice et argent en banque ne vont pas ensemble.
tresorerie_depart: 2000
benefice: 18000
benefice_min: -5000
benefice_max: 30000
benefice_detail: ce que la boulangerie a gagné
bouton_depart: Revenir à l'année de Sonia
---

Au départ, c'est l'année de Sonia, celle du webtoon.

## @robinets
| cle | nom | detail | sens | max | depart |
|---|---|---|---|---|---|
| amortissement | Amortissement | charge comptée sans sortie d'argent | entree | 6000 | 2400 |
| clients | Clients | ventes pas encore encaissées | sortie | 12000 | 4000 |
| fournisseurs | Fournisseurs | achats pas encore payés | entree | 8000 | 0 |
| stock | Stock | farine achetée en plus | sortie | 6000 | 0 |
| emprunt | Emprunt | nouvel emprunt reçu | entree | 20000 | 0 |
| investissements | Investissements | achats durables (le four…) | sortie | 20000 | 12000 |
| remboursement | Remboursement | d'emprunt | sortie | 10000 | 6000 |
| prelevements | Prélèvements | argent que Sonia se verse | sortie | 12000 | 0 |

## Sonia veut finir l'année avec au moins 5 000 € en banque, sans toucher à son bénéfice (18 000 €) ni renoncer au four (12 000 €).
condition: benefice = 18000 et investissements >= 12000 et banque >= 5000

Bravo : sans gagner un euro de plus, on peut garder de l'argent en banque en se faisant payer plus vite par les clients, en payant les fournisseurs un peu plus tard, ou en finançant le four par un emprunt.

## Peut-on avoir un bénéfice nul (0 €) et quand même 10 000 € en banque à la fin de l'année ?
condition: benefice = 0 et banque >= 10000

Oui : un emprunt ou des fournisseurs pas encore payés remplissent le réservoir sans aucun bénéfice. De l'argent en banque ne prouve pas qu'on gagne de l'argent.

## Et l'inverse : au moins 25 000 € de bénéfice… et un découvert à la banque à la fin de l'année ?
condition: benefice >= 25000 et banque < 0

Possible aussi : de gros investissements, des clients qui ne paient pas ou de gros prélèvements vident le réservoir, même avec un très bon bénéfice. C'est l'histoire de Sonia, en pire.
