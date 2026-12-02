---
jeu: messages
theme: boulangerie
theme_titre: La panadería
titre: Los mensajes de la clienta
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
description: Sonia, panadera, envía siete documentos por mensajería: elegir la cuenta, o pedirle una aclaración cuando falte un dato.
---

Eres becario o becaria en una gestoría. Sonia, que lleva la panadería **Horno Santa Clara**, te manda sus facturas por mensajería, como hacen muchos clientes.

## @client
nom: Sonia
entreprise: Horno Santa Clara
initiales: SC
couleur: #c2410c

## @merci
- Genial, gracias 🙏
- ¡Súper, gracias!
- Vale, perfecto 👍
- ¡Muchas gracias! 😊

## @max
intro: ¡BIENVENIDOS AL DIRECTO! 🔴 Esta noche: una persona en prácticas frente a Sonia, ¡la panadera más imprevisible del juego! ¡Siete documentos y sin red! Bueno, sí, es un ejercicio. ¡ARRANCAMOS!
fin: ¡SE ACABÓ! Resultado final: ¡{ok} de {n}! {verdict} Documentos adivinados: {devine}. Preguntas innecesarias: {inutile}. La lección de hoy: ¡se ENTIENDE el documento antes de contabilizarlo! GG a todos, ¡nos vemos en el próximo directo! 🎮
fin_parfait: ¡PERFECT RUN! ¡SIETE DE SIETE! ¡NUNCA se había visto algo así en este canal! ¡Que alguien llame al Colegio de Economistas, tenemos un talento de otro planeta!
fin_bien: ¡Actuación enorme! Algún susto, un par de desmayos en realización, pero ¡QUÉ NIVEL!
fin_moyen: ¡Un partido de infarto! ¡Hemos pasado frío, hemos pasado calor, hemos visto refrescos colarse en materias primas!
fin_dur: Duro, duro… ¡Pero hasta los más grandes empezaron metiendo la harina en la 600! ¡Nos levantamos, nos tomamos un refresco (cuenta 600, esta vez) y volvemos a por ello!

## Harina del molino
message: ¡Hola! Te paso la factura del molino por la harina de la semana 📎
piece: Harinas del Valle
- Harina panificable · 20 sacos de 25 kg
- Base imponible: 320,00 €
- IVA 4 %: 12,80 €
inutile: Eh… está todo en la factura, ¿no? Es la harina para hacer el pan 😅

- [x] 601 Compras de materias primas
- [ ] 600 Compras de mercaderías
- [ ] 629 Otros servicios

La harina se transforma en pan: es una materia prima (601). La 600 se reserva para lo que se revende tal cual.

max_ok: ¡601! ¡MATERIAS PRIMAS! ¡Ha visto que la harina iba a acabar convertida en pan! Transformación detectada, la cabeza está caliente, ¡el público EN PIE! 🔥
max_ko: Ohhh no… la harina, amigos. LA HARINA. ¡Nadie compra un saco de 25 kilos en el mostrador! Se transforma en pan: ¡es la 601! La repetición va a doler. 😱
max_demande_ko: ¡Le pregunta a una PANADERA qué hace con la HARINA! El chat está por los suelos, ¡Sonia mira a cámara como en una serie americana! ¡Estaba escrito en la factura! 😂

## Refrescos para revender en el mostrador
message: Y estas son las latas de refresco que vendemos en caja 🥤
piece: Distribuciones Garrido
- Refrescos 33 cl × 96
- Base imponible: 96,00 €
inutile: Pues… refrescos que revendemos, como te dije 🙂

- [ ] 601 Compras de materias primas
- [x] 600 Compras de mercaderías
- [ ] 627 Publicidad, propaganda y relaciones públicas

Se revenden tal cual, sin transformarlos: son mercaderías (600). Misma panadería que la harina, pero no la misma cuenta.

