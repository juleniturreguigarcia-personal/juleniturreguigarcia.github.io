# Cerebro del proyecto — web personal de Julen

> Léelo ENTERO antes de tocar nada: sustituye a releer la conversación. Al terminar cada tarea, actualiza §7 (decisiones), §9 (pendiente) y §10 (registro).
> Última actualización: 2026-12-18 · rama de trabajo: `rediseno-revista` (rediseño desde `main`; `web-multipagina` solo está en GitHub y queda como versión anterior "Dos cielos").

## 1. Qué es y para qué
Web personal tipo CV/presentación de **Julen Iturregui García** (Bilbao). Dominio: https://juleniturreguigarcia.dpdns.org (CNAME → GitHub Pages, repo `juleniturreguigarcia-personal/juleniturreguigarcia.github.io`).
- Público: cualquiera, pero pensada para que **quien quiera contratarle** le conozca (empresas de tiempo libre y de programación).
- Dos facetas con el mismo objetivo: **monitor/director de tiempo libre** (pesa algo más hoy, trabaja de ello) y **desarrollador web DAW**. Además debe mostrarle como trabajador y persona.
- **Fase actual:** solo diseño visual + todas las secciones. Nada de backend, analítica ni SEO avanzado.
- Quiere que NO parezca hecha con IA: nada de tarjetas rectangulares con esquinas redondas, ni tipografía "típica de Claude" (Inter/Bricolage/Space Grotesk/Poppins en la web), ni una sola página. Referencia vista (cristianduarte.com): le gusta la paleta coherente; no le gusta lo anterior.

## 2. Verdad sobre su situación (NO exagerar en ningún texto)
- **DAW:** estudia en **Zabalburu Ikastetxea (Bilbao)**; **acaba en 2028**. Aún NO es titulado → fórmula pública: "Técnico Superior en DAW · titulación 2028". Al titular, basta cambiar esa línea (ver §9). Quiso "asumir titulado" para dejar la web preparada, pero sin afirmar un título que no tiene.
- **Sin experiencia laboral como desarrollador todavía.** Prácticas (FCT) de 1 mes en una empresa local en **mayo 2027**; **Erasmus 2028** con 3 meses en una empresa del extranjero.
- **Tiempo libre (hechos reales):**
  - Voluntario Itaka Escolapios Bilbao **2020-2024**: grupo de 20-30 chavales con 5-6 monitores (1 h entre semana por grupo + 2 h conjuntas), salida al monte cada trimestre, 2 campamentos/año (3-4 días Navidad/Semana Santa; 15 días verano). En verano ~100 personas (se juntaban con otro grupo): **no era el responsable general pero acabó liderando su grupo de monitores**.
  - **Colonias de Itaka 2024**: 1 semana, **contratado**, niños de 9-13 años (NO "primera infancia").
  - **Campo de trabajo 2020**: 1 semana, voluntario, hijos de madres jóvenes en exclusión (entidad sin nombrar).
  - Pinpoil Ocio Bilbao (multiaventura) 2021 · APNABI (TEA) 2025 · Talur Vitoria (discapacidad >90 %) 2025 · HASZTEN Bilbao (multideporte, diversidad funcional) 2026-actualidad.
  - Títulos: Director de Tiempo Libre 2024, Monitor de Tiempo Libre 2023, Manipulador de Alimentos 2022, Socorrista acuático 2019, Primeros Auxilios 2019 (CVSS). Bachillerato Técnico Escolapios 2018-2020.
  - Idiomas: español nativo, euskera B2 HABE (bilingüe), inglés B2 EOI. Carné B.
- **No mencionar** su formación previa en construcción. **Teléfono NUNCA visible en la web ni en el repositorio** (ver §6). Correo, Bilbao, LinkedIn y GitHub sí.
- Enlaces: mail `juleniturreguigarcia@gmail.com` · LinkedIn `https://www.linkedin.com/in/julen-iturregui-garc%C3%ADa-4a8b10436/` · GitHub `https://github.com/juleniturreguigarcia-personal`.

## 3. Estructura de la web (multipágina, HTML/CSS/JS vanilla, sin build)
| Ruta | Página | Notas |
|---|---|---|
| `/` | Portada | Hero con foto y 2 órbitas animadas (ámbar/cian), 2 "puertas" a las facetas, trayectoria como constelación que se dibuja |
| `/tiempo-libre/` | Tiempo libre | Atmósfera ámbar (brasas), serif. Qué hago, trayectoria, experiencia detallada, huecos de fotos, titulaciones, CV ES/EU, CTA |
| `/desarrollo/` | Desarrollo | Atmósfera cian (rejilla), monoespaciada. Bloque de código, camino 2026→2028 con rombos, tecnologías, proyectos (ventanas), formación. CV desarrollo = "próximamente" (botón desactivado) |
| `/sobre-mi/` | Sobre mí | Neutra (blanco). Texto basado en su bio real, hueco de foto, "cómo trabajo", datos |
| `/contacto/` | Contacto | Neutra. Correo, ubicación, LinkedIn, GitHub, CV |

Cada página es un `index.html` en su carpeta (rutas relativas: raíz sin prefijo, subcarpetas `../`). Cabecera/pie repetidos a mano (son pocas páginas).

