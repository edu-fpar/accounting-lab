---
jeu: banque
theme: boulangerie
theme_titre: La panadería
titre: La app del banco
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
description: Conciliación bancaria de diciembre de la panadería Horno Santa Clara: nueve operaciones en el banco, ocho en la cuenta 572.
---

Finales de diciembre. A la izquierda, la app del banco de la panadería, como en tu móvil. A la derecha, la cuenta **572 Bancos** que se lleva en la contabilidad. Los dos saldos no coinciden: averigua por qué.

## @releve
banque: Mi Banco Pro
sous_titre: Horno Santa Clara · diciembre
couleur: #1d3fb8
solde_initial: 8000
date_debut: 01/12
date_fin: 31/12

| id | date | libelle | type | montant | avatar | couleur |
|---|---|---|---|---|---|---|
| B1 | 02/12 | TRANSF. RESTAURANTE MARTÍN SL | Transferencia recibida | 2400 | RM | #2f9e6a |
| B2 | 06/12 | RECIBO HARINERA DEL TAJO | Recibo domiciliado | -1520 | HT | #c27c0e |
| B3 | 10/12 | RECIBO INMUEBLES LAS LILAS SL | Recibo domiciliado | -900 | IL | #6a5acd |
| B4 | 16/12 | INGRESO CHEQUE GÓMEZ | Ingreso de cheque | 650 | GO | #2f9e6a |
| B5 | 22/12 | TRANSF. CAFETERÍA PÉREZ | Transferencia recibida | 1100 | CP | #2f9e6a |
| B6 | 27/12 | RECIBO SEGUROS ATALAYA | Recibo domiciliado | -150 | SA | #1f5fbf |
| B9 | 29/12 | PAGO TARJ. EST. SERVICIO SOL | Pago con tarjeta | -150 | ES | #d6453d |
| B7 | 31/12 | COMISIÓN MANTENIMIENTO | Comisión bancaria | -18 | € | #7a8599 |
| B8 | 31/12 | TRANSF. CATERING BERNAL | Transferencia recibida | 300 | CB | #2f9e6a |

## @grand-livre
compte: 572
intitule: Bancos

| id | date | libelle | debit | credit | banque |
|---|---|---|---|---|---|
| L1 | 02/12 | Cobro cliente Restaurante Martín | 2400 |  | B1 |
| L2 | 05/12 | Proveedor Harinera del Tajo, factura F-881 |  | 1250 | B2 |
| L3 | 10/12 | Alquiler de diciembre |  | 900 | B3 |
| L4 | 15/12 | Cheque cliente Gómez | 650 |  | B4 |
| L5 | 18/12 | Pagaré n.º 4512, Talleres Lemos |  | 380 |  |
| L6 | 22/12 | Cobro cliente Cafetería Pérez | 1100 |  | B5 |
| L7 | 28/12 | Seguro Atalaya, diciembre |  | 150 | B6 |
| L8 | 30/12 | Ingreso cheque cliente Roldán | 500 |  |  |

## @bilan
Los dos lados llegan al mismo saldo: el banco y la contabilidad cuentan la misma historia. Los asientos de arriba hay que registrarlos en la contabilidad; el resto se resolverá solo en enero.

## Pagaré n.º 4512 a Talleres Lemos
source: compta
montant: -380
reponse: attendre

Pagaré emitido y contabilizado, pero el taller todavía no lo ha presentado al cobro. El banco lo cargará en enero: la contabilidad está bien, no se toca.

## Ingreso del cheque del cliente Roldán
source: compta
montant: 500
reponse: attendre

Cheque ingresado el 30/12, que el banco abona a principios de enero. No hay nada que corregir en la contabilidad.

## Comisión de mantenimiento
source: banque
montant: -18
reponse: corriger

La comisión se descubre al leer el extracto: hay que registrarla.

| compte | intitule | debit | credit |
|---|---|---|---|
| 626 | Servicios bancarios y similares | 18 |  |
| 572 | Bancos |  | 18 |

## Transferencia recibida de Catering Bernal
source: banque
montant: 300
reponse: corriger

Un cliente ha pagado, pero nadie lo ha registrado.

| compte | intitule | debit | credit |
|---|---|---|---|
| 572 | Bancos | 300 |  |
| 430 | Clientes – Catering Bernal |  | 300 |

## Pago con tarjeta en la Estación de Servicio Sol
source: banque
montant: -150
reponse: corriger

Mismo importe que el seguro, pero no es la misma operación: gasolina para la furgoneta pagada con tarjeta, nunca registrada. El ticket lleva IVA al 21 %: 123,97 € de base y 26,03 € de cuota.

| compte | intitule | debit | credit |
|---|---|---|---|
| 628 | Suministros (carburante) | 123,97 |  |
| 472 | H.P. IVA soportado | 26,03 |  |
| 572 | Bancos |  | 150 |

## Harinera del Tajo: 1520 € en el banco, 1250 € en la contabilidad
source: ecart
montant: -270
reponse: corriger

Al registrar se invirtieron las cifras 5 y 2. Truco de profesional: una diferencia divisible por 9 (270 = 9 × 30) suele delatar una inversión de cifras. La factura de Harinera del Tajo confirma 1520 €.

| compte | intitule | debit | credit |
|---|---|---|---|
| 400 | Proveedores – Harinera del Tajo | 270 |  |
| 572 | Bancos |  | 270 |
