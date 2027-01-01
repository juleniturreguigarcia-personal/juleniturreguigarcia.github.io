/* Portada: dibuja las constelaciones sobre el cielo y vuela hasta la que pulses.
   Dónde va cada una y su tamaño se decide en css/portada.css; aquí solo su forma y color. */
(function () {
  'use strict';

  /* Coordenadas respecto al centro de cada dibujo (que mide 160 x 160, como su SVG en images/atlas/) */
  var PUERTAS = {
    tl: { color: '--ambar', trazos: [ // la silueta del monte y los dos troncos de la hoguera
      [[-68, 42], [-32, -34], [-12, 2], [6, -18], [36, 42]], [[47, 59], [69, 66]], [[69, 59], [47, 66]]] },
    dv: { color: '--cian', trazos: [ // pantalla, teclado y </>
      [[-44, 22], [-44, -40], [44, -40], [44, 22], [-44, 22]], [[-44, 22], [-60, 40], [60, 40], [44, 22]],
      [[-14, -20], [-26, -9], [-14, 2]], [[14, -20], [26, -9], [14, 2]], [[6, -24], [-6, 6]]] },
    yo: { color: '--texto', trazos: [] } // una sola estrella
  };

  /* Revelado al entrar: estrellas, después líneas y al final la ilustración (de 0 a 1 cada una) */
  function fases(ms) {
    var t = function (desde, dura) { return Math.max(0, Math.min(1, (ms - desde) / dura)); };
    return { estrellas: t(0, 600), lineas: t(500, 1300), imagen: t(1600, 1400) };
  }

  /* Dónde poner la cámara para acercarse a una puerta {x, y, radio} (en pantalla) */
  function destino(puerta, vista) {
    var z = Math.max(1.15, Math.min(1.7, vista.h * (vista.w > vista.h ? 0.48 : 0.56) / (2.26 * puerta.radio), vista.w * 0.94 / (2.26 * puerta.radio)));
    // por encima del centro, para que el panel quepa debajo (en apaisado hay menos alto: más arriba)
    var y = puerta.y - vista.h / 2 + vista.h * (vista.w > vista.h ? 0.255 : 0.14) / z;
    // si el dibujo pisaría el texto del panel (vista.techo), se encoge y se centra en el hueco que queda encima
    var alto = 0.95 * puerta.radio, centro = vista.h / 2 + (puerta.y - vista.h / 2 - y) * z;
    if (vista.techo && centro + alto * z > vista.techo) {
      z = Math.max(0.6, Math.min(z, (vista.techo - 48) / (2 * alto)));
      y = puerta.y - vista.h / 2 - ((48 + vista.techo) / 2 - vista.h / 2) / z;
    }
    return { x: puerta.x - vista.w / 2, y: y, z: z };
  }

  /* Cuánto lleva el vuelo, de 0 a 1; sin animación ya ha llegado (si no, el bucle parado lo dejaría a medias) */
  function avance(ms, dur, anima) { return anima ? Math.min(ms / dur, 1) : 1; }

  /* Entrar en el dibujo: el punto elegido va al centro mientras la cámara se lanza dentro.
     punto: en pantalla sin cámara · radio: el de la puerta · de: cámara de partida · t: 0 a 1 */
  function dentro(punto, radio, vista, de, t) {
    var fin = Math.min(20, Math.max(vista.w / radio, vista.h / (radio * 0.66)) * 1.15);
    var z = de.z * Math.pow(fin / de.z, t * t * t), k = suave(Math.min(1, t * 1.6));
    var x0 = (punto.x - vista.w / 2 - de.x) * de.z, y0 = (punto.y - vista.h / 2 - de.y) * de.z;
    return { x: punto.x - vista.w / 2 - x0 * (1 - k) / z, y: punto.y - vista.h / 2 - y0 * (1 - k) / z, z: z };
  }

  if (typeof module !== 'undefined') module.exports = { dentro: dentro, destino: destino, avance: avance, PUERTAS: PUERTAS, fases: fases };
  if (typeof document === 'undefined' || !window.Cielo) return;

  var raiz = document.documentElement, cuerpo = document.body, casa = { x: 0, y: 0, z: 1 };
  var cam = { x: 0, y: 0, z: 1 }, viaje = null, abierto = null, origen = null, entrada = null, cielo;
  var CENTRO = { tl: [0, 8], dv: [0, -9] }; // la pantalla del portátil y el corazón del monte
  var guardadas = {}; // medidas en pantalla: solo cambian al redimensionar, desplazar o cargar
  var puertas = {}, paneles = {};
  var estilo = getComputedStyle(raiz);

  document.querySelectorAll('a.puerta').forEach(function (a) {
    var id = a.dataset.puerta, p = PUERTAS[id];
    puertas[id] = { a: a, disco: a.querySelector('.disco'), grabado: a.querySelector('img'), brillo: 0, presencia: 1,
      color: estilo.getPropertyValue(p.color).trim(), trazos: p.trazos };
    if (puertas[id].grabado) puertas[id].grabado.addEventListener('load', function () { copiar(puertas[id]); repintar(); });
    if (puertas[id].grabado && puertas[id].grabado.complete && puertas[id].grabado.naturalWidth) copiar(puertas[id]);
    ['pointerenter', 'pointerleave', 'focus', 'blur'].forEach(function (e) { a.addEventListener(e, repintar); });
  });
  var cara = document.querySelector('.foto'); // la cara también lleva a «Sobre mí»: enciende su estrella
  ['pointerenter', 'pointerleave'].forEach(function (e) { cara.addEventListener(e, repintar); });
  document.querySelectorAll('.panel').forEach(function (s) { paneles[s.dataset.de] = s; });

  /* Al entrar, el SVG ampliado 20 veces se redibujaba entero en cada fotograma y daba tirones:
     se pinta una vez al cargar y durante el zoom se amplía esa copia */
  function copiar(p) {
    var c = document.createElement('canvas'); c.width = c.height = 640;
    c.getContext('2d').drawImage(p.grabado, 0, 0, 640, 640);
    p.copia = c;
  }

  function medidas(id) {
    if (guardadas[id]) return guardadas[id];
    var r = puertas[id].disco.getBoundingClientRect();
    var m = { x: r.left + r.width / 2, y: r.top + r.height / 2, radio: r.width / 2 / 1.13 };
    if (!llegando()) guardadas[id] = m;
    return m;
  }
  // Mientras la portada llega con zoom, las posiciones aún se mueven: no se guardan
  function llegando() { var m = document.querySelector('main'); return !!(m.getAnimations && m.getAnimations().length); }
  function remedir() { guardadas = {}; repintar(); }
  function meta(id) {
    if (!id) return casa;
    var techo = guardadas['techo-' + id];
    if (techo === undefined) {
      var panel = paneles[id], oculto = panel.hidden; // se mide aunque aún no se vea
      panel.hidden = false;
      techo = panel.getBoundingClientRect().top;
      if (!llegando()) guardadas['techo-' + id] = techo;
      panel.hidden = oculto;
    }
    return destino(medidas(id), { w: innerWidth, h: innerHeight, techo: techo });
  }
  function suave(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function repintar() { if (cielo) cielo.pintar(); }

  function camara() {
    if (entrada) {
      var hecho = avance(performance.now() - entrada.t0, 1300, Cielo.animacion());
      entrada.t = entrada.atras ? 1 - hecho : hecho;
      entrada.hecho = hecho;
      var p = entrada.atras ? sitio(abierto) : entrada; // al volver se mide en cada paso: la página aún está cargando
      cam = dentro(p.punto, p.radio, { w: innerWidth, h: innerHeight }, entrada.de, entrada.t);
      if (hecho === 1) { if (entrada.atras) terminarVuelta(); else irse(); }
    } else if (viaje) {
      var t = avance(performance.now() - viaje.t0, viaje.dur, Cielo.animacion()), k = suave(t), a = viaje.a, b = meta(abierto);
      cam.x = a.x + (b.x - a.x) * k; cam.y = a.y + (b.y - a.y) * k;
      cam.z = a.z + (b.z - a.z) * k;
      if (t === 1) llegar();
    } else {
      var m = meta(abierto); cam.x = m.x; cam.y = m.y; cam.z = m.z;
    }
    return cam;
  }

  function entrar(url) {
    var s = sitio(abierto);
    paneles[abierto].hidden = true;
    cuerpo.classList.add('entrando');
    lanzar(s.punto, s.radio, url);
  }
  /* Dónde se mete la cámara (o de dónde sale): el centro del dibujo, o la cara */
  function sitio(id) {
    if (id === 'yo') return caraEn;
    var m = medidas(id), u = m.radio / 76, c = CENTRO[id];
    return { punto: { x: m.x + c[0] * u, y: m.y + c[1] * u }, radio: m.radio };
  }
  var caraEn = null; // se mide antes de agrandar la foto
  function medirCara() {
    var r = cara.querySelector('img').getBoundingClientRect();
    caraEn = { punto: { x: r.left + r.width / 2, y: r.top + r.height * 0.4 }, radio: r.width / 2 };
  }

  /* La vuelta desde una página: el viaje de entrar, al revés */
  function volverDe(id) {
    medirCara();
    abierto = id;
    entrada = { de: casa, t0: performance.now(), t: 1, atras: true };
    raiz.classList.add('volviendo');
    cuerpo.classList.add('sin-trans', 'sin-letras', 'lejos', 'entrando'); // las letras, lo último
    if (id === 'yo') cuerpo.classList.add('de-yo');
    void cuerpo.offsetWidth; // aplica el punto de partida sin transición
    cuerpo.classList.remove('sin-trans');
    // la cara se aleja desde el principio si vienes de «Sobre mí»; si no, aparece cuando el dibujo ya es pequeño
    setTimeout(function () { cuerpo.classList.remove('lejos', 'entrando', 'de-yo'); }, id === 'yo' ? 100 : 900);
    Object.keys(puertas).forEach(function (k) { if (k !== id || k === 'yo') puertas[k].presencia = 0; });
  }
  function terminarVuelta() {
    entrada = null; abierto = null; cam = { x: 0, y: 0, z: 1 };
    setTimeout(function () { cuerpo.classList.remove('sin-letras'); }, 250); // con los dibujos ya en su sitio
  }
  /* La cara y «Sobre mí»: el mismo viaje hacia dentro, directo y sin parada */
  function entrarEnMi(url) {
    medirCara();
    abierto = 'yo';
    cuerpo.classList.add('lejos', 'entrando', 'de-yo');
    lanzar(caraEn.punto, caraEn.radio, url);
  }
  function lanzar(punto, radio, url) {
    entrada = { de: { x: cam.x, y: cam.y, z: cam.z }, t0: performance.now(), t: 0, url: url, punto: punto, radio: radio };
    setTimeout(irse, 1800); // por si el navegador deja de pintar a medias
    repintar();
  }
  function irse() {
    if (!entrada || entrada.ido) return;
    entrada.ido = true;
    try { sessionStorage.setItem('rafaga', '1'); } catch (e) { /* la página llega sin ráfaga */ }
    location.href = entrada.url;
  }

  function volar(id) {
    for (var k in paneles) paneles[k].hidden = true;
    viaje = { a: { x: cam.x, y: cam.y, z: cam.z }, t0: performance.now(), dur: 1200 };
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

  /* La hoguera y el código, en las coordenadas del SVG (0 a 160). Sin animación (ms = 0) quedan quietos y completos */
  var LLAMA = [new Path2D('M138,112C128,124 128,134 138,140C149,134 147,122 142,118C142,125 139,126 138,112Z'),
    new Path2D('M138,124C133,130 134,136 138,139C143,136 143,130 138,124Z')];
  var CHISPA = new Path2D('M0,-2Q.3,-.3 2,0Q.3,.3 0,2Q-.3,.3 -2,0Q-.3,-.3 0,-2Z');

  function hoguera(g, ms, alfa) {
    var a = ms * 0.0017;
    g.globalAlpha = alfa * (0.16 + 0.06 * Math.sin(a * 5)); g.fillStyle = '#f0a64a';
    g.beginPath(); g.arc(138, 130, 18 + 2.5 * Math.sin(a * 3), 0, 7); g.fill();
    [['#e8772e', 140, 1 + 0.09 * Math.sin(a * 3) + 0.05 * Math.sin(a * 7), 0.08 * Math.sin(a * 4)],
      ['#ffd27a', 139, 1 + 0.14 * Math.sin(a * 5 + 1), -0.11 * Math.sin(a * 4)]].forEach(function (l, i) {
      g.save(); g.translate(138, l[1]); g.transform(2 - l[2], 0, l[3], l[2], 0, 0); g.translate(-138, -l[1]);
      g.globalAlpha = alfa; g.fillStyle = l[0]; g.fill(LLAMA[i]); g.restore();
    });
    if (!ms) return;
    for (var i = 0; i < 5; i++) { // chispas que suben convertidas en estrellas
      var k = (ms / 3600 + i / 5) % 1;
      g.save(); g.translate(138 + Math.sin(k * 7 + i * 2) * 7, 116 - k * 62); g.scale(0.5 + 2 * k * (1 - k), 0.5 + 2 * k * (1 - k));
      g.globalAlpha = alfa * (1 - k); g.fillStyle = '#ffd27a'; g.fill(CHISPA); g.restore();
    }
  }

  var LINEAS = [[48, 52, 22], [54, 59, 34], [54, 66, 26], [60, 73, 40], [54, 80, 18], [48, 87, 30]];
  /* La pantalla escribe sin fin: al llenarse, el texto sube como al hacer scroll. Sin animación (ms = 0), llena y quieta */
  function codigo(g, ms, alfa) {
    var total = LINEAS.reduce(function (s, l) { return s + l[2]; }, 0);
    var escrito = ms ? ms * total / 9000 : total - 0.01, n = Math.floor(escrito / total) * LINEAS.length, resto = escrito % total;
    while (resto >= LINEAS[n % LINEAS.length][2]) resto -= LINEAS[n++ % LINEAS.length][2];
    var sube = n < LINEAS.length ? 0 : n - LINEAS.length + suave(Math.min(1, resto / 10));
    g.save(); g.beginPath(); g.rect(42, 49, 76, 45); g.clip(); g.globalAlpha = alfa * 0.32;
    var x = 48, y = 52;
    for (var k = Math.max(0, n - LINEAS.length); k <= n; k++) {
      var i = k % LINEAS.length, l = LINEAS[i], ancho = k < n ? l[2] : resto, alto = 52 + (k - sube) * 7;
      g.fillStyle = i % 2 ? '#66b5be' : '#f1ede4'; g.fillRect(l[0], alto, ancho, 2);
      x = l[0] + ancho + 1; y = alto;
    }
    if (ms && ms % 700 < 400) { g.globalAlpha = alfa; g.fillStyle = '#fff8ea'; g.fillRect(x, y - 1.5, 2, 5); }
    g.restore();
  }

  var inicio = null;
  function dibujar(g, v) {
    if (v.ahora && inicio === null) inicio = v.ahora;
    var f = v.ahora && !raiz.classList.contains('volviendo') ? fases(v.ahora - inicio) : fases(1e9); // al volver, ya dibujadas
    Object.keys(puertas).forEach(function (id) {
      var p = puertas[id], m = medidas(id), z = v.cam.z;
      var ox = v.w / 2 + (m.x - v.w / 2 - v.cam.x) * z - v.raton.x * 14;
      var oy = v.h / 2 + (m.y - v.h / 2 - v.cam.y) * z - v.raton.y * 14;
      var activo = abierto === id || p.a.matches(':hover, :focus-visible') || (id === 'yo' && cara.matches(':hover')) ? 1 : 0;
      p.brillo = v.ahora ? p.brillo + (activo - p.brillo) * 0.06 : activo;
      // mientras estás en una, las demás se apagan para no estorbar al panel
      var ve = abierto && abierto !== id ? 0 : 1;
      if (entrada && entrada.atras && entrada.hecho > 0.7) ve = 1; // los otros dibujos llegan antes que las letras
      if (id === 'yo' && cuerpo.classList.contains('sin-letras')) ve = 0; // la estrella acompaña a su texto
      p.presencia = v.ahora ? p.presencia + (ve - p.presencia) * 0.05 : ve;
      var q = p.presencia, R = m.radio * z, e = R / 76, raiz = Math.sqrt(z);
      if (!p.trazos.length) { estrella(g, ox, oy, (2 + 2.2 * p.brillo) * raiz, p.color, q * (0.8 + 0.2 * p.brillo)); return; }

      // detrás: la ilustración y lo que se mueve dentro de ella
      var alfa = q * f.imagen * (0.82 + 0.18 * p.brillo);
      g.save(); g.translate(ox - 80 * e, oy - 80 * e); g.scale(e, e);
      if (p.grabado.complete && p.grabado.naturalWidth) { g.globalAlpha = alfa; g.drawImage(entrada && p.copia ? p.copia : p.grabado, 0, 0, 160, 160); }
      (id === 'tl' ? hoguera : codigo)(g, v.ahora, alfa);
      g.restore();

      // delante: la constelación
      var n = 0, vistas = {};
      p.trazos.forEach(function (t, j) {
        var simbolo = id === 'dv' && j > 1; // los trazos de </>: más gruesos y con sombra, para leerlos sobre el código
        // líneas finas que no llegan a tocar las estrellas
        g.strokeStyle = p.color; g.lineWidth = simbolo ? 2.4 : 1.1; g.globalAlpha = q * (0.7 + 0.3 * p.brillo);
        for (var k = 1; k < t.length; k++) {
          var avanzado = f.lineas * (t.length - 1) - (k - 1);
          if (avanzado <= 0) break;
          var x1 = ox + t[k - 1][0] * e, y1 = oy + t[k - 1][1] * e, x2 = ox + t[k][0] * e, y2 = oy + t[k][1] * e;
          var h = Math.min(3 * e / Math.hypot(x2 - x1, y2 - y1), 0.3), fin = Math.min(1 - h, Math.max(h, avanzado));
          g.beginPath(); g.moveTo(x1 + (x2 - x1) * h, y1 + (y2 - y1) * h); g.lineTo(x1 + (x2 - x1) * fin, y1 + (y2 - y1) * fin);
          if (simbolo) { g.save(); g.strokeStyle = '#01070a'; g.lineWidth = 7; g.lineCap = 'round'; g.shadowColor = '#01070a'; g.shadowBlur = 8; g.stroke(); g.restore(); }
          g.stroke();
        }
        t.forEach(function (punto) {
          if (vistas[punto]) return;
          vistas[punto] = true;
          // las de la madera, más pequeñas para que se vean los troncos
          var tam = e * (n % 3 ? 0.62 : 0.95) * (id === 'tl' && punto[1] > 50 ? 0.6 : 1) * (1 + 0.2 * p.brillo);
          estrella(g, ox + punto[0] * e, oy + punto[1] * e, tam, p.color,
            q * f.estrellas * (0.85 + 0.15 * Math.sin(v.ahora * 0.002 + n * 1.7)));
          n++;
        });
      });
    });
    // al final, el interior lo cubre todo y de ahí sale la página
    if (entrada && entrada.t > 0.7) { g.globalAlpha = Math.min(1, (entrada.t - 0.7) / 0.3); g.fillStyle = '#04050a'; g.fillRect(0, 0, v.w, v.h); }
  }

  /* Interacción -------------------------------------------------------------- */
  function alPulsar(e, id) {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; // abrir en otra pestaña
    if (viaje || abierto) { e.preventDefault(); return; }
    e.preventDefault();
    origen = puertas[id].a;
    volar(id);
  }
  // un toque mientras vuela no se pierde: llega de golpe
  document.addEventListener('click', function () { if (viaje && abierto) viaje.dur = 1; }, true);
  ['tl', 'dv'].forEach(function (id) { puertas[id].a.addEventListener('click', function (e) { alPulsar(e, id); }); });
  [cara, puertas.yo.a].forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !Cielo.animacion()) return;
      e.preventDefault();
      if (!viaje && !abierto && !entrada) entrarEnMi(a.href);
    });
  });
  document.querySelectorAll('[data-volver]').forEach(function (b) { b.addEventListener('click', function () { volar(null); }); });
  document.querySelectorAll('.panel a.boton').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !Cielo.animacion()) return;
      e.preventDefault();
      entrar(a.href);
    });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && abierto && !entrada) volar(null); });
  // Con el acercamiento abierto: pulsar el dibujo entra; pulsar el cielo (o Escape) vuelve
  document.addEventListener('click', function (e) {
    if (!abierto || viaje || entrada || e.target.closest('a, button, .panel')) return;
    var m = medidas(abierto);
    var dx = e.clientX - innerWidth / 2 - (m.x - innerWidth / 2 - cam.x) * cam.z;
    var dy = e.clientY - innerHeight / 2 - (m.y - innerHeight / 2 - cam.y) * cam.z;
    if (Math.hypot(dx, dy) > m.radio * 1.13 * cam.z) volar(null);
    else if (Cielo.animacion()) entrar(puertas[abierto].a.href);
    else location.href = puertas[abierto].a.href;
  });
  addEventListener('scroll', remedir, { passive: true });
  addEventListener('resize', remedir);
  addEventListener('load', remedir);
  if (document.fonts) document.fonts.ready.then(remedir);
  // Al volver con «atrás»: la portada limpia, sin acercamiento ni panel
  addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    viaje = null; abierto = null; origen = null; entrada = null;
    cam = { x: 0, y: 0, z: 1 };
    for (var k in paneles) paneles[k].hidden = true;
    cuerpo.classList.remove('lejos', 'entrando', 'de-yo', 'sin-letras');
    remedir();
  });

  raiz.classList.add('con-atlas'); // oculta las imágenes sueltas: las pinta el canvas
  var de = null;
  try { de = sessionStorage.getItem('vuelta'); sessionStorage.removeItem('vuelta'); } catch (e) { /* sin almacenamiento, sin viaje */ }
  if (puertas[de] && Cielo.animacion()) volverDe(de);
  cielo = Cielo.montar(document.querySelector('canvas.cielo'), { atras: function () { return !!(entrada && entrada.atras); }, llegando: Cielo.llegada(), camara: camara, capa: dibujar, ocupado: function () { return !!(viaje || entrada); }, rafaga: function () { return entrada ? entrada.t : 0; } });
})();
