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

test('preferencia de animación: la elección manda sobre el sistema', () => {
  const guardado = {};
  global.localStorage = { getItem: k => guardado[k] ?? null, setItem: (k, v) => { guardado[k] = v; } };
  global.matchMedia = () => ({ matches: true }); // «reducir movimiento» activado
  assert.strictEqual(Cielo.animacion(), false);
  Cielo.fijarAnimacion(true);
  assert.strictEqual(Cielo.animacion(), true);
});

test('preferencia de animación: sin almacenamiento no falla y manda el sistema', () => {
  global.localStorage = { getItem() { throw new Error('bloqueado'); }, setItem() { throw new Error('bloqueado'); } };
  global.matchMedia = () => ({ matches: false });
  assert.strictEqual(Cielo.animacion(), true);
  assert.doesNotThrow(() => Cielo.fijarAnimacion(false));
});
