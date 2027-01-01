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

  // 1) Aparición al hacer scroll (.rev)
  var objetivos = document.querySelectorAll('.rev');
  if (!('IntersectionObserver' in window) || !animado()) {
    objetivos.forEach(function (el) { el.classList.add('visto'); });
  } else {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visto'); obs.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px 10% 0px' }); // empieza un poco antes de asomar: sin huecos al bajar rápido
    objetivos.forEach(function (el, i) { el.style.setProperty('--d', ((i % 5) * 0.08) + 's'); obs.observe(el); });
  }

  // 2) Píldora: una pastilla se desliza hasta la página que vas a abrir
  var pildora = document.querySelector('.pildora');
  if (pildora) {
    var sel = document.createElement('span');
    sel.className = 'sel'; sel.setAttribute('aria-hidden', 'true');
    pildora.prepend(sel);
    var enlaces = pildora.querySelectorAll(':scope > a');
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
    // las estrellas de idioma y el botón de animación también están dentro: ahí la pastilla se apaga
    ['pointerover', 'focusin'].forEach(function (ev) { pildora.addEventListener(ev, function (e) { if (!e.target.closest('.pildora > a')) ocultar(); }); });
    pildora.addEventListener('pointerleave', ocultar);
    pildora.addEventListener('focusout', function (e) { if (!pildora.contains(e.relatedTarget)) ocultar(); });
  }

  // 2 bis) El código del portátil se escribe solo: cada letra ya ocupa su sitio, oculta, y se va enseñando
  var codigo = document.querySelector('.cfg pre');
  if (codigo && animado() && 'IntersectionObserver' in window) {
    var nodos = [], paso = document.createTreeWalker(codigo, NodeFilter.SHOW_TEXT), letras = [], n = 0, reloj = 0;
    while (paso.nextNode()) nodos.push(paso.currentNode);
    nodos.forEach(function (nodo) {
      var trozo = document.createDocumentFragment();
      nodo.textContent.split('').forEach(function (c) {
        var s = document.createElement('span');
        s.textContent = c; s.className = 'letra'; letras.push(s); trozo.appendChild(s);
      });
      nodo.parentNode.replaceChild(trozo, nodo);
    });
    var cursor = function (s) {
      var antes = codigo.querySelector('.cursor');
      if (antes) antes.classList.remove('cursor');
      if (s) s.classList.add('cursor');
    };
    var escribir = function () {
      // los espacios de la sangría salen de golpe
      do { letras[n].classList.add('puesta'); n++; } while (n < letras.length && letras[n].textContent === ' ' && letras[n - 1].textContent === ' ');
      cursor(letras[n - 1]);
      if (n < letras.length) reloj = setTimeout(escribir, letras[n - 1].textContent === '\n' ? 220 : 32);
    };
    var ver = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      ver.disconnect();
      reloj = setTimeout(escribir, 900);
    }, { threshold: 0.4 });
    ver.observe(codigo);
    window.addEventListener('animacion', function () { // al quitar la animación, entero y quieto
      if (animado()) return;
      ver.disconnect(); clearTimeout(reloj); cursor(null);
      letras.forEach(function (s) { s.classList.add('puesta'); });
    });
  }

  // Proyectos: pestañas del monitor (clic o flechas)
  var pestanas = [].slice.call(document.querySelectorAll('.pestanas [role="tab"]'));
  var elegir = function (n) {
    pestanas.forEach(function (p, k) {
      p.setAttribute('aria-selected', k === n); p.tabIndex = k === n ? 0 : -1;
      document.getElementById(p.getAttribute('aria-controls')).classList.toggle('activo', k === n);
    });
  };
  pestanas.forEach(function (p, k) {
    p.addEventListener('click', function () { elegir(k); });
    p.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var n = (k + (e.key === 'ArrowRight' ? 1 : pestanas.length - 1)) % pestanas.length;
      elegir(n); pestanas[n].focus();
    });
  });

  // 3) Menú de móvil (pantalla completa)
  var boton = document.querySelector('.menu-boton');
  if (boton) {
    // El foco solo se mueve con teclado: al tocar, dejaba un marco naranja alrededor
    // Con el menú abierto, lo de detrás no recibe ni teclado ni lector de pantalla
    var detras = function (si) { document.querySelectorAll('main, footer, .ruta, .salto, .logo').forEach(function (el) { el.inert = si; }); };
    var cerrar = function (teclado) { if (!document.body.classList.contains('menu-abierto')) return; document.body.classList.remove('menu-abierto'); detras(false); boton.setAttribute('aria-expanded', 'false'); boton.textContent = TX.menu; if (teclado) boton.focus(); };
    boton.addEventListener('click', function (e) {
      var abierto = document.body.classList.toggle('menu-abierto');
      boton.setAttribute('aria-expanded', abierto);
      boton.textContent = abierto ? TX.cerrar : TX.menu;
      detras(abierto);
      if (abierto && e.detail === 0) pildora.querySelector(':scope > a').focus(); // detail 0 = Intro o espacio
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(true); });
    pildora.addEventListener('click', function (e) { if (e.target.closest('a')) cerrar(e.detail === 0); });
    // Al pasar a pantalla ancha el menú deja de ser una hoja: se cierra
    var ancha = window.matchMedia('(min-width: 64em)');
    if (ancha.addEventListener) ancha.addEventListener('change', function () { cerrar(false); });
    // También se cierra tocando fuera (el velo es de la cabecera) o deslizando la hoja hacia abajo
    var cabecera = boton.closest('.cabecera'), desde = null;
    cabecera.addEventListener('click', function (e) { if (e.target === cabecera) cerrar(false); });
    pildora.addEventListener('touchstart', function (e) { desde = pildora.scrollTop ? null : e.touches[0].clientY; }, { passive: true });
    pildora.addEventListener('touchend', function (e) { if (desde !== null && e.changedTouches[0].clientY - desde > 60) cerrar(false); }, { passive: true });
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
