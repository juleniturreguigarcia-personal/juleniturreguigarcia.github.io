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
- Tipografías autoalojadas: **Bodoni Moda** (titulares, OFL, `fonts/bodoni-moda-*`), **IBM Plex Sans** (texto), **IBM Plex Mono** (solo Desarrollo). Numeración romana en las etiquetas.
- **Menú: píldora** (rectángulo con semicircunferencias, `.pildora`); una pastilla (`.sel`, JS) se desliza hasta la página señalada y se rellena con su color. En <1024 px es una pantalla completa (botón Menú). Esto sustituye a la regla antigua "sin esquinas redondeadas" solo para menú y botones.
- Escritorio ≥1024 px (rejilla 12 columnas, contenedor hasta 1320 px) y móvil se componen por separado. Foto: `images/CaraJulen2026.png` (recorte sin fondo; la primera versión se hizo en local con Pillow y **Julen la ha reemplazado a mano** por una versión retocada, 2026-12-18 17:48; no sobrescribirla). El original `.jpg` se conserva para OG/JSON-LD. Los retoques automáticos que se probaron (rellenar reflejos de las gafas, quitar el pendiente) se descartaron. En portada el cuerpo se apoya en la línea de la sección, con un planeta degradado y un anillo orbital detrás; en subpáginas se funde por abajo.
- Componentes: `.sumario` (línea de tiempo como índice de revista, filetes que se dibujan), `.dos-caras`, `.tres`, `.datos`, `.titulos`, `.ventana`/`.codigo`/`.proy` (Desarrollo), `.hueco` (plantilla de foto, con proporción y nombre de fichero), `.boton`.
- Animaciones: aparición al scroll (`.rev`), filetes del sumario, parpadeo de estrellas y parallax; respetan `prefers-reduced-motion`. Sin JS la página se ve completa.
- Código: `css/estilo.css` (hoja única), `js/main.js`.
- Fotos: `/tiempo-libre/` ya usa `images/fotos/fotoMoni.jpg` (campamento, caras de los demás pixeladas solo en la zona de piel (no el pelo), con cuadrados pequeños, hecho con Pillow; Julen es el monitor de la izquierda del centro). El original sin tapar está en `cv/privado/fotoMoni-original-sin-pixelar.jpg` (ignorado por git): **nunca** publicar fotos con caras de menores sin tapar. Quedan 3 `.hueco` (`tl-1..3.jpg`).

## 5. Archivos del repo
`index.html` + `tiempo-libre|desarrollo|sobre-mi|contacto/index.html` · `css/estilo.css` · `js/main.js` · `fonts/` · `images/` (foto `CaraJulen2026.jpg`, `og-julen.jpg`, favicon, iconos SVG antiguos sin usar, `fotos/`, `ilustraciones/`) · `docs/` (PDF de CV, `capturas/`, este cerebro) · `cv/` (fuente de los CV, ver §8) · `scripts/` (hook y versionado) · `sitemap.xml`, `robots.txt`, `CNAME`.