## 4. Sistema visual ("Revista espacial", rediseño 2026-12-18; sustituye a "Dos cielos")
- Julen dijo que "Dos cielos" se notaba un diseño estándar de IA. Se rehízo desde cero (diseño en `docs/superpowers/specs/2026-12-18-rediseno-web-design.md`, plan en `docs/superpowers/plans/`). Contenido y datos NO cambian.
- Dirección: **revista editorial** sobre cielo estrellado `#04050a`, lema **"Monte y teclado."** ("Monte" ámbar `#f0a64a`, "teclado." cian cursiva `#3fd4e0`), blanco hueso `#f1ede4`. Acentos por página (`.pg-tl` ámbar, `.pg-dv` cian, resto hueso).
- Tipografías autoalojadas: **Bodoni Moda** (titulares, OFL, `fonts/bodoni-moda-*`), **IBM Plex Sans** (texto), **IBM Plex Mono** (solo Desarrollo), **Unbounded** (solo menú). Las etiquetas de sección van sin numeración (se quitó la romana, 2026-12-18).
- **Menú: píldora** (rectángulo con semicircunferencias, `.pildora`); una pastilla (`.sel`, JS) se desliza hasta la página señalada y se rellena con su color. En <1024 px es una pantalla completa (botón Menú). Esto sustituye a la regla antigua "sin esquinas redondeadas" solo para menú y botones.
- Escritorio ≥1024 px (rejilla 12 columnas, contenedor hasta 1320 px) y móvil se componen por separado. Foto: `images/CaraJulen2026.png` (recorte sin fondo; la primera versión se hizo en local con Pillow y **Julen la ha reemplazado a mano** por una versión retocada, 2026-12-18 17:48; no sobrescribirla). El original `.jpg` se conserva para OG/JSON-LD. Los retoques automáticos que se probaron (rellenar reflejos de las gafas, quitar el pendiente) se descartaron. En portada el cuerpo se apoya en la línea de la sección, con un planeta degradado y un anillo orbital detrás; en subpáginas se funde por abajo.
- Componentes: `.sumario` (línea de tiempo como índice de revista, filetes que se dibujan), `.dos-caras`, `.tres`, `.datos`, `.titulos`, `.ventana`/`.codigo`/`.proy` (Desarrollo), `.hueco` (plantilla de foto, con proporción y nombre de fichero), `.boton`.
- Animaciones: aparición al scroll (`.rev`), filetes del sumario, parpadeo de estrellas y parallax; respetan `prefers-reduced-motion`. Sin JS la página se ve completa.
- Código: `css/estilo.css` (hoja única), `js/main.js`.
- Fotos: `/tiempo-libre/` ya usa `images/fotos/fotoMoni.jpg` (campamento, caras de los demás pixeladas solo en la zona de piel (no el pelo), con cuadrados pequeños, hecho con Pillow; Julen es el monitor de la izquierda del centro). El original sin tapar está en `cv/privado/fotoMoni-original-sin-pixelar.jpg` (ignorado por git): **nunca** publicar fotos con caras de menores sin tapar. La galería de `/tiempo-libre/` está completa (8 elementos, ver registro).

## 5. Archivos del repo
`index.html` + `tiempo-libre|desarrollo|sobre-mi|contacto/index.html` · `css/estilo.css` · `js/main.js` · `fonts/` · `images/` (foto `CaraJulen2026.jpg`, `og-julen.jpg`, favicon, iconos SVG antiguos sin usar, `fotos/`, `ilustraciones/`) · `docs/` (PDF de CV, `capturas/`, este cerebro) · `cv/` (fuente de los CV, ver §8) · `scripts/` (hook y versionado) · `sitemap.xml`, `robots.txt`, `CNAME`.

## 6. Reglas técnicas que NO se deben romper
- **GitHub Pages = estático.** Sin build. Librerías, solo vendorizadas (sin CDN). Fuentes autoalojadas.
- **Hook pre-commit** (`core.hooksPath = scripts/hooks`; en un clon nuevo hay que ejecutar `powershell -ExecutionPolicy Bypass -File scripts/instalar-hooks.ps1`): antes de commitear hay que hacer `git add -A`; el hook reescribe los `?v=<hash>` de **todos los `index.html`** (`scripts/versionar-assets.ps1`) para rutas `css/`, `js/`, `docs/`, `images/` (con `../` delante). **No editar a mano los `?v=`.** Si se añade otra carpeta de assets referenciada desde HTML, ampliar el patrón del script y las comprobaciones del hook. Los comentarios HTML no deben contener `src="…"`/`href="…"` de rutas que no existan (el script los lee y falla).
- Las referencias a `fonts/` están solo en el CSS (no se versionan).
- **Teléfono fuera del repo:** vive en `cv/privado/telefono.txt` (ignorado por git). Los HTML de `cv/` no lo contienen; `cv/generar.ps1` lo inyecta solo en los PDF "con teléfono" de `cv/privado/`. Los PDF de `docs/` no llevan teléfono. Los CV antiguos con teléfono (`docs/CV_daw_*.pdf`) se borraron el 2026-12-20; el 2026-12-20 se quitaron también del historial de Git.
- Si cambia título/descripción, actualizar también OG, Twitter y JSON-LD (portada). Accesibilidad mínima: foco visible, `alt`, contraste, `prefers-reduced-motion`.
- Commits en español, estilo del historial, con `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`. `.superpowers/` está en `.gitignore`.
- Para previsualizar: `python -m http.server 8123` desde la raíz y abrir http://127.0.0.1:8123/ o abrir `index.html` directamente (los enlaces internos apuntan a `.../index.html` a propósito: así funcionan también sin servidor, con `file://`; una carpeta sola como `tiempo-libre/` NO se abre sin servidor).

