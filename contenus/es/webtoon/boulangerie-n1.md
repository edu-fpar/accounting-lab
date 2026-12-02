---
jeu: webtoon
theme: boulangerie
theme_titre: La panadería
titre: Webtoon: ¿dónde está el dinero?
titre_affiche: ¿DÓNDE ESTÁ / EL DINERO?
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: Sonia ha ganado 18.000 € y solo le quedan 400 € en la cuenta. Investiga, viñeta a viñeta.
description: Episodio 1: beneficio y tesorería, con un horno pagado al contado, clientes que no han pagado, un préstamo devuelto y la amortización.
entreprise: Horno Santa Clara
lieu: boulangerie
client: Sonia
client_coiffure: foulard
client_peau: #f1c7a1
client_cheveux: #6b3e26
client_tenue: #f0a35e
client_accessoires: tablier
conseiller: Inès
benefice: 18000
tresorerie_debut: 2000
tresorerie_fin: 400
---

Sonia, panadera, ha tenido un buen beneficio… y su cuenta está casi vacía. Tú, el becario o la becaria de la gestoría, investigas.

## @debut
c1_bulle: ¿¡18.000 € de beneficio… y 400 € en mi cuenta!?
c1_legende: Diciembre, 22:00. La panadería está cerrada.
c2_legende: Acaban de llegar las cuentas del año desde la gestoría.
c2_resultat: Resultado del año
c2_banque: Mi Banco Pro
c3_conseiller: {nom}, Sonia está muy agobiada. Cree que nos hemos equivocado con sus cuentas.
c3_moi: ¿Un beneficio… sin dinero? ¿Eso es posible?
c4_conseiller: Perfectamente posible. El beneficio es lo que ha **ganado**. La cuenta del banco es lo que tiene **en el bolsillo**.
c4_legende: El 1 de enero, Sonia tenía 2000 € en su cuenta. El 31 de diciembre: 400 €.

## @fuites
titre: 🔎 Te toca
texte: Investiga el año de Sonia: encuentra las **3 operaciones** que hicieron salir dinero **sin bajar el beneficio** (o casi).
moi: ¡Lo tengo: el horno, los restaurantes que no han pagado y la devolución del préstamo!
conseiller: Haz la cuenta…
calcul_titre: La cuenta de {nom}
moi_choc: ¡No cuadra! La cuenta solo ha bajado 1600 €. ¡Me faltan 2400 €!

- [x] El horno nuevo, pagado al contado: 12.000 €
  ¡Bien visto! Se pagaron 12.000 € este año, pero va a servir 5 años: no se cuenta como gasto de golpe.
- [ ] El sueldo de sus dos dependientas
  No: los sueldos son gastos. Ya se han restado para calcular el beneficio.
- [x] Los restaurantes que todavía no le han pagado (4000 €)
  Exacto. Una venta cuenta en el beneficio en cuanto se factura. El dinero, en cambio, todavía no ha llegado.
- [ ] Un error del banco
  El banco no tiene nada que ver: el extracto coincide con todas las operaciones del año.
- [x] La devolución de 6000 € de su préstamo
  ¡Sí! Devolver una deuda no es un gasto: devuelve el dinero que le prestaron. Pero sí que sale de la cuenta.
- [ ] La harina comprada durante todo el año
  No: la harina es un gasto, ya está restada del beneficio.

| ligne 1 | ligne 2 | montant |
|---|---|---|
| Horno | pagado | -12000 |
| Restaurantes | sin cobrar | -4000 |
| Préstamo | devuelto | -6000 |

## @ecart
titre: 🤔 ¿De dónde salen esos 2400 €?
ligne1: Amortización
ligne2: (sin dinero)
conseiller: El horno costó 12.000 €, pero va a durar 5 años. Cada año solo se cuenta una quinta parte como gasto: **2400 €**. Es la amortización.
moi: ¡Un gasto… que no hace salir ni un céntimo este año!
calcul_titre: La cuenta de verdad
bilan: **2000 € − 1600 € = 400 €.** Todo explicado ✅

- [ ] Sonia ha escondido dinero debajo del colchón
  ¡Ja! No, Sonia es honrada. Busca más bien en los gastos…
- [x] Una parte del horno se cuenta como gasto cada año: 2400 €
- [ ] Es un error de redondeo
  ¡2400 € es mucho para un redondeo!

## @conseil
titre: 💬 ¿Un consejo para Sonia?
legende: A la mañana siguiente, en la panadería.
client: O sea, que no he perdido nada… ¡Mi dinero se ha convertido en un horno, facturas por cobrar y menos deudas!
moi: Exacto. Tu beneficio está ahí. Solo que no en tu cuenta.

- [x] Reclamar el cobro a los restaurantes que le deben 4000 €
  ¡Sí! Es dinero que ya es mío. ¡Los llamo mañana por la mañana! 📞
- [ ] Tener menos beneficio el año que viene
  ¿¡Perdona!? El beneficio no es el problema… ¡es lo que hago con el dinero!
- [ ] Cambiar de banco
  Pero… el banco no tiene nada que ver. ¡El dinero no ha desaparecido, se ha transformado!

## @fin
titre: FIN DEL EPISODIO 1
psst: Psst: el mejor consejo era reclamar el cobro a los restaurantes. Sube para cambiar de opinión… o vuelve a leer el episodio.

- 📈 El **beneficio** (cuenta de pérdidas y ganancias) es lo que Sonia ha **ganado** en el año.
- 💳 La **tesorería** es el dinero que tiene **en el bolsillo** en un momento dado.
- Entre los dos: lo que se compra para que dure, lo que se espera cobrar de los clientes y las deudas que se devuelven.
