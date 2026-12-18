# Cómo retomar el trabajo con Claude (en otro ordenador)

## Pasos en casa
```powershell
git clone https://github.com/juleniturreguigarcia-personal/juleniturreguigarcia.github.io.git
cd juleniturreguigarcia.github.io
git checkout web-multipagina
powershell -ExecutionPolicy Bypass -File scripts/instalar-hooks.ps1
```
Si ya lo tienes clonado: `git fetch` y `git checkout web-multipagina` y `git pull`.

Opcional (solo si vas a generar los CV con teléfono): crea el archivo `cv/privado/telefono.txt` con tu número (esa carpeta no se sube a git) y ejecuta `powershell -ExecutionPolicy Bypass -File cv/generar.ps1`.

## Prompt para pegar en Claude Code (abre Claude dentro de la carpeta del repo)

```
Vamos a continuar el trabajo en mi página web personal. Antes de nada lee CLAUDE.md y docs/cerebro.md completos: contienen todo el contexto, las decisiones tomadas, mis datos reales (no exageres nada), las reglas técnicas (hook de versionado, teléfono fuera del repo) y lo que queda pendiente. Estás en la rama web-multipagina. La web ya tiene las 5 páginas con el enfoque "Dos cielos" y la he dado por buena como base; ahora quiero ir cambiando cosas. Resume en 5 líneas lo que has entendido y qué es lo siguiente pendiente, y pregúntame por dónde quiero seguir. No hagas commit ni push sin que te lo pida, y responde en español.
```

Si quieres hacer algo concreto, añade al final del prompt, por ejemplo: "Hoy quiero: cambiar la tipografía de los titulares", "Hoy quiero añadir mis fotos", "Hoy quiero revisar el euskera del CV".