## 7. Decisiones tomadas (resumen cronológico)
- 2026-12-22 (rama `rediseno-v2`): se construye con **HTML, CSS y JavaScript sin librerías** (opción A): es lo que Julen va a estudiar. Pendiente: elegir funciones extra.
- 2026-12-22 (rama `rediseno-v2`): **Sobre mí y Contacto se juntan** en una página (quedan cuatro). En la portada, tercera estrella pequeña «Sobre mí y contacto» bajo la descripción; la foto lleva allí. Las cinco páginas ya están repasadas; toca elegir cómo construirlo y escribir el diseño.
- 2026-12-22 (rama `rediseno-v2`): Sobre mí corta y sin intimidades: foto, una frase, monte · deporte · vida saludable, y datos rápidos.
- 2026-12-22 (rama `rediseno-v2`): el portal de Recyclon va como ficha de texto, sin capturas (está en HTML sin estilos); se cambiará por proyectos futuros. IA: Claude Code para trabajar, Gemini para el día a día, ChatGPT a veces para imágenes.
- 2026-12-22 (rama `rediseno-v2`): Desarrollo sin trayectoria; tecnologías muy visuales en un recuadro con logos (como en `taste/`; duda abierta entre logos oficiales o propios); añadir el uso de IA (enfoque por decidir); proyecto real: reto en grupo de este cuatrimestre para **Recyclon S.L.S.** (mobiliario de oficina reciclado). Julen: sobre todo front-end (HTML), además parte del diseño de la base de datos, bastante Java y la parte de prevención, digitalización y sostenibilidad. Pendiente: permiso para nombrar y enseñar. Incluye: portal web de prevención, digitalización y sostenibilidad con sus planes, programa de consulta de datos y base de datos.
- 2026-12-22 (rama `rediseno-v2`): cualidades de Tiempo libre (propuestas por Claude y aceptadas): Sé llevar un equipo (con la calma ante imprevistos) · Me adapto a cada persona · Animo al grupo. Cada una con fotos y una frase.
- 2026-12-22 (rama `rediseno-v2`): Tiempo libre **sin trayectoria** (eso va en el CV). Manda la imagen: verle, leer cualidades fáciles acompañadas de fotos, y el CV a mano (al principio y/o al final).
- 2026-12-22 (rama `rediseno-v2`): navegación por **ruta de estrellas**: el vuelo lleva a la subpágina, se lee con scroll y una constelación lateral marca las secciones (la actual iluminada, clic para saltar). Se mantienen el menú y la vuelta al cielo.
- 2026-12-22 (rama `rediseno-v2`): se escribe como DAW ya titulado (a futuro; no fusionar a `main` sin revisar). Portada: sin trayectoria ni lema; cara en el centro; debajo «Julen ✦ Iturregui» y descripción; a los lados, elevadas, las constelaciones de Tiempo libre y Desarrollo, a las que se viaja al hacer clic; estilo atlas estelar antiguo.
- Asumir titulación DAW → matizado: se muestra "titulación 2028".
- Fase actual = diseño + secciones. Estética espacial B/N con acentos de color por faceta permitidos.
- Multipágina. Castellano ahora; traducción futura: duplicar a `/en/` (y `/eu/`); por eso no hay texto dentro de imágenes y cada página es limpia. Mientras tanto hay CV en euskera (solo monitor) y en inglés (solo DAW) como PDF.
- Tono: tiempo libre cercano y cálido; DAW técnico y preciso; humor solo en pequeños detalles (404, comentarios en código). Primera persona, tuteo suave.
- Enfoque "Dos cielos" descartado por parecer estándar. Elegido (2026-12-18): **revista espacial** con menú píldora, lema "Monte y teclado.", dos acentos y foto grande recortada (ver §4).
- CV: son PDF independientes del estilo de la web (estilo de su CV actual: Poppins, azul marino, cabecera con foto recortada). Monitor: 1 PDF (ES, EU). Desarrollo: plantilla con lorem ipsum (ES, EN) que se rellenará tras prácticas/proyectos; **no se publica ni se enlaza** (los PDF `docs/CV_desarrollo_*.pdf` están en `.gitignore`; se regeneran con `cv/generar.ps1`).

- 2026-12-19 · Prueba con la skill **taste** (design-taste-frontend 2.5) en `taste/`: portada de una sola página para comparar con la actual. Por reglas de Julen se mantiene: sin teléfono, CV solo de tiempo libre, fuente autoalojada, sin esquinas redondeadas en marcos/tarjetas, solo fotos ya pixeladas. La skill obliga a que el h1 nombre la categoría, así que el lema "Monte y teclado." no aparece. Pendiente que Julen decida si la adopta, la mezcla o la descarta.
- 2026-12-20 · Julen confirma que tiene permiso para publicar `tl-8`. La portada (texto del hero) y la trayectoria se quedan como están, por decisión suya.
- 2026-12-20 · `_config.yml` excluye de la web publicada las notas, `cv/` y `scripts/` (siguen en el repositorio). Si se añade un fichero interno nuevo, excluirlo ahí.
- 2026-12-20 · Fotos: la web usa `.webp` (salvo `tl-2.jpg`). Si se cambia un PNG/JPG (p. ej. `CaraJulen2026.png`), regenerar su `.webp`. Los iconos SVG sueltos se borraron: se editan directamente en el data-URI del CSS (sustituye lo dicho en el registro anterior).

- 2026-12-22 · `julen.config` va dentro del portátil de la portada (boceto A). Portada: orden de idiomas con ES en el centro y subrayado del activo en blanco. Tras cada prompt, terminar con el enlace de la web de prueba (ver `CLAUDE.md`).
- 2026-12-22: las estrellas de idioma van dentro de la barra de menú, antes de «Inicio» (a su izquierda en ordenador, encima en móvil); en móvil, la imagen de la cabecera sale antes que los botones.
- 2026-12-22: menú móvil en «hoja» desde abajo (boceto B), resaltado degradado de lado a lado; botón de animación con borde marcado y texto en ordenador ancho (≥1200 px).
- 2026-12-22: la web crece con la pantalla (desde 1440 px de ancho) y las rayas separadoras van de lado a lado. El botón de animación, solo icono (Julen descartó el texto al lado).
- 2026-12-22: Julen pide publicar el rediseño v2 (fusionado en `main`). Recyclon se nombra con su permiso.
- 2026-12-22: la web arranca animada aunque el sistema pida «reducir movimiento» (decisión de Julen: no veía las animaciones); se quitan con el botón.

