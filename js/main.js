/* Comportamiento opcional de la web. Sin JS la página se ve completa. */
(function () {
  'use strict';
  // Los textos que escribe el JS, en el idioma de la página
  var TX = {
    es: { menu: 'Menú', cerrar: 'Cerrar', play: 'Reproducir vídeo', pausa: 'Pausar vídeo', copiado: 'Copiado', aMano: 'Seleccionado: cópialo' },
    en: { menu: 'Menu', cerrar: 'Close', play: 'Play video', pausa: 'Pause video', copiado: 'Copied', aMano: 'Selected: copy it' },
    eu: { menu: 'Menua', cerrar: 'Itxi', play: 'Bideoa erreproduzitu', pausa: 'Bideoa gelditu', copiado: 'Kopiatuta', aMano: 'Hautatuta: kopiatu' }
  }[document.documentElement.lang] || {};
  var animado = function () { return window.Cielo ? Cielo.animacion() : !window.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  // 0) Vídeos en bucle (cortos y sin sonido): se cargan y arrancan al verse, con un botón para pausarlos
  document.querySelectorAll('video.bucle').forEach(function (v) {
    var b = document.createElement('button'), pausado = !animado(), aLaVista = false;
    b.type = 'button'; b.className = 'pausa';
    var pintar = function (parado) { b.setAttribute('aria-label', parado ? TX.play : TX.pausa); b.classList.toggle('en-pausa', parado); };
    var arrancar = function () { var p = v.play(); pintar(false); if (p && p.catch) p.catch(function () { pintar(v.paused); }); };
    b.addEventListener('click', function () {
      pausado = !v.paused;
      if (pausado) { v.pause(); pintar(true); } else arrancar();
    });
    pintar(pausado);
    v.parentNode.appendChild(b);
    window.addEventListener('animacion', function () {
      pausado = !animado();
      if (pausado) { v.pause(); pintar(true); } else if (aLaVista) arrancar();
    });
    if (!('IntersectionObserver' in window)) { aLaVista = true; if (!pausado) arrancar(); return; }
    new IntersectionObserver(function (e) {
      aLaVista = e[e.length - 1].isIntersecting;
      if (!aLaVista) v.pause(); else if (!pausado) arrancar();
    }).observe(v);
  });

  // 1) Aparición al hacer scroll (.rev y filas del sumario)
  var objetivos = document.querySelectorAll('.rev, .sumario li');
  if (!('IntersectionObserver' in window) || !animado()) {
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
    var cerrar = function (teclado) { if (!document.body.classList.contains('menu-abierto')) return; document.body.classList.remove('menu-abierto'); boton.setAttribute('aria-expanded', 'false'); boton.textContent = TX.menu; if (teclado) boton.focus(); };
    boton.addEventListener('click', function (e) {
      var abierto = document.body.classList.toggle('menu-abierto');
      boton.setAttribute('aria-expanded', abierto);
      boton.textContent = abierto ? TX.cerrar : TX.menu;
      if (abierto && e.detail === 0) pildora.querySelector('a').focus(); // detail 0 = Intro o espacio
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(true); });
    pildora.addEventListener('click', function (e) { if (e.target.closest('a')) cerrar(e.detail === 0); });
  }

  // 4) Copiar el correo; si el navegador no deja, queda seleccionado para copiarlo a mano
  document.querySelectorAll('[data-copiar]').forEach(function (b) {
    var texto = b.textContent;
    var aMano = function () {
      var el = document.querySelector('.correo');
      if (el) getSelection().selectAllChildren(el);
      b.textContent = TX.aMano;
    };
    b.addEventListener('click', function () {
      if (!navigator.clipboard) { aMano(); return; }
      navigator.clipboard.writeText(b.dataset.copiar).then(function () {
        b.textContent = TX.copiado;
        setTimeout(function () { b.textContent = texto; }, 2000);
      }, aMano);
    });
  });
})();
