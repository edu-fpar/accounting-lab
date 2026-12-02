---
jeu: plomberie
theme: boulangerie
theme_titre: La panadería
titre: La fontanería de la tesorería
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: El beneficio fluye hacia el banco, pero por el camino unos grifos añaden o quitan dinero. Tres misiones para entender que beneficio ≠ dinero.
description: El año de la panadería de Sonia en tuberías: tres misiones para entender que beneficio y dinero en el banco no van de la mano.
tresorerie_depart: 2000
benefice: 18000
benefice_min: -5000
benefice_max: 30000
benefice_detail: lo que la panadería ha ganado
bouton_depart: Volver al año de Sonia
---

Al principio, es el año de Sonia, el del webtoon.

## @robinets
| cle | nom | detail | sens | max | depart |
|---|---|---|---|---|---|
| amortizacion | Amortización | gasto que no hace salir dinero | entrada | 6000 | 2400 |
| clientes | Clientes | ventas todavía sin cobrar | salida | 12000 | 4000 |
| proveedores | Proveedores | compras todavía sin pagar | entrada | 8000 | 0 |
| existencias | Existencias | harina comprada de más | salida | 6000 | 0 |
| prestamo | Préstamo | nuevo préstamo recibido | entrada | 20000 | 0 |
| inversiones | Inversiones | compras duraderas (el horno…) | salida | 20000 | 12000 |
| devolucion | Devolución | del préstamo | salida | 10000 | 6000 |
| dividendos | Dividendos | beneficio que Sonia se reparte | salida | 12000 | 0 |

## Sonia quiere terminar el año con al menos 5000 € en el banco, sin tocar su beneficio (18.000 €) ni renunciar al horno (12.000 €).
condition: beneficio = 18000 y inversiones >= 12000 y banco >= 5000

Muy bien: sin ganar un euro más, se puede conservar dinero en el banco cobrando antes a los clientes, pagando un poco más tarde a los proveedores o financiando el horno con un préstamo.

## ¿Se puede tener un beneficio nulo (0 €) y aun así 10.000 € en el banco a final de año?
condition: beneficio = 0 y banco >= 10000

Sí: un préstamo o unos proveedores todavía sin pagar llenan el depósito sin ningún beneficio. Tener dinero en el banco no demuestra que se gane dinero.

## Y al revés: al menos 25.000 € de beneficio… ¿y números rojos en el banco a final de año?
condition: beneficio >= 25000 y banco < 0

También es posible: grandes inversiones, clientes que no pagan o un buen reparto de dividendos vacían el depósito, incluso con un beneficio muy bueno. Es la historia de Sonia, pero peor.
