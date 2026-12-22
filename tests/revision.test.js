const test = require('node:test'), assert = require('node:assert');
const { leer } = require('./paginas.js');

test('quitar la animación en pleno vuelo lo termina en el acto', () => {
  const { avance } = require('../js/portada.js');
  assert.strictEqual(avance(100, 1900, true), 100 / 1900);
  assert.strictEqual(avance(5000, 1900, true), 1);
  assert.strictEqual(avance(100, 1900, false), 1);
});

test('pantallas bajas: el texto del panel tiene fondo propio', () => {
  assert.match(leer('css/portada.css'), /@media \(max-height: 43\.75em\) \{\s*\.panel \{[^}]*background/);
});

test('móvil: el pie deja sitio a la ruta y al botón fijos', () => {
  assert.match(leer('css/estilo.css'), /body:has\(\.ruta\) \.pie \{ padding-bottom/);
});

test('el menú se queda a la derecha aunque no haya selector de idioma (404)', () => {
  assert.match(leer('css/estilo.css'), /\.cabecera \.pildora \{ grid-column: -2 \/ -1; \}/);
});

test('en y eu: el bloque de código no está en castellano', () => {
  for (const l of ['en', 'eu']) assert.doesNotMatch(leer(l + '/desarrollo/index.html'), /\b(perfil|herramientas|idiomas|titulacion):?\s*[:=]/);
});

test('el versionado no toca carpetas privadas', () => {
  assert.match(leer('scripts/versionar-assets.ps1'), /notmatch '[^']*\|taste\|\\?\.claude/);
});
