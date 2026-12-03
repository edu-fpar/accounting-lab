# Accounting Lab — exercices et jeux de comptabilité

**Français** · 🇬🇧 [English](README.en.md) · 🇪🇸 [Español](README.es.md)

Des exercices courts et des jeux pour s'entraîner à ce que le logiciel comptable ne fait pas à ta place : repérer une erreur, choisir et défendre une méthode, rattacher une opération à la bonne année, lire un bilan.

**▶ En ligne : [edu-fpar.github.io/accounting-lab](https://edu-fpar.github.io/accounting-lab/)** (ordinateur et téléphone) · *prototype*

<p align="center"><img src="captures/galerie-fr.jpg" alt="Webtoon, Messages client en live (Max après une mauvaise réponse), La roue des comptes, Trio compta, L'appli bancaire, Photo ou film ?" width="760"></p>

## 13 jeux, rangés par thème

| Section | Jeux |
|---|---|
| Pour s'amuser | Messages client en live (avec Max, le commentateur) · Trio compta · Webtoon · Photo ou film ? · La roue des comptes |
| Façon appli mobile | Charge ou immo ? (swipe) · L'appli bancaire (rapprochement) |
| Canevas 2D et 3D | La balance du bilan · La plomberie de la trésorerie · Les tours du bilan |
| Exercices | Erreur d'abord · Clés de répartition · Fin d'exercice tactile (régularisations, curseur et badges) |

L'accueil propose d'abord les **thèmes** (la boulangerie, une petite entreprise, la vie étudiante, une marque de mode en ligne, la Fédération française de football, foot masculin, foot féminin) ; chaque thème a sa page avec ses jeux et leurs niveaux (`#theme/boulangerie`), les jeux pour s'amuser d'abord et les exercices classiques à la fin. Le webtoon lit aussi un contenu : un épisode par thème (boulangerie, foot, vie étudiante, start-up). Réglages (⚙) : animations et humour (sobre, fun, trash).

Deux variantes plus anciennes restent accessibles par lien direct, sans apparaître dans les accueils : la fin d'exercice à listes déroulantes (`#frise`) et la messagerie sans commentateur (`#messages`).

## Trois langues, trois comptabilités

Français (PCG), anglais (Royaume-Uni, FRS 102, £) et espagnol (PGC 2007) : les contenus sont **adaptés** à chaque pays, pas seulement traduits. Langue : sélecteur en haut à droite ou `?lang=en` / `?lang=es` ; pages d'entrée avec aperçu pour les réseaux : [/en/](https://edu-fpar.github.io/accounting-lab/en/), [/es/](https://edu-fpar.github.io/accounting-lab/es/).

## Contenus en markdown : thèmes et niveaux

Chaque jeu lit ses questions dans un fichier markdown (un jeu × un thème × un niveau × une langue) : `contenus/<langue>/<jeu>/<theme>-n<niveau>.md`. Format : [docs/format-contenus/](docs/format-contenus/README.md).

- **Importer** (section « Pour les enseignants » de l'accueil, ou bouton de la barre d'outils d'un jeu) : le jeu est reconnu par la ligne `jeu:` de l'en-tête ; coller le texte, choisir un fichier ou donner une adresse web ; marche aussi sur téléphone. Le contenu importé apparaît dans le menu des thèmes.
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

## Auteur

**François Parlant** — [edu-fpar.github.io](https://edu-fpar.github.io) (toutes mes applis pédagogiques)

[LinkedIn](https://www.linkedin.com/in/francois-parlant/) · [Facebook](https://www.facebook.com/Edu.fpar/) · [Instagram](https://www.instagram.com/edu.fpar/) · [YouTube](https://www.youtube.com/c/enparlantdebureautiqueformezvous) · [ORCID 0009-0002-8059-6408](https://orcid.org/0009-0002-8059-6408) · [OSF](https://osf.io/user/czqkv) · [Zenodo (mes publications)](https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A%220009-0002-8059-6408%22)

Une remarque, une erreur comptable, une idée de jeu ? Écris-moi sur LinkedIn ou sur la Page Facebook Edu.fpar, avec **#AccountingLab**.
