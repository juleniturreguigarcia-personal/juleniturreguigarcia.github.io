# Rediseño de la web de Julen — diseño

Fecha: 2026-12-18 · Estado: **pendiente de aprobación** · Rama de trabajo propuesta: `rediseno-revista` (desde `main`).

## Intención y porqué
La web actual ("Dos cielos") tiene buen texto, buena información y buena distribución de páginas, pero Julen la percibe como un diseño estándar "de Claude": tema espacial genérico, menú cutre, líneas de tiempo pobres, foto pequeña, textos que se solapan o quedan detrás de imágenes, y una maqueta estrecha en ordenador que no parece pensada para escritorio y móvil por separado. Se reescribe el diseño completo con las skills de diseño instaladas para que se vea original y cuidado. El público sigue siendo quien quiera contratarle (tiempo libre y programación).

## Objetivos
- Mismo contenido, mismas 5 páginas y mismos datos reales (ver `docs/cerebro.md` §2; no exagerar nada).
- Diseño de escritorio a ancho completo y diseño de móvil pensados por separado.
- Aspecto de revista editorial sobre fondo espacial con estrellas.
- Foto de Julen grande; huecos de imagen tipo plantilla para las fotos que aún no tiene.

## No objetivos
- No se cambian textos, orden de experiencias ni datos (solo lo que exija el nuevo diseño).
- No backend, analítica ni SEO nuevo. No `/en/` ni `/eu/` todavía. No se tocan los CV en PDF.
- No se añaden fotos reales que Julen aún no tiene; tampoco imágenes de IA con su cara.

## Anti-objetivos (sería un fallo aunque funcione)
- Que siga pareciendo la web actual o una plantilla de IA.
- Texto tapado, recortado o solapado por una imagen en cualquier ancho.
- Escritorio como un móvil estirado o una columna estrecha centrada.
- Teléfono visible o en el repo. Afirmar un título DAW que no tiene.

## Restricciones
- GitHub Pages estático, HTML/CSS/JS sin build; fuentes autoalojadas en `fonts/` (OFL); sin CDN.
- Reglas técnicas de `docs/cerebro.md` §6: hook pre-commit y `?v=` de assets (no editar a mano; `git add -A` antes de commit), comentarios HTML sin `src=`/`href=` a rutas inexistentes, accesibilidad mínima (foco visible, `alt`, contraste, `prefers-reduced-motion`; la página debe verse completa sin JS).
- Sin commit ni push sin que Julen lo pida.
- Mantener en escritorio el tipo de enlaces internos a `.../index.html` (funcionan con `file://`).

## Aproximaciones consideradas
1. **Reescribir desde cero con las skills (elegida).** Más trabajo, pero es la única que quita el aspecto actual; los solapes, la foto pequeña y el menú vienen de cómo está montado el HTML.
2. Retocar el CSS actual: más rápido pero deja a medias los problemas de estructura. Descartada por Julen.

## Decisiones tomadas por Julen
- Dirección: maqueta **A "Revista"** + estrellas de fondo + lema **"Monte y teclado."** (de la maqueta C).
- **Dos acentos:** ámbar `#f0a64a` (tiempo libre) y cian `#3fd4e0` (desarrollo), blanco hueso para el resto.
- **Menú superior:** rectángulo con semicircunferencias a cada lado (píldora); al pasar el ratón se rellena la página a la que se va a ir, con el color de su faceta. Foto grande a media pantalla en portada.
- Reescritura desde cero en rama nueva; las skills sirven de método (ver abajo).

## Mis decisiones (a confirmar o corregir)
- **Estructura de cada página:** cabecera de revista (etiqueta con numeración romana, titular grande en serif), secciones en rejilla de varias columnas a escritorio (≥1024 px, contenido hasta ~1280 px, sin banda estrecha centrada), una columna en móvil con su propia composición.
- **Líneas de tiempo:** "sumario" de revista: años grandes en serif, filas finas con filete, una línea vertical que se dibuja al hacer scroll. Sin rombos ni puntitos.
- **Tipografías:** serif de titulares con carácter propio (se elegirá y verá en la primera maqueta; no Instrument Serif, ni Inter/Poppins/Space Grotesk/Bricolage) + sans limpia para el texto + mono solo en Desarrollo.
- **Huecos de imagen:** marcos con proporción fija, etiqueta de qué foto va y nombre de fichero esperado (`images/fotos/`, `images/ilustraciones/`). Tu retrato real (`CaraJulen2026.jpg`) en portada y como muestra del tratamiento (recorte/duotono) en marcos de ejemplo.
- **Animación:** sobria y con propósito (entrada por scroll, línea de tiempo que se dibuja, estrellas que parpadean y parallax suave); todo respeta `prefers-reduced-motion`.
- **Imágenes con Canva:** solo para ilustraciones o retoques que no sean su cara.
- **Menú en móvil:** pantalla de menú a pantalla completa con la misma píldora como botón.

## Método (skills)
`frontend-design` y `design-taste-frontend` para la dirección visual y la maqueta; `animate`/`choreograph` para movimiento; `canvas-design` y Canva para ilustraciones; `web-design-guidelines` y `break-ui` para revisar al final (textos largos, anchos extremos, solapes); `fix-layout-shift` y `mobile-native` para el pulido.

## A decidir por el constructor
- Familia concreta de tipografías y tamaños; valores de rejilla y puntos de corte.
- Aspecto exacto de la píldora (tamaño, animación del relleno, estado "página actual").
- Contenido de los marcos de muestra y textos de las etiquetas de los huecos.
- Orden de construcción propuesto: portada → tiempo libre → desarrollo → sobre mí → contacto, con revisión de Julen tras la portada.

## Después de aprobar
Actualizar `docs/cerebro.md` (§4 sistema visual, §7 decisiones, §9 pendiente, §10 registro): la nueva píldora sustituye a la regla "sin esquinas redondeadas" para el menú.
