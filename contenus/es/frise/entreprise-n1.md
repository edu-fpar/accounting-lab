---
jeu: frise
theme: entreprise
theme_titre: Una pyme
titre: Cierre del ejercicio: ¿a qué año pertenece cada operación?
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: Seguro pagado por anticipado, factura que llega tarde, alquiler cobrado… Imputa cada operación al ejercicio correcto.
description: Cinco operaciones alrededor del cierre del 31 de diciembre: gastos e ingresos anticipados, gasto o ingreso pendiente de factura, o nada que hacer.
frise_debut: 07/N
frise_fin: 09/N+1
cloture: 31/12/N
---

El ejercicio N termina el 31 de diciembre. Según el principio de devengo, un gasto o un ingreso pertenece al año en que se **consume o se gana**, no a aquel en que se mueve el dinero. Para cada operación, la barra muestra el periodo afectado; la moneda muestra cuándo llega el dinero o la factura.

## @choix
- Gasto anticipado
- Ingreso anticipado
- Gasto pendiente de factura
- Ingreso pendiente de factura
- Ninguna periodificación

## @bilan
Quédate con la pregunta que hay que hacerse: «¿cuándo se consume el gasto, o se gana el ingreso?». La fecha del pago o de la factura no cuenta. Las cuatro periodificaciones no son más que las cuatro respuestas posibles cuando esas dos fechas no caen en el mismo año.

## Seguro del local
debut: 01/10/N
fin: 30/09/N+1
paiement: 01/10/N
libelle_paiement: pagado
montant: 1200
montant_n: 300
reponse: Gasto anticipado

El 1 de octubre de N, la empresa paga 1200 € de prima de seguro por un año (1 de octubre de N → 30 de septiembre de N+1). Todo se registró como gasto.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 480 | Gastos anticipados | 900 |  |
| 625 | Primas de seguros |  | 900 |

3 meses de 12 corresponden a N: 300 €. Los 900 € que cubren el año N+1 se quitan de los gastos de N y pasan al activo, a la espera del año que viene.

## Luz de diciembre
debut: 01/12/N
fin: 31/12/N
paiement: 15/01/N+1
libelle_paiement: factura recibida
montant: 400
montant_n: 400
reponse: Gasto pendiente de factura

La factura de la luz de diciembre de N (400 € sin IVA) no llega hasta el 15 de enero de N+1. A 31 de diciembre no hay nada registrado.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 628 | Suministros | 400 |  |
| 4109 | Acreedores por prestaciones de servicios, facturas pendientes de recibir |  | 400 |

La luz se consumió en diciembre: es un gasto de N, aunque la factura llegue más tarde. Se registra al cierre, con una deuda con la compañía eléctrica. El IVA soportado se registrará cuando llegue la factura, que es lo que permite deducirlo.

## Alquiler cobrado por anticipado
debut: 01/12/N
fin: 28/02/N+1
paiement: 01/12/N
libelle_paiement: cobrado
montant: 3000
montant_n: 1000
reponse: Ingreso anticipado

La empresa alquila un local a otra sociedad. El 1 de diciembre de N cobra 3000 € de alquiler por diciembre, enero y febrero. Todo se registró como ingreso.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 752 | Ingresos por arrendamientos | 2000 |  |
| 485 | Ingresos anticipados |  | 2000 |

Solo el mes de diciembre (1000 €) se gana en N. Los 2000 € de enero y febrero se quitan de los ingresos de N y pasan a ser una deuda: la empresa todavía tiene que dejar el local a disposición.

## Mantenimiento para un cliente
debut: 01/10/N
fin: 31/03/N+1
paiement: 31/03/N+1
libelle_paiement: facturado
montant: 1200
montant_n: 600
reponse: Ingreso pendiente de factura

La empresa mantiene las máquinas de un cliente de octubre de N a marzo de N+1. El contrato es de 1200 € por los seis meses, que se facturarán y cobrarán al final, el 31 de marzo de N+1. A 31 de diciembre no hay nada registrado.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 4309 | Clientes, facturas pendientes de formalizar | 600 |  |
| 705 | Prestaciones de servicios |  | 600 |

De octubre a diciembre, la empresa ya ha trabajado 3 de los 6 meses: 600 € están ganados en N, aunque la factura no salga hasta marzo de N+1. El IVA se repercutirá con la factura.

## Suscripción al programa de facturación
debut: 01/12/N
fin: 31/12/N
paiement: 31/12/N
libelle_paiement: pagada
montant: 50
montant_n: 50
reponse: Ninguna periodificación

La cuota mensual de diciembre de N del programa de facturación (50 €) se facturó, se registró y se pagó el 31 de diciembre de N.

### Correction
Factura de diciembre, servicio consumido en diciembre, registrado en diciembre: todo está ya imputado al ejercicio correcto. No hay periodificación. Saber decir «no hay nada que hacer» también forma parte del oficio.
