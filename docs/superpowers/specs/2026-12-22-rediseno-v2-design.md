# Rediseño v2 «Atlas estelar» — diseño

Fecha: 2026-12-22 · Rama: `rediseno-v2` · Estado: **aprobado por Julen**
Referencia visual de la portada (desechable, no publicada): `.superpowers/prototipo-portada/`.

## 1. Para qué
Que quien entre vea a Julen, entienda en segundos sus dos facetas y sus cualidades, y tenga a mano el CV y el contacto. El historial se lee en el CV, no en la web. La página tiene que impresionar y no parecer una plantilla.

**Es una versión a futuro:** se escribe como titulado en DAW. No se fusiona en `main` (dominio público) sin revisar antes qué es ya cierto.

**No es:** un CV en formato web, una web de una sola página, ni una demostración 3D. Fracasa si la animación impide encontrar el CV o el contacto.

## 2. Cómo se construye
| Opción | A favor | En contra |
|---|---|---|
| **A. HTML, CSS y JS sin librerías (elegida)** | Rápida, mantenible, cada página se comparte, es lo que Julen estudia | Entre páginas hay fundido, no vuelo continuo |
| B. Todo en una página | Vuelo sin cortes | Difícil de mantener y compartir; un fallo tumba la web |
| C. Three.js | Profundidad real | Pesada, floja en móviles modestos, excesiva |

Sin build, sin CDN, fuentes autoalojadas, GitHub Pages. Código en archivos pequeños y comentados en castellano para que Julen lo entienda.

## 3. Páginas
Inicio · Tiempo libre · Desarrollo · Sobre mí (incluye contacto). `/contacto/` redirige a Sobre mí.

### Inicio (una pantalla, sin scroll)
- Cara de Julen en el centro, visible nada más entrar. Debajo «Julen ✦ Iturregui» y «Monitor y director de tiempo libre. Titulado en Desarrollo de Aplicaciones Web.»
- A los lados y altas, las constelaciones de Tiempo libre (ámbar, monte y campamento) y Desarrollo (cian, portátil e instrumentos). **Imágenes, fondo y colocación son provisionales:** se retocan al final, con la web entera construida (decidido con Julen).
- Bajo la descripción, una estrella pequeña blanca «Sobre mí y contacto»; la foto lleva allí.
- Sin lema, sin trayectoria y sin pie. Menú arriba.
- Si no cabe en alto (320×568, móvil apaisado), se permite scroll.
- En móvil: cara, nombre, descripción, y debajo las dos constelaciones una al lado de otra.
- Vuelo: al pulsar una constelación la cámara viaja hasta ella y aparece un panel con «Entrar», «Viajar a la otra» y «Volver» (Esc también vuelve). La estrella de Sobre mí vuela igual; su panel solo tiene «Entrar» y «Volver».

### Tiempo libre
1. Foto grande en acción (`fotoMoni`), titular corto, botones de CV (español y euskera).
2. Tres cualidades, cada una con fotos y una frase, alternando lado:
   - **Sé llevar un equipo.** Reparto, organizo y mantengo la calma cuando algo se tuerce. (`tl-7`)
   - **Me adapto a cada persona.** Ajusto la actividad para que todos puedan participar. (`tl-1`, `tl-8`, `tl-3`)
   - **Animo al grupo.** Juegos, disfraces e ideas para que cada día sea distinto. (`tl-4`, `tl-5`)
   Las fotos de monte (`tl-2`, `tl-6`, `tl-7`) acompañan donde encajen.
3. Títulos como insignias (nombre y año).
4. «¿Buscas un monitor para tu grupo?» con correo y CV.

### Desarrollo
1. Titular «Construyo webs cuidando cada detalle.» y bloque de código.
2. Tres cualidades: **Cuido el detalle** · **Resuelvo problemas** · **Lo explico claro**, cada una con una frase.
3. Tecnologías en un recuadro como el de `taste/index.html`: logos en fila con su nombre debajo (HTML, CSS, JavaScript, Java, SQL, Git, GitHub; los SVG están en `taste/assets/icons/`; para SQL, un símbolo genérico de base de datos). Cada logo se enmarca como estrella del atlas. En color propio de cada logo en móvil; en escritorio, en un solo color hasta pasar el ratón o el foco.
4. Trabajo con IA: `Planteo → Genero → Reviso y pruebo → Entiendo lo que entrego`. «Claude Code para trabajar, Gemini para las dudas del día a día y ChatGPT para alguna imagen.»
5. Proyectos, en pequeño y como fichas de texto: **Recyclon S.L.S.** (sin capturas) y «esta web». Sin huecos vacíos.
   - Recyclon: proyecto en grupo para una empresa de mobiliario de oficina reciclado: portal con planes de prevención, digitalización y sostenibilidad, base de datos y programa de consulta. Mi parte: sobre todo front-end; además Java, diseño de base de datos y los planes. `HTML · Java · Base de datos`
