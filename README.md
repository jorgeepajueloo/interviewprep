# interviewprep

Web para preparar entrevistas de banca de inversión y private equity en Europa. La web está en inglés, porque las entrevistas lo están.

Tiene cuatro partes:

- **Video interview**: respondes a cámara, como en una entrevista grabada, y Claude te dice qué funcionó, qué estaba mal y qué faltó. Hay 80 preguntas habladas: personales, técnicas, de mercados y de market sizing.
- **Practice**: 876 preguntas explicadas, por materia y nivel, por banco y siguiendo entrevistas reales en su orden. Las numéricas se responden escribiendo la cifra, sin opciones.
- **Numbers**: cálculo mental y problemas con números nuevos cada vez, contra el reloj.
- **Tower game**: un juego de tablero propio, de uno a cuatro jugadores.

Es un proyecto de estudio independiente, sin relación con los bancos que nombra. Las placas con sus siglas son dibujos propios, no sus logotipos.

## Verla en tu ordenador

No necesita instalación ni compilación. Sirve la carpeta con cualquier servidor estático y abre la dirección que te dé:

```
python3 -m http.server 8000
```

## El feedback de la IA

La web no tiene servidor propio, así que hay tres caminos:

1. **Tu clave de la API de Anthropic.** La pegas en la propia web, se guarda solo en tu navegador y solo se envía a `api.anthropic.com`. Cada respuesta corregida cuesta unos céntimos.
2. **Copiar y pegar.** El botón «Copy the text for Claude» copia la pregunta, tu respuesta y la guía de corrección, para pegarlo en una conversación con Claude.
3. **Sin IA.** La web mide tu tiempo, tu ritmo y tus muletillas, y te enseña la guía de corrección para que te puntúes.

El vídeo no sale de tu navegador. A Claude solo se le envía el texto de tu respuesta, unas medidas de tiempo y ritmo y, solo si lo marcas, tres fotogramas.

## Archivos

- `index.html`, `estilos.css`: la página y su aspecto.
- `app.js`: práctica, juego de la torre y progreso.
- `portada.js`, `arte.js`: la portada y los dibujos.
- `sala.js`, `ia.js`: la entrevista en vídeo y la petición de feedback.
- `numeros.js`, `calculo.js`: respuestas escritas y generadores de cuentas.
- `preguntas.json`: las preguntas de práctica, una por línea.
- `orales.json`: las preguntas habladas, una por línea.
- `vendor/anthropic.js`: el SDK oficial de Anthropic, que solo se carga si usas tu clave.

## Añadir una pregunta de práctica

Añade una línea en inglés a `preguntas.json` con estos campos:

- `id`: único. No lo cambies ni lo reutilices, porque el progreso va ligado a él. Retirados: `acc-4-05` y `mkt-4-01`.
- `categoria`: acc, val, ev, ma, lbo, rx, sec, mkt, mac, geo, idx, ind, dea, bt, mm o fit.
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
