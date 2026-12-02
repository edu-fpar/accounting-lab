---
jeu: webtoon
theme: jeunes
theme_titre: Tu vida de estudiante
titre: Webtoon: ¿dónde está el dinero de Jade?
titre_affiche: ¿DÓNDE ESTÁ / MI DINERO?
niveau: 1
langue: es
devise: EUR
referentiel: PGC (España)
carte: Jade revende zapatillas y vende sus beats. 3000 € de beneficio en el año… y 300 € en su cuenta. Investiga, viñeta a viñeta.
description: Episodio vida de estudiante: beneficio y tesorería de una estudiante autónoma, con un portátil pagado al contado, stock todavía sin vender, un préstamo devuelto a sus padres y la amortización.
entreprise: Jade · zapatillas y beats
lieu: chambre
client: Jade
client_coiffure: long
client_peau: #8d5a3b
client_cheveux: #1a1110
client_tenue: #f06595
client_accessoires: hoodie
conseiller: Inès
benefice: 3000
tresorerie_debut: 900
tresorerie_fin: 300
---

Jade, estudiante, está dada de alta como autónoma: revende zapatillas y vende los beats que produce. Por primera vez, sus cuentas se han hecho como las de una empresa de verdad… y ya no entiende nada. Tú, el becario o la becaria de la gestoría, investigas.

## @debut
c1_bulle: ¿¡3000 € de beneficio… y 300 € en mi cuenta!? ¡Llevo desde septiembre comiendo pasta!
c1_legende: Diciembre, 23:00. Los exámenes son dentro de una semana.
c2_legende: Acaban de llegar las cuentas del año desde la gestoría.
c2_resultat: Resultado del año
c2_banque: Mi cuenta de negocio
c3_conseiller: {nom}, Jade, la sobrina de un cliente, está muy agobiada. Cree que nos hemos equivocado con sus cuentas.
c3_moi: ¿Un beneficio… sin dinero? ¿Eso es posible?
c4_conseiller: Perfectamente posible. El beneficio es lo que ha **ganado**. La cuenta del banco es lo que tiene **en el bolsillo**.
c4_legende: El 1 de enero, Jade tenía 900 € en su cuenta de negocio. El 31 de diciembre: 300 €.

## @fuites
titre: 🔎 Te toca
texte: Investiga el año de Jade: encuentra las **3 operaciones** que hicieron salir dinero **sin bajar el beneficio** (o casi).
moi: ¡Lo tengo: el portátil, las zapatillas sin vender y el dinero devuelto a sus padres!
conseiller: Haz la cuenta…
calcul_titre: La cuenta de {nom}
moi_choc: ¡No cuadra! La cuenta solo ha bajado 600 €. ¡Me faltan 600 €!

- [x] El portátil nuevo para sus beats, pagado al contado: 1800 €
  ¡Bien visto! Se pagó este año, pero va a servir 3 años: no se cuenta como gasto de golpe.
- [ ] La suscripción a su programa de música
  No: una suscripción es un gasto. Ya se ha restado para calcular el beneficio.
- [x] Los 9 pares de zapatillas comprados y todavía sin vender (1400 €)
  Exacto. Mientras no se venden, son existencias: dinero convertido en zapatillas en su armario, no un gasto del año.
- [ ] Un fallo de la app de reventa
  La app no tiene nada que ver: todas las transferencias han llegado a la cuenta.
- [x] Los 1000 € devueltos a sus padres, que le prestaron dinero para empezar
  ¡Sí! Devolver un préstamo no es un gasto: devuelve el dinero que le prestaron. Pero sí que sale de la cuenta.
- [ ] La publicidad de sus beats en redes
  No: la publicidad es un gasto, ya está restada del beneficio.

| ligne 1 | ligne 2 | montant |
|---|---|---|
| Portátil | pagado | -1800 |
| Zapatillas | en stock | -1400 |
| Préstamo | padres | -1000 |

## @ecart
titre: 🤔 ¿De dónde salen esos 600 €?
ligne1: Amortización
ligne2: (sin dinero)
conseiller: El portátil costó 1800 €, pero va a durar 3 años. Cada año solo se cuenta una tercera parte como gasto: **600 €**. Es la amortización.
moi: ¡Un gasto… que no hace salir ni un céntimo este año!
calcul_titre: La cuenta de verdad
bilan: **900 € − 600 € = 300 €.** Todo explicado ✅

- [ ] A Jade le ha tocado la lotería y no ha dicho nada
  ¡Ja! Ojalá. Busca más bien en los gastos…
- [x] Una parte del portátil se cuenta como gasto cada año: 600 €
- [ ] Es un error de redondeo
  ¡600 € es mucho para un redondeo!

## @conseil
titre: 💬 ¿Un consejo para Jade?
legende: Al día siguiente, en la habitación de Jade.
client: O sea, que no he perdido nada… ¡Mi dinero se ha convertido en un portátil, zapatillas en mi armario y menos deudas!
moi: Exacto. Tu beneficio está ahí. Solo que no en tu cuenta.

- [x] Vender las zapatillas en stock antes de comprar más
  ¡Sí! 1400 € muertos de risa en mi armario… ¡Subo los anuncios esta noche! 📦
- [ ] Tener menos beneficio el año que viene
  ¿¡Perdona!? El beneficio no es el problema… ¡es lo que hago con el dinero!
- [ ] Abrir una segunda cuenta en el banco
  Pero… dos cuentas vacías siguen siendo cero. ¡El dinero no ha desaparecido, se ha transformado!

## @fin
titre: FIN DEL EPISODIO
psst: Psst: el mejor consejo era vender las zapatillas en stock antes de comprar más. Sube para cambiar de opinión… o vuelve a leer el episodio.

- 📈 El **beneficio** (cuenta de pérdidas y ganancias) es lo que Jade ha **ganado** en el año.
- 💳 La **tesorería** es el dinero que tiene **en el bolsillo** en un momento dado.
- Entre los dos: lo que se compra para que dure, el stock todavía sin vender y las deudas que se devuelven.
