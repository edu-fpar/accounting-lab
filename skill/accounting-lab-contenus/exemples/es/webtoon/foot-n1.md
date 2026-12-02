---
jeu: webtoon
theme: foot
theme_titre: Fútbol masculino
titre: Webtoon: ¿dónde está el dinero del club?
titre_affiche: ¿DÓNDE ESTÁ / EL DINERO DEL CLUB?
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: El CD Ribera cierra la temporada con 1,2 millones de beneficio… y 300.000 € en el banco. El presidente entra en pánico. Investiga, viñeta a viñeta.
description: Episodio de fútbol: beneficio y tesorería de un club ficticio de Segunda División, con un traspaso pagado al contado, derechos de televisión sin cobrar, un préstamo devuelto y la amortización del derecho sobre un jugador.
entreprise: CD Ribera
lieu: stade
client: Ramón
client_coiffure: court
client_peau: #e0b48c
client_cheveux: #9a9a9a
client_tenue: #1d3557
client_accessoires: blazer
conseiller: Inès
benefice: 1200000
tresorerie_debut: 3400000
tresorerie_fin: 300000
---

El CD Ribera (club ficticio de Segunda División, temporada cerrada el 30 de junio) ha tenido un buen beneficio… y sus cuentas bancarias están casi secas. Tú, el becario o la becaria de la asesoría que lleva las cuentas del club, investigas.

## @debut
c1_bulle: ¿¡1,2 millones de beneficio… y 300.000 € en el banco!? ¿Nos han robado el balón o qué?
c1_legende: 30 de junio, medianoche. El estadio está vacío; el presidente sigue en el club.
c2_legende: Acaban de llegar las cuentas de la temporada desde la asesoría.
c2_resultat: Resultado de la temporada
c2_banque: Banco del club
c3_conseiller: {nom}, Ramón, el presidente, está de los nervios. Cree que nos hemos equivocado con las cuentas del club.
c3_moi: ¿Un beneficio… sin dinero? ¿Eso es posible?
c4_conseiller: Perfectamente posible. El beneficio es lo que el club ha **ganado** en la temporada. El banco es lo que tiene **en la caja**.
c4_legende: El 1 de julio, el club tenía 3,4 millones en el banco. El 30 de junio: 300.000 €.

## @fuites
titre: 🔎 Te toca
texte: Investiga la temporada del club: encuentra las **3 operaciones** que hicieron salir dinero (o impidieron que entrara) **sin bajar el beneficio** (o casi).
moi: ¡Lo tengo: el traspaso del delantero, los derechos de televisión sin cobrar y la devolución del préstamo!
conseiller: Haz la cuenta…
calcul_titre: La cuenta de {nom}
moi_choc: ¡No cuadra! El banco solo ha bajado 3,1 millones. ¡Me falta 1 millón!

- [x] El traspaso del delantero, pagado al contado: 3 millones
  ¡Bien visto! El club compró el derecho sobre su contrato de 3 años. Ese derecho es un inmovilizado intangible: no se cuenta como gasto de golpe.
- [ ] Los sueldos de los jugadores
  No: los sueldos son gastos. Ya se han restado para calcular el beneficio.
- [x] Los derechos de televisión del último trimestre, todavía sin cobrar (1,5 millones)
  Exacto. Se han ganado en la temporada, así que están en el beneficio. Pero el dinero de LaLiga todavía no ha llegado.
- [ ] Una sanción de LaLiga que habría vaciado la cuenta
  No ha habido ninguna sanción esta temporada: el extracto del banco coincide con todas las operaciones.
- [x] La devolución de 800.000 € del préstamo de la ciudad deportiva
  ¡Sí! Devolver una deuda no es un gasto: el club devuelve el dinero que le prestaron. Pero sí que sale del banco.
- [ ] Las primas por partido después de la racha de victorias
  No: las primas son gastos de personal, ya restados del beneficio.

| ligne 1 | ligne 2 | montant |
|---|---|---|
| Traspaso | pagado | -3000000 |
| Derechos TV | sin cobrar | -1500000 |
| Préstamo | devuelto | -800000 |

## @ecart
titre: 🤔 ¿De dónde sale ese millón?
ligne1: Amortización
ligne2: (sin dinero)
conseiller: El traspaso costó 3 millones por un contrato de 3 años. Cada temporada solo se cuenta un tercio como gasto: **1 millón**. Es la amortización del derecho sobre el jugador.
moi: ¡Un gasto… que no hace salir ni un céntimo esta temporada!
calcul_titre: La cuenta de verdad
bilan: **3,4 millones − 3,1 millones = 300.000 €.** Todo explicado ✅

- [ ] El presidente se ha comprado unas botas de oro
  ¡Ja! No, Ramón es un hombre serio. Busca más bien en los gastos…
- [x] Una parte del traspaso se cuenta como gasto cada temporada: 1 millón
- [ ] Es un error de redondeo
  ¡Un millón de euros es mucho para un redondeo!

## @conseil
titre: 💬 ¿Un consejo para el presidente?
legende: Al día siguiente, a pie de campo.
client: O sea, que el club no ha perdido nada… ¡El dinero se ha convertido en un delantero, derechos de televisión por cobrar y menos deudas!
moi: Exacto. El beneficio está ahí. Solo que todavía no en el banco.

- [x] Esperar a cobrar los derechos de televisión antes de pagar al contado otro fichaje
  No es mala idea… El mercado de fichajes puede esperar a final de mes. ¡Mejor un club paciente que un club en números rojos! 📆
- [ ] Tener menos beneficio la temporada que viene
  ¿¡Perdona!? El beneficio no es el problema… ¡es el momento en que el dinero entra y sale!
- [ ] Vender los focos del estadio
  ¿Y jugamos con linternas? ¡El dinero no ha desaparecido, se ha transformado!

## @fin
titre: FIN DEL EPISODIO
psst: Psst: el mejor consejo era esperar a cobrar los derechos de televisión antes de pagar otro fichaje. Sube para cambiar de opinión… o vuelve a leer el episodio.

- 📈 El **beneficio** (cuenta de pérdidas y ganancias) es lo que el club ha **ganado** en la temporada.
- 💳 La **tesorería** es el dinero que tiene **en el banco** en un momento dado.
- Entre los dos: los derechos sobre jugadores comprados para varias temporadas, el dinero que LaLiga todavía debe y las deudas que se devuelven.
