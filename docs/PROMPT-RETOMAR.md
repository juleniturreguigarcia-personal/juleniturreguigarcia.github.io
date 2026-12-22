# Cómo retomar el trabajo con Claude

El rediseño v2 ya está publicado en `main`. La vista previa privada es https://claude.ai/artifact/XZiP8hNw1wEvYSCg3DtP4h y solo la abre tu cuenta.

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
