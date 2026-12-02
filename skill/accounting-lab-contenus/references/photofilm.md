# photofilm — Photo ou film ?

Le **bilan** est une photo, le **compte de résultat** un film. L'étudiant choisit un **univers** (une situation de sa vie), puis vit le mois moment après moment : pour chacun, ça change seulement la photo, ou c'est aussi dans le film ? La photo (deux colonnes qui s'équilibrent) et le film (les lignes du compte de résultat) se mettent à jour sous ses yeux.

- Introduction (avant la première section) : texte affiché au-dessus du choix des univers.
- Une section `## Titre de l'univers` par univers :

| Champ | Obligatoire | Rôle |
|---|---|---|
| `sous_titre` | non | une phrase sous le titre |
| `emoji` | non | grand emoji de l'univers |
| `degrade` | non | deux couleurs du fond de la carte : `#09b1ba, #065f6b` |
| tableau à deux colonnes « poste », « libellé » | non | nom de chaque poste de la photo **dans cet univers** (voir les postes ci-dessous) |

- Une sous-section `### Ce qui se passe` par moment, dans l'ordre (le titre est la phrase affichée) :

| Champ | Obligatoire | Rôle |
|---|---|---|
| `emoji` | non | emoji du moment |
| `tresorerie`, `stock`, `materiel`, `creance`, `apport`, `dette` | au moins un | **variation** du poste dans la photo : `+60`, `−40` |
| liste `- Libellé : montant` | si film | lignes du film (compte de résultat) : `- Ventes de 3 sweats : +75` ; une charge est négative |
| `reponse` | non | `photo` ou `film` (par défaut : `film` s'il y a des lignes de film, sinon `photo`) |
| texte libre | conseillé | explication affichée après la réponse |

- `### @fin` (à la fin de l'univers) : texte de fin du mois (avec les chiffres clés en **gras**).

Postes de la photo : à gauche (ce que tu as) `tresorerie`, `stock`, `materiel`, `creance` ; à droite (d'où ça vient) `apport`, `dette`, et `resultat`, calculé tout seul : c'est le total du film (ne pas l'indiquer dans un moment).

Contrôle : à chaque moment, la photo doit rester équilibrée : variation de `tresorerie + stock + materiel + creance` = variation de `apport + dette` + total des lignes de film. Un moment déséquilibré est refusé, avec le détail.

Étapes (`?etape=n`) : les moments sont numérotés à la suite, univers après univers (univers 1 : 1 à 9, univers 2 : 10 à 15…). `?etape=12` ouvre donc directement le 3ᵉ moment du 2ᵉ univers. Résultat (SCORM) : bonnes réponses sur le nombre de moments de l'univers joué.

```markdown
## Ta boutique de seconde main
sous_titre: Tu revends des fringues en ligne, comme sur Vinted.
emoji: 👕
degrade: #09b1ba, #065f6b

| poste | libellé |
|---|---|
| tresorerie | Argent dispo |
| stock | Fringues en stock |
| apport | Ton apport |

### Tu achètes un lot de 5 sweats pour 40 € (8 € pièce).
emoji: 📦
reponse: photo
tresorerie: −40
stock: +40

Tu n'as rien perdu : tes 40 € sont devenus 5 sweats.

### Tu vends 3 sweats à 25 € chacun.
emoji: 🛍️
reponse: film
tresorerie: +75
stock: −24

- Ventes de 3 sweats : +75
- Coût des 3 sweats vendus : −24

Là, tu t'enrichis : 75 € de ventes, moins les 24 € que ces 3 sweats t'avaient coûté.

### @fin
Ton film du mois dit **+51 €**.
```