## 8. Sistema de CV
- Fuente: `cv/tiempo-libre.html` (ES), `cv/tiempo-libre.eu.html` (euskera, traducción de Claude **pendiente de revisar por Julen**, sobre todo nombres de títulos), `cv/desarrollo.html` (ES), `cv/desarrollo.en.html`; estilos `cv/cv.css`; assets en `cv/assets/` (cabeceras y fotos recortadas extraídas de sus PDF), `cv/fuentes/` (Poppins), `cv/qr-web.svg`.
- Generar: `powershell -ExecutionPolicy Bypass -File cv/generar.ps1` (Edge headless; tarda ~2 min). Salida pública: `docs/CV_tiempo-libre_es.pdf`, `docs/CV_tiempo-libre_eu.pdf` (y `CV_desarrollo_es/en.pdf` no versionados). Con teléfono para enviar a empresas: `cv/privado/*_con-telefono.pdf`.
- Cada CV debe caber en **1 página** (comprobar tras editar). Los datos están duplicados por idioma: cambiar en todas las versiones.
- CV de monitor parte de `CV_Julen_Iturregui_SSI.pdf` (su CV actual para una empresa concreta) corregido con los hechos de §2. Orden de experiencias: HASZTEN, APNABI, Talur, voluntariado Itaka 2020-24, colonias 2024, Pinpoil, campo de trabajo.
- 2026-12-22 (ronda por lista): botones «entrada de campamento»; nombre con «JULEN» espaciado y logo en el eje de la foto; idiomas «ES EN EU» arriba en la portada y estrellas con bandera en las demás páginas; acercamiento con un solo botón (se vuelve tocando el cielo o con Escape).

## 9. Pendiente / siguientes pasos

Lista de la auditoría del 2026-12-22, por importancia. (P = cambio pequeño, G = grande; **[Julen]** = necesita que decida o haga algo.) Julen aún no ha mandado su lista propia: integrarla aquí cuando llegue.

1. ~~Privacidad del historial~~: cerrado por decisión de Julen (2026-12-23); no volver a proponerlo.
2. ~~Vídeo de la galería~~ hecho y publicado el 2026-12-23 (dibujo estilo manga).
3. ~~La página tarda en aparecer~~ hecho y aprobado el 2026-12-22.
4. ~~Atasco al «Entrar»~~ hecho el 2026-12-22 (copia del dibujo para el zoom; en móvil simulado el peor tirón bajó de ~190 a ~30 ms), aprobado.
5. ~~Primer toque en monte/portátil~~ hecho el 2026-12-23 (el tirón venía del color del resguardo de los botones; vuelo de 1,2 s y un segundo toque lo termina), pendiente de su visto bueno.
6. ~~Ignorar `.claude/`~~ hecho el 2026-12-23.
7. ~~Peso de Tiempo libre~~ hecho el 2026-12-23 (versiones `-m.webp` para móvil), pendiente de su visto bueno. Al cambiar una foto hay que regenerar su `-m.webp`.
8. **[Julen] Notas internas en repo público** (G): sacarlas del repositorio o hacerlo privado (Pages privado requiere GitHub Pro).
9. ~~Texto alternativo de `tl-1`~~ hecho el 2026-12-23, sin subir a la web.
10. **Batería** (P): el cielo se repinta sin parar; bajar a 30 fps en reposo.
11. ~~Sobre mí~~: Julen lo da por bueno como está (2026-12-23).
12. **[Julen] Textos** (P): revisar el euskera (web y CV) y los de la galería de Tiempo libre.
13. **[Julen] Probar en su móvil** la entrada y la ruta de estrellas; decir qué modelo es.
14. **[Julen] Cloudflare** (P): cabeceras de seguridad y caché larga para los ficheros con `?v=` (GitHub Pages no deja).
15. **Detalles móviles** (P): letra del código a 10 px en 320 px; enlace del logo de 21 px de alto; en móvil apaisado «Sobre mí» queda bajo el borde.
16. **404 solo en castellano** (P) y datos estructurados: «Attention to diversity» (en) y «Web garapeneko» (eu).
17. **[Julen] README** (P): dice «estudiante, titulación 2028» y la web dice «titulado». Alinear.
18. **Limpieza** (P): ficheros sin usar que se publican (`CaraJulen2026.png`, JPG duplicados), captura vieja, ramas antiguas, §1-§6 de estas notas desfasados, prueba `taste/`.
19. **Pendientes de diseño** (P): foto de portada de 700 px (blanda en 4K); la pastilla del menú anima `width` en vez de `transform`; ancho del botón «CV desarrollo»; filete ámbar en la cordillera (opcional).
20. **Inmersión también en la cara y «Sobre mí»** (pedido por Julen, 2026-12-23): desde la portada, el mismo zoom hacia dentro que el monte y el portátil.
21. **Menú de ordenador nuevo** (pedido por Julen, 2026-12-23) (G): replantearlo con algo original; enseñar antes varios prototipos en una imagen.

Para más adelante: `/desarrollo/` y su CV con las prácticas (mayo 2027); al publicarlo, quitar `CV_desarrollo_*.pdf` de `.gitignore` y activar el botón.

