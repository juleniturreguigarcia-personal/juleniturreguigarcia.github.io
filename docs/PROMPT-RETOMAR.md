# Cómo retomar el trabajo con Claude

## Misma carpeta, mismo ordenador
Abre Claude Code en la carpeta del repo, comprueba que estás en la rama `rediseno-revista` (`git branch --show-current`) y pega el prompt de abajo.

## Otro ordenador
La rama `rediseno-revista` está solo en el ordenador donde se creó hasta que se suba con `git push -u origin rediseno-revista` (hay que pedirlo). Si ya está subida:
```powershell
git clone https://github.com/juleniturreguigarcia-personal/juleniturreguigarcia.github.io.git
cd juleniturreguigarcia.github.io
git checkout rediseno-revista
powershell -ExecutionPolicy Bypass -File scripts/instalar-hooks.ps1
```
Si ya lo tienes clonado: `git fetch`, `git checkout rediseno-revista` y `git pull`. La carpeta `cv/privado/` (teléfono y la foto original sin pixelar) no se sube a git: cópiala a mano si la necesitas.

## Prompt para pegar en Claude Code
```
Vamos a continuar el trabajo en mi página web personal. Antes de nada lee CLAUDE.md y docs/cerebro.md completos: contienen todo el contexto, las decisiones tomadas, mis datos reales (no exageres nada), las reglas técnicas (hook de versionado, teléfono fuera del repo, no publicar caras de menores sin pixelar) y lo que queda pendiente. Estás en la rama rediseno-revista: es el rediseño "Revista espacial" (lema "Monte y teclado.", estrellas de fondo, menú en píldora con selección al pasar el ratón, ámbar para tiempo libre y cian para desarrollo, Bodoni Moda, línea de tiempo tipo sumario). Sustituye al diseño "Dos cielos", que no me gustó por parecer estándar. Tienes el diseño y el plan en docs/superpowers/. Hay cambios sin commitear (mira git status) y la rama puede no estar subida a GitHub. Resume en 5 líneas lo que has entendido y qué falta, y pregúntame por dónde quiero seguir. No hagas commit ni push sin que te lo pida, no toques images/CaraJulen2026.png (la retoqué yo a mano) y responde en español.
```

Si quieres hacer algo concreto, añade al final: "Hoy quiero: hacer más grande la foto de tiempo libre", "Hoy quiero añadir otra foto de monitor con las caras pixeladas", "Hoy quiero revisar el euskera del CV", "Hoy quiero commitear y subir la rama".
