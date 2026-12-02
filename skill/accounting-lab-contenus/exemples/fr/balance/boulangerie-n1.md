---
jeu: balance
theme: boulangerie
theme_titre: La boulangerie
theme_accroche: Tu dis chocolatine ou pain au chocolat ?
titre: La balance du bilan
niveau: 1
langue: fr
devise: EUR
referentiel: PCG (France)
carte: Six opérations de Sonia. Pose les bons jetons sur les plateaux : si c'est juste, la balance reste droite.
description: Six opérations de la boulangerie de Sonia, à poser sur les deux plateaux du bilan.
gauche: Ce que la boulangerie a
droite: D'où ça vient
final: Bilan final de la boulangerie
---

À gauche, ce que la boulangerie **a**. À droite, **d'où ça vient** (ce qu'on lui a apporté ou prêté, et ce qu'elle a gagné). Pour chaque opération, fais glisser les bons jetons sur les plateaux, puis valide. Une fois l'opération juste, la balance doit être droite.

## @postes
| cle | nom | cote | couleur |
|---|---|---|---|
| banque | Argent en banque | A | #2f9e6a |
| materiel | Four | A | #5b7cfa |
| stock | Stock de farine | A | #e8a33d |
| capital | Capital | P | #8b5cf6 |
| emprunt | Emprunt | P | #e0607e |
| fourn | Fournisseurs | P | #d6336c |
| resultat | Résultat | P | #f97316 |
| ventes | Ventes | CR | #0ca678 |
| charges | Charges | CR | #868e96 |

## Sonia apporte 20 000 € de ses économies pour créer la boulangerie.
| poste | montant | bon |
|---|---|---|
| banque | 20000 | oui |
| ventes | 20000 |  |
| capital | 20000 | oui |
| emprunt | 20000 |  |

L'argent arrive à gauche (ce que la boulangerie a) et il vient de Sonia, à droite (le capital). Les deux plateaux montent ensemble.

## Elle emprunte 15 000 € à la banque.
| poste | montant | bon |
|---|---|---|
| capital | 15000 |  |
| banque | 15000 | oui |
| banque | -15000 |  |
| emprunt | 15000 | oui |

Plus d'argent à gauche, et une dette à droite. La boulangerie n'est pas plus riche : cet argent, elle le doit.

## Elle achète un four à 12 000 €, payé tout de suite par virement.
| poste | montant | bon |
|---|---|---|
| charges | 12000 |  |
| materiel | 12000 | oui |
| emprunt | -12000 |  |
| banque | -12000 | oui |

Les deux jetons vont du MÊME côté ! L'argent devient un four : la gauche change de forme, son total ne bouge pas. La balance reste droite.

## Elle achète 3 000 € de farine, à payer dans 30 jours.
| poste | montant | bon |
|---|---|---|
| stock | 3000 | oui |
| banque | -3000 |  |
| fourn | 3000 | oui |
| charges | 3000 |  |

Elle n'a rien payé : la farine arrive à gauche, et une dette envers le fournisseur apparaît à droite.

## Elle rembourse 5 000 € de son emprunt.
| poste | montant | bon |
|---|---|---|
| charges | 5000 |  |
| banque | -5000 | oui |
| capital | -5000 |  |
| emprunt | -5000 | oui |

Les deux plateaux descendent ensemble. Rembourser n'est pas une charge : la dette baisse autant que l'argent.

## Elle vend 5 000 € de pain, payés comptant, fabriqué avec 1 000 € de farine du stock. Bénéfice : 4 000 €.
| poste | montant | bon |
|---|---|---|
| ventes | 5000 |  |
| banque | 5000 | oui |
| stock | -1000 | oui |
| capital | 4000 |  |
| resultat | 4000 | oui |

L'argent monte, le stock baisse, et la différence (4 000 €) apparaît à droite : c'est le résultat. Les ventes, elles, ne sont pas dans le bilan : elles sont dans le compte de résultat, qui explique d'où vient ce chiffre.
