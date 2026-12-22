const test = require('node:test'), assert = require('node:assert');
const { leer, existe } = require('./paginas.js');
const { PUERTAS, fases } = require('../js/portada.js');
const puntos = id => PUERTAS[id].trazos.flat().map(p => p.join(','));

test('hoguera: estrellas en la madera y ninguna en el fuego', () => {
  const fuego = PUERTAS.tl.trazos.flat().filter(([x]) => x > 40);
  assert.ok(fuego.length >= 4);
  for (const [, y] of fuego) assert.ok(y >= 59, 'estrella por encima de los troncos: ' + y);
});

test('portátil: se mantienen los símbolos </>', () => {
  for (const p of ['-26,-9', '26,-9', '6,-24', '-6,6']) assert.ok(puntos('dv').includes(p), p);
});

test('revelado: primero estrellas, luego líneas y al final la ilustración', () => {
  assert.strictEqual(fases(0).imagen, 0);
  const medio = fases(1200);
  assert.ok(medio.estrellas === 1 && medio.lineas > 0 && medio.imagen === 0);
  assert.deepStrictEqual(fases(10000), { estrellas: 1, lineas: 1, imagen: 1 });
});

test('las tres portadas usan las ilustraciones vectoriales', () => {
  for (const l of ['', 'en/', 'eu/']) for (const n of ['tiempo-libre', 'desarrollo']) {
    assert.match(leer(l + 'index.html'), new RegExp(`images/atlas/${n}\\.svg`), l + n);
  }
  assert.ok(existe('images/atlas/tiempo-libre.svg') && existe('images/atlas/desarrollo.svg'));
});

test('botones: resguardo más oscuro y colores por tema solo en Sobre mí', () => {
  const css = require('./paginas.js').leer('css/estilo.css');
  // velo translúcido y no color-mix: con color-mix el panel de la portada tardaba medio segundo en pintarse
  assert.match(css, /linear-gradient\(rgba\(42, 20, 0, \.18\) 0 0\) 0 0 \/ var\(--talon\)/);
  assert.doesNotMatch(css, /color-mix\(in srgb, var\(--papel\)/);
  assert.match(css, /\.pg-neutro #contacto \.boton\[href\*="CV_tiempo"\] \{ --papel: var\(--ambar\); \}/);
  assert.match(css, /\.pg-neutro #contacto :is\(\.boton\[href\*="github\.com"\], \.boton\[aria-disabled\]\) \{ --papel: var\(--cian\); \}/);
});

test('fotos: en móvil se sirve una versión ligera que existe, en los tres idiomas', () => {
  for (const l of ['', 'en/', 'eu/']) for (const p of ['tiempo-libre', 'sobre-mi']) {
    const html = leer(l + p + '/index.html');
    assert.doesNotMatch(html, /tl-2\.jpg/, l + p);
    const juegos = [...html.matchAll(/srcset="([^"]+)" sizes="\(max-width: 40em\)/g)];
    assert.strictEqual(juegos.length, p === 'sobre-mi' ? 3 : 6, l + p);
    for (const [, lista] of juegos) for (const c of lista.split(', ')) {
      const ruta = c.split(' ')[0].replace(/^(\.\.\/)+/, '');
      assert.ok(existe(ruta), ruta);
    }
  }
});
