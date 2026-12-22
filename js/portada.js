/* Portada: dibuja las constelaciones sobre el cielo y vuela hasta la que pulses.
   Dónde va cada una y su tamaño se decide en css/portada.css; aquí solo su forma y color. */
(function () {
  'use strict';

  var PUERTAS = {
    tl: { color: '--ambar', giro: 1, // un monte
      trazos: [[[-100, 55], [-35, -55], [5, 5], [40, -30], [105, 55], [-100, 55]]] },
    dv: { color: '--cian', giro: -1, // </>
      trazos: [[[-45, -50], [-100, 0], [-45, 50]], [[45, -50], [100, 0], [45, 50]], [[20, -70], [-20, 70]]] },
    yo: { color: '--texto', giro: 0, trazos: [] } // una sola estrella
  };

  /* Dónde poner la cámara para acercarse a una puerta {x, y, radio} (en pantalla) */
  function destino(puerta, vista) {
    var z = Math.max(1.15, Math.min(1.7, vista.h * 0.56 / (2.26 * puerta.radio), vista.w * 0.94 / (2.26 * puerta.radio)));
    // un poco por encima del centro, para que el panel quepa debajo
    return { x: puerta.x - vista.w / 2, y: puerta.y - vista.h / 2 + vista.h * 0.14 / z, z: z };
  }

  /* Cuánto lleva el vuelo, de 0 a 1; sin animación ya ha llegado (si no, el bucle parado lo dejaría a medias) */
  function avance(ms, dur, anima) { return anima ? Math.min(ms / dur, 1) : 1; }

  if (typeof module !== 'undefined') module.exports = { destino: destino, avance: avance };
  if (typeof document === 'undefined' || !window.Cielo) return;

  var raiz = document.documentElement, cuerpo = document.body, casa = { x: 0, y: 0, z: 1 };
  var cam = { x: 0, y: 0, z: 1 }, viaje = null, abierto = null, origen = null, cielo;
  var puertas = {}, paneles = {};
  var estilo = getComputedStyle(raiz);

  document.querySelectorAll('a.puerta').forEach(function (a) {
    var id = a.dataset.puerta, p = PUERTAS[id];
    puertas[id] = { a: a, disco: a.querySelector('.disco'), grabado: a.querySelector('img'), brillo: 0, presencia: 1,
      color: estilo.getPropertyValue(p.color).trim(), trazos: p.trazos, giro: p.giro };
    if (puertas[id].grabado) puertas[id].grabado.addEventListener('load', repintar);
    ['pointerenter', 'pointerleave', 'focus', 'blur'].forEach(function (e) { a.addEventListener(e, repintar); });
  });
  document.querySelectorAll('.panel').forEach(function (s) { paneles[s.dataset.de] = s; });

  function medidas(id) {
    var r = puertas[id].disco.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, radio: r.width / 2 / 1.13 };
  }
  function meta(id) { return id ? destino(medidas(id), { w: innerWidth, h: innerHeight }) : casa; }
  function suave(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function repintar() { if (cielo) cielo.pintar(); }

  function camara() {
    if (viaje) {
      var t = avance(performance.now() - viaje.t0, viaje.dur, Cielo.animacion()), k = suave(t), a = viaje.a, b = meta(abierto);
      cam.x = a.x + (b.x - a.x) * k; cam.y = a.y + (b.y - a.y) * k;
      // de una constelación a otra: alejarse a mitad de camino para ver el salto
      cam.z = Math.max(0.6, a.z + (b.z - a.z) * k - (viaje.salto ? Math.sin(Math.PI * k) * 1.2 : 0));
      if (t === 1) llegar();
    } else {
      var m = meta(abierto); cam.x = m.x; cam.y = m.y; cam.z = m.z;
    }
    return cam;
  }

  function volar(id) {
    var salto = !!(abierto && id);
    for (var k in paneles) paneles[k].hidden = true;
    viaje = { a: { x: cam.x, y: cam.y, z: cam.z }, t0: performance.now(), salto: salto, dur: salto ? 2600 : 1900 };
    abierto = id;
    cuerpo.classList.add('lejos');
    repintar();
  }

  function llegar() {
    viaje = null;
    if (abierto) { paneles[abierto].hidden = false; paneles[abierto].focus({ preventScroll: true }); return; }
    cuerpo.classList.remove('lejos');
    var a = origen; origen = null;
    if (a) requestAnimationFrame(function () { a.focus({ preventScroll: true }); });
  }

  /* Dibujo ------------------------------------------------------------------ */
  function estrella(g, x, y, r, color, alfa) {
    var halo = g.createRadialGradient(x, y, 0, x, y, r * 5), l = r * 4.5, c = r * 0.45;
    halo.addColorStop(0, color); halo.addColorStop(1, 'transparent');
    g.globalAlpha = 0.45 * alfa; g.fillStyle = halo; g.beginPath(); g.arc(x, y, r * 5, 0, 7); g.fill();
    g.globalAlpha = alfa; g.fillStyle = '#fff8ea'; g.beginPath();
    g.moveTo(x, y - l); g.quadraticCurveTo(x + c, y - c, x + l, y); g.quadraticCurveTo(x + c, y + c, x, y + l);
    g.quadraticCurveTo(x - c, y + c, x - l, y); g.quadraticCurveTo(x - c, y - c, x, y - l); g.fill();
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }

  function dibujar(g, v) {
    Object.keys(puertas).forEach(function (id) {
      var p = puertas[id], m = medidas(id), z = v.cam.z;
      var ox = v.w / 2 + (m.x - v.w / 2 - v.cam.x) * z - v.raton.x * 14;
      var oy = v.h / 2 + (m.y - v.h / 2 - v.cam.y) * z - v.raton.y * 14;
      var activo = abierto === id || p.a.matches(':hover, :focus-visible') ? 1 : 0;
      p.brillo = v.ahora ? p.brillo + (activo - p.brillo) * 0.06 : activo;
      // mientras estás en una, las demás se apagan para no estorbar al panel
      var ve = abierto && abierto !== id ? 0 : 1;
      p.presencia = v.ahora ? p.presencia + (ve - p.presencia) * 0.05 : ve;
      var q = p.presencia, R = m.radio * z, e = R / 125, tinta = 0.4 + 0.6 * p.brillo, raiz = Math.sqrt(z);
      if (!p.trazos.length) { estrella(g, ox, oy, (2 + p.brillo) * raiz, p.color, q * (0.8 + 0.2 * p.brillo)); return; }

      // grabado: en modo «screen» su negro desaparece sobre el cielo
      if (p.grabado.complete && p.grabado.naturalWidth) {
        g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = q * (0.55 + 0.4 * p.brillo);
        g.beginPath(); g.arc(ox, oy, R, 0, 7); g.clip();
        g.drawImage(p.grabado, ox - R, oy - R, R * 2, R * 2); g.restore();
      }
      // círculos graduados del atlas
      g.strokeStyle = p.color; g.lineWidth = 0.7; g.globalAlpha = q * 0.45 * tinta;
      [1.06, 1.13].forEach(function (k) { g.beginPath(); g.arc(ox, oy, R * k, 0, 7); g.stroke(); });
      g.beginPath();
      for (var a = 0; a < 72; a++) {
        var an = a * Math.PI / 36 + v.ahora * 0.00002 * p.giro, r2 = R * (a % 6 ? 1.09 : 1.13);
        g.moveTo(ox + Math.cos(an) * R * 1.06, oy + Math.sin(an) * R * 1.06); g.lineTo(ox + Math.cos(an) * r2, oy + Math.sin(an) * r2);
      }
      g.stroke();

      var n = 0;
      p.trazos.forEach(function (t) {
        // líneas finas que no llegan a tocar las estrellas
        g.strokeStyle = p.color; g.lineWidth = 0.9; g.globalAlpha = q * (0.3 + 0.6 * p.brillo);
        for (var k = 1; k < t.length; k++) {
          var x1 = ox + t[k - 1][0] * e, y1 = oy + t[k - 1][1] * e, x2 = ox + t[k][0] * e, y2 = oy + t[k][1] * e;
          var h = Math.min(9 * e / Math.hypot(x2 - x1, y2 - y1), 0.3);
          g.beginPath(); g.moveTo(x1 + (x2 - x1) * h, y1 + (y2 - y1) * h); g.lineTo(x2 - (x2 - x1) * h, y2 - (y2 - y1) * h); g.stroke();
        }
        t.forEach(function (punto) {
          var x = ox + punto[0] * e, y = oy + punto[1] * e;
          var tam = [2.6, 1.5, 2, 1.2, 3, 1.7][n % 6] * raiz * Math.min(1, e * 1.3);
          estrella(g, x, y, tam, p.color, q * (0.75 + 0.25 * p.brillo) * (0.8 + 0.2 * Math.sin(v.ahora * 0.002 + n * 1.7)));
          g.globalAlpha = q * 0.7 * tinta; g.fillStyle = p.color; g.font = 'italic ' + 11 * raiz + 'px "Bodoni Moda", serif';
          g.fillText('αβγδεζηθικ'[n % 10], x + 8 * z, y - 8 * z); n++;
        });
      });
    });
  }

  /* Interacción -------------------------------------------------------------- */
  function alPulsar(e, id) {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; // abrir en otra pestaña
    if (viaje || abierto) { e.preventDefault(); return; }
    if (!Cielo.animacion()) return; // sin animación se entra directo
    e.preventDefault();
    origen = puertas[id].a;
    volar(id);
  }
  Object.keys(puertas).forEach(function (id) { puertas[id].a.addEventListener('click', function (e) { alPulsar(e, id); }); });
  document.querySelector('a.foto').addEventListener('click', function (e) { alPulsar(e, 'yo'); });
  document.querySelectorAll('[data-volver]').forEach(function (b) { b.addEventListener('click', function () { volar(null); }); });
  document.querySelectorAll('[data-viajar]').forEach(function (b) { b.addEventListener('click', function () { volar(b.dataset.viajar); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && abierto) volar(null); });
  addEventListener('scroll', repintar, { passive: true });
  addEventListener('load', repintar);
  // Al volver con «atrás»: la portada limpia, sin acercamiento ni panel
  addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    viaje = null; abierto = null; origen = null;
    for (var k in paneles) paneles[k].hidden = true;
    cuerpo.classList.remove('lejos');
    repintar();
  });

  raiz.classList.add('con-atlas'); // oculta las imágenes sueltas: las pinta el canvas
  cielo = Cielo.montar(document.querySelector('canvas.cielo'), { camara: camara, capa: dibujar });
})();
