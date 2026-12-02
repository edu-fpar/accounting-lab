---
jeu: webtoon
theme: boulangerie
theme_titre: La boulangerie
theme_accroche: Tu dis chocolatine ou pain au chocolat ?
titre: Webtoon : où est passé l'argent ?
titre_affiche: OÙ EST PASSÉ / L'ARGENT ?
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Sonia a fait 18 000 € de bénéfice et n'a plus que 400 € sur son compte. Mène l'enquête, case après case.
description: Épisode 1 : bénéfice et trésorerie, avec un four payé comptant, des clients qui n'ont pas payé, un emprunt remboursé et l'amortissement.
entreprise: Au Bon Levain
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

Sonia, boulangère, a fait un beau bénéfice… et son compte est presque vide. Toi, le ou la stagiaire du cabinet comptable, tu mènes l'enquête.

## @debut
c1_bulle: 18 000 € de bénéfice… et 400 € sur mon compte ?!
c1_legende: Décembre, 22 h. La boulangerie est fermée.
c2_legende: Le bilan de l'année vient d'arriver du cabinet.
c2_resultat: Résultat de l'année
c2_banque: Ma Banque Pro
c3_conseiller: {nom}, Sonia est en panique. Elle pense qu'on s'est trompés dans ses comptes.
c3_moi: Un bénéfice… sans argent ? C'est possible, ça ?
c4_conseiller: Tout à fait possible. Le bénéfice, c'est ce qu'elle a **gagné**. Le compte en banque, c'est ce qu'elle a **en poche**.
c4_legende: Au 1er janvier, Sonia avait 2 000 € sur son compte. Au 31 décembre : 400 €.

## @fuites
titre: 🔎 À toi de jouer
texte: Fouille l'année de Sonia : trouve les **3 opérations** qui ont fait sortir de l'argent **sans faire baisser le bénéfice** (ou presque).
moi: J'ai trouvé : le four, les restaurants qui n'ont pas payé et le remboursement de l'emprunt !
conseiller: Fais le calcul…
calcul_titre: Le calcul de {nom}
moi_choc: Ça ne colle pas ! Le compte n'a baissé que de 1 600 €. Il me manque 2 400 € !

- [x] Le nouveau four, payé 12 000 € comptant
  Bien vu ! Il a été payé 12 000 € cette année, mais il va servir 5 ans : il n'est pas compté en charge d'un seul coup.
- [ ] Le salaire de ses deux vendeuses
  Non : les salaires sont des charges. Ils ont déjà été retirés pour calculer le bénéfice.
- [x] Les restaurants qui ne l'ont pas encore payée (4 000 €)
  Exactement. Une vente compte dans le bénéfice dès qu'elle est facturée. L'argent, lui, n'est pas encore arrivé.
- [ ] Une erreur de la banque
  La banque n'y est pour rien : le relevé correspond à toutes les opérations de l'année.
- [x] Le remboursement de 6 000 € de son emprunt
  Oui ! Rembourser une dette n'est pas une charge : elle rend l'argent qu'on lui avait prêté. Mais il sort bien du compte.
- [ ] La farine achetée toute l'année
  Non : la farine est une charge, elle est déjà déduite du bénéfice.

| ligne 1 | ligne 2 | montant |
|---|---|---|
| Four | payé | -12000 |
| Restaurants | non payés | -4000 |
| Emprunt | remboursé | -6000 |

## @ecart
titre: 🤔 D'où viennent ces 2 400 € ?
ligne1: Amortissement
ligne2: (sans argent)
conseiller: Le four a coûté 12 000 € mais il va durer 5 ans. Chaque année, on n'en compte qu'un cinquième en charge : **2 400 €**. C'est l'amortissement.
moi: Une charge… qui ne fait pas sortir un centime cette année !
calcul_titre: Le vrai calcul
bilan: **2 000 € − 1 600 € = 400 €.** Tout est expliqué ✅

- [ ] Sonia a caché de l'argent sous son matelas
  Ha ! Non, Sonia est honnête. Cherche plutôt dans les charges…
- [x] Une partie du four est comptée en charge chaque année : 2 400 €
- [ ] C'est une erreur d'arrondi
  2 400 €, ça fait beaucoup pour un arrondi !

## @conseil
titre: 💬 Un conseil pour Sonia ?
legende: Le lendemain matin, à la boulangerie.
client: Donc je n'ai rien perdu… Mon argent est devenu un four, des factures à encaisser et moins de dettes !
moi: Exactement. Ton bénéfice est bien là. Juste pas sur ton compte.

- [x] Relancer les restaurants qui lui doivent 4 000 €
  Oh oui ! C'est de l'argent qui m'appartient déjà. Je les appelle demain matin ! 📞
- [ ] Faire moins de bénéfice l'an prochain
  Pardon ?! Le bénéfice n'est pas le problème… c'est ce que je fais de l'argent !
- [ ] Changer de banque
  Mais… la banque n'y est pour rien. L'argent n'a pas disparu, il s'est transformé !

## @fin
titre: FIN DE L'ÉPISODE 1
psst: Psst : le meilleur conseil, c'était de relancer les restaurants. Fais défiler vers le haut pour changer d'avis… ou relis l'épisode.

- 📈 Le **bénéfice** (compte de résultat), c'est ce que Sonia a **gagné** dans l'année.
- 💳 La **trésorerie**, c'est l'argent qu'elle a **en poche**, à un instant donné.
- Entre les deux : ce qu'on achète pour durer, ce qu'on attend des clients, et les dettes qu'on rembourse.