## 6. Reglas técnicas que NO se deben romper
- **GitHub Pages = estático.** Sin build. Librerías, solo vendorizadas (sin CDN). Fuentes autoalojadas.
- **Hook pre-commit** (`core.hooksPath = scripts/hooks`; en un clon nuevo hay que ejecutar `powershell -ExecutionPolicy Bypass -File scripts/instalar-hooks.ps1`): antes de commitear hay que hacer `git add -A`; el hook reescribe los `?v=<hash>` de **todos los `index.html`** (`scripts/versionar-assets.ps1`) para rutas `css/`, `js/`, `docs/`, `images/` (con `../` delante). **No editar a mano los `?v=`.** Si se añade otra carpeta de assets referenciada desde HTML, ampliar el patrón del script y las comprobaciones del hook. Los comentarios HTML no deben contener `src="…"`/`href="…"` de rutas que no existan (el script los lee y falla).
- Las referencias a `fonts/` están solo en el CSS (no se versionan).
- **Teléfono fuera del repo:** vive en `cv/privado/telefono.txt` (ignorado por git). Los HTML de `cv/` no lo contienen; `cv/generar.ps1` lo inyecta solo en los PDF "con teléfono" de `cv/privado/`. Los PDF de `docs/` no llevan teléfono. **Excepción heredada:** `docs/CV_daw_es.pdf` y `docs/CV_daw_en.pdf` (CV antiguos, ya publicados) SÍ llevan teléfono y datos desfasados; ya no se enlazan desde la web; decidir si borrarlos.
- Si cambia título/descripción, actualizar también OG, Twitter y JSON-LD (portada). Accesibilidad mínima: foco visible, `alt`, contraste, `prefers-reduced-motion`.
- Commits en español, estilo del historial, con `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`. `.superpowers/` está en `.gitignore`.
- Para previsualizar: `python -m http.server 8123` desde la raíz y abrir http://127.0.0.1:8123/ o abrir `index.html` directamente (los enlaces internos apuntan a `.../index.html` a propósito: así funcionan también sin servidor, con `file://`; una carpeta sola como `tiempo-libre/` NO se abre sin servidor).

## 7. Decisiones tomadas (resumen cronológico)
- Asumir titulación DAW → matizado: se muestra "titulación 2028".
- Fase actual = diseño + secciones. Estética espacial B/N con acentos de color por faceta permitidos.
- Multipágina. Castellano ahora; traducción futura: duplicar a `/en/` (y `/eu/`); por eso no hay texto dentro de imágenes y cada página es limpia. Mientras tanto hay CV en euskera (solo monitor) y en inglés (solo DAW) como PDF.
- Tono: tiempo libre cercano y cálido; DAW técnico y preciso; humor solo en pequeños detalles (404, comentarios en código). Primera persona, tuteo suave.
- Enfoque "Dos cielos" descartado por parecer estándar. Elegido (2026-12-18): **revista espacial** con menú píldora, lema "Monte y teclado.", dos acentos y foto grande recortada (ver §4).
- CV: son PDF independientes del estilo de la web (estilo de su CV actual: Poppins, azul marino, cabecera con foto recortada). Monitor: 1 PDF (ES, EU). Desarrollo: plantilla con lorem ipsum (ES, EN) que se rellenará tras prácticas/proyectos; **no se publica ni se enlaza** (los PDF `docs/CV_desarrollo_*.pdf` están en `.gitignore`; se regeneran con `cv/generar.ps1`).

## 8. Sistema de CV
- Fuente: `cv/tiempo-libre.html` (ES), `cv/tiempo-libre.eu.html` (euskera, traducción de Claude **pendiente de revisar por Julen**, sobre todo nombres de títulos), `cv/desarrollo.html` (ES), `cv/desarrollo.en.html`; estilos `cv/cv.css`; assets en `cv/assets/` (cabeceras y fotos recortadas extraídas de sus PDF), `cv/fuentes/` (Poppins), `cv/qr-web.svg`.
- Generar: `powershell -ExecutionPolicy Bypass -File cv/generar.ps1` (Edge headless; tarda ~2 min). Salida pública: `docs/CV_tiempo-libre_es.pdf`, `docs/CV_tiempo-libre_eu.pdf` (y `CV_desarrollo_es/en.pdf` no versionados). Con teléfono para enviar a empresas: `cv/privado/*_con-telefono.pdf`.
- Cada CV debe caber en **1 página** (comprobar tras editar). Los datos están duplicados por idioma: cambiar en todas las versiones.
- CV de monitor parte de `CV_Julen_Iturregui_SSI.pdf` (su CV actual para una empresa concreta) corregido con los hechos de §2. Orden de experiencias: HASZTEN, APNABI, Talur, voluntariado Itaka 2020-24, colonias 2024, Pinpoil, campo de trabajo.

