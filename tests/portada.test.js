const test = require('node:test'), assert = require('node:assert');
const { leer } = require('./paginas.js');

test('portada: tres puertas que son enlaces de verdad y nada de lo antiguo', () => {
  const html = leer('index.html');
  for (const [id, href] of [['tl', 'tiempo-libre/index.html'], ['dv', 'desarrollo/index.html'], ['yo', 'sobre-mi/index.html']]) {
    assert.match(html, new RegExp(`<a class="puerta[^"]*" data-puerta="${id}" href="${href}"`));
  }
  assert.doesNotMatch(html, /sumario|dos-caras|pie-linea|2028/);
  assert.match(html, /<canvas class="cielo" data-manual/);
});

test('portada: Sobre mí se abre directa; las paradas solo presentan, entran o vuelven', () => {
  for (const l of ['', 'en/', 'eu/']) {
    const html = leer(l + 'index.html');
    assert.doesNotMatch(html, /data-viajar|data-de="yo"/, l);
    for (const id of ['tl', 'dv']) assert.match(html, new RegExp(`data-de="${id}"`), l);
  }
  assert.doesNotMatch(leer('js/portada.js'), /alPulsar\(e, 'yo'\)/);
});

test('Sobre mí: aurora con una J y una I de estrellas detrás de la cara, con una invitación', () => {
  for (const l of ['', 'en/', 'eu/']) {
    const html = leer(l + 'sobre-mi/index.html');
    const svg = html.match(/<svg class="cumbre"[\s\S]*?<\/svg>/)[0];
    for (const capa of ['aurora', 'constelacion']) assert.match(svg, new RegExp(`class="${capa}`), l + capa);
    assert.doesNotMatch(svg, /corredor|bandera|sendero|class="monte/, l);
    assert.doesNotMatch(html, /class="anillo"|class="lead">Me gusta el monte/, l);
  }
  assert.match(leer('sobre-mi/index.html'), /<h1>Soy <em>Julen,<\/em> conóceme\.<\/h1>/);
  assert.doesNotMatch(leer('css/estilo.css'), /\.hero-foto(\.\w+)?::(before|after)|corredor|sendero/);
});

test('destino: acerca sin pasarse y deja la puerta en la mitad de arriba', () => {
  const { destino } = require('../js/portada.js');
  for (const [w, h] of [[1280, 720], [375, 812], [320, 568], [812, 375]]) {
    for (const radio of [8, 60, 220]) {
      const puerta = { x: w * 0.2, y: h * 0.7, radio };
      const c = destino(puerta, { w, h });
      assert.ok(c.z >= 1.15 && c.z <= 1.7, `z=${c.z}`);
      const x = w / 2 + (puerta.x - w / 2 - c.x) * c.z, y = h / 2 + (puerta.y - h / 2 - c.y) * c.z;
      assert.ok(Math.abs(x - w / 2) < 0.5 && y < h / 2, `${w}x${h}: ${x},${y}`);
    }
  }
});

test('destino: en móvil el dibujo queda por encima del texto del panel', () => {
  const { destino } = require('../js/portada.js');
  for (const [w, h, techo] of [[375, 650, 330], [360, 640, 300], [320, 568, 270]]) {
    const puerta = { x: w * 0.25, y: h * 0.75, radio: 60 };
    const c = destino(puerta, { w, h, techo });
    const y = h / 2 + (puerta.y - h / 2 - c.y) * c.z;
    assert.ok(y + 0.95 * puerta.radio * c.z <= techo + 0.5, `${w}x${h}: acaba en ${y}`);
  }
});

test('sin insignias redondeadas: fotos en Sobre mí y títulos en constelación', () => {
  for (const l of ['', 'en/', 'eu/']) {
    const sm = leer(l + 'sobre-mi/index.html'), tl = leer(l + 'tiempo-libre/index.html');
    assert.doesNotMatch(sm + tl, /insignias|ico-salud/, l);
    assert.strictEqual(sm.match(/<div class="recuerdos[\s\S]*?<\/div>/)[0].match(/<img /g).length, 3, l);
    assert.strictEqual(tl.match(/<ul class="titulos-cielo[\s\S]*?<\/ul>/)[0].match(/<li>/g).length, 5, l);
  }
});

test('entrar: se parte de donde estabas y el punto elegido acaba en el centro, muy cerca', () => {
  const { dentro } = require('../js/portada.js');
  const vista = { w: 375, h: 812 }, punto = { x: 280, y: 600 }, de = { x: 40, y: 90, z: 1.4 };
  const a = dentro(punto, 60, vista, de, 0), b = dentro(punto, 60, vista, de, 1);
  assert.ok(Math.abs(a.x - de.x) < 0.01 && Math.abs(a.y - de.y) < 0.01 && a.z === de.z);
  assert.ok(Math.abs(punto.x - vista.w / 2 - b.x) < 0.01 && Math.abs(punto.y - vista.h / 2 - b.y) < 0.01 && b.z > 8);
});

test('entrar: durante el zoom se dibuja una copia ya pintada, no el SVG a tamaño gigante', () => {
  const js = leer('js/portada.js');
  assert.match(js, /entrada && p\.copia \? p\.copia : p\.grabado/);
});

test('llegada: el fundido es corto y sin espera, y la cabecera no hace un segundo fundido', () => {
  const css = leer('css/estilo.css');
  assert.match(css, /html\.llegando \.ruta \{ animation: llegar \.4s backwards/);
  assert.match(css, /html\.llegando #inicio \.rev \{ opacity: 1; transform: none; transition: none; \}/);
});

test('primer toque: vuelo corto y un segundo toque lo termina', () => {
  const js = leer('js/portada.js');
  assert.match(js, /dur: 1200/);
  assert.match(js, /if \(viaje && abierto\) viaje\.dur = 1;/);
  assert.match(leer('css/portada.css'), /transform 1\.2s/);
});
