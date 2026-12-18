# Rediseño de la web (Revista espacial) — plan de implementación

> **Para quien lo ejecute:** usar superpowers:subagent-driven-development o superpowers:executing-plans, tarea a tarea. Los pasos usan casillas `- [ ]`.

**Objetivo:** reescribir el diseño de las 5 páginas (HTML, CSS, JS) con la dirección "revista + estrellas + dos acentos + píldora de navegación", conservando textos y datos reales.

**Arquitectura:** web estática sin build. Una hoja `css/estilo.css` reescrita con variables (tokens), una rejilla propia para escritorio (≥1024 px) y otra para móvil; `js/main.js` mínimo (menú píldora/móvil, aparición por scroll, línea de tiempo que se dibuja, parallax de estrellas). Cabecera y pie repetidos a mano en cada `index.html`, como hoy.

**Tecnologías:** HTML/CSS/JS vanilla, fuentes OFL autoalojadas en `fonts/`, SVG en línea. Sin dependencias.

**Spec:** `docs/superpowers/specs/2026-12-18-rediseno-web-design.md` (leerlo antes; lleva también `docs/cerebro.md` §2 con los datos reales y §6 con las reglas técnicas).

## Restricciones globales
- Rama `rediseno-revista`, creada desde `main`. Sin commit ni push salvo que Julen lo pida expresamente (las casillas "Commit" de abajo se hacen solo con su permiso y siempre tras `git add -A`).
- Datos reales sin exagerar: DAW = "Técnico Superior en DAW · titulación 2028"; sin experiencia laboral como desarrollador; no mencionar construcción; teléfono jamás en el repo/web.
- Acentos: ámbar `#f0a64a` (tiempo libre), cian `#3fd4e0` (desarrollo), blanco hueso `#f1ede4` sobre `#04050a`. Menú: píldora (rectángulo con semicircunferencias), se rellena con el acento de la página bajo el ratón; Inicio/Sobre mí/Contacto se rellenan en blanco hueso.
- Escritorio ≥1024 px a ancho completo (contenido hasta ~1280 px, nunca una columna estrecha centrada); móvil con composición propia. Foto grande; huecos de imagen tipo plantilla (proporción, etiqueta, nombre de fichero esperado).
- Sin Inter/Poppins/Space Grotesk/Bricolage/Instrument Serif; sin CDN; `prefers-reduced-motion` respetado; la página se ve completa sin JS; foco visible, `alt`, contraste.
- No editar a mano los `?v=` (los reescribe el hook). Comentarios HTML sin `src="…"`/`href="…"` a rutas inexistentes. Enlaces internos terminan en `index.html`.

## Review Focus
- Nombre/cargo muy largo o palabra sin cortes en título y menú → no desborda ni tapa nada a 320 px.
- Ancho extremo (2560 px) y ancho intermedio (1024–1100 px) → la rejilla no deja huecos raros ni columna estrecha.
- Texto sobre foto/marco con imagen que falta o carga tarde → el texto sigue legible, sin saltos de layout.
- Sin JS y con `prefers-reduced-motion` → todo visible, sin elementos ocultos por estar a medio animar.
- Navegación con teclado y táctil → la píldora muestra foco y el menú móvil se cierra con Esc; sin estados hover pegados.

---

### Task 1: Rama, fuentes y cimientos (tokens, estrellas, píldora, pie)

**Files:**
- Modify: `css/estilo.css` (reescribir entero), `js/main.js` (reescribir entero)
- Create: `fonts/<serif>-*.woff2`, `fonts/<sans>-*.woff2` + licencias OFL
- Modify: `index.html` solo cabecera/pie como banco de pruebas

**Interfaces:**
- Produces (CSS): variables `--fondo --texto --ac` (el acento se cambia con clase de `<body>`: `.pg-portada .pg-neutro` blanco, `.pg-tl` ámbar, `.pg-dv` cian); clases `.pildora` (nav), `.pildora a[aria-current="page"]`, `.contenedor` (ancho máx.), `.rejilla` (12 columnas a ≥1024 px), `.etiqueta` (versalitas con numeral romano), `.hueco` (marco con `--prop` de proporción y `data-fichero`), `.rev` (aparición).
- Produces (JS): `main.js` sin dependencias; inicia `.rev` con IntersectionObserver, abre/cierra `.menu-movil`, mueve el parallax de estrellas.

- [ ] **Paso 1:** `git switch -c rediseno-revista` desde `main`.
- [ ] **Paso 2:** elegir serif de titulares con carácter (OFL, no las prohibidas) y sans de texto; **pedir permiso a Julen indicando nombre, origen y tamaño antes de descargarlas**; guardar solo `woff2` latin 400/(500) en `fonts/` con su licencia.
- [ ] **Paso 3:** escribir `estilo.css`: tokens, fondo `#04050a` con estrellas en capas CSS que parpadean, rejilla, `.pildora`, `.etiqueta`, `.hueco`, pie.
- [ ] **Paso 4:** `.pildora`: `border-radius: 999px`, fondo semitransparente, cada `a` con relleno `var(--ac)` en `:hover`/`:focus-visible` y la página actual marcada con `aria-current`. Debe poder usarse con teclado.
- [ ] **Paso 5:** `main.js` con las 4 funciones de Interfaces; todo con comprobación de `prefers-reduced-motion` y sin romper si falta algún elemento.
- [ ] **Paso 6 (verificación):** servir con `python -m http.server 8123`, abrir `index.html` a 375, 768, 1280 y 1920 px; ejecutar en consola `[...document.querySelectorAll('*')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflowX==='visible')` → debe devolver `[]`; sin errores en consola; menú píldora responde a hover y Tab.
- [ ] **Paso 7:** actualizar `docs/cerebro.md` §4 (sistema visual nuevo) cuando Julen apruebe la portada (Task 2).

