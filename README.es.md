# Accounting Lab — ejercicios y juegos de contabilidad

🇫🇷 [Français](README.md) · 🇬🇧 [English](README.en.md) · **Español**

Ejercicios cortos y juegos para practicar lo que el programa de contabilidad no hace por ti: detectar un error, elegir y defender un método, imputar una operación al ejercicio correcto, leer un balance.

**▶ En línea: [edu-fpar.github.io/accounting-lab/es/](https://edu-fpar.github.io/accounting-lab/es/)** (ordenador y móvil) · *prototipo*

| Ordenador | Móvil |
|---|---|
| ![El error primero: un asiento cuadrado pero incorrecto](captures/es/erreur/bureau-jour-question.jpg) | ![¿Gasto o inmovilizado? Una factura para deslizar](captures/es/swipe/mobile-jour-question.jpg) |

## Tres idiomas, tres contabilidades

Francés (PCG), inglés (Reino Unido, FRS 102, £) y español (PGC 2007): los contenidos están **adaptados** a cada país, no solo traducidos. Idioma: selector arriba a la derecha o `?lang=es`.

## Contenidos en markdown: temas y niveles

Cada juego lee sus preguntas en un archivo markdown (un juego × un tema × un nivel × un idioma): `contenus/<idioma>/<juego>/<tema>-n<nivel>.md`. Formato (en francés): [docs/format-contenus/](docs/format-contenus/README.md).

- **Importar** (botón de la barra): pegar, elegir un archivo o una dirección web; también en el móvil.
- **Enlace directo** a un juego, tema, nivel y paso: `?lang=es#swipe/boulangerie/1?etape=4`.
- **Escribir con una IA**: la skill [`skill/accounting-lab-contenus`](skill/accounting-lab-contenus/SKILL.md) guía la redacción y comprueba el archivo con el código de los juegos. Ver también [`llms.txt`](llms.txt).

## Exportación SCORM

**Compartir → paquete SCORM**: un nivel, un juego con todos sus niveles o un tema entero en un `.zip` SCORM 1.2 para Moodle u otro LMS (reanudación, nota con el mejor porcentaje, aprobado a partir del 50 %).

## Usar, modificar

Sin instalación ni dependencias: abrir `index.html`, o `node tools/serve.js` → http://localhost:8765/.

**Puntos por verificar**: las decisiones contables dudosas están listadas, cada una con una referencia, en [docs/points-a-verifier.md](docs/points-a-verifier.md). Responde citando la referencia (p. ej. `AL-ES-01`) con el hashtag **#AccountingLab**.

Autor: François Parlant — [edu-fpar.github.io](https://edu-fpar.github.io)
