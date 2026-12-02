---
name: accounting-lab-contenus
description: Écrit, à partir d'un cours, d'un cas pratique, de comptes réels (par exemple les comptes annuels d'un club ou d'une fédération) ou d'une simple idée de thème, des contenus markdown jouables dans Accounting Lab, l'appli d'exercices et de jeux de comptabilité (charge ou immobilisation, écriture fautive, régularisations de fin d'exercice, rapprochement bancaire, clés de répartition, bilan en balance, trésorerie, tours du bilan, photo ou film…). Chaque contenu est vérifié par les lecteurs de l'appli avant d'être livré. Utiliser cette skill dès qu'un enseignant ou un étudiant veut « un nouveau thème pour Accounting Lab », « des questions pour le jeu swipe / balance / banque… », « adapter les exercices de compta à mon secteur », « un niveau plus difficile », ou transformer des données comptables en jeu, même sans nommer l'appli ; aussi pour traduire ou adapter un contenu en anglais (FRS 102) ou en espagnol (PGC).
---

# Écrire des contenus pour Accounting Lab

Accounting Lab propose 13 jeux courts (`https://edu-fpar.github.io/accounting-lab/`). Chaque jeu lit ses questions dans un **fichier markdown** : un fichier = un jeu × un thème × un niveau × une langue. L'enseignant importe le fichier dans l'appli (Importer → coller, fichier ou adresse web), le partage par un lien ou l'exporte en paquet SCORM pour sa plateforme.

Ton travail : produire des fichiers `.md` **justes en comptabilité**, **jouables**, **vérifiés**, dans le ton de l'appli.

## Ressources

- `references/format-commun.md` : en-tête, champs, choix, tableaux, liens directs. **À lire en premier.**
- `references/<jeu>.md` : le format propre à chaque jeu (sections, champs obligatoires, contrôles faits au chargement). **Lire celui du jeu visé avant d'écrire.**
- `exemples/<langue>/<jeu>/*.md` : les contenus intégrés à l'appli, qui marchent. Partir de l'exemple du jeu, garder sa structure, changer le fond.
- `scripts/verifier.js` : lit un fichier avec le vrai code des jeux (`node scripts/verifier.js mon-contenu.md`). Il signale tout ce que l'appli refuserait : champ manquant, écriture déséquilibrée, bilan faux, réponse incohérente…

| Jeu (`jeu:`) | Ce qu'on travaille | Référence |
|---|---|---|
| `erreur` | écriture équilibrée mais fausse : trouver la ligne et expliquer | `references/erreur.md` |
| `cles` | clés de répartition des charges indirectes, coût complet | `references/cles.md` |
| `frise` | régularisations de fin d'exercice (CCA, FNP, PCA…) | `references/frise.md` |
| `swipe` | charge, immobilisation ou « ça dépend » | `references/swipe.md` |
| `banque` | rapprochement bancaire | `references/banque.md` |
| `messages` | imputer les pièces d'un client (sert aussi au jeu `live`) | `references/messages.md` |
| `trio` | ranger les postes (actif, passif, charges, produits…) | `references/trio.md` |
| `photofilm` | bilan (photo) ou compte de résultat (film) | `references/photofilm.md` |
| `balance` | équilibre du bilan opération par opération | `references/balance.md` |
| `plomberie` | trésorerie et résultat ne sont pas la même chose | `references/plomberie.md` |
| `tours` | évolution du bilan sur plusieurs années | `references/tours.md` |
| `roue` | envoyer chaque poste dans le bon tuyau (actif ou passif, charge ou produit) | `references/roue.md` |
| `webtoon` | histoire en cases : bénéfice ≠ trésorerie (fuites d'argent, amortissement) | `references/webtoon.md` |

## Démarche

### 1. Comprendre la demande et choisir le jeu

Repère le **thème** (secteur, entreprise, club…), le **public** (lycée, BTS, licence…), le **niveau** voulu et la **langue**. Si l'enseignant fournit des données (comptes annuels, grand livre, cas), choisis les jeux où ces données servent vraiment : des bilans sur plusieurs années → `tours`, `balance` ; des factures → `swipe`, `messages` ; un relevé → `banque` ; des charges communes → `cles`. Plusieurs jeux sur le même thème : **même `theme:`** dans tous les fichiers, pour qu'ils se retrouvent ensemble dans le menu.

Si la demande est floue, propose 2 ou 3 jeux adaptés et le niveau, puis écris d'abord **un seul fichier** à faire valider : un contenu faux ou mal calibré invalide tout le reste (traductions, niveaux, exports).

### 2. Écrire juste

- **Comptabilité du pays** de `langue:` : France → PCG (comptes à numéros, 6 chiffres possibles) ; Espagne → PGC 2007 ; Royaume-Uni → FRS 102 (pas de plan normalisé : intitulés, codes nominaux Sage seulement si le format exige un code). Indique-le dans `referentiel:`.
- **Chiffres cohérents** : chaque écriture équilibrée, bilans actif = passif, soldes rapprochés égaux, montants plausibles pour le thème. Fais les calculs avant d'écrire, pas après.
- **Une seule bonne réponse défendable**, ou un « ça dépend » explicitement justifié. Les pièges doivent être des erreurs que les étudiants font vraiment (TVA récupérable dans le coût, charge constatée d'avance oubliée, chèque non encaissé…).
- **Explications** courtes (2 à 4 phrases), qui disent *pourquoi*, avec le compte et la règle.
- **Données réelles** (comptes d'une fédération, d'une entreprise) : arrondir et simplifier est permis, mais le dire dans l'introduction (« chiffres arrondis, d'après les comptes 2022-2024 de … ») et ne jamais inventer un chiffre présenté comme réel.

### 3. Niveaux

`niveau: 1` découverte (cas typiques, vocabulaire simple), `2` entraînement (cas mélangés, quelques pièges), `3` expert (cas limites, montants à calculer, règles fines). Un nouveau niveau = un nouveau fichier, même `jeu` et même `theme`.

### 4. Ton

Tutoiement (fr, es), anglais direct et chaleureux. Phrases courtes, un peu d'humour quand le jeu s'y prête (Max, le commentateur de `messages`/`live`, est taquin mais jamais méchant). Inclusif sans lourdeur : « un ou une stagiaire », prénoms variés.

### 5. Vérifier et livrer

1. `node scripts/verifier.js chemin/du/fichier.md` : corrige jusqu'à « Tous les contenus se lisent ».
2. Relis les explications contre les chiffres (le vérificateur contrôle la forme et les équilibres, pas le sens).
3. Livre le fichier `.md` nommé `<theme>-n<niveau>.md`, et dis à l'enseignant comment l'utiliser :
   - dans l'appli : bouton **Importer** → coller ou choisir le fichier ;
   - par un lien : publier le `.md` en ligne puis `https://edu-fpar.github.io/accounting-lab/?lang=fr#<jeu>/<theme>/<niveau>?src=<adresse du .md>` ;
   - sur une plateforme (Moodle…) : ouvrir le contenu, bouton **Partager** → paquet SCORM.

## Ce que l'appli ne fait pas

Pas d'images importées, pas de nouveaux jeux par le contenu, pas de calcul fiscal (IS, liasse). Si la demande en dépend, dis-le plutôt que de forcer un contenu approximatif.