6. Contacto, GitHub, LinkedIn y CV de desarrollo («próximamente» hasta que exista).

Sin fechas, prácticas, Erasmus ni «titulación 2028».

### Sobre mí y contacto
1. Foto y «Me gusta el monte, el deporte y llevar una vida saludable.»
2. Monte · Deporte · Vida saludable, con tres grabados pequeños (esperan a la decisión sobre las imágenes).
3. Datos: Bilbao · español, euskera B2, inglés B2 · carné B · Técnico Superior en DAW (Zabalburu).
4. Contacto: correo (abrir y **copiar**), LinkedIn, GitHub y los CV. Sin teléfono y sin formulario.

## 4. Elementos comunes
- **Cielo:** fondo `#04050a`, estrellas con profundidad y parpadeo. **Estrellas fugaces** de vez en cuando y estela suave al mover el ratón.
- **Atlas antiguo** (imágenes provisionales): círculos graduados, estrellas de cuatro puntas, líneas finas que no tocan las estrellas, letras griegas, grabados.
- **Ruta de estrellas** (subpáginas): constelación lateral con una estrella por sección; se ilumina la actual y al pulsarla salta. En móvil, discreta y sin tapar texto.
- Ámbar = tiempo libre, cian = desarrollo, hueso = resto. Tipografías actuales.
- Pie: copyright e iconos. Sin «Monte y teclado».
- Al entrar en una subpágina arranca el mismo cielo, con transición de vista donde el navegador la admita; donde no, carga normal.

## 5. Idiomas
Castellano en la raíz; `/en/` y `/eu/` como copias estáticas, con selector en la cabecera y `lang`/`hreflang` correctos. Sin traducir con JS, sin texto dentro de imágenes. Las traducciones las redacta Claude; **el euskera lo revisa Julen** antes de publicar. Se construyen al final, cuando el castellano esté cerrado. Hay que ampliar el hook de versionado y el sitemap a las carpetas nuevas.

## 6. Accesibilidad y rendimiento
- Con «reducir movimiento» (activo en el Windows de Julen): sin vuelos, fugaces ni parpadeo, y un botón «Activar animación» que recuerda la elección.
- Todo accesible con teclado, foco visible, `alt`, contraste suficiente sobre las estrellas.
- Sin JavaScript, los textos y enlaces se ven y funcionan (las constelaciones son enlaces normales).
- La animación se detiene con la pestaña oculta y usa menos estrellas en móvil.

**También hay que actualizar:** títulos, descripciones, Open Graph y JSON-LD (dicen «titulación 2028»), `404.html`, `sitemap.xml` y los menús de todas las páginas.

**Fácil de retocar:** imágenes en ficheros sueltos; posiciones, tamaños, colores y forma de cada constelación juntos en un solo sitio y comentados.

**Reglas de construcción:** scripts clásicos con `defer`, sin módulos (la web se abre también con `file://`); textos y enlaces de los paneles en el HTML, no en JS; grabados como `<img>` en el HTML para que el versionado los vea; estrellas generadas con semilla fija para que el cielo coincida entre páginas.

## 7. Comprobación
320×568, 375, 768, 1280, 1920 px y móvil apaisado sin desbordes; los dos vuelos, el salto y la vuelta; teclado; movimiento reducido; sin JS; enlaces y CV en los tres idiomas.

## 8. Retoques aplazados (se ven al construir)
- Portada: cambiar las imágenes, el fondo de las constelaciones y la colocación de los elementos (Julen aún no ha concretado cómo).
- Grabados definitivos a buena resolución (originales en Canva; descargarlos requiere su permiso).

## 9. Antes de subir la rama (Julen)
El repositorio es público: con un `push` ya se ven el nombre de la empresa y el texto de titulado.

Confirmar que puede nombrar a Recyclon; decir si añade formación en IA; revisar qué afirmaciones «a futuro» son ya ciertas.

## 10. Decisiones de Claude (cámbialas si no te gustan)
Logos oficiales en vez de propios; el orden de Desarrollo (proyectos al final) y las frases de sus cualidades; el botón «Activar animación»; quitar el lema también del pie; los idiomas al final; el reparto de fotos por cualidad; el titular de Desarrollo y la frase de Sobre mí; orden de construcción (Inicio → Tiempo libre → Desarrollo → Sobre mí → idiomas); en `/en/` el CV de tiempo libre enlaza el PDF en español mientras no haya versión inglesa; `tl-8` y `tl-4/5` se siguen publicando como hasta ahora.
