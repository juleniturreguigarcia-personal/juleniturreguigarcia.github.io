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

test('portada: no guarda medidas mientras llega con zoom (descentraba los dibujos)', () => {
  assert.match(leer('js/portada.js'), /if \(!llegando\(\)\) guardadas\[id\] = m;/);
});

test('vuelta: sale de la página de donde vienes y las estrellas van hacia dentro', () => {
  assert.match(leer('js/cielo.js'), /sessionStorage\.setItem\('vuelta', de\)/);
  assert.match(leer('js/cielo.js'), /atras \? -ahora : ahora/);
  assert.match(leer('js/portada.js'), /if \(puertas\[de\] && Cielo\.animacion\(\)\) volverDe\(de\);/);
});

test('vuelta: las letras salen las últimas', () => {
  assert.match(leer('css/portada.css'), /\.sin-letras \.escena > \.quien/);
  assert.match(leer('js/portada.js'), /classList\.remove\('sin-letras'\); \}, 250\)/);
});
