---
jeu: messages
theme: foot
theme_titre: Fútbol masculino
titre: Los mensajes del club
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: Nuria, la directora financiera del CD Ribera, te manda sus documentos por mensajería: un agente, un autobús, una cena, una transferencia misteriosa… Elige la cuenta, o pide una aclaración.
carte_live: Nuria, del CD Ribera, te manda sus documentos, y Max lo narra en directo como una noche de derbi. Un agente, una cena, una transferencia de 2,5 millones… Elige la cuenta, o pide una aclaración.
description: Siete documentos de un club ficticio de Segunda División enviados por mensajería: elegir la cuenta, o pedir una aclaración cuando falte un dato.
---

Eres becario o becaria en una asesoría contable. Nuria, directora financiera del **Club Deportivo Ribera, S.A.D.** (club ficticio de Segunda División, temporada cerrada el 30 de junio), te manda los documentos del club por mensajería. Estamos en mayo y el final de temporada se acerca.

## @client
nom: Nuria
entreprise: CD Ribera, S.A.D.
initiales: CR
couleur: #1d4ed8

## @merci
- Gracias, apuntado ⚽
- ¡Genial, gracias!
- Perfecto 👍
- ¡Me salvas el final de temporada! 🙏

## @max
intro: ¡BUENAS NOCHES, AFICIÓN, Y BIENVENIDOS AL DIRECTO! 🔴 ¡Esta noche, el derbi de la contabilidad: nuestra persona en prácticas contra los documentos del CD Ribera! ¡Siete documentos, un vestuario que huele a Reflex y una directora financiera que no duerme desde el mercado de fichajes! ¡RUEDA EL BALÓN!
fin: ¡FINAL DEL PARTIDO! ¡Pita el colegiado! Resultado: ¡{ok} de {n}! {verdict} Documentos adivinados: {devine}. Preguntas innecesarias: {inutile}. La lección de hoy: ¡se LEE el documento antes de chutar, y no se chuta con los ojos cerrados! ¡Nos vemos en el próximo directo, y aúpa Ribera! 🎮⚽
fin_parfait: ¡SIETE DE SIETE! ¡PLENO AL QUINCE! ¡El Balón de Oro de la contabilidad es para nuestra persona en prácticas! ¡La afición salta al césped, el de seguridad se ha rendido y se ha puesto a bailar!
fin_bien: ¡Partidazo! Un par de ocasiones falladas, pero ¡QUÉ MANERA DE MANDAR en el centro del campo contable!
fin_moyen: ¡Empate de infarto! ¡Hemos visto goles, hemos visto cantadas, hemos visto camisetas de la tienda colándose en el material deportivo!
fin_dur: Derrota en casa… ¡Pero hasta los más grandes han tenido noches tontas! ¡Estiramientos, repetición de la jugada, y a remontar en el partido de vuelta!

## Factura del agente
message: ¡Hola! Factura del agente de Bakary, 180.000 € más IVA. ¿Dónde la meto? 📎
piece: KM Sports Management
- Honorarios · expediente B. Camara
- Base imponible: 180.000,00 €
- IVA 21 %: 37.800,00 €
precision: ¡Ay, perdona! Es por la renovación de su contrato hasta 2029. Bakary lleva cinco años con nosotros, no le hemos comprado nada a ningún club.

- [x] 623 Servicios de profesionales independientes
- [ ] 208 Derechos de adquisición de jugadores (inmovilizado intangible)
- [ ] 640 Sueldos y salarios

Un agente puede intervenir en un traspaso (el club **compra** un derecho a otro club) o en una renovación: sin preguntar, imposible saberlo. Aquí no se compra ningún derecho: es un servicio prestado al club, un gasto (623). Y tampoco es un sueldo: el agente no es empleado del club.

max_ok: ¡623! ¡PROFESIONALES INDEPENDIENTES! ¡Ha preguntado ANTES de chutar y ha visto que no se fichaba a nadie! ¡Renovación = servicio prestado! ¡Control orientado, rosca… y A LA ESCUADRA! 🎯
max_ko: ¡Fuera de juego! ¡No se ha comprado NINGÚN derecho a ningún club, Bakary lleva cinco años en casa! El agente ha prestado un servicio: ¡623! Y no, el agente no está en nómina del club: solo tiene un reloj muy, muy caro. ⌚
max_devine: ¡HA CHUTADO SIN MIRAR! ¿Traspaso? ¿Renovación? ¡No sabíamos NADA! ¡VAR! ¡VAR! El colegiado lo tiene clarísimo: ¡una factura de agente NO se contabiliza sin saber para qué es! 🟨
max_demande_ok: ¡LEVANTA LA CABEZA Y PREGUNTA! ¡Traspaso o renovación no se juega a cara o cruz! ¡Visión de juego de otro planeta! 🧐

## Autobús a Villamar
message: El autobús para el desplazamiento del sábado a Villamar 🚌
piece: Autocares del Norte
- Alquiler con conductor · 2 días
- Primer equipo · partido de liga, jornada 38
- Base imponible: 4.200,00 €
inutile: Eh… es el autobús del equipo para ir a jugar a Villamar, lo pone ahí 😅

