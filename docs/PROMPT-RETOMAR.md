# Cómo retomar el trabajo con Claude

## Rediseño v2 (rama `rediseno-v2`): prompt rápido
```
Seguimos con el rediseño v2 de mi web, en la rama rediseno-v2 (no crees otra, no fusiones ni subas nada). Lee CLAUDE.md, el punto 0 de la sección 9 de docs/cerebro.md (incluida mi lista en curso) y las últimas líneas de la sección 10.
Cómo trabajamos: te he dado una lista de cosas; hacemos una, me la enseñas, si no me gusta la mejoramos y pasamos a la siguiente, sin pararnos demasiado. Respóndeme en español y corto. Suelo dictar, así que si una palabra no cuadra, dedúcela o pregúntame. Para elegir diseño, hazme varios prototipos en una imagen y mándamela; aplica solo lo que elija. Dibujos al nivel del monte y el portátil de la portada, nunca líneas vectoriales sueltas.
Después de cada cambio, sin que te lo pida: cámbialo en es, en/ y eu/, pasa node --test "tests/*.test.js" y scripts/versionar-assets.ps1, haz commit local y actualiza la vista previa privada https://claude.ai/artifact/XZiP8hNw1wEvYSCg3DtP4h (la tengo abierta en ordenador y móvil; copia de index.html, css, js, images, fonts, tiempo-libre, desarrollo, sobre-mi, en y eu; sin PDFs; el index.html de esa copia lleva una meta claude:search). Antes de decirme que está, míralo en móvil y ordenador.
Dime en 3 líneas en qué punto estamos y sigue con lo siguiente de la lista.
```
La vista previa es privada y solo la abre tu cuenta.

## Misma carpeta, mismo ordenador
Abre Claude Code en la carpeta del repo, comprueba la rama (`git branch --show-current`; debería ser `main`) y pega el prompt de abajo.

## Otro ordenador
```powershell
git clone https://github.com/juleniturreguigarcia-personal/juleniturreguigarcia.github.io.git
cd juleniturreguigarcia.github.io
powershell -ExecutionPolicy Bypass -File scripts/instalar-hooks.ps1
```
Si ya lo tienes clonado: `git checkout main` y `git pull`. La carpeta `cv/privado/` (teléfono, originales de fotos sin pixelar, vídeos y zips) no se sube a git: cópiala a mano si la necesitas.

## Prompt para pegar en Claude Code
```
Vamos a continuar el trabajo en mi página web personal. Antes de nada lee CLAUDE.md y docs/cerebro.md completos: contienen todo el contexto, las decisiones tomadas, mis datos reales (no exageres nada), las reglas técnicas (hook de versionado, teléfono fuera del repo, no publicar caras de menores sin pixelar) y lo que queda pendiente. El rediseño "Revista espacial" (lema "Monte y teclado.", estrellas de fondo con destello, menú en píldora con fuente Unbounded, ámbar para tiempo libre y cian para desarrollo, Bodoni Moda, iconos propios en botones, galería de fotos y vídeos en arco, foto principal de Tiempo libre con borde en cordillera) ya está fusionado en main y publicado en GitHub Pages. Trabaja en main (o crea una rama si te lo pido). Resume en 5 líneas lo que has entendido y qué falta, y pregúntame por dónde quiero seguir. No hagas commit ni push sin que te lo pida, no toques images/CaraJulen2026.png (la retoqué yo a mano), y responde en español.
```

Si quieres hacer algo concreto, añade al final: "Hoy quiero: revisar la web en móvil", "Hoy quiero rellenar Sobre mí con fotos", "Hoy quiero revisar el euskera del CV", "Hoy quiero borrar los CV antiguos con teléfono del repo".
