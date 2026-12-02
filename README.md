# Accounting Lab — exercices et jeux de comptabilité

**Français** · 🇬🇧 [English](README.en.md) · 🇪🇸 [Español](README.es.md)

Des exercices courts et des jeux pour s'entraîner à ce que le logiciel comptable ne fait pas à ta place : repérer une erreur, choisir et défendre une méthode, rattacher une opération à la bonne année, lire un bilan.

**▶ En ligne : [edu-fpar.github.io/accounting-lab](https://edu-fpar.github.io/accounting-lab/)** (ordinateur et téléphone) · *prototype*

| Ordinateur | Téléphone |
|---|---|
| ![Erreur d'abord : une écriture équilibrée mais fausse](captures/fr/erreur/bureau-jour-question.jpg) | ![Charge ou immo ? : une facture à glisser](captures/fr/swipe/mobile-jour-question.jpg) |

## 15 jeux, rangés par thème

| Section | Jeux |
|---|---|
| Exercices | Erreur d'abord · Clés de répartition · Fin d'exercice (régularisations) |
| Façon appli mobile | Charge ou immo ? (swipe) · L'appli bancaire (rapprochement) · Messages client · Fin d'exercice tactile (curseur et badges) |
| Pour s'amuser | Messages en live · Trio compta · Webtoon · Photo ou film ? · La roue des comptes |
| Canevas 2D et 3D | La balance du bilan · La plomberie de la trésorerie · Les tours du bilan |

L'accueil propose d'abord les **thèmes** (la boulangerie, une petite entreprise, la vie étudiante, la Fédération française de football, foot masculin, foot féminin) ; chaque thème a sa page avec ses jeux et leurs niveaux (`#theme/boulangerie`). Réglages (⚙) : animations et humour (sobre, fun, trash).

## Trois langues, trois comptabilités

Français (PCG), anglais (Royaume-Uni, FRS 102, £) et espagnol (PGC 2007) : les contenus sont **adaptés** à chaque pays, pas seulement traduits. Langue : sélecteur en haut à droite ou `?lang=en` / `?lang=es` ; pages d'entrée avec aperçu pour les réseaux : [/en/](https://edu-fpar.github.io/accounting-lab/en/), [/es/](https://edu-fpar.github.io/accounting-lab/es/).

## Contenus en markdown : thèmes et niveaux

Chaque jeu lit ses questions dans un fichier markdown (un jeu × un thème × un niveau × une langue) : `contenus/<langue>/<jeu>/<theme>-n<niveau>.md`. Format : [docs/format-contenus/](docs/format-contenus/README.md).

- **Importer** (bouton de la barre d'outils) : coller le texte, choisir un fichier ou donner une adresse web ; marche aussi sur téléphone. Le contenu importé apparaît dans le menu des thèmes.
- **Lien direct** vers un jeu, un thème, un niveau et une étape : `?lang=fr#swipe/boulangerie/1?etape=4` ; contenu publié ailleurs : `#swipe?src=https://…/mon-contenu.md`.
- **Écrire avec une IA** : la skill [`skill/accounting-lab-contenus`](skill/accounting-lab-contenus/SKILL.md) (archive `skill/accounting-lab-contenus.skill`) guide l'écriture et vérifie le fichier avec le vrai code des jeux. Voir aussi [`llms.txt`](llms.txt).

## Export SCORM

Bouton **Partager → paquet SCORM** : un niveau, un jeu avec tous ses niveaux, ou un thème entier (page du thème) (intégré ou importé, par l'enseignant ou par l'étudiant) dans un `.zip` SCORM 1.2 pour Moodle ou un autre LMS : seul le jeu est affiché, l'étape atteinte est reprise, la note (meilleur pourcentage) et la réussite (≥ 50 %) sont envoyées.

## Utiliser, modifier

Aucune installation, aucune dépendance : ouvrir `index.html`, ou `node tools/serve.js` → http://localhost:8765/.

| Commande | Rôle |
|---|---|
| `node tools/build.js --verifier` | recopie `contenus/` dans `js/packs.js` et vérifie chaque contenu |
| `node tools/i18n-check.js` | textes d'interface à traduire (en, es) |
| `node tools/captures.mjs [fr\|en\|es] [jeu]` | captures dans `captures/<langue>/<jeu>/` : 2 par jeu et par langue, variées (`--tout` : toutes) et `og-*.png` |
| `node tools/skill.js` | met à jour la skill et son archive |

Notes pour les développeurs : [docs/developpeurs.md](docs/developpeurs.md).

**Points à vérifier** : les choix comptables dont nous ne sommes pas sûrs sont listés, avec une référence chacun, dans [docs/points-a-verifier.md](docs/points-a-verifier.md). Réponds en citant la référence (ex. `AL-FOOT-01`) avec le hashtag **#AccountingLab**.

Auteur : François Parlant — [edu-fpar.github.io](https://edu-fpar.github.io)
