---
jeu: cles
theme: boulangerie
theme_titre: La panadería
titre: Claves de reparto
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: Una panadería, dos panes, costes comunes. Cambia la clave de reparto y mira cómo un pan pasa a ser «deficitario».
description: La panadería Horno Santa Clara, dos panes y cuatro costes comunes que repartir con cuatro claves posibles.
---

La panadería **Horno Santa Clara** hace dos panes. Los ingredientes se asignan fácilmente a cada pan. Pero el horno, el alquiler, los sueldos de los panaderos y la administración sirven para los dos. ¿Cómo se reparten esos costes? Cambia la clave y mira qué le pasa al resultado de cada pan.

## @produits
| code | produit | court | quantité | prix | directs |
|---|---|---|---|---|---|
| bag | Barra de pan | Barra | 12000 | 1,20 | 0,30 |
| cam | Hogaza de pueblo ecológica | Hogaza | 2000 | 4,50 | 0,90 |

## @cles
depart: qte

| code | clé | unité | bag | cam |
|---|---|---|---|---|
| mod | Horas de mano de obra | h | 220 | 180 |
| four | Horas de horno | h | 160 | 90 |
| ca | Cifra de negocios | devise | 14400 | 9000 |
| qte | Número de panes fabricados | panes | 12000 | 2000 |

## @charges
| code | charge | montant |
|---|---|---|
| ener | Energía del horno | 3000 |
| loyer | Alquiler y mantenimiento del obrador | 2500 |
| sal | Sueldos de los panaderos | 6000 |
| adm | Administración y venta | 1500 |

## @libelles
entreprise: Toda la panadería
produits: Los dos productos (un mes)
mesures: Lo que sabemos medir para cada pan
directs: Ingredientes / pan
ligne_directs: − Ingredientes (costes directos)
arreter: dejar de hacer este pan
arrete: Este pan ya no se fabrica. Sus ingredientes desaparecen, pero el horno, el alquiler y los panaderos siguen ahí…
cout_unitaire: Coste completo de un pan
avec_tous: Resultado de la panadería con los dos panes: {montant}.
invariant: Prueba todas las claves: el resultado de la panadería no se mueve nunca. Solo cambia cómo se reparte entre los panes.

## ¿Con qué clave parece que la barra pierde dinero? ¿Significa eso que no es rentable?
Con el número de panes fabricados, la barra «se lleva» el 86 % de los costes comunes, solo porque se hacen muchas. Pero una barra ocupa mucho menos horno y mano de obra que una hogaza grande. El «déficit» viene de la clave elegida, no de la barra.

## Deja de hacer la barra. ¿Qué pasa con el resultado de la panadería? ¿Por qué?
Se hunde (unos −5800 €). Los ingredientes de la barra desaparecen, pero el alquiler, el horno y los panaderos hay que seguir pagándolos. Cada barra aportaba más de lo que costaban sus ingredientes (margen sobre costes directos: 10.800 €): esa contribución es lo que se pierde. Un coste completo no basta para decidir abandonar un producto.

## ¿Qué clave elegirías para cada coste? Defiende tu elección.
No hay una única respuesta correcta, sino elecciones más o menos defendibles. Una pista: la energía según las horas de horno, los sueldos según las horas de mano de obra, el alquiler según la ocupación (aquí, las horas de horno son una aproximación), la administración según la cifra de negocios. El criterio: la clave debe reflejar lo que *causa* el coste. Una clave fácil de medir pero sin relación con el coste da costes engañosos.
