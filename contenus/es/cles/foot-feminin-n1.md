---
jeu: cles
theme: foot-feminin
theme_titre: Fútbol femenino
titre: Claves de reparto: ¿quién paga el campo?
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: Un club de barrio, tres secciones, un solo campo. Cambia la clave de reparto y mira cómo la sección femenina pasa a ser «deficitaria»… sin razón.
description: El CD Vallehondo, club de fútbol aficionado ficticio: la sección femenina, la masculina y la escuela de fútbol comparten campo, vestuarios, entrenadores y minibús.
---

El **CD Vallehondo** (club aficionado ficticio, cifras verosímiles para una temporada) tiene tres secciones: una **sección femenina** (de infantiles al primer equipo), una **sección masculina** (de infantiles al primer equipo) y una **escuela de fútbol** mixta (de prebenjamines a alevines). El «precio» son los ingresos por licencia (cuotas, ayudas, patrocinadores). Algunos gastos se asignan fácilmente a una sección: licencia federativa, equipación, arbitrajes. Pero el campo, los vestuarios, los entrenadores y el minibús sirven para todos. ¿Cómo se reparten?

Cambia la clave, sección por sección, y mira cómo se mueve el resultado de cada una. El resultado del club, en cambio, no cambia nunca.

## @produits
| code | produit | court | quantité | prix | directs |
|---|---|---|---|---|---|
| fem | Sección femenina | Femenina | 60 | 250 | 80 |
| masc | Sección masculina | Masculina | 180 | 220 | 100 |
| ecole | Escuela de fútbol | Escuela | 120 | 160 | 50 |

## @cles
depart: lic

| code | clé | unité | fem | masc | ecole |
|---|---|---|---|---|---|
| lic | Fichas federativas | fichas | 60 | 180 | 120 |
| terrain | Horas de campo | h | 200 | 560 | 240 |
| matchs | Partidos y encuentros | partidos | 22 | 70 | 30 |
| educ | Horas de entrenadores | h | 150 | 400 | 350 |
| km | Km de desplazamiento | km | 4200 | 6000 | 1800 |

## @charges
| code | charge | montant |
|---|---|---|
| terr | Campo (mantenimiento, iluminación) | 14000 |
| vest | Vestuarios (agua, calefacción, limpieza) | 6000 |
| edu | Entrenadores (compensaciones, cursos) | 12000 |
| bus | Minibús y desplazamientos | 8000 |

## @libelles
entreprise: Todo el club
produits: Las tres secciones (una temporada)
mesures: Lo que sabemos medir para cada sección
directs: Directos / ficha
ligne_directs: − Licencias, equipaciones, arbitrajes (directos)
arreter: cerrar esta sección
arrete: Esta sección cierra. Sus licencias, sus camisetas y sus árbitros desaparecen, pero el campo, los vestuarios y el minibús siguen ahí…
cout_unitaire: Coste completo de una ficha
avec_tous: Resultado del club con las tres secciones: {montant}.
invariant: Prueba todas las claves: el resultado del club no se mueve nunca. Solo cambia cómo se reparte entre las secciones.

## Los ingresos: ¿de dónde salen los 250 € por jugadora?
Cada sección aporta cuotas; la femenina recibe además una ayuda de la federación para el desarrollo del fútbol femenino y el apoyo de un patrocinador del barrio, de ahí unos ingresos por jugadora algo más altos. Sus costes directos (licencia, equipación, arbitrajes) son de 80 € por jugadora: cada una aporta 170 € más de lo que cuesta directamente, es decir, 10.200 € para la sección.

## Elige la clave «Km de desplazamiento» para todos los gastos. ¿Qué le pasa a la sección femenina? ¿Es justo?
Se lleva el 35 % de los gastos comunes (14.000 €) y muestra un déficit de unos 3800 €. Pero los kilómetros solo explican el **minibús**: no tienen nada que ver con la iluminación del campo ni con la calefacción de los vestuarios. Las jugadoras viajan más porque hay menos equipos femeninos, así que los grupos de la liga son más extensos: un coste de estructura del fútbol, no un fallo de la sección.

## ¿Y con una clave adaptada a cada gasto?
Una pista: el campo y los vestuarios según las horas de campo, los entrenadores según sus horas, el minibús según los kilómetros. La sección femenina recibe entonces 8800 € de gastos comunes y tiene un superávit de unos 1400 €. Misma sección, mismas jugadoras, mismo dinero: solo ha cambiado el reparto.

## Cierra la sección femenina. ¿Le va mejor al club?
No, le va peor: su resultado pierde 10.200 €. Las licencias y las camisetas desaparecen, pero el campo, los vestuarios, los entrenadores y el minibús hay que seguir pagándolos, entre las otras dos secciones. Una sección que cubre sus costes directos **contribuye** a los gastos comunes: cerrarla fiándose de un coste completo es marcarse un gol en propia puerta.

## Con el número de fichas, la escuela de fútbol parece apenas deficitaria. ¿Hay que subir la cuota de los niños?
No solo por eso. La clave «Fichas federativas» le da a la escuela un tercio de los gastos comunes, pero los niños ocupan el campo menos de lo que su número hace pensar (24 % de las horas para el 33 % de las fichas) y viajan poco (encuentros cerca de casa). En cambio, necesitan muchos entrenadores. Una clave debe reflejar lo que **causa** el gasto, y una sola clave para todo rara vez cuenta la historia correcta.