- [x] 629 Otros servicios (viajes del equipo)
- [ ] 218 Elementos de transporte
- [ ] 627 Publicidad, propaganda y relaciones públicas

El club no se queda con el autobús: paga un servicio para que viajen sus jugadores, que son su personal. En el PGC, los gastos de viaje del personal van a 629 Otros servicios. La 218 sería para un autobús **comprado** por el club.

max_ok: ¡629! ¡GASTOS DE VIAJE! ¡El autobús vuelve a la cochera el lunes, el club no es su dueño! ¡Lectura perfecta del documento, esta persona ya lleva el brazalete! 🚌
max_ko: ¡UY, UY, UY! ¡No hemos COMPRADO el autobús, lo hemos alquilado dos días con conductor! ¡No se va a quedar diez años aparcado en el estadio! Viaje del equipo: ¡629! 🚌💨
max_demande_ko: ¡Pregunta para qué sirve un autobús que pone «primer equipo, partido de liga»! ¡Nuria mira a cámara, el chat canta «¡A VILLAMAR, A VILLAMAR!» sin parar! ¡Estaba escrito! 😂

## Cena del sábado
message: Restaurante el sábado por la noche después de la victoria, 1.200 € 🍾 ¿Dónde lo pongo?
piece: Asador del Puerto
- 12 cubiertos · sábado 23:10
- Base imponible: 1.200,00 €
- Pagado con la tarjeta del club
precision: Fue el presidente, que invitó a los directivos de nuestro patrocinador de camiseta para hablar de la temporada que viene 🤝

- [x] 627 Publicidad, propaganda y relaciones públicas
- [ ] 629 Otros servicios (viajes del equipo)
- [ ] No es un gasto: es un gasto personal

Una cena de 12 cubiertos puede ser una comida del equipo en un desplazamiento, una fiesta entre amigos o una comida de negocios: había que preguntar. Aquí, el club atiende a su principal patrocinador: relaciones públicas (627), un gasto real del club.

max_ok: ¡627! ¡RELACIONES PÚBLICAS! ¡El presidente invita al patrocinador, esto es negocio, no una cena de colegas! ¡Jugada de manual, y el patrocinador pide otra ración de chuletón! 🥩
max_ko: ¡Fallo! ¡El presidente invitaba al PATROCINADOR DE CAMISETA, el que pone el dinero! Es una atención comercial, un gasto real del club: ¡627! ¡El patrocinador deja el tenedor en la mesa, se ha ofendido! 🍴
max_devine: ¡DOCE CUBIERTOS, CERO INFORMACIÓN, Y ZAS, UNA CUENTA AL TUNTÚN! ¿El equipo? ¿Los amigos? ¿El patrocinador? ¡No sabíamos NADA! ¡Tarjeta amarilla para nuestra persona en prácticas! 🟨
max_demande_ok: ¡PREGUNTA QUIÉN ESTABA EN LA MESA! ¡Los doce cubiertos no decían nada, y ahora lo sabemos todo! ¡Sangre fría de capitán! 🧐

## Camisetas para la tienda
message: El pedido de camisetas de la primera equipación para la tienda del estadio 👕
piece: Textil Sport Ibérica
- Camisetas 1.ª equipación temporada próxima · 400 unidades
- Para reventa en la tienda oficial
- Base imponible: 14.000,00 €
inutile: Camisetas para revenderlas a la afición en la tienda, lo pone bien claro 😉

- [x] 600 Compras de mercaderías
- [ ] 602 Compras de otros aprovisionamientos
- [ ] 216 Mobiliario

Las camisetas de la tienda se revenden tal cual a la afición: son mercaderías (600). Las que llevan los jugadores en el campo, en cambio, serían material del club, no mercaderías.

max_ok: ¡600! ¡MERCADERÍAS! ¡Estas camisetas no las llevan los jugadores, las COMPRA la afición! ¡Ha visto el matiz desde el centro del campo! ¡El fondo sur corea su nombre! 👕
max_ko: ¡NOOO! ¡Estas camisetas acaban en la espalda de la afición, que las PAGA en la tienda! Se revenden tal cual: ¡600, mercaderías! ¡Y nadie se va a sentar encima de una camiseta, no es mobiliario! 🪑
max_demande_ko: ¡Pregunta para qué son 400 camisetas que ponen «para reventa en la tienda»! ¡¿Para hacer una manta gigante?! ¡Nuria suspira, el chat revienta! 😂

## Asientos rotos después del derbi
message: La factura de los asientos rotos en el fondo norte después del derbi 😤
piece: Stadium Services
- Sustitución de 35 asientos idénticos
- Fondo norte · sector C
- Base imponible: 2.450,00 €
inutile: Son los asientos que se rompieron en el derbi y que hemos cambiado, como pone ahí 🙄

- [x] 622 Reparaciones y conservación
- [ ] 211 Construcciones
- [ ] 602 Compras de otros aprovisionamientos

Cambiar asientos rotos por asientos idénticos deja la grada como estaba, sin mejorarla: reparaciones y conservación (622). Una reforma que amplíe o mejore la grada sí podría activarse.

