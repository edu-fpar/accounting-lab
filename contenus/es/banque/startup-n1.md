---
jeu: banque
theme: startup
theme_titre: Una marca de moda online
theme_accroche: Tu marca de streetwear
titre: La app del banco
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: Pagos de la plataforma de cobro, publicidad, un taller en Portugal: el banco y la contabilidad de Ourlet no dicen lo mismo. Averigua por qué.
description: Conciliación bancaria de diciembre de Ourlet, S.L., marca de streetwear online: nueve operaciones en el banco, ocho en la cuenta 572.
---

Finales de diciembre en **Ourlet, S.L.** A la izquierda, la app del banco de la marca, como en tu móvil. A la derecha, la cuenta **572 Bancos** que Yanis lleva en la contabilidad. Los dos saldos no coinciden: averigua por qué.

## @releve
banque: Banca Pro Negocios
sous_titre: Ourlet, S.L. · diciembre
couleur: #111827
solde_initial: 9800
date_debut: 01/12
date_fin: 31/12

| id | date | libelle | type | montant | avatar | couleur |
|---|---|---|---|---|---|---|
| B1 | 01/12 | RECIBO TIENDACLOUD SUSCRIPCION | Recibo domiciliado | -58.80 | TC | #0f766e |
| B2 | 03/12 | TRANSF. PLATAFORMA DE PAGO | Transferencia recibida | 1444 | PP | #2f9e6a |
| B3 | 05/12 | TRANSF. ATELIER RIBEIRA LDA | Transferencia emitida | -8800 | AR | #c27c0e |
| B4 | 08/12 | RECIBO APP PUBLICIDAD | Recibo domiciliado | -750 | AP | #d6453d |
| B5 | 10/12 | TRANSF. PERIODICA L. Y Y. PRESTAMO SOCIOS | Transferencia periódica | -167 | LY | #6a5acd |
| B6 | 15/12 | TRANSF. PLATAFORMA DE PAGO | Transferencia recibida | 3216 | PP | #2f9e6a |
| B7 | 18/12 | RECIBO ENVIAYA EXPRESS | Recibo domiciliado | -312 | EY | #1f5fbf |
| B8 | 22/12 | TRANSF. LA NAVE CONCEPT STORE | Transferencia recibida | 720 | LN | #2f9e6a |
| B9 | 29/12 | TRANSF. PLATAFORMA DE PAGO | Transferencia recibida | 2105 | PP | #2f9e6a |

## @grand-livre
compte: 572
intitule: Bancos

| id | date | libelle | debit | credit | banque |
|---|---|---|---|---|---|
| L1 | 01/12 | Suscripción tienda online, diciembre |  | 58.80 | B1 |
| L2 | 03/12 | Pago plataforma, ventas del 27/11 al 01/12 | 1470 |  | B2 |
| L3 | 05/12 | Atelier Ribeira, 400 sudaderas pagadas por adelantado |  | 8800 | B3 |
| L4 | 15/12 | Pago plataforma, ventas del 09/12 al 13/12 (neto) | 3216 |  | B6 |
| L5 | 18/12 | EnvíaYa, etiquetas de noviembre |  | 312 | B7 |
| L6 | 29/12 | Pago plataforma, ventas del 22/12 al 26/12 (neto) | 2105 |  | B9 |
| L7 | 30/12 | Ingreso de cheques, puesto del mercadillo de Navidad | 350 |  |  |
| L8 | 31/12 | Devolución de un pedido, Sra. Kader |  | 60 |  |

## @bilan
Los dos lados llegan al mismo saldo: el banco y la contabilidad cuentan la misma historia. Los asientos de arriba hay que registrarlos en la contabilidad; el resto se resolverá solo a principios de enero. Lección del mes: la plataforma de cobro siempre paga **menos** que las ventas, y lo que llega al banco es el neto.

## Pago del 03/12: 1444 € en el banco, 1470 € en la contabilidad
source: ecart
montant: -26
reponse: corriger

Yanis registró el total de las ventas (1470 €), pero la plataforma se queda su comisión antes de pagar: solo llegan 1444 €. Los pagos siguientes se registraron netos; este, no. Los 26 € que faltan son un gasto.

| compte | intitule | debit | credit |
|---|---|---|---|
| 626 | Servicios bancarios y similares (comisiones) | 26 |  |
| 572 | Bancos |  | 26 |

## Recibo de la app de publicidad
source: banque
montant: -750
reponse: corriger

La campaña del último lanzamiento se carga directamente en la cuenta, sin que nadie la haya registrado. Es un gasto de publicidad. (La app factura sin IVA desde otro país de la Unión: se aplica la inversión del sujeto pasivo, que aquí dejamos de lado.)

| compte | intitule | debit | credit |
|---|---|---|---|
| 627 | Publicidad, propaganda y relaciones públicas | 750 |  |
| 572 | Bancos |  | 750 |

## Cuota del préstamo de los socios
source: banque
montant: -167
reponse: corriger

Al arrancar, Léa y Yanis prestaron 10.000 € de sus ahorros a Ourlet: la sociedad se los debe. Cada mes, una transferencia periódica les devuelve una parte; se olvidó en la contabilidad. Devolver una deuda no es un gasto: disminuye lo que Ourlet les debe.

| compte | intitule | debit | credit |
|---|---|---|---|
| 551 | Cuenta corriente con socios y administradores | 167 |  |
| 572 | Bancos |  | 167 |

## Transferencia de La Nave Concept Store
source: banque
montant: 720
reponse: corriger

La tienda que revende las sudaderas de Ourlet ha pagado su factura de noviembre (720 €, IVA incluido). La factura estaba registrada, pero el cobro no.

| compte | intitule | debit | credit |
|---|---|---|---|
| 572 | Bancos | 720 |  |
| 430 | Clientes – La Nave Concept Store |  | 720 |

## Ingreso de los cheques del mercadillo de Navidad
source: compta
montant: 350
reponse: attendre

Cheques ingresados el 30/12, que el banco abona a principios de enero. La contabilidad está bien: no hay nada que corregir.

## Devolución de un pedido a la Sra. Kader
source: compta
montant: -60
reponse: attendre

La transferencia se ordenó el 31/12 por una sudadera devuelta; el banco la cargará a principios de enero. La contabilidad está bien: hay que esperar.
