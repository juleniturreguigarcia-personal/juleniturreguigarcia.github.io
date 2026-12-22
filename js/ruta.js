/* Ruta de estrellas: la línea entre estrellas se rellena al bajar y se ilumina la sección que estás leyendo. */
(function () {
  'use strict';
  /* puntos: posición del scroll en la que se llega a cada estrella.
     Devuelve la estrella actual y cuánto lleva lleno el tramo que acaba en cada una (0 a 1) */
  function avance(puntos, y) {
    var i = 0;
    var lleno = puntos.map(function (p, k) {
      if (y >= p) i = k;
      if (!k) return 1;
      return Math.min(1, Math.max(0, (y - puntos[k - 1]) / (p - puntos[k - 1] || 1)));
    });
    return { actual: i, lleno: lleno };
  }
  /* Las últimas secciones no llegan a subir hasta el límite: se les reserva un trozo antes del final */
  function puntos(tops, limite, max) {
    return tops.map(function (t, k) { return k ? Math.min(t - limite, max - (tops.length - 1 - k) * 120) : 0; });
  }
  if (typeof module !== 'undefined') module.exports = { avance: avance, puntos: puntos };
  if (typeof document === 'undefined') return;

  var enlaces = [].slice.call(document.querySelectorAll('.ruta a'));
  if (!enlaces.length) return;
  var secciones = enlaces.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  function marcar() {
    var tops = secciones.map(function (s) { return s.getBoundingClientRect().top + scrollY; });
    var a = avance(puntos(tops, innerHeight * 0.45, document.documentElement.scrollHeight - innerHeight), scrollY + 2);
    enlaces.forEach(function (e, k) {
      e.style.setProperty('--lleno', a.lleno[k]);
      e.classList.toggle('pasada', k <= a.actual);
      if (k === a.actual) e.setAttribute('aria-current', 'true'); else e.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', marcar, { passive: true });
  addEventListener('resize', marcar);
  addEventListener('load', marcar);
  marcar();
})();
