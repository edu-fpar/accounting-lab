---
jeu: messages
theme: boulangerie
theme_titre: La boulangerie
theme_accroche: Tu dis chocolatine ou pain au chocolat ?
titre: Les messages de la cliente
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
description: Sonia, boulangère, envoie sept pièces par messagerie : choisir le compte, ou lui demander une précision quand il manque une information.
---

Tu es stagiaire dans un cabinet comptable. Sonia, qui tient la boulangerie **Au Bon Levain**, t'envoie ses pièces par messagerie, comme le font beaucoup de clients.

## @client
nom: Sonia
entreprise: Au Bon Levain
initiales: SB
couleur: #c2410c

## @merci
- Top, merci 🙏
- Super, merci !
- Ok parfait 👍
- Merci beaucoup 😊

## @max
intro: BIENVENUE DANS LE LIVE ! 🔴 Ce soir : notre stagiaire face à Sonia, la boulangère la plus imprévisible du game ! Sept pièces, zéro filet ! Enfin si, c'est un exercice. C'EST PARTI !
fin: C'EST TERMINÉ ! Score final : {ok} sur {n} ! {verdict} Pièces devinées : {devine}. Questions inutiles : {inutile}. La leçon du soir : on COMPREND la pièce avant de la saisir ! GG à tous, rendez-vous au prochain live ! 🎮
fin_parfait: PERFECT RUN ! SEPT SUR SEPT ! On n'avait JAMAIS vu ça sur cette chaîne ! Quelqu'un appelle l'Ordre des experts-comptables, on tient un phénomène !
fin_bien: Très grosse perf ! Quelques frayeurs, un ou deux malaises en régie, mais QUEL NIVEAU !
fin_moyen: Un match à rebondissements ! On a eu chaud, on a eu froid, on a vu des sodas passer en matières premières !
fin_dur: Dur, dur… Mais même les plus grands champions ont commencé par mettre la farine en 607 ! On se relève, on boit un soda (compte 607, cette fois) et on y retourne !

## Farine du moulin
message: Coucou ! Voilà la facture du moulin pour la farine de la semaine 📎
piece: Moulin de la Vallée
- Farine T65 · 20 sacs de 25 kg
- Total HT : 320,00 €
- TVA 5,5 % : 17,60 €
inutile: Euh… tout est sur la facture, non ? C'est la farine pour faire le pain 😅

- [x] 601 Achats de matières premières
- [ ] 607 Achats de marchandises
- [ ] 6063 Petit équipement

La farine est transformée en pain : c'est une matière première (601). Le 607 est réservé à ce qu'on revend tel quel.

max_ok: 601 ! MATIÈRES PREMIÈRES ! Notre stagiaire a vu que la farine allait finir en pain ! Transformation détectée, le cerveau est chaud, le public est DEBOUT ! 🔥
max_ko: Ohhh non… la farine, les amis. LA FARINE. Personne n'achète un sac de 25 kg au comptoir ! Elle est transformée en pain : c'est du 601 ! Le replay va faire mal. 😱
max_demande_ko: Notre stagiaire demande à une BOULANGÈRE ce qu'elle fait avec de la FARINE. Le chat est en PLS, Sonia regarde la caméra comme dans une série américaine ! C'était écrit sur la facture ! 😂

## Sodas revendus au comptoir
message: Et ça c'est les canettes de soda qu'on revend à la caisse 🥤
piece: Metro
- Sodas 33 cl × 96
- Total HT : 96,00 €
inutile: Bah… des sodas qu'on revend, comme je t'ai dit 🙂

- [ ] 601 Achats de matières premières
- [x] 607 Achats de marchandises
- [ ] 6257 Réceptions

Revendus en l'état, sans transformation : ce sont des marchandises (607). Même boulangerie que la farine, mais pas le même compte.

