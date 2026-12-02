---
jeu: balance
theme: boulangerie
theme_titre: La panadería
titre: La balanza del balance
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: Seis operaciones de Sonia. Coloca las fichas buenas en los platillos: si aciertas, la balanza se mantiene equilibrada.
description: Seis operaciones de la panadería de Sonia, que colocar en los dos platillos del balance.
gauche: Lo que la panadería tiene
droite: De dónde viene
final: Balance final de la panadería
---

A la izquierda, lo que la panadería **tiene** (el activo). A la derecha, **de dónde viene** (lo que le han aportado o prestado, y lo que ha ganado: el patrimonio neto y el pasivo). Para cada operación, arrastra las fichas buenas a los platillos y valida. Cuando la operación esté bien, la balanza debe quedar equilibrada.

## @postes
| cle | nom | cote | couleur |
|---|---|---|---|
| banque | Dinero en el banco | A | #2f9e6a |
| materiel | Horno | A | #5b7cfa |
| stock | Harina en almacén | A | #e8a33d |
| capital | Capital | P | #8b5cf6 |
| emprunt | Préstamo | P | #e0607e |
| fourn | Proveedores | P | #d6336c |
| resultat | Resultado | P | #f97316 |
| ventes | Ventas | CR | #0ca678 |
| charges | Gastos | CR | #868e96 |

## Sonia aporta 20.000 € de sus ahorros para crear la panadería.
| poste | montant | bon |
|---|---|---|
| banque | 20000 | oui |
| ventes | 20000 |  |
| capital | 20000 | oui |
| emprunt | 20000 |  |

El dinero llega a la izquierda (lo que la panadería tiene) y viene de Sonia, a la derecha (el capital, en el patrimonio neto). Los dos platillos suben juntos.

## Pide un préstamo de 15.000 € al banco.
| poste | montant | bon |
|---|---|---|
| capital | 15000 |  |
| banque | 15000 | oui |
| banque | -15000 |  |
| emprunt | 15000 | oui |

Más dinero a la izquierda y una deuda a la derecha. La panadería no es más rica: ese dinero lo debe.

## Compra un horno de 12.000 €, pagado en el acto por transferencia.
| poste | montant | bon |
|---|---|---|
| charges | 12000 |  |
| materiel | 12000 | oui |
| emprunt | -12000 |  |
| banque | -12000 | oui |

¡Las dos fichas van al MISMO lado! El dinero se convierte en un horno: la izquierda cambia de forma, pero su total no se mueve. La balanza sigue equilibrada.

## Compra 3000 € de harina, a pagar en 30 días.
| poste | montant | bon |
|---|---|---|
| stock | 3000 | oui |
| banque | -3000 |  |
| fourn | 3000 | oui |
| charges | 3000 |  |

No ha pagado nada: la harina llega a la izquierda y aparece una deuda con el proveedor a la derecha.

## Devuelve 5000 € del préstamo.
| poste | montant | bon |
|---|---|---|
| charges | 5000 |  |
| banque | -5000 | oui |
| capital | -5000 |  |
| emprunt | -5000 | oui |

Los dos platillos bajan juntos. Devolver un préstamo no es un gasto: la deuda baja lo mismo que el dinero.

## Vende 5000 € de pan al contado, hecho con 1000 € de harina del almacén. Beneficio: 4000 €.
| poste | montant | bon |
|---|---|---|
| ventes | 5000 |  |
| banque | 5000 | oui |
| stock | -1000 | oui |
| capital | 4000 |  |
| resultat | 4000 | oui |

El dinero sube, las existencias bajan, y la diferencia (4000 €) aparece a la derecha: es el resultado. Las ventas, en cambio, no están en el balance: están en la cuenta de pérdidas y ganancias, que explica de dónde sale esa cifra.
