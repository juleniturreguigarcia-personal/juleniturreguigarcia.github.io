const test = require('node:test'), assert = require('node:assert'), path = require('node:path');
const { PAGINAS, leer, existe } = require('./paginas.js');

for (const p of PAGINAS) {
  test(p + ': sin lema en el pie ni librerías de fuera', () => {
    const html = leer(p);
    assert.doesNotMatch(html, /pie-lema/);
    assert.doesNotMatch(html, /<script[^>]+src="http|<link[^>]+rel="stylesheet"[^>]+href="http/);
  });
  test(p + ': todo lo que enlaza existe', () => {
    const html = leer(p).replace(/<!--[\s\S]*?-->/g, '');
    for (const [, url] of html.matchAll(/(?:\s(?:src|href|poster))="([^"]+)"/g)) {
      if (/^(https?:|mailto:|tel:|data:|#)/.test(url)) continue;
      let ruta = url.split(/[?#]/)[0];
      ruta = ruta.startsWith('/') ? ruta.slice(1) : path.posix.join(path.posix.dirname(p), ruta);
      if (ruta === '' || ruta === '.' || ruta.endsWith('/')) ruta = path.posix.join(ruta, 'index.html');
      assert.ok(existe(ruta), url + ' no existe');
    }
  });
}

test('el menú ya no enlaza a Contacto y la dirección antigua redirige', () => {
  for (const p of PAGINAS) assert.doesNotMatch(leer(p), /href="[^"]*contacto\/(index\.html)?"/, p);
  const viejo = leer('contacto/index.html');
  assert.match(viejo, /<meta http-equiv="refresh" content="0; url=\.\.\/sobre-mi\/index\.html#contacto"/);
  assert.match(viejo, /<a href="\.\.\/sobre-mi\/index\.html#contacto">/);
});

test('ningún teléfono en ninguna página', () => {
  for (const p of PAGINAS) assert.doesNotMatch(leer(p), /(\+34)?[ .]?[6-9]\d{2}([ .]?\d{3}){2}/, p);
});

test('buscadores: nada de fechas futuras, JSON-LD válido y sitemap al día', () => {
  for (const p of PAGINAS) assert.doesNotMatch(leer(p), /2028|2027|[Tt]rayectoria/, p);
  const ld = leer('index.html').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
  assert.doesNotThrow(() => JSON.parse(ld));
  assert.doesNotMatch(leer('sitemap.xml'), /contacto\//);
});
