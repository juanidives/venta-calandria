/* =====================================================================
   Calle Calandria al 700 · armado de la página e interacciones
   Lee los textos de contenido.js (window.CASA). No hace falta tocar
   este archivo para cambiar textos, fotos o datos.
   ===================================================================== */
(function () {
  'use strict';

  var C = window.CASA;
  if (!C) { return; }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var conGsap = !!(window.gsap && window.ScrollTrigger) && !reduce;

  /* ---------- utilidades ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function sub(s) {
    return String(s == null ? '' : s).replace(/\{(\w+)\}/g, function (m, k) {
      return (C.general && Object.prototype.hasOwnProperty.call(C.general, k)) ? C.general[k] : m;
    });
  }
  function esc(s) {
    return sub(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  /* texto con datos pendientes resaltados */
  function t(s) { return esc(s).replace(/\[([^\]]+)\]/g, '<mark class="pend">[$1]</mark>'); }

  var ICON = {
    abajo: '<path d="M6 9l6 6 6-6"/>',
    flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    izq: '<path d="M15 6l-6 6 6 6"/>',
    der: '<path d="M9 6l6 6-6 6"/>',
    cerrar: '<path d="M6 6l12 12M18 6L6 18"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    chat: '<path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z"/>',
    casa: '<path d="M3 10.5 12 4l9 6.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'
  };
  function ic(n, size, sw) {
    size = size || 16;
    return '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.6) + '" stroke-linecap="round" stroke-linejoin="round">' + ICON[n] + '</svg>';
  }
  function foto(src, alt, encuadre, extra) {
    return '<img src="' + esc(src) + '" alt="' + esc(alt) + '" style="object-position:' + esc(encuadre || '50% 50%') + '"' + (extra || '') + '>';
  }
  function deslizar(el, alIzq, alDer) {
    var x0 = null, y0 = null;
    el.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
    el.addEventListener('pointerup', function (e) {
      if (x0 === null) { return; }
      var dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) { (dx < 0 ? alDer : alIzq)(); }
    });
  }

  /* ===================================================================
     1. HERO
     =================================================================== */
  var H = C.hero;
  var titulo = H.titulo.map(function (linea) {
    return '<span class="linea">' + sub(linea).split(' ').map(function (w) {
      return '<span class="pal"><span class="pal-in">' + t(w) + '</span></span>';
    }).join(' ') + '</span>';
  }).join('');

  $('#inicio').innerHTML =
    '<div class="hero-fondo">' + foto(H.foto, 'Frente de la casa sobre ' + C.general.direccion, H.encuadre, ' fetchpriority="high"') + '</div>' +
    '<div class="hero-velo" aria-hidden="true"></div><div class="hero-grilla" aria-hidden="true"></div>' +
    '<div class="hero-linea">' + H.lineaSuperior.map(function (l) {
      return '<div class="aparece"><span class="micro">' + t(l.titulo) + '</span><small>' + t(l.detalle) + '</small></div>';
    }).join('') + '</div>' +
    '<div class="hero-cont">' +
      '<span class="micro hero-et aparece">' + t(H.etiqueta) + '</span>' +
      '<h1>' + titulo + '</h1>' +
      '<p class="hero-bajada aparece">' + t(H.bajada) + '</p>' +
      '<div class="barra">' + H.barra.map(function (b) {
        return '<a class="barra-campo" href="' + esc(b.ir) + '"><span class="micro">' + t(b.etiqueta) + '</span>' +
          '<span class="barra-val"><span>' + t(b.valor) + '</span>' + ic('abajo', 14) + '</span></a>';
      }).join('') +
      '<button type="button" class="btn btn-cobre" data-wa>' + ic('chat', 16, 1.8) + t(H.boton) + '</button></div>' +
    '</div>' +
    '<a class="hero-bajar" href="#casa" aria-label="Bajar a la casa"><span class="micro">Recorrela</span><i></i></a>';

  /* ===================================================================
     2. LA CASA
     =================================================================== */
  var K = C.casa;
  $('#casa').innerHTML =
    '<div class="wrap"><div class="lado">' +
      '<div class="lado-et revela"><span class="micro">' + t(K.etiqueta) + '</span></div>' +
      '<div class="revela">' +
        '<h2 class="h2 casa-titulo" id="t-casa">' + t(K.titulo) + '</h2>' +
        '<div class="principios">' + K.principios.map(function (p) { return '<span class="micro">' + t(p) + '</span>'; }).join('') + '</div>' +
        '<div class="foto-ancha zoom">' + foto(K.foto, K.fotoAlt, K.encuadre, ' loading="lazy"') + '</div>' +
        '<div class="casa-abajo">' +
          '<div><p class="p p-lg">' + t(K.texto) + '</p>' +
          '<a class="link" href="' + esc(K.enlace.ir) + '">' + t(K.enlace.texto) + ic('flecha', 14) + '</a></div>' +
          '<dl class="ficha">' + K.ficha.map(function (f) {
            var v = sub(f.valor);
            var num = f.numero && /^\d+$/.test(v);
            return '<div><dt class="micro">' + t(f.etiqueta) + '</dt>' +
              '<dd class="ficha-v' + (f.chico ? ' chico' : '') + '">' + (num ? '<span data-cuenta="' + v + '">' + v + '</span>' : t(v)) +
              (f.unidad ? '<small>' + t(f.unidad) + '</small>' : '') + '</dd>' +
              '<dd class="ficha-d">' + t(f.detalle) + '</dd></div>';
          }).join('') + '</dl>' +
        '</div>' +
      '</div>' +
    '</div></div>';

  /* ===================================================================
     3. AMBIENTES (selector)
     =================================================================== */
  var A = C.ambientes;
  var lista = A.lista.filter(function (a) { return a.foto; });
  function ambIndex(id) {
    for (var i = 0; i < lista.length; i++) { if (id && lista[i].id === id) { return i; } }
    return -1;
  }

  $('#ambientes').innerHTML =
    '<div class="wrap">' +
      '<div class="amb-intro revela"><span class="micro et">' + t(A.etiqueta) + '</span>' +
      '<h2 class="h2 h2-xl" id="t-amb">' + t(A.titulo) + '</h2><p class="p p-lg">' + t(A.texto) + '</p></div>' +
      '<div class="amb revela">' +
        '<div class="amb-foto">' +
          '<img id="amb-img" src="" alt="">' +
          '<span class="chip-vidrio micro" id="amb-chip"></span>' +
          '<div class="amb-flechas">' +
            '<button type="button" class="flecha" id="amb-ant" aria-label="Ambiente anterior">' + ic('izq', 18) + '</button>' +
            '<button type="button" class="flecha" id="amb-sig" aria-label="Ambiente siguiente">' + ic('der', 18) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="amb-det" id="amb-det" aria-live="polite"></div>' +
        '<div class="amb-sel"><span class="micro">Elegí un ambiente</span><ul>' + lista.map(function (a, i) {
          return '<li><button type="button" data-amb="' + i + '" aria-pressed="false"><span class="n">' + pad(i + 1) + '</span><span class="ln"></span>' + t(a.nombre) + '</button></li>';
        }).join('') + '</ul></div>' +
      '</div>' +
    '</div>';

  function detalle(a) {
    return '<span class="micro amb-badge">' + t(a.ubicacion) + '</span>' +
      '<h3>' + t(a.nombre) + '</h3>' +
      '<p class="p">' + t(a.texto) + '</p>' +
      '<div class="amb-datos">' + a.datos.map(function (d) {
        return '<div><span class="micro">' + t(d[0]) + '</span><strong>' + t(d[1]) + '</strong></div>';
      }).join('') + '</div>' +
      '<button type="button" class="btn btn-oscuro" data-wa>' + ic('chat', 15, 1.8) + t(A.boton) + '</button>';
  }

  var ia = -1;
  function elegirAmbiente(i) {
    i = (i + lista.length) % lista.length;
    if (i === ia) { return; }
    var a = lista[i], primero = ia < 0;
    ia = i;
    var img = $('#amb-img'), det = $('#amb-det'), chip = $('#amb-chip');
    $$('[data-amb]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-amb') === i)); });
    var boton = $('[data-amb="' + i + '"]');
    if (boton && window.innerWidth <= 960) {
      var ul = boton.closest('ul');
      ul.scrollTo({ left: boton.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' });
    }
    marcarSeleccion(a.id);
    function aplicar() {
      img.src = a.foto; img.alt = sub(a.alt); img.style.objectPosition = a.encuadre || '50% 50%';
      det.innerHTML = detalle(a);
      chip.innerHTML = '<b>' + pad(i + 1) + '</b> / ' + pad(lista.length) + ' — ' + t(a.nombre);
    }
    if (primero) { aplicar(); return; }
    img.style.opacity = '0'; det.style.opacity = '0';
    setTimeout(function () {
      aplicar();
      var listo = false;
      function mostrar() {
        if (listo) { return; } listo = true;
        requestAnimationFrame(function () { img.style.opacity = '1'; det.style.opacity = '1'; });
      }
      if (img.complete) { mostrar(); } else { img.onload = mostrar; setTimeout(mostrar, 450); }
    }, 200);
  }

  /* ===================================================================
     4. CROQUIS
     =================================================================== */
  var Q = C.croquis;
  $('#croquis').innerHTML =
    '<div class="wrap croq">' +
      '<div class="croq-txt revela"><span class="micro et">' + t(Q.etiqueta) + '</span>' +
        '<h2 class="h2 h2-xl" id="t-croquis">' + t(Q.titulo) + '</h2><p class="p p-lg">' + t(Q.texto) + '</p>' +
        '<ol class="croq-lista">' + Q.puntos.map(function (p, i) {
          var con = ambIndex(p.ambiente) >= 0;
          return '<li><button type="button" data-lista="' + i + '"><span class="micro num">' + pad(i + 1) + '</span>' +
            '<span class="nom">' + t(p.nombre) + '</span><span class="micro ver">' + (con ? 'Ver foto' : 'En el plano') + '</span></button></li>';
        }).join('') + '</ol>' +
        '<p class="croq-nota">' + t(Q.nota) + '</p>' +
      '</div>' +
      '<div class="plano revela"><div class="plano-in" id="plano">' +
        '<img src="' + esc(Q.imagen) + '" alt="Croquis de la casa con los ambientes numerados" loading="lazy">' +
        Q.puntos.map(function (p, i) {
          var con = ambIndex(p.ambiente) >= 0;
          return '<button type="button" class="punto' + (con ? '' : ' sin-foto') + '" data-punto="' + i + '" style="left:' + Number(p.x) + '%;top:' + Number(p.y) + '%" aria-label="' + esc(p.nombre) + (con ? ': ver foto' : '') + '">' + (i + 1) + '</button>';
        }).join('') +
        '<div class="globo" id="globo" aria-hidden="true"></div>' +
      '</div></div>' +
    '</div>';

  var globo = $('#globo'), plano = $('#plano');
  function marcarHover(i) {
    $$('.punto').forEach(function (b) { b.classList.toggle('activo', +b.getAttribute('data-punto') === i); });
    $$('[data-lista]').forEach(function (b) { b.classList.toggle('activo', +b.getAttribute('data-lista') === i); });
  }
  function marcarSeleccion(id) {
    $$('.punto').forEach(function (b) { b.classList.toggle('sel', !!id && Q.puntos[+b.getAttribute('data-punto')].ambiente === id); });
  }
  function verGlobo(i) {
    var p = Q.puntos[i], k = ambIndex(p.ambiente);
    globo.innerHTML = (k >= 0 ? '<img src="' + esc(lista[k].foto) + '" alt="" style="object-position:' + esc(lista[k].encuadre) + '">' : '') +
      '<span>' + t(p.nombre) + (k >= 0 ? '<em>Ver foto</em>' : '') + '</span>';
    var w = plano.clientWidth, x = p.x / 100 * w, mitad = globo.offsetWidth / 2;
    x = Math.max(mitad - 12, Math.min(w - mitad + 12, x));
    globo.style.left = x + 'px';
    globo.style.top = p.y + '%';
    globo.classList.toggle('abajo', p.y < 26);
    globo.classList.add('visible');
    marcarHover(i);
  }
  function ocultarGlobo() { globo.classList.remove('visible'); marcarHover(-1); }
  function irAlPunto(i) {
    var k = ambIndex(Q.puntos[i].ambiente);
    if (k < 0) { verGlobo(i); return; }
    elegirAmbiente(k);
    ocultarGlobo();
    $('.amb').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }
  $$('.punto, [data-lista]').forEach(function (b) {
    var i = +(b.getAttribute('data-punto') || b.getAttribute('data-lista'));
    b.addEventListener('mouseenter', function () { verGlobo(i); });
    b.addEventListener('focus', function () { verGlobo(i); });
    b.addEventListener('mouseleave', ocultarGlobo);
    b.addEventListener('blur', ocultarGlobo);
    b.addEventListener('click', function () { irAlPunto(i); });
  });

  /* ===================================================================
     5. FOTOS (tira + visor)
     =================================================================== */
  var F = C.fotos;
  var tarjetas = F.lista.map(function (f, i) {
    return '<button type="button" class="marq-item' + (f.ancha ? ' ancha' : '') + '" data-foto="' + i + '" aria-label="Ver foto: ' + esc(f.nombre) + '">' +
      foto(f.src, '', '50% 50%', ' loading="lazy"') + '<span class="micro">' + t(f.nombre) + '</span></button>';
  }).join('');
  var copia = tarjetas.replace(/<button type="button" class="marq-item/g, '<button type="button" tabindex="-1" aria-hidden="true" class="marq-item');
  $('#fotos').innerHTML =
    '<div class="wrap fotos-g oscuro">' +
      '<div class="revela"><span class="micro et">' + t(F.etiqueta) + '</span><h2 class="h2" id="t-fotos">' + t(F.titulo) + '</h2><p class="p">' + t(F.texto) + '</p></div>' +
      '<div class="marquesina revela"><div class="marq-fade izq"></div><div class="marq-fade der"></div>' +
        '<div class="marq-pista">' + tarjetas + copia + '</div></div>' +
    '</div>';

  var visor = $('#visor'), iv = 0;
  visor.innerHTML =
    '<div class="visor-in" id="visor-in" tabindex="-1" autofocus><img id="visor-img" src="" alt="">' +
    '<button type="button" class="visor-btn visor-cerrar" aria-label="Cerrar">' + ic('cerrar', 20) + '</button>' +
    '<button type="button" class="visor-btn visor-ant" aria-label="Foto anterior">' + ic('izq', 20) + '</button>' +
    '<button type="button" class="visor-btn visor-sig" aria-label="Foto siguiente">' + ic('der', 20) + '</button>' +
    '<p class="visor-pie micro" id="visor-pie" aria-live="polite"></p></div>';
  function verFoto(i) {
    iv = (i + F.lista.length) % F.lista.length;
    var f = F.lista[iv], im = $('#visor-img');
    im.style.opacity = '0';
    setTimeout(function () {
      im.src = f.src; im.alt = sub(f.alt);
      $('#visor-pie').innerHTML = pad(iv + 1) + ' / ' + pad(F.lista.length) + ' — ' + t(f.nombre);
      function ok() { im.style.opacity = '1'; }
      if (im.complete) { ok(); } else { im.onload = ok; setTimeout(ok, 500); }
    }, 140);
  }
  function abrirVisor(i) {
    if (typeof visor.showModal !== 'function') { window.open(F.lista[i].src, '_blank', 'noopener'); return; }
    verFoto(i);
    visor.showModal();
    document.documentElement.style.overflow = 'hidden';
  }
  visor.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
  $$('.marq-item').forEach(function (b) {
    b.addEventListener('click', function () { abrirVisor(+b.getAttribute('data-foto')); });
  });
  $('.visor-cerrar', visor).addEventListener('click', function () { visor.close(); });
  $('.visor-ant', visor).addEventListener('click', function () { verFoto(iv - 1); });
  $('.visor-sig', visor).addEventListener('click', function () { verFoto(iv + 1); });
  $('#visor-in').addEventListener('click', function (e) { if (e.target.id === 'visor-in') { visor.close(); } });
  visor.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { verFoto(iv - 1); }
    if (e.key === 'ArrowRight') { verFoto(iv + 1); }
  });
  deslizar($('#visor-in'), function () { verFoto(iv - 1); }, function () { verFoto(iv + 1); });

  /* ===================================================================
     6. LO QUE TIENE
     =================================================================== */
  var T = C.tiene;
  $('#tiene').innerHTML =
    '<div class="wrap"><div class="lado">' +
      '<div class="lado-et revela"><span class="micro">' + t(T.etiqueta) + '</span></div>' +
      '<div><div class="tiene-cab revela"><h2 class="h2 h2-xl" id="t-tiene">' + t(T.titulo) + '</h2><p class="p p-lg">' + t(T.texto) + '</p></div>' +
      T.grupos.map(function (g, gi) {
        return '<div class="fila' + (gi % 2 ? ' inv' : '') + '">' +
          '<div class="fila-foto zoom">' + foto(g.foto, g.alt, g.encuadre, ' loading="lazy"') + '</div>' +
          '<div class="fila-txt"><span class="micro">' + t(g.titulo) + '</span><ul class="items">' + g.items.map(function (it) {
            return '<li><div class="top"><span class="nom">' + t(it.nombre) + '</span><span class="micro dato">' + t(it.dato) + '</span></div>' +
              '<span class="det">' + t(it.detalle) + '</span></li>';
          }).join('') + '</ul></div></div>';
      }).join('') +
      '</div>' +
    '</div></div>';

  /* ===================================================================
     7. CÓMO COMPRAR
     =================================================================== */
  var P = C.comprar;
  $('#comprar').innerHTML =
    '<div class="wrap oscuro">' +
      '<div class="comprar-cab revela"><span class="micro et">' + t(P.etiqueta) + '</span>' +
        '<h2 class="h2 h2-xl" id="t-comprar">' + t(P.titulo) + '</h2><p class="p p-lg">' + t(P.texto) + '</p></div>' +
      '<div class="riel"><div class="riel-linea" aria-hidden="true"><span class="riel-luz"></span></div>' +
        '<ol class="pasos">' + P.pasos.map(function (s, i) {
          return '<li class="paso"><span class="paso-punto" aria-hidden="true"></span><div class="paso-card">' +
            '<span class="micro paso-n">Paso ' + pad(i + 1) + '</span><h3>' + t(s.titulo) + '</h3><p>' + t(s.texto) + '</p></div></li>';
        }).join('') + '</ol></div>' +
      '<p class="comprar-nota revela">' + t(P.nota) + '</p>' +
    '</div>';

  /* ===================================================================
     8. BARRIO
     =================================================================== */
  var B = C.barrio;
  $('#barrio').innerHTML =
    '<div class="wrap barrio">' +
      '<div class="barrio-foto revela">' + foto(B.foto, 'Frente de la casa sobre Calle Calandria', B.encuadre, ' loading="lazy" id="barrio-img"') +
        '<span class="chip-claro micro">' + t(B.fotoEtiqueta) + '</span></div>' +
      '<div class="barrio-txt revela"><span class="micro et">' + t(B.etiqueta) + '</span>' +
        '<h2 class="h2" id="t-barrio">' + t(B.titulo) + '</h2><p class="p">' + t(B.texto) + '</p>' +
        '<div class="barrio-botones">' +
          '<a class="btn btn-borde" href="' + esc(B.mapa) + '" target="_blank" rel="noopener">' + ic('pin', 15) + t(B.botonMapa) + '</a>' +
          '<button type="button" class="link link-suave link-btn" data-wa>Consultar por WhatsApp</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    /* lo que hay cerca, agrupado */
    '<div class="wrap cerca">' +
      '<div class="cerca-cab revela"><h3 class="cerca-t">' + t(B.cercaTitulo) + '</h3><span class="micro">' + t(B.cercaNota) + '</span></div>' +
      '<div class="cerca-grid">' + B.cerca.map(function (g) {
        return '<div class="cerca-g revela"><span class="micro">' + t(g.grupo) + '</span><ul>' + g.lugares.map(function (l) {
          return '<li><span class="cerca-n">' + t(l.nombre) + (l.detalle ? '<small>' + t(l.detalle) + '</small>' : '') + '</span>' +
            '<span class="cerca-m">' + t(l.min) + '</span></li>';
        }).join('') + '</ul></div>';
      }).join('') + '</div>' +
    '</div>';

  /* ===================================================================
     9. PREGUNTAS
     =================================================================== */
  var Fq = C.preguntas;
  $('#preguntas').innerHTML =
    '<div class="wrap lado">' +
      '<div class="lado-et revela"><span class="micro">' + t(Fq.etiqueta) + '</span></div>' +
      '<div class="revela"><h2 class="h2 h2-xl" id="t-faq">' + t(Fq.titulo) + '</h2>' +
        '<div class="faq">' + Fq.lista.map(function (q, i) {
          return '<div class="faq-item"><h3 class="faq-h">' +
            '<button type="button" class="faq-q" id="faq-q-' + i + '" aria-expanded="false" aria-controls="faq-' + i + '"><span>' + t(q.p) + '</span>' +
            '<span class="faq-ic" aria-hidden="true">' + ic('mas', 16) + '</span></button></h3>' +
            '<div class="faq-r" id="faq-' + i + '" role="region" aria-labelledby="faq-q-' + i + '"><div><p>' + t(q.r) + '</p></div></div></div>';
        }).join('') + '</div>' +
      '</div>' +
    '</div>';
  $$('.faq-q').forEach(function (b) {
    b.addEventListener('click', function () {
      var item = b.closest('.faq-item'), abierto = item.classList.contains('abierto');
      $$('.faq-item').forEach(function (it) {
        it.classList.remove('abierto');
        $('.faq-q', it).setAttribute('aria-expanded', 'false');
      });
      if (!abierto) { item.classList.add('abierto'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* ===================================================================
     10. FOTO EDITORIAL + CIERRE + PIE
     =================================================================== */
  var Z = C.cierre;
  $('#editorial').innerHTML =
    foto(Z.foto, Z.fotoAlt, Z.encuadre, ' loading="lazy" id="edit-img"') +
    '<div class="editorial-cap"><span class="micro">' + t(Z.fotoEtiqueta) + '</span><h2 id="t-editorial">' + t(Z.fotoTitulo) + '</h2></div>';
  $('#contacto').innerHTML =
    '<div class="cta-in revela"><span class="micro et">' + t(Z.etiqueta) + '</span>' +
      '<h2 class="h2" id="t-cta">' + t(Z.titulo) + '</h2><p class="p p-lg">' + t(Z.texto) + '</p>' +
      '<button type="button" class="btn btn-cobre btn-lg" data-wa>' + ic('chat', 16, 1.8) + t(Z.boton) + '</button>' +
      '<a class="link link-suave" href="' + esc(Z.enlace.ir) + '">' + t(Z.enlace.texto) + '</a>' +
      '<p class="cta-nota">' + t(Z.nota) + '</p>' +
    '</div>';

  var Pi = C.pie;
  $('#pie').innerHTML =
    '<div class="wrap"><div class="pie-g">' +
      '<div><p class="pie-marca">' + t(Pi.marca) + '</p><p class="p">' + t(Pi.texto) + '</p></div>' +
      '<div class="pie-col"><span class="micro">Recorrer</span><ul>' +
        '<li><a href="#casa">La casa</a></li><li><a href="#ambientes">Ambientes</a></li>' +
        '<li><a href="#croquis">Croquis</a></li><li><a href="#fotos">Fotos</a></li><li><a href="#preguntas">Preguntas</a></li></ul></div>' +
      '<div class="pie-col"><span class="micro">Visitas</span><p>' + t(Pi.visitas) + '</p>' +
        '<p class="p">' + t(C.general.barrio) + ' · ' + t(C.general.ciudad) + '</p></div>' +
      '<div class="pie-col"><span class="micro">Contacto</span><p class="p" style="margin-bottom:18px">' + t(Pi.contacto) + '</p>' +
        '<button type="button" class="btn btn-borde" data-wa>' + ic('chat', 15, 1.8) + 'Escribir</button></div>' +
    '</div><div class="pie-abajo"><span class="micro">' + t(Pi.derechos) + '</span>' +
      '<a class="micro" href="#inicio" style="text-decoration:none">Volver arriba</a></div></div>';

  /* ===================================================================
     11. CAJITA DE WHATSAPP
     =================================================================== */
  var W = C.whatsapp, wa = $('#wa');
  var estado = { para: '', pago: '', nombre: '', mensaje: '' };
  function pildoras(grupo, ops) {
    return ops.map(function (o) {
      return '<button type="button" class="pildora" data-grupo="' + grupo + '" data-v="' + esc(o[0]) + '" aria-pressed="false">' + t(o[1]) + '</button>';
    }).join('');
  }
  wa.innerHTML =
    '<div class="wa-cab"><span class="wa-ico" aria-hidden="true">' + ic('casa', 18, 1.8) + '</span>' +
      '<div><h2 id="wa-titulo">' + t(W.titulo) + '</h2><p>' + t(W.subtitulo) + '</p></div>' +
      '<button type="button" class="wa-cerrar" aria-label="Cerrar">' + ic('cerrar', 18) + '</button></div>' +
    '<div class="wa-cuerpo">' +
      '<fieldset><legend>' + t(W.preguntaPara) + '</legend><div class="pildoras">' + pildoras('para', W.opcionesPara) + '</div></fieldset>' +
      '<fieldset><legend>' + t(W.preguntaPago) + '</legend><div class="pildoras">' + pildoras('pago', W.opcionesPago) + '</div></fieldset>' +
      '<div><label for="wa-nombre">Tu nombre</label><input id="wa-nombre" type="text" autocomplete="given-name" placeholder="Opcional"></div>' +
      '<div><label for="wa-msj">Mensaje</label><textarea id="wa-msj" rows="2" placeholder="Ej.: ¿Se puede visitar el sábado a la mañana?"></textarea></div>' +
      '<div class="wa-previa"><span class="micro">Así llega tu mensaje</span><p id="wa-previa"></p></div>' +
      '<a class="btn btn-cobre" id="wa-ir" href="#" target="_blank" rel="noopener">' + ic('chat', 16, 1.8) + t(W.boton) + '</a>' +
      '<p class="wa-nota">' + t(W.nota) + '</p>' +
    '</div>';

  function textoWa() {
    var partes = [sub(W.saludo)];
    if (estado.nombre.trim()) { partes.push('Me llamo ' + estado.nombre.trim() + '.'); }
    W.opcionesPara.forEach(function (o) { if (o[0] === estado.para) { partes.push(o[2]); } });
    W.opcionesPago.forEach(function (o) { if (o[0] === estado.pago) { partes.push(o[2]); } });
    if (estado.mensaje.trim()) { partes.push(estado.mensaje.trim()); }
    partes.push(sub(W.firma));
    return partes.join(' ');
  }
  function actualizarWa() {
    var tx = textoWa();
    $('#wa-previa').textContent = tx;
    $('#wa-ir').href = 'https://wa.me/' + String(C.general.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(tx);
  }
  $$('.pildora', wa).forEach(function (b) {
    b.addEventListener('click', function () {
      var g = b.getAttribute('data-grupo'), v = b.getAttribute('data-v');
      estado[g] = estado[g] === v ? '' : v;
      $$('.pildora[data-grupo="' + g + '"]', wa).forEach(function (x) {
        x.setAttribute('aria-pressed', String(x.getAttribute('data-v') === estado[g]));
      });
      actualizarWa();
    });
  });
  $('#wa-nombre').addEventListener('input', function (e) { estado.nombre = e.target.value; actualizarWa(); });
  $('#wa-msj').addEventListener('input', function (e) { estado.mensaje = e.target.value; actualizarWa(); });
  actualizarWa();

  var foco = null, timerWa = null;
  function abrirWa() {
    clearTimeout(timerWa);
    if (!wa.hidden && wa.classList.contains('abierto')) { return; }
    foco = document.activeElement;
    wa.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { wa.classList.add('abierto'); }); });
    $$('[aria-controls="wa"]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    setTimeout(function () { var f = $('.pildora', wa); if (f) { f.focus({ preventScroll: true }); } }, 80);
  }
  function cerrarWa(devolverFoco) {
    if (wa.hidden) { return; }
    wa.classList.remove('abierto');
    $$('[aria-controls="wa"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    timerWa = setTimeout(function () { wa.hidden = true; }, 420);
    if (devolverFoco && foco && foco.focus) { foco.focus({ preventScroll: true }); }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-wa]');
    if (b) { e.preventDefault(); abrirWa(); }
  });
  $('.wa-cerrar', wa).addEventListener('click', function () { cerrarWa(true); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !wa.hidden && !visor.open) { cerrarWa(true); }
  });
  document.addEventListener('pointerdown', function (e) {
    if (!wa.hidden && !wa.contains(e.target) && !e.target.closest('[data-wa]')) { cerrarWa(false); }
  });

  /* ===================================================================
     NAVEGACIÓN, MENÚ Y BOTÓN FLOTANTE
     =================================================================== */
  var nav = $('#nav'), fab = $('#fab'), menuBtn = $('#menu-btn'), menu = $('#menu-movil');
  function alScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle('scrolled', y > 50);
    fab.classList.toggle('visible', y > window.innerHeight * 0.6);
  }
  window.addEventListener('scroll', alScroll, { passive: true });
  alScroll();
  function cerrarMenu() { menu.hidden = true; nav.classList.remove('menu-abierto'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Abrir menú'); }
  menuBtn.addEventListener('click', function () {
    var abrir = menu.hidden;
    menu.hidden = !abrir;
    nav.classList.toggle('menu-abierto', abrir);
    menuBtn.setAttribute('aria-expanded', String(abrir));
    menuBtn.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
  });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', cerrarMenu); });

  /* selector de ambientes: botones, flechas, teclado y deslizar */
  $$('[data-amb]').forEach(function (b) {
    b.addEventListener('click', function () { elegirAmbiente(+b.getAttribute('data-amb')); });
  });
  $('#amb-ant').addEventListener('click', function () { elegirAmbiente(ia - 1); });
  $('#amb-sig').addEventListener('click', function () { elegirAmbiente(ia + 1); });
  $('.amb').addEventListener('keydown', function (e) {
    if (e.target.matches('input, textarea')) { return; }
    if (e.key === 'ArrowLeft') { elegirAmbiente(ia - 1); }
    if (e.key === 'ArrowRight') { elegirAmbiente(ia + 1); }
  });
  deslizar($('.amb-foto'), function () { elegirAmbiente(ia - 1); }, function () { elegirAmbiente(ia + 1); });
  elegirAmbiente(0);
  window.addEventListener('load', function () {
    lista.forEach(function (a) { var im = new Image(); im.src = a.foto; });
  });

  /* ===================================================================
     ANIMACIONES (GSAP + ScrollTrigger)
     Si GSAP no carga o la persona pidió menos movimiento, todo queda
     visible y quieto.
     =================================================================== */
  if (!conGsap) { return; }
  var g = window.gsap;
  g.registerPlugin(window.ScrollTrigger);

  /* hero: título palabra por palabra, foto con parallax, barra de vidrio */
  g.set('.pal-in', { yPercent: 110 });
  g.to('.pal-in', { yPercent: 0, duration: 1.4, ease: 'power4.out', stagger: 0.06, delay: 0.2 });
  g.fromTo('.hero .aparece', { y: 34, opacity: 0, filter: 'blur(10px)' },
    { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.35, clearProps: 'filter' });
  g.fromTo('.barra', { y: 40, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 1.2, delay: 0.8, ease: 'power3.out' });
  g.from('.barra-campo, .barra .btn', { y: 14, opacity: 0, duration: 0.8, stagger: 0.07, delay: 1.05, ease: 'power3.out' });
  g.from('.hero-bajar', { opacity: 0, duration: 1, delay: 1.7 });
  g.fromTo('.hero-fondo img', { scale: 1.12 }, { scale: 1, duration: 2.6, ease: 'power2.out' });
  g.to('.hero-fondo img', { yPercent: 15, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* secciones que suben al aparecer */
  g.utils.toArray('.revela').forEach(function (el) {
    g.fromTo(el, { y: 60, opacity: 0 }, {
      y: 0, opacity: 1, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' }
    });
  });

  /* números de la ficha que cuentan */
  $$('[data-cuenta]').forEach(function (el) {
    var fin = +el.getAttribute('data-cuenta');
    el.textContent = '0';
    window.ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: function () {
        var o = { v: 0 };
        g.to(o, { v: fin, duration: 1.6, ease: 'power2.out', onUpdate: function () { el.textContent = Math.round(o.v); } });
      }
    });
  });

  /* filas de "lo que tiene" en cascada */
  g.utils.toArray('.fila').forEach(function (fila) {
    g.fromTo(fila, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: fila, start: 'top 90%' } });
    g.from($$('.items li', fila), { y: 16, opacity: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: fila, start: 'top 75%' } });
  });

  /* puntos del croquis */
  g.from('.punto', { opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out', scrollTrigger: { trigger: '.plano', start: 'top 75%' } });

  /* pasos de compra a un lado y al otro de la línea */
  $$('.paso').forEach(function (paso, i) {
    var card = $('.paso-card', paso), punto = $('.paso-punto', paso);
    var lado = window.innerWidth > 860 ? (i % 2 ? 50 : -50) : 30;
    g.from(card, { x: lado, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: paso, start: 'top 85%' } });
    g.from(punto, { scale: 0, duration: 0.6, ease: 'back.out(2.4)', scrollTrigger: { trigger: paso, start: 'top 85%' } });
  });

  /* foto del barrio con parallax suave */
  g.fromTo('#barrio-img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.barrio-foto', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* foto editorial que se agranda con el scroll */
  g.fromTo('#edit-img', { scale: 1 }, { scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.editorial', start: 'top bottom', end: 'bottom top', scrub: 1.2 } });
  g.from('.editorial-cap', { y: 40, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.editorial', start: 'top 60%' } });

  /* recalcular posiciones cuando cargan fotos y letras */
  window.addEventListener('load', function () { window.ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(function () { window.ScrollTrigger.refresh(); }); }
})();
