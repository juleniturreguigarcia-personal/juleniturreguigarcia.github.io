/* Ruta de estrellas: ilumina en el lateral la sección que estás leyendo. */
(function () {
  'use strict';
  /* tops: distancia de cada sección al borde de arriba · limite: a partir de dónde cuenta */
  function actual(tops, limite, alFinal) {
    if (alFinal) return tops.length - 1;
    var i = 0;
    tops.forEach(function (t, k) { if (t <= limite) i = k; });
    return i;
  }
  if (typeof module !== 'undefined') module.exports = { actual: actual };
  if (typeof document === 'undefined') return;

  var enlaces = [].slice.call(document.querySelectorAll('.ruta a'));
  if (!enlaces.length) return;
  var secciones = enlaces.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  function marcar() {
    var tops = secciones.map(function (s) { return s.getBoundingClientRect().top; });
    var i = actual(tops, innerHeight * 0.45, innerHeight + scrollY >= document.documentElement.scrollHeight - 2);
    enlaces.forEach(function (a, k) { if (k === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  addEventListener('scroll', marcar, { passive: true });
  addEventListener('resize', marcar);
  addEventListener('load', marcar);
  marcar();
})();
