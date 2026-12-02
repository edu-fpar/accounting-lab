---
jeu: banque
theme: jeunes
theme_titre: Tu vida de estudiante
titre: La app del banco
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: La cuenta de negocio de Jade no cuadra: una transferencia de la plataforma que llega tarde, comisiones escondidas, el cheque de la abuela todavía sin abonar. Averigua por qué.
description: Conciliación bancaria de noviembre de la cuenta de negocio de una estudiante autónoma que revende zapatillas y vende beats: nueve operaciones en el banco, nueve en la cuenta 572.
---

Finales de noviembre. **Jade**, estudiante y autónoma, revende zapatillas por internet y vende beats; jugamos como si llevara una contabilidad completa. A la izquierda, la app de su cuenta de negocio, como en tu móvil. A la derecha, la cuenta **572 Bancos** de su contabilidad. Los dos saldos no coinciden: averigua por qué.

## @releve
banque: Neobanco Pro
sous_titre: Jade · noviembre
couleur: #0f9d8a
solde_initial: 1200
date_debut: 01/11
date_fin: 30/11

| id | date | libelle | type | montant | avatar | couleur |
|---|---|---|---|---|---|---|
| B1 | 03/11 | TRANSF. PLATAFORMA REVENTA | Transferencia recibida | 240 | PR | #09b1ba |
| B2 | 05/11 | TRANSF. MAYORISTA SALDOS | Transferencia emitida | -450 | MS | #c27c0e |
| B3 | 08/11 | RECIBO BEATCLOUD | Recibo domiciliado | -15 | BC | #7c3aed |
| B4 | 12/11 | TRANSF. PAYMOOV | Transferencia recibida | 58 | PM | #1f5fbf |
| B5 | 14/11 | TRANSF. INMEDIATA LUCAS B. | Transferencia recibida | 25 | LB | #2f9e6a |
| B6 | 18/11 | PAGO TARJ. PUBLICIDAD RED SOCIAL | Pago con tarjeta | -30 | RS | #db2777 |
| B7 | 20/11 | RECIBO OPERADOR MÓVIL | Recibo domiciliado | -20 | OM | #6a5acd |
| B8 | 28/11 | RECIBO TGSS CUOTA AUTÓNOMOS | Recibo domiciliado | -80 | SS | #d6453d |
| B9 | 30/11 | COMISIÓN CUENTA NEGOCIO | Comisión bancaria | -6 | € | #7a8599 |

## @grand-livre
compte: 572
intitule: Bancos

| id | date | libelle | debit | credit | banque |
|---|---|---|---|---|---|
| L1 | 03/11 | Pago de la plataforma (ventas de finales de octubre) | 240 |  | B1 |
| L2 | 05/11 | Mayorista, lote de zapatillas |  | 450 | B2 |
| L3 | 08/11 | Suscripción al programa de música, noviembre |  | 15 | B3 |
| L4 | 12/11 | Beat vendido a un rapero (app de pagos) | 60 |  | B4 |
| L5 | 14/11 | Clase particular de Lucas | 25 |  | B5 |
| L6 | 18/11 | Publicidad en redes |  | 30 | B6 |
| L7 | 20/11 | Tarifa del móvil, noviembre |  | 20 | B7 |
| L8 | 28/11 | Transferencia enviada por la plataforma (ventas del 10 al 24/11) | 310 |  |  |
| L9 | 29/11 | Ingreso del cheque de la abuela (préstamo para el stock) | 200 |  |  |

## @bilan
Los dos lados llegan al mismo saldo: el banco y la contabilidad cuentan la misma historia. Los asientos de arriba hay que registrarlos en la contabilidad; la transferencia de la plataforma y el cheque de la abuela llegarán solos a principios de diciembre.

## Transferencia de la plataforma (ventas del 10 al 24/11)
source: compta
montant: 310
reponse: attendre

La plataforma lanzó la transferencia el 28/11, pero siempre paga con unos días de retraso. Llegará a principios de diciembre: la contabilidad está bien, no se toca.

## Ingreso del cheque de la abuela
source: compta
montant: 200
reponse: attendre

Jade ingresó el cheque el 29/11; el banco lo abonará en unos días. No hay nada que corregir: solo hay que esperar (y darle las gracias a la abuela).

## Beat vendido: 60 € en la contabilidad, 58 € en el banco
source: ecart
montant: -2
reponse: corriger

El rapero pagó 60 €, pero la app de pagos se quedó 2 € de comisión. La venta sigue siendo de 60 €; los 2 € son un gasto que a Jade se le había olvidado.

| compte | intitule | debit | credit |
|---|---|---|---|
| 626 | Servicios bancarios y similares | 2 |  |
| 572 | Bancos |  | 2 |

## Recibo de la cuota de autónomos
source: banque
montant: -80
reponse: corriger

La cuota mensual a la Seguridad Social (tarifa plana de nueva autónoma), cargada a final de mes. Jade se olvidó de anotarla. Ojo: a diferencia de su IRPF, la cuota de autónomos sí es un gasto deducible de su actividad.

| compte | intitule | debit | credit |
|---|---|---|---|
| 642 | Seguridad Social a cargo de la empresa (cuota de autónomos) | 80 |  |
| 572 | Bancos |  | 80 |

## Comisión de la cuenta de negocio
source: banque
montant: -6
reponse: corriger

La cuenta de negocio no es gratis: la comisión se descubre al leer el extracto, y hay que registrarla.

| compte | intitule | debit | credit |
|---|---|---|---|
| 626 | Servicios bancarios y similares | 6 |  |
| 572 | Bancos |  | 6 |
