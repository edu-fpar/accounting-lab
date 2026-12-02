---
jeu: banque
theme: foot-feminin
theme_titre: Fútbol femenino
titre: La app del banco
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: Cuotas, el ambigú, la subvención del ayuntamiento, el minibús… La cuenta del CD Vallehondo no cuadra en septiembre. Te toca averiguar por qué.
description: Conciliación bancaria de septiembre del CD Vallehondo, club de fútbol aficionado ficticio: ocho operaciones en el banco, ocho en la cuenta 572.
---

Finales de septiembre, arranca la temporada en el **CD Vallehondo** (club aficionado ficticio). A la izquierda, la app del banco del club. A la derecha, la cuenta **572 Bancos** que lleva la tesorera, voluntaria. Los dos saldos no coinciden: averigua por qué.

## @releve
banque: Caja del Valle
sous_titre: CD Vallehondo · septiembre
couleur: #0f766e
solde_initial: 4200
date_debut: 01/09
date_fin: 30/09

| id | date | libelle | type | montant | avatar | couleur |
|---|---|---|---|---|---|---|
| B1 | 03/09 | ABONO REMESA RECIBOS CUOTAS | Remesa de recibos | 2750 | CU | #2f9e6a |
| B2 | 08/09 | TRANSF. AYTO. DE VALLEHONDO | Transferencia recibida | 1500 | AY | #1f5fbf |
| B3 | 12/09 | RECIBO FED. TERRITORIAL FUTBOL | Recibo domiciliado | -340 | FT | #6a5acd |
| B4 | 15/09 | INGRESO EFECTIVO | Ingreso en efectivo | 415 | € | #2f9e6a |
| B5 | 19/09 | TRANSF. CARNICERIA HNOS GIL | Transferencia recibida | 800 | HG | #c27c0e |
| B6 | 22/09 | PAGO TARJ. GASOLINERA EL PUENTE | Pago con tarjeta | -85 | GP | #d6453d |
| B7 | 26/09 | PAGO TARJ. DEPORTES VALLEHONDO | Pago con tarjeta | -264 | DV | #d6453d |
| B8 | 30/09 | COMISION MANTENIMIENTO | Comisión bancaria | -12 | € | #7a8599 |

## @grand-livre
compte: 572
intitule: Bancos

| id | date | libelle | debit | credit | banque |
|---|---|---|---|---|---|
| L1 | 02/09 | Cuotas de socias (remesa de 11 recibos de 250 €) | 2750 |  | B1 |
| L2 | 08/09 | Subvención del ayuntamiento | 1500 |  | B2 |
| L3 | 11/09 | Arbitrajes, federación (septiembre) |  | 430 | B3 |
| L4 | 14/09 | Recaudación del ambigú, partido del primer equipo femenino | 415 |  | B4 |
| L5 | 22/09 | Gasolina del minibús |  | 85 | B6 |
| L6 | 25/09 | Balones y petos, Deportes Vallehondo |  | 264 | B7 |
| L7 | 27/09 | Cheque n.º 0213, Talleres del Puente (revisión del minibús) |  | 320 |  |
| L8 | 30/09 | Remesa de recibos de cuotas (6 recibos de 250 €) | 1500 |  |  |

## @bilan
Los dos lados llegan al mismo saldo: el banco y la contabilidad del club cuentan la misma historia. Los asientos de arriba hay que registrarlos; el cheque del taller y la última remesa de cuotas se resolverán solos en octubre.

## Cheque n.º 0213 a Talleres del Puente
source: compta
montant: -320
reponse: attendre

La revisión del minibús se pagó con cheque y se contabilizó, pero el taller todavía no lo ha cobrado. El banco lo cargará en octubre: la contabilidad está bien, no se toca.

## Remesa de 6 recibos de cuotas
source: compta
montant: 1500
reponse: attendre

Remesa presentada al banco el 30/09: los recibos se cargan a las socias y se abonan al club a principios de octubre. No hay nada que corregir.

## Transferencia de Carnicería Hermanos Gil
source: banque
montant: 800
reponse: corriger

El patrocinador del barrio ha pagado su valla publicitaria junto al campo, pero nadie lo ha registrado. Es un ingreso de patrocinio: el club le da visibilidad a cambio, así que no es una donación. (El patrocinio lleva IVA: aquí lo dejamos de lado para simplificar.)

| compte | intitule | debit | credit |
|---|---|---|---|
| 572 | Bancos | 800 |  |
| 723 | Ingresos de patrocinadores y colaboraciones |  | 800 |

## Comisión de mantenimiento
source: banque
montant: -12
reponse: corriger

Se descubre al leer el extracto: hay que registrarla, aunque sean 12 €.

| compte | intitule | debit | credit |
|---|---|---|---|
| 626 | Servicios bancarios y similares | 12 |  |
| 572 | Bancos |  | 12 |

## Arbitrajes: 340 € en el banco, 430 € en la contabilidad
source: ecart
montant: 90
reponse: corriger

Al registrar se invirtieron las cifras 3 y 4. Truco de profesional: una diferencia divisible por 9 (90 = 9 × 10) suele delatar una inversión de cifras. El recibo de la federación confirma 340 €: la contabilidad registró 90 € de más.

| compte | intitule | debit | credit |
|---|---|---|---|
| 572 | Bancos | 90 |  |
| 629 | Otros servicios (arbitrajes) |  | 90 |