## 9. Pendiente / siguientes pasos
1. **Commitear lo que falta** (rama `rediseno-revista`): `images/fotos/fotoMoni.jpg` (nueva), `css/estilo.css` (`.marco-foto`), `tiempo-libre/index.html`, este cerebro, `images/CaraJulen2026.png` (versión de Julen) y los `?v=` de las páginas. Hacer `git add -A` antes (el hook reescribe los `?v=`). Después decidir si se sube (`git push -u origin rediseno-revista`) y si se fusiona en `main`. **La rama solo existe en este ordenador hasta que se suba.**
2. Julen sigue **puliendo el rediseño**: pidió "pulir algunas cosas". Ideas abiertas: foto de la cabecera de Tiempo libre más grande (ahora ocupa solo la columna derecha); retocar a mano las dos chicas giradas de la derecha en `fotoMoni.jpg` (el pixelado deja algo de piel en el borde); pie "Fig. 1 — De campamento" (no se sabe qué campamento ni año).
3. Meter más **fotos** (3 `.hueco` en `/tiempo-libre/`: `tl-1..3.jpg`; en `/sobre-mi/` y otras) e **ilustraciones creadas**. Toda foto con **caras de menores** se publica solo con las caras pixeladas (zona de piel, no el pelo, cuadrados pequeños; se hace con `scripts/pixelar-caras.py`, ver su cabecera; las cajas de caras de `fotoMoni` están en `scripts/pixelar-caras-fotoMoni.json`, donde id 0 = Julen). El original sin tapar vive en `cv/privado/` (ignorado por git).
4. Revisar el **euskera** del CV y quizá textos de la web.
5. Rellenar `/desarrollo/` y su CV cuando haya prácticas (mayo 2027), proyectos y GitHub. Publicar `CV_desarrollo_*.pdf` entonces (quitarlos de `.gitignore` y enlazar en el botón desactivado).
6. Cuando titule (2028): cambiar "titulación 2028" por el título en portada, desarrollo, sobre-mi, JSON-LD y CV.
7. Posibles mejoras: página 404 con humor, versión `/en/`, enlace de CV en inglés en `/desarrollo/`, actualizar captura en `docs/capturas/`, borrar o reemplazar `docs/CV_daw_*.pdf` antiguos (llevan teléfono), `README.md` al día, que la pastilla del menú anime solo `transform` (ahora anima `width`), resolución de la foto de portada (700 px, blanda a 4K).
8. **Publicación:** la web en vivo sigue siendo `main` ("Dos cielos"). El rediseño está en `rediseno-revista`; la versión antigua en `web-multipagina` (solo en GitHub). Fusionar en `main` es decisión de Julen.

## 10. Registro de cambios
- 2026-12-18 · Rediseño completo en rama `rediseno-revista`: CSS/JS reescritos, 5 páginas rehechas, Bodoni Moda añadida, foto recortada a PNG (Canva exigía plan de pago; se hizo con Pillow). Comprobado sin desbordes en 5 páginas × 7 anchos (320–2560) y revisado con web-design-guidelines y break-ui. Commit `1d6145b`.
- 2026-12-18 · Foto de campamento en Tiempo libre: `images/fotos/fotoMoni.jpg`, caras pixeladas solo en la piel con cuadrados pequeños (Pillow; Julen es el monitor a la izquierda del centro). Se probó tono liso y se descartó. Original en `cv/privado/fotoMoni-original-sin-pixelar.jpg`. Script y cajas guardados en `scripts/pixelar-caras.py` y `scripts/pixelar-caras-fotoMoni.json`. Julen reemplazó a mano `CaraJulen2026.png`. Sin commit todavía. Maquetas y brainstorming en `.superpowers/` (no versionado); diseño y plan en `docs/superpowers/`.
- 2026-12-18 · Análisis del repo, brainstorming y decisiones (§7). Sistema de CV (4 PDF). Construidas las 5 páginas, `css/estilo.css`, `js/main.js`, fuentes propias; versionado y hook ampliados a todas las páginas; teléfono sacado del código público; sitemap con 5 URLs. Rama `web-multipagina` subida a GitHub.
