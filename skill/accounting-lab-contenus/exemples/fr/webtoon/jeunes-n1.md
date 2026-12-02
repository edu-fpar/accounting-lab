---
jeu: webtoon
theme: jeunes
theme_titre: Ta vie d'étudiant
titre: Webtoon : où est passé l'argent de Jade ?
titre_affiche: OÙ EST PASSÉ / MON ARGENT ?
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Jade revend des sneakers et vend ses prods. 3 000 € de bénéfice sur l'année… et 300 € sur son compte. Mène l'enquête, case après case.
description: Épisode vie étudiante : bénéfice et trésorerie d'une étudiante micro-entrepreneuse, avec un ordi payé comptant, du stock pas encore revendu, un prêt rendu aux parents et l'amortissement.
entreprise: Jade · sneakers & prods
lieu: chambre
client: Jade
client_coiffure: long
client_peau: #8d5a3b
client_cheveux: #1a1110
client_tenue: #f06595
client_accessoires: hoodie
conseiller: Inès
benefice: 3000
tresorerie_debut: 900
tresorerie_fin: 300
---

Jade, étudiante, a une petite activité : elle revend des sneakers et vend ses prods de beatmaker. Pour la première fois, ses comptes ont été faits comme ceux d'une vraie entreprise… et elle n'y comprend plus rien. Toi, le ou la stagiaire du cabinet comptable, tu mènes l'enquête.

## @debut
c1_bulle: 3 000 € de bénéfice… et 300 € sur mon compte ?! Je mange des pâtes depuis septembre !
c1_legende: Décembre, 23 h. Les partiels sont dans une semaine.
c2_legende: Ses comptes de l'année viennent d'arriver du cabinet.
c2_resultat: Résultat de l'année
c2_banque: Mon compte pro
c3_conseiller: {nom}, Jade, la nièce d'un de nos clients, est en panique. Elle pense qu'on s'est trompés dans ses comptes.
c3_moi: Un bénéfice… sans argent ? C'est possible, ça ?
c4_conseiller: Tout à fait possible. Le bénéfice, c'est ce qu'elle a **gagné**. Le compte en banque, c'est ce qu'elle a **en poche**.
c4_legende: Au 1er janvier, Jade avait 900 € sur son compte pro. Au 31 décembre : 300 €.

## @fuites
titre: 🔎 À toi de jouer
texte: Fouille l'année de Jade : trouve les **3 opérations** qui ont fait sortir de l'argent **sans faire baisser le bénéfice** (ou presque).
moi: J'ai trouvé : l'ordi, les sneakers pas encore revendues et l'argent rendu à ses parents !
conseiller: Fais le calcul…
calcul_titre: Le calcul de {nom}
moi_choc: Ça ne colle pas ! Le compte n'a baissé que de 600 €. Il me manque 600 € !

- [x] Le nouvel ordi pour ses prods, payé 1 800 € comptant
  Bien vu ! Il a été payé cette année, mais il va servir 3 ans : il n'est pas compté en charge d'un seul coup.
- [ ] L'abonnement à son logiciel de musique
  Non : un abonnement est une charge. Il a déjà été retiré pour calculer le bénéfice.
- [x] Les 9 paires de sneakers achetées et pas encore revendues (1 400 €)
  Exactement. Tant qu'elles ne sont pas vendues, c'est du stock : de l'argent transformé en paires dans son placard, pas une charge de l'année.
- [ ] Un bug de l'appli de revente
  L'appli n'y est pour rien : tous les virements sont bien arrivés sur le compte.
- [x] Les 1 000 € rendus à ses parents, qui lui avaient prêté de quoi démarrer
  Oui ! Rembourser un prêt n'est pas une charge : elle rend l'argent qu'on lui avait prêté. Mais il sort bien du compte.
- [ ] La pub pour ses prods sur les réseaux
  Non : la pub est une charge, elle est déjà déduite du bénéfice.

| ligne 1 | ligne 2 | montant |
|---|---|---|
| Ordi | payé | -1800 |
| Sneakers | en stock | -1400 |
| Prêt des | parents | -1000 |

## @ecart
titre: 🤔 D'où viennent ces 600 € ?
ligne1: Amortissement
ligne2: (sans argent)
conseiller: L'ordi a coûté 1 800 € mais il va durer 3 ans. Chaque année, on n'en compte qu'un tiers en charge : **600 €**. C'est l'amortissement.
moi: Une charge… qui ne fait pas sortir un centime cette année !
calcul_titre: Le vrai calcul
bilan: **900 € − 600 € = 300 €.** Tout est expliqué ✅

- [ ] Jade a gagné au loto sans le dire
  Ha ! Si seulement. Cherche plutôt dans les charges…
- [x] Une partie de l'ordi est comptée en charge chaque année : 600 €
- [ ] C'est une erreur d'arrondi
  600 €, ça fait beaucoup pour un arrondi !

## @conseil
titre: 💬 Un conseil pour Jade ?
legende: Le lendemain, dans la chambre de Jade.
client: Donc je n'ai rien perdu… Mon argent est devenu un ordi, des sneakers dans mon placard et moins de dettes !
moi: Exactement. Ton bénéfice est bien là. Juste pas sur ton compte.

- [x] Revendre les sneakers en stock avant d'en racheter
  Oh oui ! 1 400 € qui dorment dans mon placard… Je poste les annonces ce soir ! 📦
- [ ] Faire moins de bénéfice l'an prochain
  Pardon ?! Le bénéfice n'est pas le problème… c'est ce que je fais de l'argent !
- [ ] Ouvrir un deuxième compte en banque
  Mais… deux comptes vides, ça fait toujours zéro. L'argent n'a pas disparu, il s'est transformé !

## @fin
titre: FIN DE L'ÉPISODE
psst: Psst : le meilleur conseil, c'était de revendre le stock avant d'en racheter. Fais défiler vers le haut pour changer d'avis… ou relis l'épisode.

- 📈 Le **bénéfice** (compte de résultat), c'est ce que Jade a **gagné** dans l'année.
- 💳 La **trésorerie**, c'est l'argent qu'elle a **en poche**, à un instant donné.
- Entre les deux : ce qu'on achète pour durer, le stock pas encore vendu, et les dettes qu'on rembourse.
