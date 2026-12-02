---
jeu: photofilm
theme: foot
theme_titre: Fútbol masculino
titre: ¿Foto o película?
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: El balance es una foto. La cuenta de pérdidas y ganancias es una película. Compruébalo en el CD Ribera, en tu carrera de futbolista profesional o en el torneo de tu club de barrio.
description: Tres universos del fútbol (un club de Segunda División, un futbolista profesional, el torneo de un club aficionado) para distinguir balance y cuenta de pérdidas y ganancias.
---

El **balance** es una **foto**: lo que se tiene y lo que se debe en un momento concreto. La **cuenta de pérdidas y ganancias** es una **película**: todo lo que ha enriquecido o empobrecido durante el periodo. Elige tu universo y mira qué se mueve.

## El CD Ribera, un mes de liga
sous_titre: Eres el director o la directora financiera de un club (ficticio) de Segunda División. Primer mes de la temporada.
emoji: 🏟️
degrade: #0b3d91, #1f8a4c

| poste | libellé |
|---|---|
| tresorerie | Banco del club |
| stock | Camisetas en la tienda |
| materiel | Derechos sobre jugadores |
| creance | Derechos de TV por cobrar |
| apport | Capital de los accionistas |
| dette | Deudas |
| resultat | Resultado del mes |

### Los accionistas aportan 1.000.000 € al club.
emoji: 👑
reponse: photo
tresorerie: +1000000
apport: +1000000

Una aportación no es una ganancia: el dinero viene de los propietarios de la S.A.D., y forma parte de su patrimonio neto. Solo foto.

### El banco presta 500.000 € al club.
emoji: 🏦
reponse: photo
tresorerie: +500000
dette: +500000

Más dinero, pero una deuda del mismo importe enfrente: el club no es más rico.

### Fichas a un delantero: 720.000 € de traspaso, la mitad ahora y la otra mitad dentro de un año.
emoji: ✍️
reponse: photo
tresorerie: −360000
materiel: +720000
dette: +360000

El club no compra a una persona, sino el **derecho** a contar con sus servicios durante su contrato (3 temporadas). Ese derecho va a servir varias temporadas: entra en la foto, como inmovilizado intangible. Y la mitad sin pagar es una deuda con el club vendedor.

### Primer partido en casa: 120.000 € de taquilla.
emoji: 🎟️
reponse: film
tresorerie: +120000

- Taquilla del partido : +120000

El club ha prestado el servicio (el partido) y ha cobrado: es una ganancia del mes.

### La tienda recibe 2.000 camisetas, pagadas a 20 € cada una.
emoji: 📦
reponse: photo
tresorerie: −40000
stock: +40000

No se ha perdido nada: 40.000 € se han convertido en camisetas. Mientras estén en la tienda, son existencias.

### Se venden 1.500 camisetas a 60 € cada una.
emoji: 🛍️
reponse: film
tresorerie: +90000
stock: −30000

- Ventas de 1.500 camisetas : +90000
- Coste de las 1.500 camisetas vendidas : −30000

90.000 € de ventas, menos los 30.000 € que habían costado esas camisetas: 60.000 € ganados.

### LaLiga anuncia 250.000 € de derechos de televisión del mes, que pagará el mes que viene.
emoji: 📺
reponse: film
creance: +250000

- Derechos de televisión del mes : +250000

Ganados este mes (los partidos se han emitido), aunque el dinero no haya llegado: está en la película. En la foto, es un importe por cobrar, no dinero en el banco.

### Sueldos y Seguridad Social a cargo del club del mes: 380.000 €.
emoji: 👟
reponse: film
tresorerie: −380000

- Sueldos y Seguridad Social : −380000

El trabajo del mes se paga y se consume: es un gasto, el más pesado de un club profesional. (Para simplificar, todo se paga ya: en la realidad, las retenciones de IRPF y las cuotas de la Seguridad Social se ingresan un poco más tarde.)

### Un patrocinador paga 60.000 € por adelantado por llevar su logo en la camiseta… la temporada que viene.
emoji: 🤝
reponse: photo
tresorerie: +60000
dette: +60000

¡Trampa! El dinero está ahí, pero el club todavía no ha hecho nada por el patrocinador. Mientras el logo no esté en la camiseta, el club le debe ese servicio: todavía no está ganado.

### Fin de mes: el derecho sobre el delantero se desgasta un mes de 36.
emoji: ⏳
reponse: film
materiel: −20000

- Amortización del derecho sobre el delantero : −20000

720.000 € entre 36 meses de contrato: 20.000 € al mes. No sale ni un euro, pero el derecho vale menos: es un gasto del mes.

### @fin
El club tiene **990.000 €** en el banco, pero su película del mes solo dice **+30.000 €**. El dinero viene sobre todo de los accionistas, del banco y de un patrocinador de la temporada que viene; y los derechos de televisión, bien ganados, todavía no han llegado.

## Tu carrera de futbolista profesional
sous_titre: Acabas de firmar en Segunda División. Vamos a ver si te haces rico de verdad.
emoji: ⚽
degrade: #111827, #c2410c

| poste | libellé |
|---|---|
| tresorerie | Tu cuenta del banco |
| stock | Existencias |
| materiel | Tu coche |
| creance | Prima por cobrar |
| apport | Tus ahorros iniciales |
| dette | Préstamo del coche |
| resultat | Resultado del mes |

### Llegas con 20.000 € de ahorros en tu cuenta.
emoji: 🐷
reponse: photo
tresorerie: +20000
apport: +20000

