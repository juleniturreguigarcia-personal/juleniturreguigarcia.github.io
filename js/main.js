/* Animaciones suaves de la web. Todo es opcional: sin JS la página se ve completa. */
(function () {
  'use strict';
  var reducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1) Aparición al hacer scroll (.rev) y dibujo de las constelaciones (.dibuja / .punto)
  var objetivos = document.querySelectorAll('.rev, .dibuja, .punto');
  if (!('IntersectionObserver' in window) || reducido) {
    objetivos.forEach(function (el) { el.classList.add('visto'); });
  } else {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visto'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    objetivos.forEach(function (el) { obs.observe(el); });
  }

  // 2) Las estrellas del fondo se desplazan un poco con el ratón (profundidad)
  if (!reducido && window.matchMedia('(pointer: fine)').matches) {
    var raiz = document.body, x = 0, y = 0, pendiente = false;
    window.addEventListener('pointermove', function (e) {
      x = (e.clientX / window.innerWidth - 0.5) * -14;
      y = (e.clientY / window.innerHeight - 0.5) * -14;
      if (!pendiente) {
        pendiente = true;
        requestAnimationFrame(function () {
          raiz.style.setProperty('--px', x.toFixed(1) + 'px');
          raiz.style.setProperty('--py', y.toFixed(1) + 'px');
          pendiente = false;
        });
      }
    }, { passive: true });
  }

  // 3) Las órbitas (SVG animado) se paran si el usuario prefiere menos movimiento
  if (reducido) {
    document.querySelectorAll('svg').forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });
  }
})();
