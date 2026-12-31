# interviewprep

Web para preparar entrevistas de banca de inversión y private equity en Europa. La web está en inglés, porque las entrevistas lo están.

Tiene cuatro partes:

- **Video interview**: respondes a cámara, como en una entrevista grabada, y Claude te dice qué funcionó, qué estaba mal y qué faltó. Hay 83 preguntas habladas: personales, técnicas, de mercados y de market sizing.
- **Practice**: 820 preguntas explicadas, por materia y nivel, por banco y siguiendo entrevistas reales en su orden. Las numéricas se responden escribiendo la cifra, sin opciones. Si la explicación no te basta, al lado tienes un chat con Claude sobre esa pregunta.
- **Numbers**: cálculo mental y problemas con números nuevos cada vez, contra el reloj.
- **Tower game**: un juego de tablero propio, de uno a cuatro jugadores. El número del dado decide el departamento de la pregunta. Se juega solo, por equipos en una pantalla o en línea, cada uno en su casa.

Es un proyecto de estudio independiente, sin relación con los bancos que nombra. Las placas y los edificios son dibujos propios, no sus logotipos.

## Verla en tu ordenador

No necesita instalación ni compilación. Sirve la carpeta con cualquier servidor estático y abre la dirección que te dé:

```
python3 -m http.server 8000
```

## La IA: feedback y chat

Claude hace dos cosas: corrige las respuestas de la entrevista y contesta tus dudas en un chat junto a cada explicación. El chat se abre solo cuando fallas, si cabe en la pantalla, y si no con el botón «Ask Claude». Está en la práctica, en el juego, en los números, en los resultados y en la entrevista.

La web no tiene servidor propio, así que hay tres caminos:

1. **Con tu clave de la API de Anthropic.** El feedback y el chat contestan dentro de la página. La clave se pega en la propia web, se guarda solo en tu navegador y solo se envía a `api.anthropic.com`. Calcula alrededor de un céntimo por respuesta en el chat y unos pocos por cada feedback.
2. **Sin clave.** Cada duda abre claude.ai en otra pestaña, con la pregunta, las opciones, tu respuesta y la explicación ya escritas. No se envía nada hasta que pulsas el botón allí. Para el feedback, «Copy the text for Claude» copia el texto que tienes que pegar.
3. **Sin IA.** La web mide tu tiempo, tu ritmo y tus muletillas, y te enseña la guía de corrección para que te puntúes.

El vídeo no sale de tu navegador. A Claude solo se le envía el texto de tu respuesta, unas medidas de tiempo y ritmo y, solo si lo marcas, tres fotogramas. El enlace a claude.ai de una entrevista lleva la pregunta, pero no lo que has contestado.

Las conversaciones del chat duran mientras la página está abierta y no se guardan.

## El juego en línea

La web no tiene servidor propio, así que los navegadores de los jugadores se hablan a través de tres servidores MQTT públicos y gratuitos: `test.mosquitto.org`, `mqtt.eclipseprojects.io` y `broker.emqx.io`. Se usan los tres a la vez, para que la partida siga aunque falle alguno.

- Cada mensaje va cifrado con una clave que sale del código de la sala. Los servidores solo ven ruido, y la sala se borra seis horas después de la última jugada.
- Quien tenga el enlace puede entrar, hasta cuatro personas.
- Son servidores de pruebas, sin garantía. Bastan para jugar con amigos. Si la web llega a tener mucho público, hará falta un servidor propio: se cambia en la lista `HUBS` de `red.js`.
- Dentro de Claude no se puede jugar en línea, porque allí las páginas no pueden abrir conexiones. La opción lleva a la web.

## Instalarla como app

La web se puede instalar en el móvil o en el ordenador y se abre a pantalla completa, también sin conexión.

- **iPhone y iPad:** en Safari, Compartir y «Añadir a pantalla de inicio».
- **Android y ordenador:** el botón «Install» de la portada, o el menú de Chrome o Edge.