## 10. Registro de cambios
- 2026-12-22 · Diseño completo del rediseño v2 en `docs/superpowers/specs/2026-12-22-rediseno-v2-design.md` (funciones extra elegidas: estrellas fugaces y tres idiomas). Pendiente de aprobación; la web real no se ha tocado. Sin commit.
- 2026-12-22 · Rama `rediseno-v2` (en diseño, sin commit): prototipo desechable de portada en `.superpowers/prototipo-portada/`, estilo atlas estelar antiguo con grabados de Canva. Pendiente de que Julen lo apruebe.
- 2026-12-22 · Bocetos de las 5 páginas en formato Taste en `taste/bocetos/` (se generan con `generar.py`; ignorado por git, no publicado). Julen decide si cambia; la web actual no se ha tocado.
- 2026-12-20 · Historial reescrito para borrar los CV antiguos (push forzado). En otro ordenador hay que **volver a clonar**, no hacer `pull`. Copia previa (con los CV) en `cv/privado/*.bundle`, solo en este equipo.
- 2026-12-20 · Mejoras de la auditoría: borrados CV antiguos e iconos sin uso; `_config.yml`; `404.html` (rutas absolutas; el versionado y el hook la incluyen, y ahora también `poster=`); vídeos sin audio, comprimidos (3,5 → 1,4 MB) y cargados solo al verse; fotos en WebP; enlace al código en «esta-web» pendiente hasta sacar las notas del repositorio público; `h2` ocultos; botón «próximamente» sin enlace; vista previa grande al compartir. Publicado.
- 2026-12-19 · Auditoría de toda la web (sin diseño): lista numerada entregada en el chat, pendiente de que Julen elija qué arreglar. Sin cambios de código.
- 2026-12-19 · Móvil: el anillo orbital (Inicio y Sobre mí) sobresale del planeta como en escritorio; el logo ya no se parte a 320 px. Sin commit.
- 2026-12-19 · Menú móvil (elegido por Julen entre 3 bocetos): mosaico de casillas redondeadas con iconos propios (destello, monte, código, carné, correo); Inicio a todo el ancho. Los iconos están en el HTML de las 5 páginas y ocultos en escritorio (pendiente decidir si se ponen allí). Quitados los cuadros naranjas al tocar: sin `tap-highlight` y el foco solo se mueve si se usa teclado. Sin commit.
- 2026-12-19 · Móvil (pedido por Julen): menú a pantalla completa con fondo opaco; galería de `/tiempo-libre/` en <700 px como filas deslizables con el dedo (`scroll-snap`, sin JS; la siguiente foto asoma). `.fotos-mixta` lleva ahora un `.fotos-par` (`display: contents` en escritorio). Sin commit.
- 2026-12-19 · Revisión en móvil (320 y 375 px, 5 páginas): sin desbordes; pie, galería, botones, Desarrollo y Contacto bien. Arreglado el menú móvil, que no cubría la pantalla (el `justify-self`/`min-width` de escritorio lo encogían) y repartía los enlaces por todo el alto (`flex: none`, `safe center`). Solo `css/estilo.css`. Sin commit.
- 2026-12-19 · Prueba con la skill taste en `taste/index.html` (web original sin tocar, sin commit). Reparto de la skill: hero foto a sangre (`tl-7`), paleta papel gris y latón (`#e8e8e3`, acento `#bfb21a`), Instrument Sans (`taste/fonts/`, OFL), menú con nombre centrado, botones tonales, momento `word-highlight` en la frase del verano. Secciones: hero, Seis entidades desde 2020 (filas + `fotoMoni`), muro de 3 fotos (`tl-2`, `tl-1`, `tl-4`), frase del verano + `tl-6`, Desarrollo (código real de `perfil` + iconos HTML/CSS/JS/Java/Git/GitHub + fechas 2026-2028), retrato + títulos, cierre con correo y CV ES/EU. Fotos copiadas a `taste/img/` con versiones de 800 px y retrato en WebP. Se ve con `python -m http.server` desde `taste/` (los módulos JS no cargan con `file://`). Capturas en `taste/shots/`.
- 2026-12-18 · Galería ampliada de Tiempo libre en 3 bloques con texto entre ellos (`.fotos3`, `.fotos-mixta`, figuras `.arco`; `--x` fija el encuadre horizontal de cada foto): "Deporte y diversidad funcional" (`tl-1`, vídeo `tl-8` silla de ruedas, vídeo `tl-3`), "Monte y campamentos" (`tl-7`, `tl-2`, `tl-6`) y "Juegos, disfraces y dinámicas" (`tl-4`, `tl-5`, 2 arcos cuadrados + texto). Textos de los 3 bloques redactados por Claude con hechos del §2; **Julen debe revisarlos**. Foto principal: borde superior en forma de **cordillera** (`clip-path: url(#cordillera)`; el `<clipPath>` SVG está al inicio del `<body>` de `/tiempo-libre/`). Se descartaron el óvalo, las esquinas cóncavas y otras 10 formas probadas. Pixelados nuevos con `scripts/pixelar-caras.py`: `pixelar-caras-pixelar1.json` (Julen = chaqueta roja, id 0, guiña) y `pixelar-caras-pixelar2.json` (Julen = el más alto, id 0) → `tl-6.jpg`, `tl-7.jpg`; originales en `cv/privado/originales-fotos/` (ignorado, junto con el zip de Drive y un vídeo de 54 MB que no se usa). `tl-4/5` (disfraces) y el vídeo `tl-8` se publican sin pixelar por decisión de Julen. Sin commit.
- 2026-12-18 · Galería de Tiempo libre: `tl-1.jpg` (carrera con HASZTEN, caras de adultos sin tapar: Julen confirma que son mayores de edad y no importa), `tl-2.jpg` (camino de monte, de espaldas) y `tl-3.mp4` + `tl-3.jpg` (vídeo de 4 s en bucle, `autoplay muted loop playsinline`, sin audio —se quitó con ffmpeg de `imageio-ffmpeg`— siempre en marcha, con botón de pausa `.pausa` creado en `js/main.js`; antes se paraban con `prefers-reduced-motion` y en el ordenador de Julen (movimiento reducido activo en Windows) no se movían). Originales de WhatsApp movidos a `cv/privado/originales-fotos/` (ignorado). Marcos: fotos/vídeo en **arco** con contorno desplazado (`.arco`), foto principal en **óvalo** con anillo orbital inclinado (`.marco-foto::after`). Quedan sin hueco de foto: `/sobre-mi/` y otras. Sin commit.
- 2026-12-18 · Pie de página rehecho (las 5 páginas, mismo HTML): filete con destello ámbar→cian (`icono-destello.svg`, `.ico-destello`), y, todo en una misma línea, "© 2026 Julen Iturregui · Bilbao" a la izquierda, lema "Monte y teclado." (Bodoni, pequeño) en el centro y tres iconos redondos a la derecha (apilado en <768 px) (correo, LinkedIn, GitHub). Ya no lleva el correo escrito. Sin commit.
- 2026-12-18 · Iconos: 7 SVG nuevos en `images/` (`icono-carne` (Carné) y `icono-estudios` (Estudios), también en Sobre mí; `icono-descarga|monte|codigo|reloj|idioma|ubicacion|avion.svg`, 24 px, trazo 2) además de correo/cv/github/linkedin. Se usan como máscara CSS (`.ico .ico-<nombre>`, al final de `css/estilo.css`) con el SVG en **data-URI** para que tomen el color del texto y funcionen con `file://`; si se edita un SVG hay que regenerar su data-URI en el CSS. Puestos en: botones (CV con documento + descarga, GitHub, LinkedIn, correo, reloj en "próximamente", avión en "Más formas de contactar"), filas de `.datos` (Contacto, Sobre mí) y las dos puertas de la portada (monte / código). Sin commit.
- 2026-12-18 · Pulido: foto de portada y planeta al mismo tamaño que en Sobre mí (5 columnas, 8/13); flechas de las dos puertas rehechas como SVG (3,4 rem): trazo largo que acaba en un destello de 4 puntas (como el logo) con las puntas norte y sur ligeramente inclinadas hacia atrás (~2 unidades de 24; antes ~6, demasiado marcado) para que se lea como flecha, con brillo del color de la faceta; al pasar el ratón se inclinan y el trazo se acorta. Sin commit.
- 2026-12-18 · Pulido: quitadas las etiquetas pequeñas de sección (`.etiqueta`, en las 5 páginas; las secciones que solo tenían eso llevan ahora `aria-label`) y los números 01/02/03 de las tarjetas (`.num`; se mantienen FRONT-END / BACK-END Y DATOS / HERRAMIENTAS). Ojo: en `/desarrollo/` desaparece la línea "Técnico Superior en DAW · titulación 2028" de la cabecera (sigue en portada). Sin commit.
- 2026-12-18 · Pulido: portada más arriba: `.hero-foto img` con `height: auto` (el atributo `height="766"` fijaba 766 px y dejaba hueco transparente arriba, bajando todo). Sin commit.
- 2026-12-18 · Pulido: estrellas ~30 % más pequeñas (y la grande a `clamp(2rem, 4vw, 3.4rem)`); logo y menú más grandes con tamaños fluidos (`clamp` por `vw`): a 1024 px píldora ~690×63 px, a 1440 px ~860×72 px. Sin commit.
- 2026-12-18 · Pulido: estrellas rehechas como mosaicos SVG en data-URI dentro de `css/estilo.css` (`body::before` 557 px y `body::after` 811 px, tamaños variados, unas con destello de 4 puntas como el logo, algunas ámbar/cian) más una estrella grande fija con brillo (`html::before`, arriba a la derecha); rellenos con degradado radial (luz difuminada) y ~15 % más pequeñas. Se generaron con un script de Python puntual (no guardado); para cambiar posiciones, editar el SVG del CSS. Sin commit.
- 2026-12-18 · Pulido: menú de la mitad de la pantalla (`min-width: 50vw`, opciones repartidas) con la fuente ancha **Unbounded** (OFL, `fonts/unbounded-*`, variable `--menu`, mayúsculas pequeñas) y sombra en la píldora y la pastilla. Se descartó Instrument Serif (borrada de `fonts/`). A 1024 px la píldora mide ~690 px (por contenido). Sin commit.
- 2026-12-18 · Pulido: cabecera a todo el ancho (logo a la izquierda con margen, menú píldora más grande pegado a la derecha), favicon entre "Julen" e "Iturregui" en el logo (`.logo-ico`, en las 5 páginas), y las dos puertas de la portada se tiñen de su color al pasar el ratón (`color-mix`). Sin commit.
- 2026-12-18 · Pulido: quitada la numeración romana (`I ·`, `II ·`…) de todas las etiquetas de sección en las 5 páginas. Sin commit.
- 2026-12-18 · Pulido: corte de hombros suavizado con máscara lateral (degradado horizontal 14 %, intersectado con el inferior) en `.hero-foto img`. Sin commit.
- 2026-12-18 · Pulido: planeta opaco (fondo sólido bajo el degradado, ya no se transparenta), degradado del cuerpo desde el 84 % (donde acaba el planeta), portada con foto más grande (cols 7-12), y anillo orbital en dos mitades: `.anillo` (detrás del planeta, span en index y sobre-mi) + `::after` (mitad inferior, delante del planeta, `clip-path`). Sin commit.
- 2026-12-18 · Pulido: quitados todos los pies de foto (`figcaption`) y degradado inferior de la foto aplicado también a la portada (`.hero-foto img`, ya no solo subpáginas). Sin commit.
- 2026-12-18 · Pulido: foto de la cabecera de Tiempo libre más grande (`.pg-tl .cab-pag`: texto cols 1-6, foto cols 7-12 en ≥1024 px). Comprobado a 1024 y 1440 sin desbordes. Sin commit.
- 2026-12-18 · Rediseño completo en rama `rediseno-revista`: CSS/JS reescritos, 5 páginas rehechas, Bodoni Moda añadida, foto recortada a PNG (Canva exigía plan de pago; se hizo con Pillow). Comprobado sin desbordes en 5 páginas × 7 anchos (320–2560) y revisado con web-design-guidelines y break-ui. Commit `1d6145b`.
- 2026-12-18 · Foto de campamento en Tiempo libre: `images/fotos/fotoMoni.jpg`, caras pixeladas solo en la piel con cuadrados pequeños (Pillow; Julen es el monitor a la izquierda del centro). Se probó tono liso y se descartó. Original en `cv/privado/fotoMoni-original-sin-pixelar.jpg`. Script y cajas guardados en `scripts/pixelar-caras.py` y `scripts/pixelar-caras-fotoMoni.json`. Julen reemplazó a mano `CaraJulen2026.png`. Sin commit todavía. Maquetas y brainstorming en `.superpowers/` (no versionado); diseño y plan en `docs/superpowers/`.
- 2026-12-18 · Análisis del repo, brainstorming y decisiones (§7). Sistema de CV (4 PDF). Construidas las 5 páginas, `css/estilo.css`, `js/main.js`, fuentes propias; versionado y hook ampliados a todas las páginas; teléfono sacado del código público; sitemap con 5 URLs. Rama `web-multipagina` subida a GitHub.
- 2026-12-22 (rediseño v2, construcción 1): cielo común (`js/cielo.js`) con fugaces, estela y botón «Activar/Quitar animación», que manda sobre el cielo, el CSS y los vídeos. Pruebas: `node --test "tests/*.test.js"`.
- 2026-12-22 (rediseño v2, construcción 2): fuera «Monte y teclado» del pie de todas las páginas.
- 2026-12-22 (rediseño v2, construcción 3): portada nueva (cara, nombre, constelaciones con vuelo y paneles; `js/portada.js`, `css/portada.css`, `images/atlas/`). Probada en 320, 375, 768, 812 apaisado, 1280 y 1920. Grabados provisionales.
- 2026-12-22 (rediseño v2, construcción 4): Tiempo libre con ruta de estrellas (`js/ruta.js`), tres cualidades con fotos, títulos como insignias; sin trayectoria.
- 2026-12-22 (rediseño v2, construcción 5): Desarrollo nuevo (cualidades, logos en `images/tec/`, IA, proyectos Recyclon y esta web); sin fechas.
- 2026-12-22 (rediseño v2, construcción 6): Sobre mí y contacto en una sola página, con «Copiar correo»; `/contacto/` redirige; menú de cuatro.
- 2026-12-22 (rediseño v2, construcción 7): metadatos sin fechas futuras y sitemap sin `/contacto/`.
- 2026-12-22 (rediseño v2, construcción 8): inglés (`en/`) y euskera (`eu/`), copias estáticas con selector en la cabecera y `hreflang`. Al cambiar un texto hay que cambiarlo en los tres idiomas. **Julen debe revisar el euskera.** Arreglado el filtro de `versionar-assets.ps1`.
- 2026-12-22 (rediseño v2, revisión final): corregidos el vuelo al quitar la animación, el panel en pantallas bajas, el pie tapado en móvil, el menú de la 404, el bloque de código en `en/eu`, una frase en euskera y el versionado (ya no toca `taste/`).
- 2026-12-22 (rediseño v2): los grabados de Canva se sustituyen por ilustraciones SVG sencillas (`images/atlas/*.svg`) con la constelación encima: hoguera encendida a un lado (estrellas solo en los troncos), código escribiéndose detrás del `</>` y revelado estrellas → líneas → ilustración. Aprobado por Julen.
- 2026-12-22 (rediseño v2): «Sobre mí» se abre directa desde la portada (sin parada); las paradas de las constelaciones ya no ofrecen «Viajar a…» y presentan a Julen en esa faceta; en Sobre mí, el planeta se cambia por una cumbre de noche con sendero y corredor.
- 2026-12-22 (rediseño v2): en Sobre mí, el fondo de la cara pasa a ser un monte con aurora y constelación, animado como la portada; el título es una invitación («Soy Julen, conóceme.») y ya no describe aficiones.
- 2026-12-22 (rediseño v2): fuera las insignias redondeadas: en Sobre mí, tres fotos como recuerdos en lugar de los iconos; en Tiempo libre, los títulos forman una constelación. Las fotos en arco se mantienen (pendiente elegir marco).
- 2026-12-22 (rediseño v2): las fotos en arco de Tiempo libre pasan a tener un filo suave como el de la aurora (opción A), en naranja degradado.
- 2026-12-22 · Ronda por lista de Julen, portada: fuera logo y menú (solo idiomas, centrados), logo del nombre en el eje de la foto, «Sobre mí» más grande y acercamiento a las constelaciones también con la animación desactivada. Pendiente elegir idiomas, reparto del nombre y botones (prototipos).
- 2026-12-22 · Elegidos por Julen: nombre con «JULEN» espaciado (mismo ancho que «Iturregui») y botones «entrada de campamento» en toda la web. Pendiente: idiomas (quiere estrellas algo más grandes con banderas; se le enseña antes).
- 2026-12-22 · Idiomas de la portada: estrella con bandera (`images/idiomas/`) y nombre completo; la activa brilla. Las subpáginas siguen con ES/EN/EU (preguntar a Julen).
- 2026-12-22 · La portada se queda sin selector de idioma (a Julen no le gustaba ahí); las estrellas con bandera van en la cabecera de las demás páginas. El nombre de portada ya no se puede partir (`nowrap`).
- 2026-12-22 · Euskera: «Nor naiz (eta kontaktua)» en lugar de «Niri buruz». El código del portátil de la portada ya no se borra: al llenarse sube como un scroll.
- 2026-12-22 · Código del portátil a menos de la mitad de velocidad. La portada ya no se sale por los lados en pantallas apaisadas estrechas (constelaciones más pequeñas).
- 2026-12-22 · Portada: vuelve el «ES EN EU» arriba en el centro (subrayado con los colores de la bandera al pasar el ratón). En el acercamiento queda solo «Entrar», grande y centrado, con el texto más arriba; se vuelve pulsando el cielo o con Escape. Pendiente: otra palabra en euskera para «Garapena».
- 2026-12-22 · «Garapena» pasa a «Webgintza» como nombre de la sección en euskera (el título oficial no cambia). El enlace de portada dice solo «Sobre mí» / «About me» / «Nor naiz».
- 2026-12-22 · Portada: EN · ES · EU (ES en el centro), subrayado blanco. Desarrollo: `julen.config` dentro del portátil montado en CSS (estrellas y código que se escribe), en los tres idiomas. Regla del enlace de prueba en `CLAUDE.md`.
- 2026-12-22 · El botón de animación ya no flota: va dentro del menú (icono pequeño en ordenador, texto en móvil). La portada, que no tiene menú, no lo lleva y aplica la elección guardada.
- 2026-12-22 · La ruta de estrellas tiene una línea que se rellena al bajar (js/ruta.js). El botón de animación vuelve a la portada, como círculo pequeño abajo a la derecha (cambia lo anterior).
- 2026-12-22 · «Entrar» mete la cámara dentro del portátil o del monte con ráfaga de estrellas (js/portada.js dentro(), js/cielo.js rafaga()) y la página llega desde la misma ráfaga. Sin animación, enlace normal.
- 2026-12-22 · Portada: halo de faceta al pasar el ratón (la cara y «Sobre mí» iluminan solo «Sobre mí»); panel del acercamiento con letra y botón más grandes y título más arriba.
- 2026-12-22 · Al «Entrar», el selector de idioma se desvanece; el código del portátil se escribe letra a letra con cursor (js/main.js); las estrellas recorridas de la ruta se quedan encendidas. Prompt para retomar actualizado.
- 2026-12-22 · «Trabajo con IA»: centrado en móvil, flechas grandes en ordenador (≥992 px) y sección centrada y pasos en columna por debajo (en tablet se partían y quedaba una flecha suelta).
- 2026-12-22 · Portada, acercamiento: un segundo clic en el portátil o el monte entra en la página; botón redondo «Volver» a la derecha de «Entrar» (clic en el cielo y Escape siguen volviendo).
- 2026-12-22 · «Volver» bajo «Entrar» con flecha curva; idiomas dentro del menú (barra más ancha); en móvil, portátil/foto antes que los botones; ruta de estrellas del móvil alineada (estrellas dibujadas, misma separación que en ordenador). El ancho de «CV desarrollo» sigue en la lista.
- 2026-12-22 · Estrellas de idioma antes de «Inicio»; botones y «¿Hablamos…?» y «Tecnologías» centrados en móvil; botones apilados con el mismo ancho.
- 2026-12-22 · Menú móvil en hoja (se cierra tocando fuera o deslizando abajo); botón de animación más visible y con texto en ordenador.
- 2026-12-22 · Escala según la pantalla (`html font-size`), portada con monte y portátil más grandes, rayas de lado a lado y pie a todo el ancho; quitado el texto del botón de animación. Preguntado qué más agrandar.
- 2026-12-22 · Escala en pantallas grandes reducida a la mitad (a Julen le quedaban muy grandes las secciones en 27"); más margen entre el borde del menú y las estrellas/pause.
- 2026-12-22 · Portada: al pasar por la cara, la estrella de «Sobre mí» se agranda. Sobre mí: Julen quiere un fondo bonito (no hace falta que hable de él, puede ser simple); se le enseñan más opciones. Pendiente de elegir y de sus datos para los textos.
- 2026-12-22 · Sobre mí: fuera el monte; detrás de la cara, aurora con una J (izquierda) y una I (derecha) de estrellas. Faltan los datos de Julen para mejorar los textos.
- 2026-12-22 · Sobre mí (boceto 2 elegido): aurora alta desde el cuello; J arriba a la izquierda e I a la derecha, de polvo de estrellas; la estrella del logo, grande y en constelación, arriba a la derecha.
- 2026-12-22 · Sobre mí: polvo de estrellas por toda la aurora y estrella del logo hecha de estrellas sueltas, sin líneas.
- 2026-12-22 · Sobre mí: las rayas de los datos ya no van de lado a lado; sobresalen un poco del icono, simétricas.
- 2026-12-22 · Sobre mí: saludo «Encantado de conocerte» (persona animada, ganas de trabajar, estudiar y aprender; guiño a empresas) entre la cabecera y las fotos. Pendiente de su visto bueno y de revisar el euskera.
- 2026-12-22 · El nombre de la cabecera, con el formato de la portada («JULEN» espaciado, «Iturregui» en cursiva blanca); el tamaño se ajusta para no chocar con el menú. «Proyectos»: se preparan bocetos con pantallas de escritorio.
- 2026-12-22 · «Proyectos»: un monitor con dos pestañas y constelación encima (boceto 2 elegido). Norma nueva en CLAUDE.md: un «ok» corto aprueba y se pasa a la siguiente tarea.
- 2026-12-22 · Arreglos menores: datos estructurados en inglés y euskera, «Inglés» en Sobre mí, la ruta dice «Arriba» (no repite «Inicio»), sin animación no hay fundido entre páginas y fuera CSS sin usar.
- 2026-12-23 · Vídeo `tl-8`: la cabeza del chico va dibujada estilo manga (elegido por Julen). Original en `cv/privado/originales-fotos/`.
- 2026-12-22 · Publicado el rediseño v2.
- 2026-12-22 · Tras publicar: animada por defecto, el dibujo de la portada ya no pisa el texto en móvil e «Iturregui» recupera el color de cada página. En local, pendiente de subir.
- 2026-12-22 · Móvil: fuera el resaltado azul al tocar (Android); en la portada la cara y los textos aparecen fundidos con las constelaciones. En local, pendiente de subir.
- 2026-12-22 · Auditoría de la web publicada y del código (sin cambios de código). Lista priorizada en §9; esperando que Julen elija.
- 2026-12-22 · Entrada desde la portada: zoom sin tirones y la página aparece antes. Commit local, sin subir.
- 2026-12-22 · Euskera: frases corregidas con Julen y CV en euskera primero en `eu/`. Commit local, sin subir.
- 2026-12-22 · Euskera aprobado. Logo: «Iturregui» centrado ópticamente con las minúsculas (top -.09em, casi en la misma línea base que «JULEN»). Commit local, sin subir.
- 2026-12-22 · Botones «entrada»: resguardo más oscuro (opción A), colores por tema en «Sobre mí» (Tiempo libre se deja con un CV naranja y otro beige) y correo en una línea en móvil. Commit local, sin subir.
- 2026-12-22 · Cian suavizado: de #3fd4e0 a #66b5be (opción B, elegida por Julen). Sustituye al valor de §4. Commit local, sin subir.
- 2026-12-23 · Primer toque sin parón y fotos ligeras en móvil. Commit local, sin subir.
- 2026-12-23 · Camiseta difuminada en la foto del campamento. Vídeo de la galería: hecha una prueba en `.superpowers/` (sin publicar), pendiente de que Julen decida. Commit local, sin subir.
