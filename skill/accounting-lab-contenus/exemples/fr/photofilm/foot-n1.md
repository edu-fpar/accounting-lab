---
jeu: photofilm
theme: foot
theme_titre: Foot masculin
titre: Photo ou film ?
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Le bilan, c'est une photo. Le compte de résultat, c'est un film. Vérifie-le au FC Rivière, dans ta carrière de joueur pro ou au tournoi de ton club amateur.
description: Trois univers du foot (un club de Ligue 2, un joueur pro, le tournoi d'un club amateur) pour distinguer bilan et compte de résultat.
---

Le **bilan**, c'est une **photo** : ce qu'on a et ce qu'on doit, à un instant précis. Le **compte de résultat**, c'est un **film** : tout ce qui a enrichi ou appauvri pendant la période. Choisis ton univers, et regarde ce qui bouge.

## Le FC Rivière, un mois de championnat
sous_titre: Tu es directeur financier d'un club de Ligue 2 (fictif). Premier mois de la saison.
emoji: 🏟️
degrade: #0b3d91, #1f8a4c

| poste | libellé |
|---|---|
| tresorerie | Banque du club |
| stock | Maillots en boutique |
| materiel | Droits de joueurs |
| creance | Droits TV à recevoir |
| apport | Capital des actionnaires |
| dette | Dettes |
| resultat | Résultat du mois |

### Les actionnaires apportent 1 000 000 € au club.
emoji: 👑
reponse: photo
tresorerie: +1000000
apport: +1000000

Un apport n'est pas un gain : l'argent vient des propriétaires, et le club le leur « doit » d'une certaine façon. Photo seulement.

### La banque prête 500 000 € au club.
emoji: 🏦
reponse: photo
tresorerie: +500000
dette: +500000

Plus d'argent, mais une dette du même montant en face : le club n'est pas plus riche.

### Tu recrutes un attaquant : 720 000 € d'indemnité de transfert, moitié payée tout de suite, moitié dans un an.
emoji: ✍️
reponse: photo
tresorerie: −360000
materiel: +720000
dette: +360000

Le club n'achète pas une personne, mais le **droit** d'utiliser ses services pendant son contrat (3 saisons). Ce droit va servir plusieurs saisons : il entre dans la photo. Et la moitié non payée devient une dette envers le club vendeur.

### Premier match à domicile : 120 000 € de billetterie.
emoji: 🎟️
reponse: film
tresorerie: +120000

- Billetterie du match : +120000

Le club a rendu le service (le match), il est payé : c'est un gain du mois.

### La boutique reçoit 2 000 maillots, payés 20 € pièce.
emoji: 📦
reponse: photo
tresorerie: −40000
stock: +40000

Rien de perdu : 40 000 € sont devenus des maillots. Tant qu'ils sont en rayon, c'est du stock.

### 1 500 maillots vendus à 60 € pièce.
emoji: 🛍️
reponse: film
tresorerie: +90000
stock: −30000

- Ventes de 1 500 maillots : +90000
- Coût des 1 500 maillots vendus : −30000

90 000 € de ventes, moins les 30 000 € que ces maillots avaient coûté : 60 000 € gagnés.

### La Ligue annonce 250 000 € de droits TV pour le mois, versés le mois prochain.
emoji: 📺
reponse: film
creance: +250000

- Droits TV du mois : +250000

Gagné ce mois-ci (les matchs ont été diffusés), même si l'argent n'est pas arrivé : c'est dans le film. Dans la photo, c'est une somme à recevoir, pas de l'argent en banque.

### Salaires et charges sociales du mois : 380 000 €.
emoji: 👟
reponse: film
tresorerie: −380000

- Salaires et charges sociales : −380000

Le travail du mois est payé et consommé : c'est une charge, la plus lourde d'un club pro.

### Un sponsor verse 60 000 € d'avance pour son logo sur le maillot… de la saison prochaine.
emoji: 🤝
reponse: photo
tresorerie: +60000
dette: +60000

Piège ! L'argent est là, mais le club n'a encore rien fait pour le sponsor. Tant que le logo n'est pas sur le maillot, le club lui doit ce service : ce n'est pas encore gagné.

### Fin du mois : le droit de l'attaquant s'use d'un mois sur 36.
emoji: ⏳
reponse: film
materiel: −20000

- Amortissement du droit de l'attaquant : −20000

720 000 € sur 36 mois de contrat, soit 20 000 € par mois. Aucun euro ne sort, mais le droit vaut moins : c'est une charge du mois.

### @fin
Le club a **990 000 €** en banque, mais son film du mois dit seulement **+30 000 €**. L'argent vient surtout des actionnaires, de la banque et d'un sponsor de la saison prochaine ; et les droits TV, bien gagnés, ne sont pas encore arrivés.

## Ta carrière de joueur pro
sous_titre: Tu viens de signer en Ligue 2. Voyons si tu t'enrichis vraiment.
emoji: ⚽
degrade: #111827, #c2410c

| poste | libellé |
|---|---|
| tresorerie | Ton compte en banque |
| stock | Stock |
| materiel | Ta voiture |
| creance | Prime à recevoir |
| apport | Tes économies de départ |
| dette | Crédit auto |
| resultat | Résultat du mois |

### Tu arrives avec 20 000 € d'économies sur ton compte.
emoji: 🐷
reponse: photo
tresorerie: +20000
apport: +20000

C'est ton point de départ, pas un gain du mois. Photo seulement.

### Ton salaire net du mois tombe : 12 000 €.
emoji: 💶
reponse: film
tresorerie: +12000

- Salaire du mois : +12000

Tu as travaillé (entraînements, matchs), tu es payé : c'est un gain du mois.

### Tu achètes une voiture à 45 000 € : 10 000 € comptant, 35 000 € à crédit.
emoji: 🚗
reponse: photo
tresorerie: −10000
materiel: +45000
dette: +35000

Tu n'es pas plus pauvre ce jour-là : tu as une voiture de 45 000 €, payée avec 10 000 € de ton argent et 35 000 € que tu dois à la banque.

### Ton agent prend sa commission : 10 % de ton salaire.
emoji: 🕴️
reponse: film
tresorerie: −1200

- Commission de l'agent : −1200

1 200 € partis pour de bon, en échange d'un service : c'est une charge du mois.

### Victoire à l'extérieur ! Prime de 3 000 €, versée avec la paie du mois prochain.
emoji: 🏆
reponse: film
creance: +3000

- Prime de victoire : +3000

Gagnée ce mois-ci, même si elle arrive plus tard : dans le film. Dans la photo, c'est une somme à recevoir.

### Première mensualité du crédit auto : 1 000 €, dont 900 € de capital et 100 € d'intérêts.
emoji: 🏦
reponse: film
tresorerie: −1000
dette: −900

- Intérêts du crédit : −100

Piège : un seul paiement, deux natures. Les 900 € de capital réduisent ta dette (photo) ; les 100 € d'intérêts sont le prix de l'emprunt, une vraie charge (film).

### Ta voiture perd 1 000 € de valeur ce mois-ci.
emoji: ⏳
reponse: film
materiel: −1000

- Usure de la voiture : −1000

Aucun euro ne sort, mais ta voiture vaut moins : c'est une perte du mois.

### Restos et sorties avec l'équipe : 2 500 €.
emoji: 🍽️
reponse: film
tresorerie: −2500

- Restos et sorties : −2500

Consommé dans le mois, rien de durable en échange : charge. (Le kiné, lui, aurait préféré une salade.)

### @fin
Ton film du mois dit **+10 200 €**. Et pourtant, ton compte est passé de 20 000 € à **17 300 €**. Où est passé l'argent ? Dans ta voiture (avec un crédit en face), et ta prime n'est pas encore arrivée.

## Le tournoi de ton club amateur
sous_titre: Tu es trésorier de l'Étoile de Rivière et tu organises le tournoi des U13.
emoji: 🥅
degrade: #15803d, #0e7490

| poste | libellé |
|---|---|
| tresorerie | Compte du club |
| stock | Boissons et sandwichs |
| materiel | Buts et matériel |
| creance | Subvention à recevoir |
| apport | Fonds du club |
| dette | Dettes |
| resultat | Résultat du tournoi |

### Les membres du bureau avancent 1 000 € pour lancer le tournoi, remboursables après.
emoji: 🤝
reponse: photo
tresorerie: +1000
dette: +1000

Une avance n'est pas un gain : le club a 1 000 € de plus, mais il les doit aux membres du bureau.

### Le grossiste livre 300 € de boissons et sandwichs pour la buvette, à payer plus tard.
emoji: 📦
reponse: photo
stock: +300
dette: +300

Pas un euro n'est sorti, et rien n'est perdu : le club a du stock, et une dette envers le grossiste.

### 16 équipes s'inscrivent, à 40 € chacune.
emoji: 📝
reponse: film
tresorerie: +640

- Inscriptions au tournoi : +640

Le club organise le tournoi, les équipes paient : c'est une recette du tournoi.

### Tu achètes deux buts mobiles : 1 200 €.
emoji: 🥅
reponse: photo
tresorerie: −1200
materiel: +1200

Les buts vont servir des saisons entières : l'argent devient du matériel, ce n'est pas une perte du jour.

### Toute la buvette est vendue : 750 €.
emoji: 🌭
reponse: film
tresorerie: +750
stock: −300

- Ventes de la buvette : +750
- Coût des boissons et sandwichs vendus : −300

750 € de ventes, moins les 300 € que ce stock avait coûté : 450 € de gagnés pour le club.

### Tu paies le grossiste : 300 €.
emoji: 💳
reponse: photo
tresorerie: −300
dette: −300

Payer une dette, ce n'est pas perdre : moins d'argent, mais moins de dette. La perte (le coût des sandwichs) a déjà été comptée à la vente.

### Indemnités des arbitres du tournoi : 120 €.
emoji: 🟨
reponse: film
tresorerie: −120

- Arbitrage du tournoi : −120

Un service consommé le jour même : charge.

### Coupes et médailles pour les équipes : 180 €.
emoji: 🏅
reponse: film
tresorerie: −180

- Coupes et médailles : −180

Distribuées le jour du tournoi, il n'en reste rien au club : charge.

### La mairie accorde 1 000 € de subvention pour le tournoi, versés le mois prochain.
emoji: 🏛️
reponse: film
creance: +1000

- Subvention de la mairie : +1000

Acquise pour le tournoi de ce mois, même si l'argent arrive plus tard : c'est dans le film, et une somme à recevoir dans la photo.

### @fin
Le tournoi dégage **+1 790 €**. Mais il ne reste que **590 €** sur le compte, et le club doit encore 1 000 € au bureau : c'est la subvention, pas encore arrivée, qui servira à les rembourser. Et les buts, eux, sont toujours là pour la saison.
