---
jeu: erreur
theme: entreprise
theme_titre: Una pyme
titre: Primero, el error
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: Cuatro asientos que cuadran, que el programa acepta… y que están mal. Encuentra la línea errónea y explica por qué.
description: Cuatro asientos registrados por un becario, cuadrados pero erróneos: inmovilizado, descuento en factura, nómina, IVA de una operación exenta.
---

Cada asiento de abajo lo ha registrado un becario. **Cuadra** y el programa lo ha aceptado. Sin embargo, está mal. Te toca encontrar dónde, y por qué.

## @bilan
Lo que tienen en común los cuatro asientos: todos cuadraban. Que el debe sea igual al haber no demuestra que un asiento esté bien; lo que exige razonar es la elección de las cuentas y de los importes.

## Compra de un ordenador
El 12 de marzo, la empresa compra un ordenador portátil para el departamento de contabilidad: 1200 € sin IVA, IVA 21 %. Pago inmediato por transferencia.

| compte | intitulé | débit | crédit | fautive |
|---|---|---|---|---|
| 629 | Otros servicios | 1200 |  | x |
| 472 | H.P. IVA soportado | 252 |  |  |
| 572 | Bancos |  | 1452 |  |

- [ ] El asiento no cuadra: el total del debe no coincide con el haber.
- [x] Un ordenador de 1200 €, que se va a usar varios años, es un inmovilizado, no un gasto.
- [ ] El IVA debería ir al haber, porque se le paga al proveedor.
- [ ] Había que pasar por la cuenta de proveedores (400) antes de pagar.

### Indice
Pregúntate cuánto tiempo va a usar la empresa este ordenador, y qué cambia eso en el resultado del año.

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 217 | Equipos para procesos de información | 1200 |  |
| 472 | H.P. IVA soportado | 252 |  |
| 572 | Bancos |  | 1452 |

Un bien destinado a servir a la empresa de forma duradera se registra en el activo y luego se amortiza a lo largo de su vida útil. Como gasto, reduciría el resultado en 1200 € de golpe y desaparecería del balance. El PGC no fija un importe mínimo para activar: solo por importancia relativa se llevan a gastos los objetos pequeños, y no es el caso. El IVA, en cambio, estaba bien: en España el IVA soportado va a la 472 tanto si se compra un gasto como un inmovilizado. Y fíjate: el asiento erróneo cuadra perfectamente. Un programa lo habría aceptado sin rechistar.

## Venta con descuento
Venta de mercaderías a un cliente: precio de tarifa 5000 € sin IVA, descuento del 10 % en la misma factura, IVA 21 %. El cliente pagará a 30 días.

| compte | intitulé | débit | crédit | fautive |
|---|---|---|---|---|
| 430 | Clientes | 5445 |  |  |
| 708 | Devoluciones de ventas y operaciones similares | 500 |  | x |
| 700 | Ventas de mercaderías |  | 5000 | x |
| 477 | H.P. IVA repercutido |  | 945 |  |

- [ ] El IVA está mal calculado: debería aplicarse sobre 5000 €.
- [ ] El cliente debería ir al haber, porque nos debe dinero.
- [x] Un descuento que figura en la propia factura no se registra aparte: la venta se contabiliza directamente por el importe neto (4500 €).
- [ ] El descuento es un gasto financiero, que se registra en la 669.

### Indice
La cuenta 708 sirve para las rebajas concedidas después, fuera de la factura. Aquí, ¿cuándo se concedió el descuento?

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 430 | Clientes | 5445 |  |
| 700 | Ventas de mercaderías |  | 4500 |
| 477 | H.P. IVA repercutido |  | 945 |

Los descuentos comerciales incluidos en la factura no se contabilizan: las ventas se registran netas de descuentos. Las cuentas 706, 708 y 709 se reservan para lo que se concede después (pronto pago, rebajas, rappels). La cifra de negocios del asiento erróneo (5000 €) está inflada; el resultado, en cambio, es el mismo. Es el tipo de error que falsea los ratios sin cambiar la última línea de la cuenta de pérdidas y ganancias.

## Nómina del mes
La nómina de marzo de una empleada: salario bruto 2000 €, cotización de la trabajadora a la Seguridad Social 130 €, retención de IRPF 240 €, líquido a percibir 1630 €. (Aquí solo se trata la parte de la trabajadora.)

| compte | intitulé | débit | crédit | fautive |
|---|---|---|---|---|
| 640 | Sueldos y salarios | 1630 |  | x |
| 465 | Remuneraciones pendientes de pago |  | 1630 |  |

- [x] El gasto de personal es el salario bruto (2000 €). La cotización y la retención que se descuentan son deudas con la Seguridad Social y con Hacienda, no un ahorro para la empresa.
- [ ] Había que registrar el gasto en la 465 y la deuda en la 640.
- [ ] El líquido a percibir debería ir directamente al banco.
- [ ] El asiento está bien: la empresa solo le paga 1630 € a la empleada.

### Indice
Los 370 € que se descuentan, ¿desaparecen de verdad? ¿Quién los va a cobrar?

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 640 | Sueldos y salarios | 2000 |  |
| 476 | Organismos de la Seguridad Social, acreedores |  | 130 |
| 4751 | H.P. acreedora por retenciones practicadas |  | 240 |
| 465 | Remuneraciones pendientes de pago |  | 1630 |

La empresa descuenta 370 € del salario, pero tendrá que ingresarlos en la Seguridad Social (130 €) y en Hacienda (240 €): para ella, el coste es de 2000 €. Si solo se cuenta el líquido, se infravaloran los gastos y se olvidan dos deudas. Es un error frecuente cuando se razona en «dinero que sale del banco».

## Factura de formación
La empresa es un centro de formación privado autorizado. Factura un curso de formación profesional de 3000 € a un cliente. Este tipo de formación está exenta de IVA. El asiento se hizo con el código de IVA por defecto del programa (21 %).

| compte | intitulé | débit | crédit | fautive |
|---|---|---|---|---|
| 430 | Clientes | 3630 |  | x |
| 705 | Prestaciones de servicios |  | 3000 |  |
| 477 | H.P. IVA repercutido |  | 630 | x |

- [ ] La cuenta 705 está mal: una formación es una venta de mercaderías (700).
- [ ] El IVA debería ser soportado (472), no repercutido.
- [ ] El asiento está bien: el programa aplica automáticamente el tipo correcto.
- [x] La operación está exenta: no hay IVA que repercutir y el cliente solo debe 3000 €. El código de IVA por defecto no servía para esta operación.

### Indice
El programa ha aplicado la regla que le dieron. ¿Era la regla correcta para esta operación?

### Correction
| compte | intitulé | débit | crédit |
|---|---|---|---|
| 430 | Clientes | 3000 |  |
| 705 | Prestaciones de servicios |  | 3000 |

Es un error de configuración, no de cálculo: el programa ha hecho exactamente lo que se le pedía. Consecuencias: una factura errónea enviada al cliente (630 € de más) y un IVA declarado a Hacienda sin motivo. Saber hacer clic no basta: hay que saber qué código elegir, y por qué.