Es tu punto de partida, no una ganancia del mes. Solo foto.

### Te llega la nómina del mes: 12.000 € netos, ya descontados el IRPF y la Seguridad Social.
emoji: 💶
reponse: film
tresorerie: +12000

- Sueldo neto del mes : +12000

Has trabajado (entrenamientos, partidos) y cobras: es una ganancia del mes.

### Te compras un coche de 45.000 €: 10.000 € al contado y 35.000 € con un préstamo.
emoji: 🚗
reponse: photo
tresorerie: −10000
materiel: +45000
dette: +35000

Ese día no eres más pobre: tienes un coche de 45.000 €, pagado con 10.000 € de tu dinero y 35.000 € que le debes al banco.

### Tu agente se lleva su comisión: el 10 % de tu sueldo.
emoji: 🕴️
reponse: film
tresorerie: −1200

- Comisión del agente : −1200

1.200 € que se van para siempre, a cambio de un servicio: es un gasto del mes.

### ¡Victoria a domicilio! Prima de 3.000 €, que cobrarás con la nómina del mes que viene.
emoji: 🏆
reponse: film
creance: +3000

- Prima por victoria : +3000

Ganada este mes, aunque llegue más tarde: está en la película. En la foto, es un importe por cobrar.

### Primera cuota del préstamo del coche: 1.000 €, de los que 900 € son capital y 100 € intereses.
emoji: 🏦
reponse: film
tresorerie: −1000
dette: −900

- Intereses del préstamo : −100

Trampa: un solo pago, dos naturalezas. Los 900 € de capital reducen tu deuda (foto); los 100 € de intereses son el precio del préstamo, un gasto de verdad (película).

### Tu coche pierde 1.000 € de valor este mes.
emoji: ⏳
reponse: film
materiel: −1000

- Desgaste del coche : −1000

No sale ni un euro, pero tu coche vale menos: es una pérdida del mes.

### Cenas y salidas con el equipo: 2.500 €.
emoji: 🍽️
reponse: film
tresorerie: −2500

- Cenas y salidas : −2500

Consumido en el mes, sin nada duradero a cambio: gasto. (El nutricionista del club habría preferido una ensalada.)

### @fin
Tu película del mes dice **+10.200 €**. Y, sin embargo, tu cuenta ha pasado de 20.000 € a **17.300 €**. ¿Dónde está el dinero? En tu coche (con un préstamo enfrente), y tu prima todavía no ha llegado.

## El torneo de tu club de barrio
sous_titre: Eres el tesorero o la tesorera del Atlético Ribereño y organizas el torneo infantil.
emoji: 🥅
degrade: #15803d, #0e7490

| poste | libellé |
|---|---|
| tresorerie | Cuenta del club |
| stock | Bebidas y bocadillos |
| materiel | Porterías y material |
| creance | Subvención por cobrar |
| apport | Fondos del club |
| dette | Deudas |
| resultat | Resultado del torneo |

### Los miembros de la junta directiva adelantan 1.000 € para organizar el torneo, a devolver después.
emoji: 🤝
reponse: photo
tresorerie: +1000
dette: +1000

Un adelanto no es una ganancia: el club tiene 1.000 € más, pero se los debe a los miembros de la junta.

### El mayorista entrega 300 € de bebidas y bocadillos para el bar, a pagar más tarde.
emoji: 📦
reponse: photo
stock: +300
dette: +300

No ha salido ni un euro y no se ha perdido nada: el club tiene existencias, y una deuda con el mayorista.

### Se inscriben 16 equipos, a 40 € cada uno.
emoji: 📝
reponse: film
tresorerie: +640

- Inscripciones al torneo : +640

El club organiza el torneo y los equipos pagan: es un ingreso del torneo.

### Compras dos porterías móviles: 1.200 €.
emoji: 🥅
reponse: photo
tresorerie: −1200
materiel: +1200

Las porterías van a servir temporadas enteras: el dinero se convierte en material, no es una pérdida del día.

### Se vende todo el bar: 750 €.
emoji: 🌭
reponse: film
tresorerie: +750
stock: −300

- Ventas del bar : +750
- Coste de las bebidas y bocadillos vendidos : −300

750 € de ventas, menos los 300 € que habían costado esas existencias: 450 € ganados para el club.

### Pagas al mayorista: 300 €.
emoji: 💳
reponse: photo
tresorerie: −300
dette: −300

Pagar una deuda no es perder: menos dinero, pero también menos deuda. La pérdida (el coste de los bocadillos) ya se contó con la venta.

### Arbitrajes del torneo: 120 €.
emoji: 🟨
reponse: film
tresorerie: −120

- Arbitrajes del torneo : −120

Un servicio consumido el mismo día: gasto.

### Copas y medallas para los equipos: 180 €.
emoji: 🏅
reponse: film
tresorerie: −180

- Copas y medallas : −180

Se reparten el día del torneo y al club no le queda nada: gasto.

### El ayuntamiento concede 1.000 € de subvención para el torneo, que pagará el mes que viene.
emoji: 🏛️
reponse: film
creance: +1000

- Subvención del ayuntamiento : +1000

Concedida para el torneo de este mes, aunque el dinero llegue más tarde: está en la película, y es un importe por cobrar en la foto.

### @fin
El torneo deja **+1.790 €**. Pero en la cuenta solo quedan **590 €**, y el club todavía debe 1.000 € a la junta: es la subvención, que aún no ha llegado, la que servirá para devolvérselos. Y las porterías siguen ahí para toda la temporada.