max_ok: ¡600! ¡HA PILLADO EL MATIZ! Harina = se transforma, refresco = se revende tal cual. Misma panadería, cuentas distintas, ¡y aquí se MARCA LA DIFERENCIA! Clase magistral. 🧠
max_ko: ¡AY, AY, AY! ¡La lata sale de la caja y se va con el cliente sin pasar por el horno! Se revende tal cual: ¡600! ¡Nunca se ha visto a nadie amasar un refresco! 🥤
max_demande_ko: Pregunta qué son… unos refrescos. Sonia no sabe si reír o llorar. ¡Lee la factura, campeón, que no muerde! 🥤

## Compra en Electrohogar
message: He comprado una cosa en Electrohogar, 650 € sin IVA. ¿Dónde lo pongo?
piece: ELECTROHOGAR PRO
- Ref. KX-5520
- Cant. 1
- Base imponible: 650,00 €
precision: Ay, perdona 😄 Es una amasadora-batidora nueva para el obrador. Debería durar años.

- [x] 213 Maquinaria
- [ ] 629 Otros servicios
- [ ] 600 Compras de mercaderías

Sin saber qué es «KX-5520», es imposible elegir: un ordenador, una nevera para casa o una máquina para el obrador no irían al mismo sitio. Una vez entendido el documento: bien duradero, de importe significativo, que se usa para producir, así que es inmovilizado (213).

max_ok: ¡213! ¡MAQUINARIA! Una amasadora que va a trabajar durante años es un INMOVILIZADO, ¡señoras y señores! Ha preguntado antes de disparar, ha apuntado y ha marcado. Creo que voy a llorar. 🥲
max_ko: ¡Cuenta equivocada! ¡Una amasadora de 650 € que va a funcionar diez años en el obrador no es un consumible, es un MIEMBRO DEL EQUIPO! ¡Inmovilizado, 213! La amasadora se ha ofendido y no quiere salir del vestuario. 🌀
max_devine: ¡HA ADIVINADO! ¡Sin saber qué era «KX-5520»! ¡Podía ser un secador de pelo, un patinete, un robot aspirador! ¡VAR! ¡VAR! Los árbitros lo tienen claro: ¡NO se contabiliza un documento que no se entiende! 🟨
max_demande_ok: ¡HACE LA PREGUNTA! «KX-5520» no significa nada, ¡y aquí nadie juega a la ruleta! ¡Qué lucidez! ¡El banquillo de los contables se levanta a aplaudir! 🧐

## Cena del sábado
message: Cena el sábado con mi marido 🍷 85 €. Esto desgrava, ¿no? 😇
piece: Taberna del Puerto
- 2 cubiertos · sábado 21:40
- Total IVA incluido: 85,00 €
- Pagado con la tarjeta de la empresa
inutile: Hombre… era una cena romántica de sábado 😅 No tiene nada que ver con la panadería.

- [ ] 627 Publicidad, propaganda y relaciones públicas
- [ ] 629 Otros servicios
- [x] No es un gasto: es un gasto personal

Un gasto personal no es un gasto de la empresa, aunque se pague con la tarjeta de la empresa. Aquí, Sonia le debe ese dinero a la panadería (su cuenta corriente con socios, 551). Saber decir que no también forma parte del oficio.

max_ok: ¡NO! ¡HA DICHO QUE NO! ¡La cena a la luz de las velas del sábado NO va a acabar en los gastos de la panadería! Sonia está decepcionada, Hacienda respira tranquila ¡y el chat corea su nombre! 👑
max_ko: ¡¿Mete la cena romántica en GASTOS?! ¡En algún sitio, un inspector de Hacienda acaba de despertarse sudando sin saber por qué! Gasto personal = NO es un gasto, ¡aunque se pague con la tarjeta de la empresa! 🚨
max_demande_ko: ¡¿Pide DETALLES de la cena romántica?! Sonia se pone roja, ¡el chat grita «QUÉ VERGÜENZA» en mayúsculas! ¡Lo había dicho TODO! 🙈

## Factura de la luz
message: El recibo de la luz del mes ⚡
piece: Energías del Norte
- Electricidad · noviembre
- Tienda y horno
- Base imponible: 210,00 €
inutile: Es la luz de la tienda y del horno, lo pone ahí 🙂

