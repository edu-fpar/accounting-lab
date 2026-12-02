# plomberie — La plomberie de la trésorerie

Le bénéfice de l'année coule vers le réservoir de la banque ; en chemin, des robinets ajoutent de l'argent (entrées) ou en retirent (sorties). L'étudiant règle les robinets (curseurs sur ordinateur ; robinets à faire glisser sur le dessin sur téléphone) pour réussir des missions.

Banque en fin d'année = trésorerie de départ + bénéfice + robinets d'entrée − robinets de sortie.

- Introduction (avant la première section) : phrase ajoutée à la consigne générale (l'histoire de départ).
- En-tête, champs propres au jeu :

| Champ | Obligatoire | Rôle |
|---|---|---|
| `tresorerie_depart` | non (0) | argent en banque au début de l'année |
| `benefice` | non (0) | bénéfice de départ |
| `benefice_min`, `benefice_max` | non (−5 000 et 30 000) | bornes du curseur du bénéfice |
| `benefice_detail` | non | précision à côté de « Bénéfice de l'année » (par défaut « ce que l'entreprise a gagné ») |
| `bouton_depart` | non | libellé du bouton qui remet tout au départ (par défaut « Revenir à la situation de départ ») |

- `## @robinets` : un tableau, une ligne par robinet, dans l'ordre du tuyau.

| Colonne | Rôle |
|---|---|
| `cle` | identifiant, un mot sans espace (`clients`, `emprunt`…), utilisé dans les conditions ; `benefice` et `banque` sont réservés |
| `nom` | nom affiché |
| `detail` | précision affichée à côté du curseur |
| `sens` | `entree` (ou `+`, `in`, `entrada`) : ajoute de l'argent ; `sortie` (ou `-`, `out`, `salida`) : en retire |
| `max` | valeur maximale du robinet (réglage par pas de 500) |
| `depart` | valeur de départ |

- Une section `## Énoncé de la mission` par mission :

| Champ | Obligatoire | Rôle |
|---|---|---|
| `condition` | oui | condition de réussite, dans le petit langage ci-dessous |
| texte libre | conseillé | explication affichée quand la mission est réussie |

### Conditions

Des comparaisons reliées par `et` (`and`, `y`) et `ou` (`or`, `o`) ; `et` passe avant `ou`, pas de parenthèses.

- Variables : `benefice` (`profit`, `beneficio`), `banque` (argent en fin d'année ; `bank`, `cash`, `banco`, `tresoreria`) et la `cle` de chaque robinet.
- Comparaisons : `=`, `!=` (`≠`), `<`, `<=` (`≤`), `>`, `>=` (`≥`).
- Montants : `5000`, `5 000`, `-300`.

```
condition: benefice = 18000 et investissements >= 12000 et banque >= 5000
condition: benefice >= 25000 et banque < 0
condition: banque >= 10000 ou emprunt = 0
```

Étapes (`?etape=n`) : la n-ième mission (bandeau de mission sur téléphone).
Résultat (SCORM) : envoyé quand toutes les missions ont été réussies au moins une fois.

```markdown
## @robinets
| cle | nom | detail | sens | max | depart |
|---|---|---|---|---|---|
| amortissement | Amortissement | charge comptée sans sortie d'argent | entree | 6000 | 2400 |
| clients | Clients | ventes pas encore encaissées | sortie | 12000 | 4000 |
| emprunt | Emprunt | nouvel emprunt reçu | entree | 20000 | 0 |

## Peut-on avoir un bénéfice nul (0 €) et quand même 10 000 € en banque à la fin de l'année ?
condition: benefice = 0 et banque >= 10000

Oui : un emprunt ou des fournisseurs pas encore payés remplissent le réservoir sans aucun bénéfice.
```
