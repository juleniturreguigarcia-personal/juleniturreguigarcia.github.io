const test = require('node:test'), assert = require('node:assert'), path = require('node:path');
const { leer, existe } = require('./paginas.js');

const BASE = ['index.html', 'tiempo-libre/index.html', 'desarrollo/index.html', 'sobre-mi/index.html'];
const IDIOMAS = { es: '', en: 'en/', eu: 'eu/' };
const contar = (html, re) => (html.match(re) || []).length;
const forma = html => [contar(html, /<section/g), contar(html, /<img/g), contar(html, /<video/g), contar(html, /\.pdf/g), contar(html, /class="puerta/g)];

for (const p of BASE) {
  test(p + ': existe en los tres idiomas, con la misma estructura', () => {
    for (const [lang, pre] of Object.entries(IDIOMAS)) {
      const ruta = pre + p;
      assert.ok(existe(ruta), ruta);
      const html = leer(ruta);
      assert.match(html, new RegExp(`<html lang="${lang}">`), ruta);
      assert.deepStrictEqual(forma(html), forma(leer(p)), ruta);
      for (const h of ['es', 'en', 'eu']) assert.match(html, new RegExp(`hreflang="${h}"`), ruta);
      // el selector lleva a la misma página en el otro idioma
      const selector = html.match(/<div class="idiomas"[\s\S]*?<\/div>/)[0];
      for (const [, href, otro] of selector.matchAll(/<a href="([^"]+)" hreflang="(\w+)"/g)) {
        assert.strictEqual(path.posix.join(path.posix.dirname(ruta), href), IDIOMAS[otro] + p, ruta + ' → ' + otro);
      }
    }
  });
}

test('las traducciones no dejan frases en castellano', () => {
  for (const pre of ['en/', 'eu/']) for (const p of BASE) {
    const html = leer(pre + p).replace(/<div class="idiomas"[\s\S]*?<\/div>/, '');
    assert.doesNotMatch(html, /Tiempo libre|Sobre mí|Saltar al contenido|Volver al inicio|Escríbeme|Títulos/, pre + p);
  }
});

test('sitemap con las doce direcciones', () => {
  assert.strictEqual(contar(leer('sitemap.xml'), /<loc>/g), 12);
});

test('en euskera, el CV en euskera va antes que el de castellano', () => {
  for (const p of ['eu/tiempo-libre/index.html', 'eu/sobre-mi/index.html']) {
    const cvs = [...leer(p).matchAll(/CV_tiempo-libre_(es|eu)\.pdf/g)].map(m => m[1]);
    assert.ok(cvs.length >= 2, p);
    cvs.forEach((l, i) => assert.strictEqual(l, i % 2 ? 'es' : 'eu', p));
  }
});

test('la 404 habla el idioma de la dirección pedida (en y eu)', () => {
  const html = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', '404.html'), 'utf8');
  const codigo = html.match(/<script id="idioma-404">([\s\S]*?)<\/script>/)[1];
  for (const [ruta, lang, boton] of [['/en/nada', 'en', 'Back to home'], ['/eu/x/y', 'eu', 'Itzuli hasierara'], ['/nada', 'es', null]]) {
    const nodos = {}, nodo = s => (nodos[s] ||= { lastChild: {}, setAttribute(k, v) { this[k] = v; } });
    const document = { documentElement: { lang: 'es' }, querySelector: nodo, querySelectorAll: s => [0, 1, 2, 3].map(i => nodo(s + i)) };
    new Function('document', 'location', codigo)(document, { pathname: ruta });
    assert.strictEqual(document.documentElement.lang, lang);
    assert.strictEqual(nodos['.botones a'] ? nodos['.botones a'].lastChild.textContent : null, boton);
  }
});
