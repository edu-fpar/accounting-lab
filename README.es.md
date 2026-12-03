# Accounting Lab — ejercicios y juegos de contabilidad

🇫🇷 [Français](README.md) · 🇬🇧 [English](README.en.md) · **Español**

Ejercicios cortos y juegos para practicar lo que el programa de contabilidad no hace por ti: detectar un error, elegir y defender un método, imputar una operación al ejercicio correcto, leer un balance.

**▶ En línea: [edu-fpar.github.io/accounting-lab/es/](https://edu-fpar.github.io/accounting-lab/es/)** (ordenador y móvil) · *prototipo*

<p align="center"><img src="captures/galerie-es.jpg" alt="Webtoon, Mensajes del cliente en directo (Max tras una respuesta incorrecta), La rueda de las cuentas, Trío contable, La app del banco, ¿Foto o película?" width="760"></p>

## 13 juegos, organizados por tema

| Sección | Juegos |
|---|---|
| Para divertirse | Mensajes del cliente en directo (con Max, el comentarista) · Trío contable · Webtoon · ¿Foto o película? · La rueda de las cuentas (nivel 1 en español) |
| Estilo app móvil | ¿Gasto o inmovilizado? (swipe) · La app del banco (conciliación) |
| Lienzos 2D y 3D | La balanza del balance · La fontanería de la tesorería · Las torres del balance |
| Ejercicios | Primero, el error · Claves de reparto · Cierre del ejercicio táctil (ajustes, control deslizante y botones) |

La página de inicio empieza por los **temas** (la panadería, una pyme, la vida de estudiante, una marca de moda online, fútbol masculino, fútbol femenino, adaptados a la contabilidad española; el tema de la Federación Francesa de Fútbol solo existe en francés); cada tema tiene su página con sus juegos y niveles, primero los juegos para divertirse y al final los ejercicios clásicos. Dos variantes más antiguas siguen disponibles con un enlace directo, sin aparecer en las páginas de inicio: el cierre del ejercicio con listas desplegables (`#frise`) y la mensajería sin comentarista (`#messages`).

## Tres idiomas, tres contabilidades

Francés (PCG), inglés (Reino Unido, FRS 102, £) y español (PGC 2007): los contenidos están **adaptados** a cada país, no solo traducidos. Idioma: selector arriba a la derecha o `?lang=es`.

## Contenidos en markdown: temas y niveles

Cada juego lee sus preguntas en un archivo markdown (un juego × un tema × un nivel × un idioma): `contenus/<idioma>/<juego>/<tema>-n<nivel>.md`. Formato (en francés): [docs/format-contenus/](docs/format-contenus/README.md).

- **Importar** (sección «Para docentes» de la página de inicio, o botón de la barra de un juego; el juego se reconoce por la línea `jeu:` de la cabecera): pegar, elegir un archivo o una dirección web; también en el móvil.
- **Enlace directo** a un juego, tema, nivel y paso: `?lang=es#swipe/boulangerie/1?etape=4`.
- **Escribir con una IA**: la skill [`skill/accounting-lab-contenus`](skill/accounting-lab-contenus/SKILL.md) guía la redacción y comprueba el archivo con el código de los juegos. Ver también [`llms.txt`](llms.txt).

## Exportación SCORM

**Compartir → paquete SCORM**: un nivel, un juego con todos sus niveles o un tema entero en un `.zip` SCORM 1.2 para Moodle u otro LMS (reanudación, nota con el mejor porcentaje, aprobado a partir del 50 %).

## Usar, modificar

Sin instalación ni dependencias: abrir `index.html`, o `node tools/serve.js` → http://localhost:8765/.

**Puntos por verificar**: las decisiones contables dudosas están listadas, cada una con una referencia, en [docs/points-a-verifier.md](docs/points-a-verifier.md). Responde citando la referencia (p. ej. `AL-ES-01`) con el hashtag **#AccountingLab**.

## Autor

**François Parlant** — [edu-fpar.github.io](https://edu-fpar.github.io) (todas mis apps educativas)

[LinkedIn](https://www.linkedin.com/in/francois-parlant/) · [Facebook](https://www.facebook.com/Edu.fpar/) · [Instagram](https://www.instagram.com/edu.fpar/) · [YouTube](https://www.youtube.com/c/enparlantdebureautiqueformezvous) · [ORCID 0009-0002-8059-6408](https://orcid.org/0009-0002-8059-6408) · [OSF](https://osf.io/user/czqkv) · [Zenodo (mis publicaciones)](https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A%220009-0002-8059-6408%22)

¿Un comentario, un error contable, una idea de juego? Escríbeme en LinkedIn o en la página de Facebook Edu.fpar, con **#AccountingLab**.
