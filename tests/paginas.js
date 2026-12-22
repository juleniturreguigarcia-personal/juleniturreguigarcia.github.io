/* Utilidades para las pruebas: leer las páginas de la web */
const fs = require('node:fs'), path = require('node:path');
const RAIZ = path.join(__dirname, '..');
const PAGINAS = ['index.html', 'tiempo-libre/index.html', 'desarrollo/index.html', 'sobre-mi/index.html', 'contacto/index.html', '404.html'].concat(
  ['en', 'eu'].flatMap(l => ['index.html', 'tiempo-libre/index.html', 'desarrollo/index.html', 'sobre-mi/index.html'].map(p => l + '/' + p)).filter(p => fs.existsSync(path.join(RAIZ, p))));
const leer = ruta => fs.readFileSync(path.join(RAIZ, ruta), 'utf8');
const existe = ruta => fs.existsSync(path.join(RAIZ, ruta));
module.exports = { RAIZ, PAGINAS, leer, existe };
