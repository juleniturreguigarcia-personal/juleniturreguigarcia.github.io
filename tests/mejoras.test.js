const test = require('node:test'), assert = require('node:assert');
const { leer } = require('./paginas.js');
const Cielo = require('../js/cielo.js');

test('el cielo no pinta a más del doble de resolución', () => {
  assert.strictEqual(Cielo.densidad(3), 2);
  assert.strictEqual(Cielo.densidad(1.5), 1.5);
  assert.strictEqual(Cielo.densidad(undefined), 1);
});

test('menú de móvil: lo de detrás queda inerte y se libera al cerrar', () => {
  const js = leer('js/main.js');
  assert.match(js, /detras\(false\)/);
  assert.match(js, /detras\(abierto\)/);
});
