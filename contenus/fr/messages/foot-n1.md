---
jeu: messages
theme: foot
theme_titre: Foot masculin
titre: Les messages du club
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Nadia, la directrice financière du FC Rivière, envoie ses pièces par messagerie : un agent, un car, un dîner, un virement mystère… Choisis le compte, ou demande une précision.
carte_live: Nadia, du FC Rivière, envoie ses pièces, et Max commente en direct comme un soir de derby. Un agent, un dîner, un virement à 2,5 M€… Choisis le compte, ou demande une précision.
description: Sept pièces d'un club de Ligue 2 fictif envoyées par messagerie : choisir le compte, ou demander une précision quand il manque une information.
---

Tu es stagiaire dans un cabinet comptable. Nadia, directrice administrative et financière du **FC Rivière** (club fictif de Ligue 2, saison close le 30 juin), t'envoie les pièces du club par messagerie. Nous sommes en mai, la fin de saison approche.

## @client
nom: Nadia
entreprise: FC Rivière
initiales: FR
couleur: #1d4ed8

## @merci
- Merci, c'est noté ⚽
- Top, merci !
- Parfait 👍
- Merci, tu me sauves la fin de saison 🙏

## @max
intro: BONSOIR À TOUS ET BIENVENUE DANS LE LIVE ! 🔴 Ce soir, c'est le derby de la compta : notre stagiaire face aux pièces du FC Rivière ! Sept pièces, un vestiaire qui sent le camphre et une directrice financière qui n'a pas dormi depuis le mercato ! COUP D'ENVOI !
fin: COUP DE SIFFLET FINAL ! Score : {ok} sur {n} ! {verdict} Pièces devinées : {devine}. Questions inutiles : {inutile}. La leçon du soir : on LIT la pièce avant de tirer, et on ne tire pas les yeux fermés ! Rendez-vous au prochain live, et allez Rivière ! 🎮⚽
fin_parfait: SEPT SUR SEPT ! UN SANS-FAUTE ! Le Ballon d'or de la compta est pour notre stagiaire ! Les supporters envahissent le terrain, la sécurité est débordée !
fin_bien: Très gros match ! Une ou deux occasions ratées, mais QUELLE MAÎTRISE dans l'entrejeu comptable !
fin_moyen: Un match nul plein de rebondissements ! On a vu des buts, on a vu des boulettes, on a vu des maillots de la boutique passer en petit équipement !
fin_dur: Défaite à domicile… Mais même les plus grands ont connu des soirs sans ! On fait les étirements, on regarde le replay, et on revient plus fort au match retour !

## Facture de l'agent
message: Coucou ! Facture de l'agent de Bakary, 180 000 € HT. Tu la passes où ? 📎
piece: KM Sports Management
- Honoraires · dossier B. Camara
- Total HT : 180 000,00 €
- TVA 20 % : 36 000,00 €
precision: Ah oui pardon ! C'est pour la prolongation de son contrat jusqu'en 2029. Bakary est chez nous depuis cinq ans, on n'a rien acheté à aucun club.

- [x] 6226 Honoraires
- [ ] 205 Droit sur le joueur (immobilisation)
- [ ] 641 Rémunérations du personnel

Un agent peut intervenir pour un transfert (le club **achète** un droit à un autre club) ou pour une prolongation : impossible de savoir sans demander. Ici, aucun droit n'est acheté : c'est un service rendu au club, une charge (6226). Et ce n'est pas un salaire : l'agent n'est pas un employé du club.

max_ok: 6226 ! HONORAIRES ! Notre stagiaire a demandé AVANT de frapper, et a vu qu'on n'achetait aucun joueur ! Prolongation = service rendu ! Contrôle orienté, frappe enroulée, LUCARNE ! 🎯
max_ko: Hors-jeu ! On n'a acheté AUCUN droit à aucun club, Bakary est là depuis cinq ans ! L'agent a rendu un service : honoraires, 6226 ! Et non, l'agent n'est pas salarié du club, il a juste une très belle montre. ⌚
max_devine: NOTRE STAGIAIRE A TIRÉ SANS REGARDER ! Transfert ? Prolongation ? On n'en savait RIEN ! VAR ! VAR ! L'arbitre est formel : on ne saisit PAS une facture d'agent sans savoir à quoi elle sert ! 🟨
max_demande_ok: IL LÈVE LA TÊTE ET IL DEMANDE ! Transfert ou prolongation, ça ne se joue pas à pile ou face ! Vision du jeu exceptionnelle ! 🧐

## Car pour Brest-sur-Mer
message: Le car pour le déplacement de samedi à Brest-sur-Mer 🚌
piece: Cars Atlantique
- Location avec chauffeur · 2 jours
- Équipe première · match de championnat J34
- Total HT : 4 200,00 €
inutile: Euh… c'est le car de l'équipe pour aller jouer à Brest-sur-Mer, c'est marqué dessus 😅