Sin conexión funcionan la práctica, los números, el juego en una pantalla y la entrevista. Necesitan internet el juego en línea y todo lo que contesta Claude. En iPhone la app instalada guarda su propio progreso, aparte del de Safari, y no puede transcribir la voz.

**Al publicar cualquier cambio**, sube `VERSION` en `sw.js` y pon el mismo valor en los `?v=` de `index.html`. Si no, quien ya la tenga instalada seguirá viendo los archivos antiguos. Un archivo nuevo se añade también a la lista `FILES`.

## Archivos

- `index.html`, `estilos.css`: la página y su aspecto.
- `app.js`: práctica, tarjeta de pregunta y progreso.
- `juego.js`: el juego de la torre, sus reglas y las salas en línea.
- `red.js`: los mensajes cifrados entre jugadores.
- `portada.js`, `arte.js`: la portada y los dibujos.
- `sala.js`: la entrevista en vídeo.
- `ia.js`: lo que se le pide a Claude, para el feedback y para el chat.
- `chat.js`: el chat que acompaña a cada pregunta.
- `numeros.js`, `calculo.js`: respuestas escritas y generadores de cuentas.
- `preguntas.json`: las preguntas de práctica, una por línea.
- `orales.json`: las preguntas habladas, una por línea.
- `manifest.webmanifest`, `sw.js`, `instalar.js`, `icons/`: la app instalable y la copia para usarla sin conexión.
- `fonts/`: las tipografías, con su licencia.
- `vendor/anthropic.js`: el SDK oficial de Anthropic, que solo se carga si usas tu clave.

## Añadir una pregunta de práctica

Añade una línea en inglés a `preguntas.json` con estos campos:

- `id`: único. No lo cambies ni lo reutilices, porque el progreso va ligado a él. Retirados: `acc-4-05`, `mkt-4-01`, `rx-1-09`, `dea-4-07`, `bt-1-10`, `ind-4-03` y todos los que empiezan por `fit-`.
- `categoria`: acc, val, ev, ma, lbo, rx, sec, mkt, mac, geo, idx, ind, dea, bt o mm. Las preguntas personales van solo en `orales.json`, porque en tipo test no tienen una respuesta correcta.
- `nivel`: de 1 (Foundations) a 4 (Final round).
- `pregunta` y `opciones` (cuatro, distintas y de longitud parecida).
- `correcta`: posición desde 0. La web baraja el orden, así que la explicación no debe citar la posición.
- `explicacion`.
- `fuente`: `notas` si el tema viene de notas de entrevistas, y `propia` en los demás casos.
- `num` (opcional): si la respuesta es una cifra, se pide escrita. Lleva `v` (valor), `tol` (margen), y si hace falta `pre` y `u` (lo que va delante y detrás, como `€` y `m`).
- `banco` (opcional): lista de pares [siglas, ronda], como `[["JPM","Superday"]]`.
- `guion` (opcional): [entrevista, orden], para las entrevistas que se siguen pregunta a pregunta.
- `plazos` (opcional): dos frases, efecto a corto y a largo plazo.
- `dato` (opcional, para actualidad): `fecha` (AAAA-MM), `medio` y `url` (https).

## Añadir una pregunta hablada

Añade una línea a `orales.json`:

- `id` y `tipo`: fit, tec, mkt o siz (market sizing).
- `pregunta`, `pensar` y `hablar` (segundos para pensar y para responder).
- `puntos`: lo que una buena respuesta debe incluir. Es la guía con la que corrige la IA.
- `error`: el fallo más habitual.
- `modelo` (opcional): una respuesta de ejemplo o las cuentas de un market sizing.
- `banco` y `dato` (opcionales), como arriba.

## Criterios

- Texto propio. De los libros, guías y webs se toman los temas, nunca el texto.
- Foco en Europa: IFRS, euros y libras. De EE. UU., solo mercados y actualidad.
- Los bancos se nombran solo cuando un candidato cuenta que el tema salió allí. Nunca se nombra a personas.
- Las preguntas con `dato` se comprobaron el 25 de diciembre de 2026. Conviene revisarlas cada pocos meses.
