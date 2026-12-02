# messages — Messages client (et sa version live)

Un client envoie ses pièces par messagerie. Pour chacune, l'étudiant choisit le compte… ou demande une précision quand il manque une information. Un bon comptable ne devine pas, mais ne pose pas non plus de questions inutiles.

Le même contenu sert à deux jeux :

- **messages** : retours du « chef de mission » (visibles par l'étudiant seul) ;
- **live** : la même conversation commentée en direct par **Max**, commentateur survolté façon jeu vidéo. Ses répliques sont dans le contenu (champs `max_…` et section `## @max`) ; s'il en manque, Max dit une réplique générique.

## Sections

- Introduction (avant la première section) : présentation affichée à côté du téléphone (jeu `messages`).
- `## @client` : `nom` (obligatoire en pratique), `entreprise`, `initiales` (avatar), `couleur` (`#c2410c`).
- `## @merci` : liste `- …` des remerciements du client après chaque réponse (pris à tour de rôle).
- `## @max` (live) : répliques de début et de fin.
- Une section `## Titre court` par message (le titre n'est pas affiché).

### Un message

| Champ | Obligatoire | Rôle |
|---|---|---|
| `message` | oui | texte envoyé par le client (`message2`, `message3`… pour plusieurs bulles) |
| `piece` | oui | titre de la pièce jointe ; ses lignes suivent en liste `- …` |
| `precision` | l'un des deux | **il manque une information** : réponse du client quand on la lui demande. Choisir sans demander = « deviné » |
| `inutile` | l'un des deux | tout est sur la pièce : réponse (un peu agacée) du client à une question inutile |
| `- [x]` / `- [ ]` | oui | comptes proposés, **une seule** bonne réponse ; une ligne indentée sous un choix = explication propre à ce choix (facultatif) |
| texte libre | conseillé | correction affichée après la réponse |
| `max_ok` | non (live) | réplique de Max sur une bonne réponse |
| `max_ko` | non (live) | sur une mauvaise réponse |
| `max_devine` | non (live) | message avec `precision` : l'étudiant a répondu sans demander |
| `max_demande_ok` | non (live) | message avec `precision` : l'étudiant a demandé (bonne question) |
| `max_demande_ko` | non (live) | message avec `inutile` : l'étudiant a demandé pour rien |

### `## @max`

| Champ | Rôle |
|---|---|
| `intro` | réplique d'ouverture du live |
| `fin` | réplique finale ; variables `{ok}`, `{n}`, `{verdict}`, `{devine}`, `{inutile}` |
| `fin_parfait` | `{verdict}` quand tout est juste |
| `fin_bien`, `fin_moyen`, `fin_dur` | `{verdict}` selon le score (seuils : `seuil_bien`, `seuil_moyen`, par défaut 70 % et 40 % arrondis au-dessus) |

Étapes (`?etape=n`) : le n-ième message ; les précédents sont rejoués d'un coup avec la bonne réponse (ils ne comptent pas dans le score).

## Exemple

```markdown
## @client
nom: Sonia
entreprise: Au Bon Levain
initiales: SB

## @max
intro: BIENVENUE DANS LE LIVE ! 🔴 Sept pièces, zéro filet ! C'EST PARTI !
fin: C'EST TERMINÉ ! Score final : {ok} sur {n} ! {verdict}

## Achat chez Darty
message: J'ai acheté un truc chez Darty, 650 € HT. Je le mets où ?
piece: DARTY PRO
- Réf. KX-5520
- Total HT : 650,00 €
precision: Ah pardon 😄 C'est un nouveau batteur-mélangeur pour le fournil.

- [x] 2154 Matériel industriel
- [ ] 6063 Petit équipement
- [ ] 607 Achats de marchandises

Sans savoir ce qu'est « KX-5520 », impossible de choisir. Une fois la pièce comprise : bien durable de plus de 500 € HT, donc immobilisation (2154).

max_ok: 2154 ! MATÉRIEL INDUSTRIEL ! Il a demandé avant de tirer !
max_ko: Mauvais compte ! Ce batteur va tourner dix ans : immobilisation !
max_devine: IL A DEVINÉ ! Quand on ne sait pas, ON DEMANDE ! 🟨
max_demande_ok: IL POSE LA QUESTION ! Quelle lucidité ! 🧐
```
