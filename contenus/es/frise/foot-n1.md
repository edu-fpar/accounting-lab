---
jeu: frise
theme: foot
theme_titre: Fútbol masculino
titre: Final de temporada: ¿a qué ejercicio pertenece cada operación?
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: Patrocinio cobrado por adelantado, abonos vendidos en mayo, prima por el playoff pendiente de pago… En el CD Ribera, el ejercicio termina el 30 de junio.
description: Siete operaciones de un club ficticio alrededor del cierre del 30 de junio: gastos e ingresos anticipados, gasto o ingreso devengado sin registrar, o nada que hacer.
frise_debut: 03/N
frise_fin: 05/N+1
cloture: 30/06/N
---

En el **CD Ribera, S.A.D.** (club ficticio), como en casi todos los clubes, el ejercicio sigue la **temporada**: va del 1 de julio al 30 de junio. Aquí, el **ejercicio N** termina el **30 de junio de N**; todo lo que viene después pertenece al ejercicio siguiente.

Según el principio de devengo, un gasto o un ingreso pertenece al ejercicio en que se **consume o se gana**, no a aquel en que se mueve el dinero. Para cada operación, la barra muestra el periodo afectado; la moneda muestra cuándo llega el dinero o la factura.

## @choix
- Gasto anticipado
- Ingreso anticipado
- Gasto devengado no registrado
- Ingreso devengado no registrado
- Ninguna periodificación

## @bilan
Con un cierre a 30 de junio, el reflejo del «año natural» es una trampa: un contrato de un año firmado en primavera queda partido en dos, y los abonos vendidos en primavera casi siempre pertenecen a la temporada siguiente. La pregunta sigue siendo la misma: **¿cuándo se presta el servicio, o se consume el gasto?**

## Patrocinador de camiseta
debut: 01/03/N
fin: 28/02/N+1
paiement: 01/03/N
libelle_paiement: cobrado
montant: 120000
montant_n: 40000
reponse: Ingreso anticipado

Conservas La Ribereña, patrocinador de camiseta, paga 120.000 € más IVA el 1 de marzo de N por un contrato de un año (1 de marzo de N → 28 de febrero de N+1). Todo se registró como ingreso.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 705 | Prestaciones de servicios (patrocinio) | 80000 |  |
| 485 | Ingresos anticipados |  | 80000 |

Marzo, abril, mayo y junio: 4 meses de 12 antes del 30 de junio, es decir, 40.000 € ganados en N. Los 80.000 € de julio de N a febrero de N+1 se quitan de los ingresos de N: el club todavía debe la visibilidad prometida en su camiseta.

## Abonos de la temporada que viene
debut: 01/08/N
fin: 31/05/N+1
paiement: 15/05/N
libelle_paiement: cobrados
montant: 270000
montant_n: 0
reponse: Ingreso anticipado

En mayo de N, el club vende 1.800 abonos a 150 € para la temporada siguiente (partidos de agosto de N a mayo de N+1): 270.000 € sin IVA, cobrados y registrados como ingreso.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 705 | Prestaciones de servicios (abonos) | 270000 |  |
| 485 | Ingresos anticipados |  | 270000 |

Ningún partido de esos abonos se juega antes del 30 de junio: no se ha ganado nada en N. Todo pasa a ingreso anticipado. Si se suspendiera la temporada, habría que devolver el dinero: es una deuda de verdad.

## Prima de los jugadores por el playoff
debut: 01/03/N
fin: 25/05/N
paiement: 25/09/N
libelle_paiement: pagada
montant: 80000
montant_n: 80000
reponse: Gasto devengado no registrado

El 25 de mayo de N, el equipo se clasifica para el playoff de ascenso tras una racha de victorias desde marzo. La prima prometida a los jugadores, 80.000 €, se pagará con la nómina de septiembre de N. A 30 de junio no hay nada registrado.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 640 | Sueldos y salarios | 80000 |  |
| 465 | Remuneraciones pendientes de pago |  | 80000 |

La clasificación se consigue durante el ejercicio N: la prima es un gasto de N, aunque se pague en septiembre. (Simplificamos: también habría que registrar la Seguridad Social a cargo del club, 642 / 476.)

## Seguro del estadio
debut: 01/04/N
fin: 31/03/N+1
paiement: 01/04/N
libelle_paiement: pagado
montant: 12000
montant_n: 3000
reponse: Gasto anticipado

El 1 de abril de N, el club paga 12.000 € de prima de seguro por un año (1 de abril de N → 31 de marzo de N+1). Todo se registró como gasto.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 480 | Gastos anticipados | 9000 |  |
| 625 | Primas de seguros |  | 9000 |

Abril, mayo y junio: 3 meses de 12 corresponden a N, es decir, 3.000 €. Los 9.000 € que cubren de julio de N a marzo de N+1 se quitan de los gastos de N y pasan al activo.

## Stage de pretemporada en julio
debut: 05/07/N
fin: 15/07/N
paiement: 20/06/N
libelle_paiement: pagado
montant: 30000
montant_n: 0
reponse: Gasto anticipado

El 20 de junio de N, el club paga 30.000 € al hotel que acogerá el stage de pretemporada del 5 al 15 de julio de N. La factura se registró como gasto.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 480 | Gastos anticipados | 30000 |  |
| 629 | Otros servicios (viajes y alojamiento) |  | 30000 |

Pagado en junio, consumido en julio: el stage prepara la temporada siguiente. Todo el gasto pertenece a N+1: hay que sacarlo por completo de N.

## Último pago de los derechos de televisión
debut: 01/03/N
fin: 31/05/N
paiement: 15/09/N
libelle_paiement: cobrado
montant: 300000
montant_n: 300000
reponse: Ingreso devengado no registrado

LaLiga pagará el 15 de septiembre de N la última parte de los derechos audiovisuales de la temporada que acaba de terminar: 300.000 € sin IVA por las jornadas de marzo a mayo de N. El club todavía no ha registrado nada.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 4309 | Clientes, facturas pendientes de formalizar | 300000 |  |
| 705 | Prestaciones de servicios (derechos audiovisuales) |  | 300000 |

Los partidos se jugaron y se emitieron durante el ejercicio N: el ingreso está devengado, aunque se cobre en septiembre. El IVA se repercutirá con la factura.

## Alquiler del campo de entrenamiento en junio
debut: 01/06/N
fin: 30/06/N
paiement: 30/06/N
libelle_paiement: pagado
montant: 2500
montant_n: 2500
reponse: Ninguna periodificación

El alquiler del campo de entrenamiento municipal de junio de N (2.500 €) se facturó, se registró y se pagó el 30 de junio de N.

### Correction
Factura de junio, campo usado en junio, registrado en junio: todo está ya imputado al ejercicio correcto. No hay periodificación. Incluso a final de temporada, a veces no hay nada que hacer.