- [x] 6247 Transports collectifs du personnel
- [ ] 2182 Matériel de transport
- [ ] 6257 Réceptions

Le club ne devient pas propriétaire du car : il paie un service de transport pour ses joueurs, qui sont ses salariés. Charge de l'exercice (6247). Le 2182 serait pour un car **acheté** par le club.

max_ok: 6247 ! TRANSPORT COLLECTIF ! Le car repart au dépôt lundi, le club n'en est pas propriétaire ! Lecture parfaite de la pièce, notre stagiaire a déjà le brassard ! 🚌
max_ko: AÏE ! On n'a pas ACHETÉ le car, on l'a loué deux jours avec son chauffeur ! Il ne va pas dormir dans le parking du stade pendant dix ans ! Transport des joueurs : 6247 ! 🚌💨
max_demande_ko: Notre stagiaire demande à quoi sert un car marqué « équipe première, match de championnat » ! Nadia regarde la caméra, le chat chante « ON VA À BREST » en boucle ! C'était écrit ! 😂

## Dîner de samedi soir
message: Resto samedi soir après la victoire, 1 200 € 🍾 Je le mets où ?
piece: La Table du Port
- 12 couverts · samedi 23:10
- Total HT : 1 200,00 €
- Payé CB du club
precision: C'était le président qui avait invité les dirigeants de notre sponsor maillot, pour parler de la saison prochaine 🤝

- [x] 6257 Réceptions
- [ ] 6256 Missions
- [ ] Pas une charge : dépense personnelle

Un dîner de 12 couverts peut être un repas de l'équipe en déplacement, une fête entre amis ou un repas d'affaires : il fallait demander. Ici, le club reçoit son principal partenaire : réception (6257), une vraie charge du club.

max_ok: 6257 ! RÉCEPTIONS ! Le président reçoit le sponsor, c'est du business, pas une soirée entre potes ! Notre stagiaire a joué le coup à la perfection, le sponsor reprend une coupe ! 🥂
max_ko: Raté ! Le président invitait le SPONSOR MAILLOT, le partenaire qui paie le club ! C'est une réception d'affaires, une vraie charge du club : 6257 ! Le sponsor repose sa fourchette, il est vexé ! 🍴
max_devine: DOUZE COUVERTS, ZÉRO INFORMATION, ET HOP UN COMPTE AU PIF ! L'équipe ? Des copains ? Le sponsor ? On n'en savait RIEN ! Carton jaune pour notre stagiaire ! 🟨
max_demande_ok: IL DEMANDE QUI ÉTAIT À TABLE ! Les douze couverts n'avaient rien dit, et maintenant on sait tout ! Sang-froid de capitaine ! 🧐

## Maillots pour la boutique
message: La commande de maillots domicile pour la boutique du stade 👕
piece: Textil'Sport
- Maillots domicile saison prochaine · 400 pièces
- Pour revente boutique officielle
- Total HT : 14 000,00 €
inutile: Des maillots pour les revendre aux supporters à la boutique, c'est marqué en toutes lettres 😉

- [x] 607 Achats de marchandises
- [ ] 6063 Fournitures d'entretien et de petit équipement
- [ ] 2184 Mobilier

Les maillots de la boutique sont revendus tels quels aux supporters : ce sont des marchandises (607). Les maillots portés par les joueurs, eux, seraient de l'équipement du club, pas des marchandises.

max_ok: 607 ! MARCHANDISES ! Ces maillots-là, ce ne sont pas les joueurs qui les portent, ce sont les supporters qui les ACHÈTENT ! Notre stagiaire a vu la nuance de loin ! Le kop chante son nom ! 👕
max_ko: NON ! Ces maillots finissent sur le dos des supporters, qui les PAIENT à la boutique ! Revendus tels quels : 607, marchandises ! Personne ne va s'asseoir sur un maillot, ce n'est pas du mobilier ! 🪑
max_demande_ko: Notre stagiaire demande à quoi servent 400 maillots marqués « pour revente boutique » ! À faire une très grande couverture ?! Nadia soupire, le chat explose ! 😂

## Sièges cassés après le derby
message: La facture pour les sièges cassés en tribune nord après le derby 😤
piece: Stadium Services
- Remplacement de 35 sièges identiques
- Tribune nord · bloc C
- Total HT : 2 450,00 €
inutile: Ce sont les sièges cassés pendant le derby qu'on a remplacés, comme indiqué 🙄

- [x] 615 Entretien et réparations
- [ ] 213 Constructions
- [ ] 6063 Fournitures d'entretien et de petit équipement

