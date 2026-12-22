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
