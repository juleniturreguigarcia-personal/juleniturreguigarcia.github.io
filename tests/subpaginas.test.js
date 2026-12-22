const test = require('node:test'), assert = require('node:assert');
const { leer } = require('./paginas.js');

const ids = html => [...html.matchAll(/<section[^>]* id="([^"]+)"/g)].map(m => m[1]);
function comprobarRuta(pagina) {
  const html = leer(pagina), ruta = html.match(/<nav class="ruta"[\s\S]*?<\/nav>/);
  assert.ok(ruta, 'falta la ruta de estrellas');
  const destinos = [...ruta[0].matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
  assert.deepStrictEqual(destinos, ids(html), 'la ruta y las secciones no coinciden');
  assert.match(html, /js\/ruta\.js/);
}
function comprobarMedios(html) {
  for (const [img] of html.matchAll(/<img[^>]*>/g)) assert.match(img, / alt="/, img);
  for (const [v] of html.matchAll(/<video[^>]*>/g)) assert.match(v, / aria-label="/, v);
}

test('ruta: se marca la última sección que ha pasado el límite', () => {
  const { actual } = require('../js/ruta.js');
  assert.strictEqual(actual([0, 800, 1600], 300, false), 0);
  assert.strictEqual(actual([-800, 100, 900], 300, false), 1);
  assert.strictEqual(actual([-900, -100, 500], 300, true), 2); // al final de la página
});

test('tiempo libre: tres cualidades con fotos y sin trayectoria', () => {
  const html = leer('tiempo-libre/index.html');
  comprobarRuta('tiempo-libre/index.html');
  assert.deepStrictEqual(ids(html), ['inicio', 'que-hago', 'titulos', 'contacto']);
  const nombres = [...html.matchAll(/<article class="cualidad[\s\S]*?<h2>([\s\S]*?)<\/h2>/g)].map(m => m[1].replace(/<[^>]+>/g, ''));
  assert.deepStrictEqual(nombres, ['Sé llevar un equipo', 'Me adapto a cada persona', 'Animo al grupo']);
  assert.doesNotMatch(html, /sumario|Trayectoria|2028/);
  comprobarMedios(html);
});

test('desarrollo: secciones en orden, logos con nombre, Recyclon e IA', () => {
  const html = leer('desarrollo/index.html');
  comprobarRuta('desarrollo/index.html');
  assert.deepStrictEqual(ids(html), ['inicio', 'cualidades', 'tecnologias', 'ia', 'proyectos', 'contacto']);
  const logos = [...html.matchAll(/<li class="tecno"><span><img src="\.\.\/images\/tec\/[^"]+"[^>]*><\/span><b>([^<]+)<\/b><\/li>/g)].map(m => m[1]);
  assert.deepStrictEqual(logos, ['HTML', 'CSS', 'JavaScript', 'Java', 'SQL', 'Git', 'GitHub']);
  assert.match(html, /Recyclon S\.L\.S\./);
  assert.match(html, /Claude Code/);
  assert.doesNotMatch(html, /2028|Erasmus|Prácticas|sumario/);
  assert.strictEqual(html.match(/próximamente/gi).length, 1);
  comprobarMedios(html);
});

test('sobre mí: con el contacto dentro, sin formulario', () => {
  const html = leer('sobre-mi/index.html');
  comprobarRuta('sobre-mi/index.html');
  assert.deepStrictEqual(ids(html), ['inicio', 'gustos', 'datos', 'contacto']);
  assert.match(html, /mailto:juleniturreguigarcia@gmail\.com/);
  assert.match(html, /<button[^>]*data-copiar="juleniturreguigarcia@gmail\.com"/);
  assert.match(html, /Me gusta el monte, el deporte y llevar una vida saludable\./);
  assert.doesNotMatch(html, /<form|2028|2027/);
  comprobarMedios(html);
});