max_ok: 607 ! NOTRE STAGIAIRE A CAPTÉ LA NUANCE ! Farine = transformée, soda = revendu tel quel. Même boulangerie, comptes différents, et ça FAIT LA DIFFÉRENCE ! Masterclass. 🧠
max_ko: AÏE AÏE AÏE ! La canette sort du carton et part au client sans passer par le four ! Revendue telle quelle : 607 ! On n'a jamais vu personne pétrir un soda ! 🥤
max_demande_ko: Notre stagiaire demande ce que sont… des sodas. Sonia hésite entre rire et pleurer. Lis la facture, champion, elle ne mord pas ! 🥤

## Achat chez Darty
message: J'ai acheté un truc chez Darty, 650 € HT. Je le mets où ?
piece: DARTY PRO
- Réf. KX-5520
- Qté 1
- Total HT : 650,00 €
precision: Ah pardon 😄 C'est un nouveau batteur-mélangeur pour le fournil. Il devrait tenir des années.

- [x] 2154 Matériel industriel
- [ ] 6063 Petit équipement
- [ ] 607 Achats de marchandises

Sans savoir ce qu'est « KX-5520 », impossible de choisir : un ordinateur, un frigo pour la maison ou un robot pour le fournil n'iraient pas au même endroit. Une fois la pièce comprise : bien durable de plus de 500 € HT, utilisé pour produire, donc immobilisation (2154).

max_ok: 2154 ! MATÉRIEL INDUSTRIEL ! Un batteur qui va pétrir pendant des années, c'est une IMMOBILISATION, mesdames et messieurs ! La question avant le tir, le cadrage, le BUT ! Je crois que je vais pleurer. 🥲
max_ko: Mauvais compte ! Un batteur de 650 € qui va tourner dix ans dans le fournil, ce n'est pas un consommable, c'est un MEMBRE DE L'ÉQUIPE ! Immobilisation, 2154 ! Le batteur est vexé, il refuse de sortir du vestiaire. 🌀
max_devine: NOTRE STAGIAIRE A DEVINÉ ! Sans savoir ce qu'était « KX-5520 » ! Ça aurait pu être un sèche-cheveux, une trottinette, un robot aspirateur ! VAR ! VAR ! Les arbitres sont formels : on ne saisit PAS une pièce qu'on ne comprend pas ! 🟨
max_demande_ok: NOTRE STAGIAIRE POSE LA QUESTION ! « KX-5520 », ça ne veut rien dire, et on ne joue pas à la roulette ! Quelle lucidité ! Le banc des comptables se lève pour applaudir ! 🧐

## Restaurant du samedi soir
message: Resto samedi soir avec mon mari 🍷 85 €. C'est déductible, non ? 😇
piece: Le Bistrot du Port
- 2 couverts · samedi 21:40
- Total TTC : 85,00 €
- Payé CB pro
inutile: Ben… c'était un samedi en amoureux 😅 Rien à voir avec la boulangerie.

- [ ] 6257 Réceptions
- [ ] 6256 Missions
- [x] Pas une charge : dépense personnelle

