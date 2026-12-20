/* Comportamiento opcional de la web. Sin JS la página se ve completa. */
(function () {
  'use strict';
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 0) Vídeos en bucle (cortos y sin sonido): se cargan y arrancan al verse, con un botón para pausarlos
  document.querySelectorAll('video.bucle').forEach(function (v) {
    var b = document.createElement('button'), pausado = false;
    b.type = 'button'; b.className = 'pausa';
    var pintar = function (parado) { b.setAttribute('aria-label', parado ? 'Reproducir vídeo' : 'Pausar vídeo'); b.classList.toggle('en-pausa', parado); };
    var arrancar = function () { var p = v.play(); pintar(false); if (p && p.catch) p.catch(function () { pintar(v.paused); }); };
    b.addEventListener('click', function () {
      pausado = !v.paused;
      if (pausado) { v.pause(); pintar(true); } else arrancar();
    });
    pintar(false);
    v.parentNode.appendChild(b);
    if (!('IntersectionObserver' in window)) { arrancar(); return; }
    new IntersectionObserver(function (e) {
      if (!e[e.length - 1].isIntersecting) v.pause(); else if (!pausado) arrancar();
    }).observe(v);
  });

  // 1) Aparición al hacer scroll (.rev y filas del sumario)
  var objetivos = document.querySelectorAll('.rev, .sumario li');
  if (!('IntersectionObserver' in window) || reducido) {
    objetivos.forEach(function (el) { el.classList.add('visto'); });
  } else {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visto'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    objetivos.forEach(function (el, i) { el.style.setProperty('--d', ((i % 5) * 0.08) + 's'); obs.observe(el); });
  }

  // 2) Píldora: una pastilla se desliza hasta la página que vas a abrir
  var pildora = document.querySelector('.pildora');
  if (pildora) {
    var sel = document.createElement('span');
    sel.className = 'sel'; sel.setAttribute('aria-hidden', 'true');
    pildora.prepend(sel);
    var enlaces = pildora.querySelectorAll('a');
    var mostrar = function (a) {
      sel.style.setProperty('--a', getComputedStyle(a).getPropertyValue('--a'));
      sel.style.width = a.offsetWidth + 'px';
      sel.style.transform = 'translateX(' + a.offsetLeft + 'px)';
      sel.style.opacity = 1;
    };
    var ocultar = function () { sel.style.opacity = 0; };
    enlaces.forEach(function (a) {
      a.addEventListener('pointerenter', function () { mostrar(a); });
      a.addEventListener('focus', function () { mostrar(a); });
    });
    pildora.addEventListener('pointerleave', ocultar);
    pildora.addEventListener('focusout', function (e) { if (!pildora.contains(e.relatedTarget)) ocultar(); });
  }

  // 3) Menú de móvil (pantalla completa)
  var boton = document.querySelector('.menu-boton');
  if (boton) {
    // El foco solo se mueve con teclado: al tocar, dejaba un marco naranja alrededor
    var cerrar = function (teclado) { if (!document.body.classList.contains('menu-abierto')) return; document.body.classList.remove('menu-abierto'); boton.setAttribute('aria-expanded', 'false'); boton.textContent = 'Menú'; if (teclado) boton.focus(); };
    boton.addEventListener('click', function (e) {
      var abierto = document.body.classList.toggle('menu-abierto');
      boton.setAttribute('aria-expanded', abierto);
      boton.textContent = abierto ? 'Cerrar' : 'Menú';
      if (abierto && e.detail === 0) pildora.querySelector('a').focus(); // detail 0 = Intro o espacio
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(true); });
    pildora.addEventListener('click', function (e) { if (e.target.closest('a')) cerrar(e.detail === 0); });
  }

  // 4) Estrellas: parallax suave con el ratón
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
})();