### Task 2: Portada

**Files:**
- Modify: `index.html`, `css/estilo.css` (sección portada y componente `.sumario`)

**Interfaces:**
- Consumes: Task 1 (`.pildora`, `.contenedor`, `.rejilla`, `.etiqueta`, `.hueco`, `.rev`).
- Produces: componente **`.sumario`** (lista `<ol>` de filas: año grande en serif, título, detalle; filete fino; línea vertical que se dibuja con `.dibuja`) y componente **`.dos-caras`** (dos tarjetas-puerta a Tiempo libre/Desarrollo, con su acento). Las demás páginas reutilizan ambos.

- [ ] **Paso 1:** hero a dos columnas en escritorio: izquierda etiqueta "I · Julen Iturregui — Bilbao", titular "Monte y *teclado.*" (cada palabra con su acento), subtítulo "Monitor y director de tiempo libre. Estudiante de DAW, titulación 2028."; derecha `CaraJulen2026.jpg` a media pantalla, con pie "FIG. 1 — JULEN, 2026" y un recorte/duotono sutil. En móvil: foto arriba, texto debajo, sin superposición.
- [ ] **Paso 2:** sección `.dos-caras` con dos puertas (ámbar/cian) y una frase cada una tomada de la portada actual.
- [ ] **Paso 3:** trayectoria como `.sumario` con los hitos reales de `docs/cerebro.md` §2 en el mismo orden que la portada actual.
- [ ] **Paso 4:** actualizar `<title>`, OG, Twitter y JSON-LD solo si cambia el texto del lema.
- [ ] **Paso 5 (verificación):** mismas comprobaciones del Task 1 más: título largo a 320 px sin desborde; con la foto bloqueada (renombrar temporalmente) el texto sigue legible y sin saltos; sin JS la portada se ve completa; capturas a 375/1280/1920 enseñadas a Julen. **Parar y esperar su aprobación** antes del Task 3.

### Task 3: Tiempo libre

**Files:** Modify: `tiempo-libre/index.html`, `css/estilo.css` (acento ámbar, variaciones).

**Interfaces:** Consumes: `.sumario`, `.hueco`, `.rejilla`, `.pg-tl`.

- [ ] **Paso 1:** reconstruir las secciones actuales (qué hago, trayectoria, experiencia detallada, huecos de fotos, titulaciones, CV ES/EU, CTA) con la rejilla de revista; experiencias en el orden de `docs/cerebro.md` §8.
- [ ] **Paso 2:** huecos con `data-fichero="images/fotos/<nombre>.jpg"` y etiqueta de qué foto va; mismos nombres que los actuales.
- [ ] **Paso 3 (verificación):** comprobaciones del Task 1; ningún texto detrás de un marco a 375/768/1024/1280/1920; los enlaces a PDF de `docs/` funcionan.

### Task 4: Desarrollo

**Files:** Modify: `desarrollo/index.html`, `css/estilo.css`.

**Interfaces:** Consumes: `.sumario`, `.hueco`, `.pg-dv`. Produces: `.codigo` (bloque de código con aspecto propio, sin esquinas redondeadas ni tarjeta genérica).

- [ ] **Paso 1:** reconstruir bloque de código, camino 2026→2028 como `.sumario`, tecnologías, proyectos, formación; botón de CV "próximamente" desactivado; mono (IBM Plex Mono ya autoalojada) solo aquí.
- [ ] **Paso 2 (verificación):** comprobaciones del Task 1; sin afirmar experiencia laboral ni título.

### Task 5: Sobre mí y Contacto

**Files:** Modify: `sobre-mi/index.html`, `contacto/index.html`, `css/estilo.css`.

**Interfaces:** Consumes: Task 1 y `.hueco`.

- [ ] **Paso 1:** reconstruir con el nuevo diseño: texto basado en su bio, hueco de foto, "cómo trabajo", datos; contacto con correo, Bilbao, LinkedIn, GitHub, CV. Sin teléfono.
- [ ] **Paso 2 (verificación):** `grep -r "[0-9]\{3\} \?[0-9]\{2\} \?[0-9]\{2\} \?[0-9]\{2\}" --include=*.html .` no encuentra un teléfono; resto de comprobaciones del Task 1.

### Task 6: Revisión final y cierre

**Files:** Modify: `docs/cerebro.md` (§4, §7, §9, §10), `README.md` si cita el diseño; `sitemap.xml` solo si cambian rutas (no deberían).

- [ ] **Paso 1:** pasar `web-design-guidelines` y `break-ui` (nombres largos, palabras sin cortes, vacíos, anchos extremos) a las 5 páginas; corregir lo que salga.
- [ ] **Paso 2:** `powershell -ExecutionPolicy Bypass -File scripts/versionar-assets.ps1` en seco (o `git add -A` y comprobar que el hook reescribe `?v=` sin errores).
- [ ] **Paso 3:** actualizar cerebro (§4 sistema visual nuevo, §7 decisión del rediseño, §9 pendiente, §10 registro; la píldora sustituye a "sin esquinas redondeadas" para el menú).
- [ ] **Paso 4:** enseñar a Julen el resultado y esperar su OK; commit y push solo si lo pide, con `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