max_ok: ¡622! ¡REPARACIONES! ¡Dejamos la grada como antes del derbi, no estamos construyendo un estadio nuevo! ¡Lectura táctica impecable! 🛠️
max_ko: ¡Cuenta equivocada! ¡Se cambian 35 asientos rotos por 35 asientos IDÉNTICOS: la grada no es mejor que antes, solo está arreglada! ¡622! ¡El sector C ya se puede volver a sentar! 🪑
max_demande_ko: ¡Pregunta por qué se han cambiado unos asientos que ponen «rotos después del derbi»! ¡El chat se ofrece a mandarle el resumen del derbi! ¡Estaba todo escrito! 😅

## El patrocinador ha pagado
message: ¡Buena noticia 🎉! ¡Transferencia de 50.000 € del patrocinador de camiseta!
piece: Extracto bancario
- TRANSF. CONSERVAS LA RIBEREÑA · 12/05
- + 50.000,00 €
precision: Es el anticipo de su contrato para la temporada que viene, que empieza el 1 de julio. Todavía no hemos llevado su logo en esa temporada.

- [x] 438 Anticipos de clientes
- [ ] 705 Prestaciones de servicios
- [ ] 740 Subvenciones, donaciones y legados a la explotación

Una transferencia de un patrocinador puede pagar la temporada en curso o adelantar la siguiente: había que preguntar. Aquí, la temporada pagada empieza el 1 de julio, después del cierre del 30 de junio: el club todavía no ha prestado el servicio (la visibilidad del patrocinador). Es un anticipo recibido (438), que se convertirá en ingreso la temporada que viene. Ojo: en España el IVA se devenga con el anticipo, así que una parte de esos 50.000 € es IVA repercutido (477).

max_ok: ¡438! ¡ANTICIPO! ¡La temporada que viene ni ha empezado, el logo del patrocinador no está en ninguna camiseta! ¡Sin servicio prestado no hay ingreso! ¡Lee el calendario como un entrenador lee el partido! 📆
max_ko: ¡Demasiado pronto! ¡El contrato cubre la temporada QUE VIENE, que empieza en julio! El club todavía no ha hecho nada por el patrocinador: anticipo recibido, ¡438! ¡No se celebra un gol antes de chutar! 🙅
max_devine: ¡50.000 € CAEN DEL CIELO… Y NUESTRA PERSONA EN PRÁCTICAS CHUTA A LO LOCO! ¿Esta temporada? ¿La que viene? ¿Una subvención? ¡No sabíamos NADA! ¡VAR! 🟨
max_demande_ok: ¡PREGUNTA DE QUÉ TEMPORADA ES! ¡Esa pregunta vale 50.000 €! ¡Inteligencia táctica de primer nivel! 🧐

## La transferencia de 2,5 millones
message: Una última cosa 🤯 nos han llegado 2.500.000 € del Real Club Marítimo. ¿Lo meto en ventas?
piece: Extracto bancario
- TRANSF. REAL CLUB MARITIMO · 28/05
- + 2.500.000,00 €
precision: ¡Ah, sí! Es el traspaso de Iker Sola, nuestro centrocampista. Firma con ellos este verano. Lo habíamos fichado hace dos años.

- [x] Venta de un inmovilizado: el derecho sobre el jugador sale del balance y la plusvalía va a 771 Beneficios procedentes del inmovilizado intangible
- [ ] 705 Prestaciones de servicios (importe neto de la cifra de negocios)
- [ ] 438 Anticipos de clientes

Una transferencia de 2,5 millones de otro club puede ser un traspaso, una cesión, un derecho de formación… había que preguntar. Aquí, el club **vende** el derecho sobre un jugador que había fichado y registrado en el activo: su actividad no es vender jugadores, sino jugar partidos y vender entradas. No es cifra de negocios: es la venta de un inmovilizado. El derecho sale del activo por lo que todavía vale en el balance, y solo la diferencia con el precio, el beneficio de la operación, va a la cuenta 771.

max_ok: ¡771! ¡BENEFICIO DEL INMOVILIZADO! ¡El club no vende jugadores como vende entradas, vende un DERECHO que tenía en el activo! ¡Y cierra el partido de CHILENA! ¡GOOOOOOL! ¡EL ESTADIO SE VIENE ABAJO! 🏆
max_ko: ¡No es cifra de negocios! ¡El oficio del club es jugar al fútbol, no vender jugadores! Vende un derecho que tenía en el activo: el derecho sale del balance y solo la plusvalía va a la 771. ¡Esta repetición la van a poner toda la semana! 😱
max_devine: ¡2,5 MILLONES… Y UNA CUENTA SACADA DEL BOMBO! ¿Un traspaso? ¿Una cesión? ¿Un derecho de formación? ¡No sabíamos NADA! ¡Cuando no se sabe, SE PREGUNTA! ¡Tarjeta amarilla! 🟨
max_demande_ok: ¡PREGUNTA DE DÓNDE SALEN LOS MILLONES! ¡Sherlock Holmes con botas de tacos! ¡La transferencia misteriosa ya no tiene misterio! 🕵️
