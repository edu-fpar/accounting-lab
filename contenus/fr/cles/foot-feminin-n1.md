---
jeu: cles
theme: foot-feminin
theme_titre: Foot féminin
titre: Clés de répartition : qui paie le terrain ?
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Un club amateur, trois sections, un seul terrain. Change la clé de répartition et regarde la section féminine devenir « déficitaire »… à tort.
description: L'AS Val-de-Loue, club amateur fictif : section féminine, section masculine et école de foot se partagent terrain, vestiaires, éducateurs et minibus.
---

L'**AS Val-de-Loue** (club amateur fictif, chiffres plausibles pour une saison) fait vivre trois sections : une **section féminine** (des U13F aux seniors), une **section masculine** (des U13 aux seniors) et une **école de foot** mixte (U6 à U11). Le « prix », ce sont les recettes par licence (cotisation, aides, partenaires). Certaines dépenses se rattachent facilement à une section : licence fédérale, équipement, arbitrage. Mais le terrain, les vestiaires, les éducateurs et le minibus servent à tout le monde. Comment les partager ?

Change la clé, section par section, et regarde le résultat de chacune bouger. Le résultat du club, lui, ne change jamais.

## @produits
| code | produit | court | quantité | prix | directs |
|---|---|---|---|---|---|
| fem | Section féminine | Féminines | 60 | 250 | 80 |
| masc | Section masculine | Masculins | 180 | 220 | 100 |
| ecole | École de foot | École de foot | 120 | 160 | 50 |

## @cles
depart: lic

| code | clé | unité | fem | masc | ecole |
|---|---|---|---|---|---|
| lic | Licencié·es | licences | 60 | 180 | 120 |
| terrain | Heures de terrain | h | 200 | 560 | 240 |
| matchs | Matchs et plateaux | matchs | 22 | 70 | 30 |
| educ | Heures d'éducateurs | h | 150 | 400 | 350 |
| km | Km de déplacement | km | 4200 | 6000 | 1800 |

## @charges
| code | charge | montant |
|---|---|---|
| terr | Terrain (entretien, éclairage) | 14000 |
| vest | Vestiaires (eau, chauffage, ménage) | 6000 |
| edu | Éducateurs (indemnités, formations) | 12000 |
| bus | Minibus et déplacements | 8000 |

## @libelles
entreprise: Tout le club
produits: Les trois sections (une saison)
mesures: Ce qu'on sait mesurer pour chaque section
directs: Directs / licence
ligne_directs: − Licences, équipements, arbitrage (directs)
arreter: fermer cette section
arrete: Cette section ferme. Ses licences, ses maillots et ses arbitres disparaissent, mais pas le terrain, ni les vestiaires, ni le minibus…
cout_unitaire: Coût complet d'un·e licencié·e
avec_tous: Résultat du club avec les trois sections : {montant}.
invariant: Essaie toutes les clés : le résultat du club ne bouge jamais. Seul son partage entre les sections change.

## Les recettes : d'où viennent les 250 € par licenciée ?
Chaque section rapporte des cotisations ; la section féminine reçoit en plus une aide de la Ligue pour le développement du football féminin et le soutien d'un partenaire local, d'où des recettes par licenciée un peu plus élevées. Ses coûts directs (licence, équipement, arbitrage) sont de 80 € par licenciée : chaque joueuse rapporte 170 € de plus qu'elle ne coûte directement, soit 10 200 € pour la section.

## Choisis la clé « Km de déplacement » pour toutes les charges. Que devient la section féminine ? Est-ce juste ?
Elle reçoit 35 % des charges communes (14 000 €) et affiche un déficit d'environ 3 800 €. Mais les kilomètres n'expliquent que le **minibus** : ils n'ont rien à voir avec l'éclairage du terrain ou le chauffage des vestiaires. Les joueuses roulent plus parce qu'il y a moins d'équipes féminines, donc des championnats plus étendus : un coût de structure du football, pas un défaut de la section.

## Et avec une clé adaptée à chaque charge ?
Une piste : le terrain et les vestiaires selon les heures de terrain, les éducateurs selon leurs heures d'encadrement, le minibus selon les kilomètres. La section féminine reçoit alors 8 800 € de charges communes et dégage un excédent d'environ 1 400 €. Même section, mêmes joueuses, même argent : seul le partage a changé.

## Ferme la section féminine. Le club va-t-il mieux ?
Non, il va moins bien : son résultat perd 10 200 €. Les licences et les maillots disparaissent, mais le terrain, les vestiaires, les éducateurs et le minibus restent à payer, par les deux autres sections. Une section qui couvre ses coûts directs **contribue** aux charges communes : la fermer sur la foi d'un coût complet, c'est tirer contre son camp.

## Avec le nombre de licencié·es, l'école de foot paraît à peine déficitaire. Faut-il augmenter la cotisation des enfants ?
Pas sur cette seule base. La clé « Licencié·es » donne un tiers des charges communes à l'école de foot, alors que les enfants occupent moins le terrain que leur nombre ne le laisse croire (24 % des heures pour 33 % des licences) et roulent peu (plateaux près de chez eux). En revanche, ils mobilisent beaucoup d'éducateurs. Une clé reflète ce qui **cause** la charge, et une seule clé pour tout raconte rarement la bonne histoire.
