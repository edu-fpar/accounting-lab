# Format des contenus d'Accounting Lab

Chaque jeu lit ses questions dans un **fichier markdown**. Un fichier = un jeu × un thème × un niveau × une langue.
On peut en écrire de nouveaux (à la main ou avec une IA), les importer dans l'appli (coller, fichier, adresse web) et les partager par un lien.

Fichiers intégrés : `exemples/<langue>/<jeu>/<theme>-n<niveau>.md` (après modification : `node tools/build.js`).
Vérifier un fichier : `node scripts/verifier.js mon-contenu.md`.

## Structure commune

```markdown
---
jeu: swipe
theme: boulangerie
theme_titre: La boulangerie
titre: Charge ou immobilisation ?
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Phrase d'accroche affichée sur la carte de l'accueil.
description: Une phrase qui résume le contenu.
auteur: Nom (facultatif)
---

Texte d'introduction (consigne), en markdown : **gras**, *italique*, listes.

## @bilan
Texte affiché à la fin (facultatif). Les sections dont le titre commence par @ sont spéciales.

## Première question (une section « ## » par question, carte, opération…)
champ: valeur
autre_champ: valeur

Texte libre de la section (souvent l'explication ou la correction).
```

### En-tête

| Champ | Obligatoire | Rôle |
|---|---|---|
| `jeu` | oui | identifiant du jeu : `erreur`, `cles`, `frise`, `swipe`, `banque`, `messages` (sert aussi au jeu `live`), `trio`, `photofilm`, `balance`, `plomberie`, `tours`, `roue`, `webtoon` |
| `theme` | conseillé | identifiant court du thème (`boulangerie`, `foot`…). Deux fichiers de même jeu et même thème = deux niveaux d'un même thème |
| `theme_titre` | conseillé | nom du thème affiché dans le menu |
| `niveau` | non (1) | `1` découverte, `2` entraînement, `3` expert |
| `langue` | non (`fr`) | `fr`, `en` ou `es` |
| `devise` | non | `EUR`, `GBP`, `USD`… (sinon celle de la langue : € en français et en espagnol, £ en anglais) |
| `referentiel` | non | plan comptable de référence : `PCG (France)`, `PGC (España)`, `UK GAAP (FRS 102)`… |
| `titre`, `carte`, `description`, `auteur` | non | textes d'affichage |
| `theme_accroche` | non | phrase d'accroche du thème sur la page d'accueil (à la place de son nom, qui passe dessous) |
| `carte_<jeu>`, `carte_titre_<jeu>` | non | carte d'accueil propre à un jeu quand deux jeux lisent le même contenu (ex. `carte_live:` pour le jeu live, qui lit les contenus `messages`) |

Un contenu importé qui a le même `jeu`, `theme`, `niveau` et `langue` qu'un contenu intégré le remplace dans ce navigateur.

### Dans une section

- **Champs** : une ligne `nom: valeur`. Le nom est en **minuscules, sans accent ni espace** (`montant`, `reponse`, `compte`…). Une phrase qui commence par une majuscule n'est jamais prise pour un champ.
- **Listes de valeurs** : séparées par des virgules (`aussi: depend, immo`).
- **Montants** : `1200`, `1 200`, `1200,50` ou `1200.50` ; signe moins accepté (`-300` ou `−300`).
- **Choix** (questions à choix) : `- [x] bonne réponse` / `- [ ] mauvaise réponse` ; les lignes indentées juste en dessous sont l'explication du choix.
- **Tableaux** : tableaux markdown (`| compte | intitulé | débit | crédit |`) ; la première ligne est l'en-tête.
- **Sous-sections** : `### Correction`, `### Indice`… selon le jeu.
- **Texte libre** : tout le reste (paragraphes, listes `- …`).

## Liens directs

`https://edu-fpar.github.io/accounting-lab/?lang=fr#swipe/boulangerie/1?etape=4`

- `?lang=fr|en|es` : langue de l'interface (et des contenus quand ils existent) ;
- `#jeu/theme/niveau` : jeu, thème et niveau ;
- `?etape=4` (après le `#`) : ouvre directement la 4ᵉ question, carte ou opération (jeux qui le permettent) ;
- `?src=https://…/contenu.md` (après le `#`) : charge un contenu publié en ligne, puis l'ouvre.

## Formats propres à chaque jeu

Un fichier par jeu dans ce dossier :

| Jeu | Format | Contenu d'exemple |
|---|---|---|
| Trouve l'erreur | [erreur.md](erreur.md) | `exemples/fr/erreur/entreprise-n1.md` |
| Clés de répartition | [cles.md](cles.md) | `exemples/fr/cles/boulangerie-n1.md` |
| Frise des régularisations | [frise.md](frise.md) | `exemples/fr/frise/entreprise-n1.md` |
| Charge ou immo ? | [swipe.md](swipe.md) | `exemples/fr/swipe/boulangerie-n1.md` |
| Appli bancaire (rapprochement) | [banque.md](banque.md) | `exemples/fr/banque/boulangerie-n1.md` |
| Messages et Live (même contenu) | [messages.md](messages.md) | `exemples/fr/messages/boulangerie-n1.md` |
| Trio | [trio.md](trio.md) | `exemples/fr/trio/boulangerie-n1.md` |
| Photo ou film ? | [photofilm.md](photofilm.md) | `exemples/fr/photofilm/jeunes-n1.md` |
| Balance | [balance.md](balance.md) | `exemples/fr/balance/boulangerie-n1.md` |
| Plomberie de la trésorerie | [plomberie.md](plomberie.md) | `exemples/fr/plomberie/boulangerie-n1.md` |
| Tours 3D | [tours.md](tours.md) | `exemples/fr/tours/boulangerie-n1.md` |
| La roue des comptes | [roue.md](roue.md) | `exemples/fr/roue/boulangerie-n1.md` |
| Webtoon | [webtoon.md](webtoon.md) | `exemples/fr/webtoon/boulangerie-n1.md` |