Une dépense personnelle n'est pas une charge de l'entreprise, même payée avec la carte pro. Ici, Sonia doit cette somme à la boulangerie (son compte courant d'associée, 455). Savoir dire non fait aussi partie du métier.

max_ok: NON ! NOTRE STAGIAIRE A DIT NON ! Le dîner aux chandelles du samedi ne finira PAS dans les charges de la boulangerie ! Sonia est déçue, le fisc est soulagé, et le chat scande son nom ! 👑
max_ko: Notre stagiaire passe le resto en amoureux en CHARGES ?! Quelque part, un inspecteur des impôts vient de se réveiller en sueur sans savoir pourquoi ! Dépense perso = PAS une charge, même payée avec la carte pro ! 🚨
max_demande_ko: Notre stagiaire demande des PRÉCISIONS sur le dîner en amoureux ?! Sonia rougit, le chat hurle « GÊNANT » en majuscules ! Elle avait TOUT dit ! 🙈

## Électricité EDF
message: Le prélèvement EDF du mois ⚡
piece: EDF Entreprises
- Électricité · novembre
- Magasin et four
- Total HT : 210,00 €
inutile: C'est l'électricité du magasin et du four, c'est écrit dessus 🙂

- [x] 6061 Fournitures non stockables (eau, énergie)
- [ ] 615 Entretien et réparations
- [ ] 2154 Matériel industriel

L'énergie ne se stocke pas : 6061. Simple, mais c'est l'une des charges les plus fréquentes.

max_ok: 6061 ! L'énergie ne se stocke pas, elle se CONSOMME ! Depuis 1880, personne n'a réussi à ranger du courant dans un placard ! Exécution chirurgicale ! ⚡
max_ko: COURT-CIRCUIT ! ⚡ L'électricité, ça ne se répare pas et ça ne s'achète pas pour dix ans : ça se consomme, ça grille, c'est fini ! 6061 ! Le compteur tourne, et notre stagiaire tourne en rond !
max_demande_ko: Notre stagiaire demande ce qu'est une facture d'électricité. Marquée « Électricité ». En gros. Le courant passe mal ce soir, mesdames et messieurs ! 🔌

## Flyers de Noël
message: Facture de l'imprimeur pour les flyers de Noël 🎄
piece: Imprim'Express
- 2 000 flyers A5 · promo bûches
- Total HT : 240,00 €
inutile: Des flyers pour la promo des bûches, c'est marqué 😉

- [x] 623 Publicité, publications
- [ ] 6064 Fournitures administratives
- [ ] 607 Achats de marchandises

Des flyers distribués aux clients servent à faire connaître l'offre : publicité (623). Ce ne sont ni des fournitures de bureau ni des marchandises revendues.

max_ok: 623, PUBLICITÉ ! Des flyers pour vendre des bûches, c'est de la com', pas des fournitures de bureau ! Notre stagiaire a vu le piège à trois kilomètres ! Le marketing de Noël est entre de bonnes mains ! 🎄
max_ko: Les flyers ?! Ni des fournitures de bureau, ni des bûches à revendre ! Personne n'a jamais mangé un flyer à Noël ! Ils servent à attirer les clients : 623, PUBLICITÉ ! 📣
max_demande_ko: Notre stagiaire demande à quoi servent des flyers de Noël ?! À décorer le sapin, peut-être ?! C'est écrit dessus : promo bûches ! 🎄😂

## Virement de Mme Durand
message: Dernier truc 🤔 j'ai reçu un virement de 1 500 € de Mme Durand. Je sais pas trop ce que c'est.
piece: Relevé bancaire
- VIR DURAND CLAIRE
- + 1 500,00 €
precision: Ah oui ! C'est l'acompte pour la pièce montée du mariage de sa fille, en juin prochain 🎂

- [x] 4191 Clients – avances et acomptes reçus
- [ ] 701 Ventes de produits finis
- [ ] 411 Clients

Un virement sans explication peut être une vente, un acompte, un prêt, un remboursement… Il fallait demander. Ici, la pièce montée n'est pas encore livrée : ce n'est pas encore une vente, mais une avance que la boulangerie doit à sa cliente tant qu'elle n'a pas livré (4191).

max_ok: 4191 ! ACOMPTE ! La pièce montée n'existe pas encore, elle est dans la tête du pâtissier ! Pas livrée = pas vendue ! NOTRE STAGIAIRE A TOUT COMPRIS ! FIN DE MATCH EN APOTHÉOSE, ON ÉTEINT LES LUMIÈRES ! 🎂🏆
max_ko: UNE VENTE ?! Mais la pièce montée n'existe PAS ! Le mariage est en JUIN ! On ne vend pas un gâteau imaginaire ! Avance reçue, 4191 ! Le marié est sous le choc, la belle-mère aussi ! 😵
max_devine: UN VIREMENT MYSTÈRE… ET HOP, UN COMPTE AU PIF ! Un prêt ? Un remboursement ? Un cadeau d'anniversaire ? Une rançon ?! On n'en sait RIEN ! Quand on ne sait pas, ON DEMANDE ! 🟨
max_demande_ok: NOTRE STAGIAIRE DEMANDE ! Le virement mystère ne restera pas mystère longtemps ! Sherlock Holmes vient de trouver sa nouvelle recrue ! 🕵️
