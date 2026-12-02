---
jeu: webtoon
theme: foot
theme_titre: Foot masculin
titre: Webtoon : où est passé l'argent du club ?
titre_affiche: OÙ EST PASSÉ / L'ARGENT DU CLUB ?
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Le FC Rivière finit la saison avec 1,2 M€ de bénéfice… et 300 000 € en banque. Le président panique. Mène l'enquête, case après case.
description: Épisode foot : bénéfice et trésorerie d'un club de Ligue 2 fictif, avec un transfert payé comptant, des droits TV pas encore versés, un emprunt remboursé et l'amortissement du contrat d'un joueur.
entreprise: FC Rivière
lieu: stade
client: Marc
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

Le FC Rivière (club fictif de Ligue 2, saison close le 30 juin) a fait un beau bénéfice… et ses comptes en banque sont presque à sec. Toi, le ou la stagiaire du cabinet comptable du club, tu mènes l'enquête.

## @debut
c1_bulle: 1,2 million de bénéfice… et 300 000 € en banque ?! On s'est fait voler le ballon ou quoi ?
c1_legende: 30 juin, minuit. Le stade est vide, le président est encore au club.
c2_legende: Les comptes de la saison viennent d'arriver du cabinet.
c2_resultat: Résultat de la saison
c2_banque: Banque du club
c3_conseiller: {nom}, Marc, le président, est en panique. Il pense qu'on s'est trompés dans les comptes du club.
c3_moi: Un bénéfice… sans argent ? C'est possible, ça ?
c4_conseiller: Tout à fait possible. Le bénéfice, c'est ce que le club a **gagné** sur la saison. La banque, c'est ce qu'il a **en caisse**.
c4_legende: Au 1er juillet, le club avait 3,4 M€ en banque. Au 30 juin : 300 000 €.

## @fuites
titre: 🔎 À toi de jouer
texte: Fouille la saison du club : trouve les **3 opérations** qui ont fait sortir de l'argent (ou l'ont empêché d'entrer) **sans faire baisser le bénéfice** (ou presque).
moi: J'ai trouvé : le transfert de l'attaquant, les droits TV pas encore versés et le remboursement de l'emprunt !
conseiller: Fais le calcul…
calcul_titre: Le calcul de {nom}
moi_choc: Ça ne colle pas ! La banque n'a baissé que de 3,1 M€. Il me manque 1 M€ !

- [x] L'indemnité de transfert de l'attaquant, payée 3 M€ comptant
  Bien vu ! Le club a acheté le droit sur son contrat de 3 ans. Ce droit est une immobilisation : il n'est pas compté en charge d'un seul coup.
- [ ] Les salaires des joueurs
  Non : les salaires sont des charges. Ils ont déjà été retirés pour calculer le bénéfice.
- [x] Les droits TV du dernier trimestre, pas encore versés (1,5 M€)
  Exactement. Ils sont gagnés sur la saison, donc dans le bénéfice. Mais l'argent n'est pas encore arrivé.
- [ ] Une sanction de la Ligue qui aurait vidé le compte
  Aucune sanction cette saison : le relevé de la banque correspond à toutes les opérations.
- [x] Le remboursement de 800 000 € de l'emprunt du centre d'entraînement
  Oui ! Rembourser une dette n'est pas une charge : le club rend l'argent qu'on lui avait prêté. Mais il sort bien de la banque.
- [ ] Les primes de match après la série de victoires
  Non : les primes sont des charges de personnel, déjà déduites du bénéfice.

| ligne 1 | ligne 2 | montant |
|---|---|---|
| Transfert | payé | -3000000 |
| Droits TV | à recevoir | -1500000 |
| Emprunt | remboursé | -800000 |

## @ecart
titre: 🤔 D'où vient ce million ?
ligne1: Amortissement
ligne2: (sans argent)
conseiller: Le transfert a coûté 3 M€ pour un contrat de 3 ans. Chaque saison, on n'en compte qu'un tiers en charge : **1 M€**. C'est l'amortissement du droit sur le joueur.
moi: Une charge… qui ne fait pas sortir un centime cette saison !
calcul_titre: Le vrai calcul
bilan: **3,4 M€ − 3,1 M€ = 300 000 €.** Tout est expliqué ✅

- [ ] Le président a acheté des crampons en or
  Ha ! Non, Marc est sérieux. Cherche plutôt dans les charges…
- [x] Une partie du transfert est comptée en charge chaque saison : 1 M€
- [ ] C'est une erreur d'arrondi
  Un million d'euros, ça fait beaucoup pour un arrondi !

## @conseil
titre: 💬 Un conseil pour le président ?
legende: Le lendemain, au bord du terrain.
client: Donc le club n'a rien perdu… L'argent est devenu un attaquant, des droits TV à encaisser et moins de dettes !
moi: Exactement. Le bénéfice est bien là. Juste pas encore en banque.

- [x] Attendre l'arrivée des droits TV avant de payer comptant un nouveau transfert
  Pas faux… Le mercato attendra la fin du mois. Mieux vaut un club patient qu'un club à découvert ! 📆
- [ ] Faire moins de bénéfice la saison prochaine
  Pardon ?! Le bénéfice n'est pas le problème… c'est le moment où l'argent rentre et sort !
- [ ] Vendre les projecteurs du stade
  Et on joue à la lampe torche ? L'argent n'a pas disparu, il s'est transformé !

## @fin
titre: FIN DE L'ÉPISODE
psst: Psst : le meilleur conseil, c'était d'attendre les droits TV avant de payer un nouveau transfert. Fais défiler vers le haut pour changer d'avis… ou relis l'épisode.

- 📈 Le **bénéfice** (compte de résultat), c'est ce que le club a **gagné** sur la saison.
- 💳 La **trésorerie**, c'est l'argent qu'il a **en banque**, à un instant donné.
- Entre les deux : les droits sur les joueurs achetés pour plusieurs saisons, l'argent que la Ligue doit encore, et les dettes qu'on rembourse.