Remplacer des sièges cassés par des sièges identiques remet la tribune en état, sans l'améliorer : entretien et réparations (615). Une rénovation qui agrandit ou améliore la tribune pourrait, elle, s'immobiliser.

max_ok: 615 ! RÉPARATIONS ! On remet la tribune comme avant le derby, on ne construit pas un nouveau stade ! Lecture tactique impeccable ! 🛠️
max_ko: Mauvais compte ! On remplace 35 sièges cassés par 35 sièges IDENTIQUES : la tribune n'est pas meilleure qu'avant, elle est juste réparée ! 615 ! Les supporters du bloc C peuvent se rasseoir ! 🪑
max_demande_ko: Notre stagiaire demande pourquoi on a remplacé des sièges marqués « cassés après le derby » ! Le chat propose de lui envoyer le replay du derby ! Tout était écrit ! 😅

## Le sponsor a payé
message: Bonne nouvelle 🎉 Virement de 50 000 € du sponsor maillot !
piece: Relevé bancaire
- VIR ATLANTIC ÉNERGIE · 12/05
- + 50 000,00 €
precision: C'est l'acompte de son contrat pour la saison prochaine, qui commence le 1er juillet. On n'a encore rien affiché pour lui sur cette saison-là.

- [x] 4191 Clients – avances et acomptes reçus
- [ ] 706 Prestations de services
- [ ] 74 Subventions d'exploitation

Un virement de sponsor peut régler la saison en cours ou payer d'avance la suivante : il fallait demander. Ici, la saison payée commence le 1er juillet, après la clôture du 30 juin : le club n'a pas encore rendu le service (la visibilité du sponsor). C'est une avance reçue (4191), qui deviendra un produit la saison prochaine.

max_ok: 4191 ! ACOMPTE ! La saison prochaine n'a même pas commencé, le logo du sponsor n'est sur aucun maillot ! Pas de service rendu, pas de produit ! Notre stagiaire lit le calendrier comme un coach lit le jeu ! 📆
max_ko: Trop tôt ! Le contrat couvre la saison PROCHAINE, qui commence en juillet ! Le club n'a encore rien fait pour ce sponsor : avance reçue, 4191 ! On ne fête pas un but avant d'avoir tiré ! 🙅
max_devine: 50 000 € TOMBENT DU CIEL… ET NOTRE STAGIAIRE TIRE AU HASARD ! Cette saison ? La prochaine ? Une subvention ? On n'en savait RIEN ! VAR ! 🟨
max_demande_ok: IL DEMANDE POUR QUELLE SAISON ! Cette question-là vaut 50 000 € ! Intelligence de jeu remarquable ! 🧐

## Le virement à 2,5 millions
message: Dernier truc 🤯 on a reçu 2 500 000 € du club de Lens-sur-Mer. Je mets ça en chiffre d'affaires ?
piece: Relevé bancaire
- VIR RC LENS-SUR-MER · 28/05
- + 2 500 000,00 €
precision: Ah oui ! C'est le transfert d'Hugo Petit, notre milieu. Il signe chez eux cet été. On l'avait acheté il y a deux ans.

- [x] Produit de cession d'une immobilisation (la vente du droit sur le joueur)
- [ ] 706 Prestations de services (chiffre d'affaires)
- [ ] 4191 Clients – avances et acomptes reçus

Un virement de 2,5 M€ d'un autre club peut être un transfert, un prêt, une prime de formation… il fallait demander. Ici, le club **vend** le droit sur un joueur qu'il avait acheté et inscrit à l'actif : ce n'est pas son activité habituelle de vendre des matchs ou des billets, c'est la vente d'une immobilisation. Le prix de vente est un produit de cession, et la valeur restante du droit sort de l'actif en face. Le bénéfice de l'opération est la différence entre les deux.

max_ok: PRODUIT DE CESSION ! Le club ne vend pas des joueurs comme on vend des billets, il vend un DROIT qu'il avait à l'actif ! Notre stagiaire termine le match par un ciseau retourné ! LE STADE EST EN FUSION ! 🏆
max_ko: Pas du chiffre d'affaires ! Le métier du club, c'est de jouer au foot, pas de vendre des joueurs ! Il vend un droit inscrit à l'actif : produit de cession, et la valeur restante du droit sort du bilan ! Le replay va tourner longtemps ! 😱
max_devine: 2,5 MILLIONS… ET UN COMPTE TIRÉ AU SORT ! Un transfert ? Un prêt ? Une prime de formation ? On n'en savait RIEN ! Quand on ne sait pas, ON DEMANDE ! Carton jaune ! 🟨
max_demande_ok: IL DEMANDE D'OÙ VIENNENT LES MILLIONS ! Sherlock Holmes en crampons ! Le virement mystère ne l'est plus ! 🕵️
