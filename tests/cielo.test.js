const test = require('node:test'), assert = require('node:assert');
const Cielo = require('../js/cielo.js');

test('mismo cielo en todas las páginas', () => {
  assert.deepStrictEqual(Cielo.crearEstrellas(50, 7), Cielo.crearEstrellas(50, 7));
  assert.notDeepStrictEqual(Cielo.crearEstrellas(50, 7), Cielo.crearEstrellas(50, 8));
});

test('las estrellas caen dentro de sus rangos', () => {
  for (const s of Cielo.crearEstrellas(500, 1)) {
    assert.ok(s.x >= -0.5 && s.x < 0.5 && s.y >= -0.5 && s.y < 0.5);
    assert.ok(s.d >= 0.15 && s.d <= 1 && s.r >= 0.3 && s.r <= 1.8);
  }
});

test('preferencia de animación: arranca animada y el botón manda', () => {
  const guardado = {};
  global.localStorage = { getItem: k => guardado[k] ?? null, setItem: (k, v) => { guardado[k] = v; } };
  global.matchMedia = () => ({ matches: true }); // «reducir movimiento» activado
  assert.strictEqual(Cielo.animacion(), true);
  Cielo.fijarAnimacion(false);
  assert.strictEqual(Cielo.animacion(), false);
  Cielo.fijarAnimacion(true);
  assert.strictEqual(Cielo.animacion(), true);
});

function moduloNuevo() {
  delete require.cache[require.resolve('../js/cielo.js')];
  return require('../js/cielo.js');
}

test('preferencia de animación: sin almacenamiento no falla y el botón sirve', () => {
  global.localStorage = { getItem() { throw new Error('bloqueado'); }, setItem() { throw new Error('bloqueado'); } };
  global.matchMedia = () => ({ matches: false });
  const C = moduloNuevo();
  assert.strictEqual(C.animacion(), true);
  C.fijarAnimacion(false);
  assert.strictEqual(C.animacion(), false);
});

test('preferencia de animación: lo guardado en otra pestaña se respeta', () => {
  const guardado = {};
  global.localStorage = { getItem: k => guardado[k] ?? null, setItem: (k, v) => { guardado[k] = v; } };
  const C = moduloNuevo();
  C.fijarAnimacion(true);
  guardado.animacion = 'no';
  assert.strictEqual(C.animacion(), false);
});

test('el botón manda también sobre las animaciones CSS', () => {
  const css = require('node:fs').readFileSync(require('node:path').join(__dirname, '../css/estilo.css'), 'utf8');
  assert.match(css, /html\.sin-animacion \*/);
  const media = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));
  assert.doesNotMatch(media.slice(0, media.indexOf('\n}')), /^\s*\*/m);
});

test('en reposo el cielo se pinta a 30 imágenes por segundo; con movimiento, a todas', () => {
  const C = moduloNuevo();
  assert.strictEqual(C.toca(1016, 1000, false), false);
  assert.strictEqual(C.toca(1033, 1000, false), true);
  assert.strictEqual(C.toca(1016, 1000, true), true);
});