- [x] 628 Suministros
- [ ] 622 Reparaciones y conservación
- [ ] 213 Maquinaria

La electricidad no se almacena: 628 Suministros. Sencillo, pero es uno de los gastos más frecuentes.

max_ok: ¡628! ¡La energía no se almacena, se CONSUME! ¡Desde 1880, nadie ha conseguido guardar la corriente en un armario! ¡Ejecución quirúrgica! ⚡
max_ko: ¡CORTOCIRCUITO! ⚡ La luz no se repara ni se compra para diez años: se consume, se gasta, ¡y se acabó! ¡628! El contador da vueltas, ¡y la cabeza también!
max_demande_ko: Pregunta qué es un recibo de la luz. Donde pone «Electricidad». En grande. ¡Esta noche la corriente no llega, señoras y señores! 🔌

## Folletos de Reyes
message: Factura de la imprenta por los folletos de Reyes 👑
piece: Imprenta Exprés
- 2000 folletos A5 · promo roscones
- Base imponible: 240,00 €
inutile: Folletos para la promo de los roscones, lo pone 😉

- [x] 627 Publicidad, propaganda y relaciones públicas
- [ ] 629 Otros servicios
- [ ] 600 Compras de mercaderías

Unos folletos que se reparten a los clientes sirven para dar a conocer la oferta: publicidad (627). No son ni material de oficina ni mercaderías que se revenden.

max_ok: ¡627, PUBLICIDAD! ¡Folletos para vender roscones son comunicación, no material de oficina! ¡Ha visto la trampa a tres kilómetros! ¡El marketing de Reyes está en buenas manos! 👑
max_ko: ¡¿Los folletos?! ¡Ni material de oficina, ni roscones para revender! ¡Nadie se ha comido nunca un folleto en Reyes! Sirven para atraer clientes: ¡627, PUBLICIDAD! 📣
max_demande_ko: ¡¿Pregunta para qué sirven unos folletos de Reyes?! ¡¿Para envolver el roscón, quizás?! ¡Lo pone bien claro: promo roscones! 👑😂

## Transferencia de la Sra. Navarro
message: Una última cosa 🤔 me ha llegado una transferencia de 1500 € de la Sra. Navarro. No sé muy bien qué es.
piece: Extracto bancario
- TRANSF. NAVARRO CLAUDIA
- + 1500,00 €
precision: ¡Ah, sí! Es la señal por la tarta nupcial de la boda de su hija, el próximo junio 🎂

- [x] 438 Anticipos de clientes
- [ ] 701 Ventas de productos terminados
- [ ] 430 Clientes

Una transferencia sin explicación puede ser una venta, un anticipo, un préstamo, una devolución… Había que preguntar. Aquí, la tarta todavía no se ha entregado: aún no es una venta, sino un anticipo que la panadería le debe a su clienta mientras no la entregue (438).

max_ok: ¡438! ¡ANTICIPO! ¡La tarta nupcial todavía no existe, está en la cabeza del pastelero! ¡Sin entregar = sin vender! ¡LO HA ENTENDIDO TODO! ¡FINAL DE PARTIDO POR TODO LO ALTO, APAGAMOS LAS LUCES! 🎂🏆
max_ko: ¡¿UNA VENTA?! ¡Pero si la tarta NO existe! ¡La boda es en JUNIO! ¡No se vende una tarta imaginaria! Anticipo recibido, ¡438! ¡El novio está en shock, y la suegra también! 😵
max_devine: UNA TRANSFERENCIA MISTERIOSA… ¡Y ZAS, UNA CUENTA AL TUNTÚN! ¿Un préstamo? ¿Una devolución? ¿Un regalo de cumpleaños? ¡¿Un rescate?! ¡No sabemos NADA! ¡Cuando no se sabe, SE PREGUNTA! 🟨
max_demande_ok: ¡PREGUNTA! ¡La transferencia misteriosa no va a seguir siendo un misterio mucho tiempo! ¡Sherlock Holmes acaba de encontrar a su nuevo fichaje! 🕵️
