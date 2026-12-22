/* El cielo de toda la web: estrellas, fugaces, estela del ratón y la elección de animar o no. */
(function () {
  'use strict';
  var SEMILLA = 21;      // la misma en todas las páginas, para que el cielo coincida
  var FONDO = '#04050a';

  /* Números «al azar» repetibles (algoritmo mulberry32) */
  function azar(semilla) {
    var a = semilla >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* x, y: posición (-0.5 a 0.5) · d: profundidad · r: radio · f: fase del parpadeo */
  function crearEstrellas(n, semilla) {
    var al = azar(semilla), lista = [];
    for (var i = 0; i < n; i++) {
      lista.push({ x: al() - 0.5, y: al() - 0.5, d: 0.15 + al() * 0.85, r: 0.3 + al() * 1.5, f: al() * 6 });
    }
    return lista;
  }

  /* ¿Animamos? Manda lo que se eligió con el botón; si no, el ajuste del sistema */
  function animacion() {
    try {
      var v = localStorage.getItem('animacion');
      if (v === 'si') return true;
      if (v === 'no') return false;
    } catch (e) { /* almacenamiento bloqueado */ }
    return !matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  var elegida = null; // solo si no se puede guardar: dura esta visita
  function fijarAnimacion(activa) {
    try { localStorage.setItem('animacion', activa ? 'si' : 'no'); elegida = null; } catch (e) { elegida = activa; }
    if (typeof window !== 'undefined') window.dispatchEvent(new Event('animacion'));
  }
  function activa() { return elegida === null ? animacion() : elegida; }

  /* Pinta el cielo en un canvas. camara(): {x, y, z} · capa(g, vista): dibuja encima */
  function montar(canvas, opciones) {
    opciones = opciones || {};
    var g = canvas.getContext('2d'), estrellas = crearEstrellas(700, SEMILLA);
    var W = 0, H = 0, raton = { x: 0, y: 0 }, estela = [], fugaz = null, proxima = 4000, pedido = 0;
    var antes = { x: 0, y: 0, z: 1 };

    function medir() {
      var d = window.devicePixelRatio || 1;
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * d; canvas.height = H * d;
      g.setTransform(d, 0, 0, d, 0, 0);
    }

    function pintar(ahora) {
      pedido = 0;
      var mueve = activa(), t = mueve ? ahora : 0;
      var cam = opciones.camara ? opciones.camara() : { x: 0, y: 0, z: 1 };
      var viajando = mueve && (Math.abs(cam.z - antes.z) + Math.abs(cam.x - antes.x) / 100 > 0.005);
      var rx = mueve ? raton.x : 0, ry = mueve ? raton.y : 0;

      g.globalAlpha = 1; g.fillStyle = FONDO; g.fillRect(0, 0, W, H); // opaco: los grabados usan «screen»
      var n = Math.min(estrellas.length, Math.round(W * H / 1400));
      var sitio = function (s, c) {
        var z = 1 + (c.z - 1) * s.d * 1.6;
        var x = (((s.x + t * 0.000004 * s.d + 0.5) % 1) - 0.5) * W * 1.3;
        return [W / 2 + (x - c.x * s.d * 0.6 - rx * 30 * s.d) * z, H / 2 + (s.y * H * 1.3 - c.y * s.d * 0.6 - ry * 30 * s.d) * z];
      };
      for (var i = 0; i < n; i++) {
        var s = estrellas[i], p = sitio(s, cam);
        g.globalAlpha = mueve ? 0.35 + 0.65 * Math.abs(Math.sin(t * 0.001 * s.d + s.f)) : 0.75;
        g.fillStyle = g.strokeStyle = '#f1ede4';
        if (viajando) { // estela del viaje
          var q = sitio(s, antes);
          g.lineWidth = s.r; g.beginPath(); g.moveTo(p[0] - (p[0] - q[0]) * 4, p[1] - (p[1] - q[1]) * 4); g.lineTo(p[0], p[1]); g.stroke();
        }
        g.beginPath(); g.arc(p[0], p[1], s.r, 0, 7); g.fill();
      }
      antes = { x: cam.x, y: cam.y, z: cam.z };

      if (mueve) { fugaces(ahora); rastro(ahora); }
      g.globalAlpha = 1;
      if (opciones.capa) opciones.capa(g, { w: W, h: H, ahora: t, cam: cam, raton: { x: rx, y: ry } });
      g.globalAlpha = 1;
      if (mueve && !document.hidden) pedir();
    }

    /* Una estrella fugaz cada 6-12 segundos */
    function fugaces(ahora) {
      if (!fugaz && ahora > proxima) {
        fugaz = { x: Math.random() * W * 0.8, y: Math.random() * H * 0.4, t0: ahora };
        proxima = ahora + 6000 + Math.random() * 6000;
      }
      if (!fugaz) return;
      var k = (ahora - fugaz.t0) / 900;
      if (k >= 1) { fugaz = null; return; }
      var x = fugaz.x + k * 320, y = fugaz.y + k * 150;
      var luz = g.createLinearGradient(x - 110, y - 52, x, y);
      luz.addColorStop(0, 'transparent'); luz.addColorStop(1, '#fff8ea');
      g.globalAlpha = Math.sin(Math.PI * k); g.strokeStyle = luz; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(x - 110, y - 52); g.lineTo(x, y); g.stroke();
    }

    /* Polvo de estrellas detrás del ratón */
    function rastro(ahora) {
      estela = estela.filter(function (p) { return ahora - p.t < 600; });
      g.fillStyle = '#f1ede4';
      estela.forEach(function (p) {
        var k = 1 - (ahora - p.t) / 600;
        g.globalAlpha = k * 0.5; g.beginPath(); g.arc(p.x, p.y, 2 * k, 0, 7); g.fill();
      });
    }

    function pedir() { if (!pedido) pedido = requestAnimationFrame(pintar); }

    window.addEventListener('resize', function () { medir(); pedir(); });
    window.addEventListener('animacion', pedir);
    document.addEventListener('visibilitychange', pedir);
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      raton = { x: e.clientX / W - 0.5, y: e.clientY / H - 0.5 };
      if (activa()) estela.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    }, { passive: true });
    medir(); pedir();
    return { pintar: pedir };
  }

  /* Botón para poner o quitar la animación */
  var TEXTOS = { es: ['Activar animación', 'Quitar animación'], en: ['Turn animation on', 'Turn animation off'], eu: ['Animazioa piztu', 'Animazioa kendu'] };
  function ponerBoton() {
    var b = document.createElement('button'), t = TEXTOS[document.documentElement.lang] || TEXTOS.es;
    b.type = 'button'; b.className = 'boton-anim';
    var rotular = function () {
      b.textContent = t[activa() ? 1 : 0];
      document.documentElement.classList.toggle('sin-animacion', !activa());
    };
    b.addEventListener('click', function () { fijarAnimacion(!activa()); });
    window.addEventListener('animacion', rotular);
    // Al volver con «atrás», la elección puede haber cambiado en otra página
    window.addEventListener('pageshow', function (e) { if (e.persisted) window.dispatchEvent(new Event('animacion')); });
    rotular();
    // Vive dentro del menú. La portada no tiene menú: allí solo se aplica la elección
    var menu = document.getElementById('menu');
    if (menu) menu.appendChild(b);
  }

  var Cielo = { azar: azar, crearEstrellas: crearEstrellas, animacion: activa, fijarAnimacion: fijarAnimacion, montar: montar };
  if (typeof module !== 'undefined') module.exports = Cielo;
  if (typeof window === 'undefined') return;
  window.Cielo = Cielo;
  ponerBoton();
  // La portada monta su propio cielo (con cámara y constelaciones)
  var lienzo = document.querySelector('canvas.cielo:not([data-manual])');
  if (lienzo) montar(lienzo);
})();
