/* =====================================================================
   KAIROS — JS COMPARTIDO
   Mejora progresiva: todo el contenido funciona sin JavaScript. Aquí solo
   viven las interacciones: menú móvil, sombra de cabecera, aparición al
   hacer scroll, barra de marcas, visor de certificados, pestañas de precios,
   diagnóstico de 3 preguntas, formulario de asesoría, medición de clics a WhatsApp y
   la carga diferida de HubSpot. Sin librerías externas.
   ===================================================================== */

var WHATSAPP = 'https://wa.me/573213457681';

function escaparHTML(texto) {
  return String(texto).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[c];
  });
}

/* ============================= MENÚ MÓVIL =============================
   Botón real con aria-expanded. Se cierra con Escape, al elegir un enlace
   o al hacer clic fuera, y devuelve el foco al botón al cerrarse con Escape. */
(function () {
  var boton = document.querySelector('.menu-boton');
  var nav = document.getElementById('menu-principal');
  if (!boton || !nav) return;

  function alternar(abrir) {
    nav.classList.toggle('abierta', abrir);
    boton.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    boton.querySelector('.menu-boton__texto').textContent = abrir ? 'Cerrar' : 'Menú';
  }

  boton.addEventListener('click', function () {
    alternar(boton.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', function (evento) {
    if (evento.target.closest('a')) alternar(false);
  });

  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') {
      alternar(false);
      boton.focus();
    }
  });

  document.addEventListener('click', function (evento) {
    if (boton.getAttribute('aria-expanded') === 'true' && !nav.contains(evento.target) && !boton.contains(evento.target)) {
      alternar(false);
    }
  });
})();

var SIN_MOVIMIENTO = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================= CABECERA CON SOMBRA AL HACER SCROLL ============================= */
(function () {
  var cabecera = document.querySelector('.cabecera');
  if (!cabecera) return;
  var actualizar = function () { cabecera.classList.toggle('desplazada', window.scrollY > 8); };
  window.addEventListener('scroll', actualizar, { passive: true });
  actualizar();
})();

/* ============================= APARICIÓN AL HACER SCROLL =============================
   Los elementos .revelar suben unos píxeles al verse. El contenido NUNCA se oculta: si
   alguien baja rápido o la conexión es lenta, no quedan secciones en blanco. El margen
   superior enorme hace que todo lo que quedó arriba también cuente como visto. */
(function () {
  var elementos = document.querySelectorAll('.revelar');
  if (!elementos.length) return;
  if (SIN_MOVIMIENTO || !('IntersectionObserver' in window)) {
    elementos.forEach(function (e) { e.classList.add('visible'); });
    return;
  }
  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) { entrada.target.classList.add('visible'); observador.unobserve(entrada.target); }
    });
  }, { rootMargin: '100000px 0px -4% 0px', threshold: 0 });
  elementos.forEach(function (e) { observador.observe(e); });
})();

/* ============================= BARRA DE MARCAS =============================
   El HTML trae cada logo una sola vez, con su texto alternativo. Aquí se copia
   la serie hasta sumar al menos 12 logos por mitad y se duplica: la animación
   avanza el 50 % del ancho, justo una serie, así el bucle no tiene saltos. Las
   copias conservan el texto alternativo y van con aria-hidden para que los
   lectores de pantalla no lean cada marca varias veces. */
(function () {
  if (SIN_MOVIMIENTO) return;
  document.querySelectorAll('.marcas__ventana').forEach(function (ventana) {
    var pista = ventana.querySelector('.marcas__pista');
    var serie = pista ? Array.prototype.slice.call(pista.children) : [];
    if (!serie.length) return;
    var veces = Math.ceil(12 / serie.length);
    for (var i = 1; i < veces * 2; i++) {
      serie.forEach(function (li) {
        var copia = li.cloneNode(true);
        copia.setAttribute('aria-hidden', 'true');
        pista.appendChild(copia);
      });
    }
    pista.style.setProperty('--duracion', (serie.length * veces * 3.5) + 's');
    ventana.classList.add('en-movimiento');
  });
})();

/* ============================= VISOR DE CERTIFICADOS =============================
   Los enlaces con data-visor abren la imagen del certificado en un <dialog>, sin salir
   de la página. Sin JS (o sin soporte de <dialog>), el enlace abre la imagen directamente. */
(function () {
  var enlaces = document.querySelectorAll('[data-visor]');
  if (!enlaces.length || typeof HTMLDialogElement !== 'function') return;
  var visor = document.createElement('dialog');
  visor.className = 'visor';
  visor.setAttribute('aria-labelledby', 'visor-titulo');
  visor.innerHTML = '<figure><img alt="Certificado ampliado"><figcaption><span id="visor-titulo"></span>' +
    '<button type="button" class="visor__cerrar" aria-label="Cerrar">&times;</button></figcaption></figure>';
  document.body.appendChild(visor);
  var imagen = visor.querySelector('img');
  var titulo = visor.querySelector('#visor-titulo');
  enlaces.forEach(function (enlace) {
    enlace.addEventListener('click', function (evento) {
      evento.preventDefault();
      var miniatura = enlace.closest('.credencial') && enlace.closest('.credencial').querySelector('img');
      imagen.width = enlace.getAttribute('data-ancho');
      imagen.height = enlace.getAttribute('data-alto');
      imagen.alt = miniatura ? miniatura.alt : '';
      imagen.src = enlace.href;
      titulo.textContent = enlace.getAttribute('data-titulo') || '';
      visor.showModal();
    });
  });
  visor.querySelector('.visor__cerrar').addEventListener('click', function () { visor.close(); });
  // Clic fuera de la imagen (en el fondo oscuro) también cierra.
  visor.addEventListener('click', function (evento) { if (evento.target === visor) visor.close(); });
  visor.addEventListener('close', function () { imagen.removeAttribute('src'); });
})();

/* ============================= PESTAÑAS DE PRECIOS =============================
   Sin JS se ven todos los planes uno debajo del otro. Con JS, pestañas
   accesibles (role="tab", flechas del teclado). Un #ancla abre su pestaña. */
(function () {
  var lista = document.querySelector('.pestanas[role="tablist"]');
  if (!lista) return;
  var pestanas = Array.prototype.slice.call(lista.querySelectorAll('[role="tab"]'));
  var activar = function (pestana, enfocar) {
    pestanas.forEach(function (p) {
      var activa = p === pestana;
      p.setAttribute('aria-selected', activa ? 'true' : 'false');
      p.tabIndex = activa ? 0 : -1;
      document.getElementById(p.getAttribute('aria-controls')).hidden = !activa;
    });
    if (enfocar) pestana.focus();
  };
  pestanas.forEach(function (p, i) {
    p.addEventListener('click', function () { activar(p); });
    p.addEventListener('keydown', function (e) {
      var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (j === null) return;
      e.preventDefault();
      activar(pestanas[(j + pestanas.length) % pestanas.length], true);
    });
  });
  var desdeAncla = pestanas.filter(function (p) { return '#' + p.getAttribute('aria-controls') === window.location.hash; })[0];
  activar(desdeAncla || pestanas[0]);
})();

/* ============================= DIAGNÓSTICO DE 3 PREGUNTAS =============================
   Cuando se responden las tres preguntas, recomienda una ruta (un paquete o un canal),
   resalta el paquete en la página y arma el mensaje de WhatsApp con las respuestas.
   Sin JS el formulario no se muestra (CSS) y se ven los paquetes, que están debajo. */
(function () {
  var formulario = document.getElementById('diagnostico');
  var salida = document.getElementById('diagnostico-resultado');
  if (!formulario || !salida) return;
  var RUTAS = {
    atraer: { nombre: 'Un canal para atraer + Ordena', destino: '/servicios', enlace: 'Ver los canales', porque: 'Te faltan clientes nuevos: empieza por el canal donde te buscan y recibe a cada cliente en un CRM desde el primer día.' },
    ordena: { nombre: 'Paquete Ordena', destino: '#paquete-ordena', enlace: 'Ver qué incluye', porque: 'Primero, todos tus clientes en un CRM con su etapa de venta. Es la base para hacer seguimiento y medir.' },
    conecta: { nombre: 'Paquete Conecta', destino: '#paquete-conecta', enlace: 'Ver qué incluye', porque: 'Varias personas o varios canales necesitan llegar al mismo lugar, con seguimiento en cada etapa y tus números en un tablero.' },
    escala: { nombre: 'Paquete Escala', destino: '#paquete-escala', enlace: 'Ver qué incluye', porque: 'Ya tienes a tus clientes ordenados: ahora toca medir cada mes y traerlos de vuelta con campañas de recompra.' }
  };
  function recomendar(r) {
    if (r.dolor === 'nuevos') return 'atraer';
    if (r.donde === 'crm') return r.dolor === 'seguimiento' && r.quien !== 'solo' ? 'conecta' : 'escala';
    if (r.quien !== 'solo') return 'conecta';
    if (r.dolor === 'recompra' || r.dolor === 'numeros') return r.donde === 'excel' ? 'conecta' : 'ordena';
    return 'ordena';
  }
  function textoDe(nombre) {
    var marcada = formulario.querySelector('input[name="' + nombre + '"]:checked');
    return marcada ? marcada.parentNode.textContent.trim() : '';
  }
  formulario.addEventListener('submit', function (evento) { evento.preventDefault(); });
  formulario.addEventListener('change', function () {
    var r = { donde: '', dolor: '', quien: '' };
    Object.keys(r).forEach(function (k) { var m = formulario.querySelector('input[name="' + k + '"]:checked'); r[k] = m ? m.value : ''; });
    if (!r.donde || !r.dolor || !r.quien) return;
    var clave = recomendar(r), ruta = RUTAS[clave];
    var destino = ruta.destino.charAt(0) === '#' && !document.querySelector(ruta.destino) ? '/precios' + ruta.destino : ruta.destino;
    var mensaje = 'Hola Kairos, hice el diagnóstico en su sitio. Mis clientes están: ' + textoDe('donde') + '. Me preocupa: ' + textoDe('dolor') +
      '. Quién vende: ' + textoDe('quien') + '. Me recomendó: ' + ruta.nombre + '. Quiero cotizar.';
    salida.innerHTML = '<p class="diagnostico__ruta">Tu ruta recomendada</p>' +
      '<p class="diagnostico__recomendacion">' + escaparHTML(ruta.nombre) + '</p>' +
      '<p class="diagnostico__porque">' + escaparHTML(ruta.porque) + '</p>' +
      '<div class="botones"><a class="btn btn--claro" target="_blank" rel="noopener" href="' + WHATSAPP + '?text=' + encodeURIComponent(mensaje) + '">Cotizar esta ruta por WhatsApp</a>' +
      '<a class="enlace-flecha" href="' + destino + '">' + escaparHTML(ruta.enlace) + '</a></div>';
    document.querySelectorAll('.plan--recomendado').forEach(function (p) { p.classList.remove('plan--recomendado'); });
    var paquete = ruta.destino.charAt(0) === '#' ? document.querySelector(ruta.destino) : null;
    if (paquete) paquete.classList.add('plan--recomendado');
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'diagnostico_completado', ruta: clave, pagina: window.location.pathname });
  });
})();

/* ============================= FORMULARIO DE ASESORÍA GRATUITA (solo asesoria-gratuita) =============================
   Envía los datos a la Cloudflare Pages Function /api/enviar-asesoria
   (Resend). Si falla o no está configurada, abre el cliente de correo con
   el mensaje redactado como respaldo, para no dejar al usuario sin salida. */
(function () {
  var formulario = document.getElementById('formulario-asesoria');
  var resultado = document.getElementById('formulario-resultado');
  if (!formulario || !resultado) return;

  var CORREO_DESTINO = 'marlonsherrera7002@gmail.com';
  var botonEnviar = formulario.querySelector('button[type="submit"]');
  var textoBotonOriginal = botonEnviar ? botonEnviar.textContent : '';
  var obligatorios = ['nombre', 'negocio', 'tipo', 'correo', 'necesidad'];

  function mostrarMensaje(texto, esError) {
    resultado.textContent = texto;
    resultado.classList.add('visible');
    resultado.classList.toggle('error', !!esError);
  }

  function activarCargando(activo) {
    if (!botonEnviar) return;
    botonEnviar.disabled = activo;
    botonEnviar.textContent = activo ? 'Enviando...' : textoBotonOriginal;
  }

  function enviarPorCorreoRespaldo(datos) {
    var asunto = 'Solicitud de diagnóstico gratuito - ' + datos.negocio;
    var cuerpo =
      'Nombre: ' + datos.nombre + '\n' +
      'Negocio: ' + datos.negocio + '\n' +
      'Tipo de negocio: ' + datos.tipo + '\n' +
      'Correo de contacto: ' + datos.correo + '\n' +
      'WhatsApp: ' + (datos.whatsapp || 'No indicado') + '\n\n' +
      'Necesidad principal:\n' + datos.necesidad;

    window.location.href = 'mailto:' + CORREO_DESTINO +
      '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);

    mostrarMensaje(
      'No pudimos enviar el formulario automáticamente, así que abrimos tu aplicación de correo con el ' +
      'mensaje ya redactado para ' + CORREO_DESTINO + '. Solo debes confirmar el envío, o escríbenos por WhatsApp.',
      true
    );
  }

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    var datos = {
      nombre: formulario.nombre.value.trim(),
      negocio: formulario.negocio.value.trim(),
      tipo: formulario.tipo.value.trim(),
      correo: formulario.correo.value.trim(),
      whatsapp: formulario.whatsapp.value.trim(),
      necesidad: formulario.necesidad.value.trim(),
      // Campo trampa anti-spam (honeypot): invisible para personas.
      sitio_web: formulario.sitio_web ? formulario.sitio_web.value.trim() : ''
    };

    var primerInvalido = null;
    obligatorios.forEach(function (nombre) {
      var campo = formulario[nombre];
      var invalido = !datos[nombre] || (nombre === 'correo' && !campo.checkValidity());
      campo.setAttribute('aria-invalid', invalido ? 'true' : 'false');
      if (invalido && !primerInvalido) primerInvalido = campo;
    });

    if (primerInvalido) {
      mostrarMensaje('Por favor completa todos los campos obligatorios (*) con datos válidos antes de enviar.', true);
      primerInvalido.focus();
      return;
    }

    activarCargando(true);

    fetch('/api/enviar-asesoria', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    })
      .then(function (respuesta) {
        return respuesta.json().then(function (cuerpo) {
          return { ok: respuesta.ok, cuerpo: cuerpo };
        });
      })
      .then(function (r) {
        activarCargando(false);
        if (r.ok && r.cuerpo && r.cuerpo.ok) {
          formulario.reset();
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({ event: 'formulario_asesoria_enviado', pagina: window.location.pathname });
          mostrarMensaje(
            '¡Listo! Tu solicitud fue enviada correctamente. Te llegará una confirmación a tu correo y ' +
            'te responderemos en menos de 24 horas hábiles.',
            false
          );
        } else {
          enviarPorCorreoRespaldo(datos);
        }
      })
      .catch(function () {
        activarCargando(false);
        enviarPorCorreoRespaldo(datos);
      });
  });
})();

/* ============================= SEGUIMIENTO DE CONVERSIONES (GTM) =============================
   Listener delegado: cualquier clic a un enlace de WhatsApp en cualquier
   página empuja el evento "contacto_whatsapp" a dataLayer para GTM/GA4. */
document.addEventListener('click', function (evento) {
  var enlace = evento.target.closest('a[href*="wa.me/"]');
  if (!enlace) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'contacto_whatsapp',
    pagina: window.location.pathname,
    texto_boton: (enlace.getAttribute('aria-label') || enlace.textContent || '').trim().slice(0, 100)
  });
});

/* ============================= HUBSPOT DIFERIDO =============================
   El script de HubSpot (51816950) pesa ~100 KB y bloquea el hilo principal
   más de 1 s en móviles. Se carga con la primera interacción real (scroll,
   toque, clic o tecla) o, si no la hay, 6 s después del evento load. Así no
   compite con el LCP ni con la primera interacción (INP), y sigue registrando
   a cualquier visitante que se quede o interactúe con la página. */
(function () {
  var eventos = ['scroll', 'pointerdown', 'keydown', 'touchstart'];
  var temporizador;

  function cargarHubSpot() {
    eventos.forEach(function (e) { window.removeEventListener(e, cargarHubSpot); });
    clearTimeout(temporizador);
    if (document.getElementById('hs-script-loader')) return;
    var s = document.createElement('script');
    s.id = 'hs-script-loader';
    s.async = true;
    s.defer = true;
    s.src = 'https://js.hs-scripts.com/51816950.js';
    document.body.appendChild(s);
  }

  eventos.forEach(function (e) { window.addEventListener(e, cargarHubSpot, { once: true, passive: true }); });

  function programarRespaldo() { temporizador = setTimeout(cargarHubSpot, 6000); }
  if (document.readyState === 'complete') programarRespaldo();
  else window.addEventListener('load', programarRespaldo);
})();

/* ============================= BARRA DE ANUNCIO =============================
   Se cierra con su botón y la preferencia queda guardada (si el navegador lo permite).
   El <head> oculta la barra antes de pintar si ya se había cerrado. */
(function () {
  var barra = document.getElementById('anuncio');
  if (!barra) return;
  var boton = barra.querySelector('.anuncio__cerrar');
  if (!boton) return;
  boton.addEventListener('click', function () {
    document.documentElement.classList.add('sin-anuncio');
    try { localStorage.setItem('kairos-anuncio', 'cerrado'); } catch (e) {}
    var principal = document.getElementById('contenido');
    if (principal) principal.focus({ preventScroll: true });
  });
})();

/* ============================= CAPAS DEL HÉROE =============================
   Desplazamiento leve de las capas decorativas (.capa[data-capa]) al hacer
   scroll, solo en computador y sin "reducir movimiento". */
(function () {
  var capas = document.querySelectorAll('.capa[data-capa]');
  if (!capas.length || !window.matchMedia) return;
  var escritorio = window.matchMedia('(min-width: 1024px)');
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
  var pendiente = false;
  function mover() {
    pendiente = false;
    var y = (escritorio.matches && !quieto.matches) ? Math.min(window.scrollY, 900) : 0;
    for (var i = 0; i < capas.length; i++) {
      capas[i].style.transform = y ? 'translate3d(0,' + (y * parseFloat(capas[i].getAttribute('data-capa'))).toFixed(1) + 'px,0)' : '';
    }
  }
  window.addEventListener('scroll', function () {
    if (!pendiente) { pendiente = true; window.requestAnimationFrame(mover); }
  }, { passive: true });
})();

/* ============================= CARRUSEL DEL HÉROE (inicio) =============================
   3 imágenes: estrategia → sistema → relación. La 1 ya viene en el HTML (imagen principal);
   la 2 y la 3 se descargan después del evento load y el carrusel arranca cuando las dos están
   listas. El llenado del paso activo (animación CSS de 2,5 s) marca el ritmo: al terminar,
   pasa a la siguiente. Solo se detiene con la pestaña oculta o con el héroe fuera de pantalla.
   Con "reducir movimiento" no arranca: queda fija la primera imagen. */
(function () {
  var carrusel = document.querySelector('[data-carrusel]');
  if (!carrusel || !window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var heroe = carrusel.closest('.hero-foto');
  var imagenes = carrusel.querySelectorAll('.carrusel__img');
  var control = heroe.querySelector('.carrusel-control');
  var pasos = heroe.querySelectorAll('.carrusel-paso');
  if (imagenes.length < 2 || !control) return;
  var actual = 0, oculta = false, fuera = false;

  function cargar(img) {
    return new Promise(function (listo) {
      if (!img.getAttribute('data-src')) { listo(); return; }
      img.addEventListener('load', function () { listo(); }, { once: true });
      img.addEventListener('error', function () { listo(); }, { once: true });
      img.srcset = img.getAttribute('data-srcset');
      img.src = img.getAttribute('data-src');
      img.removeAttribute('data-src'); img.removeAttribute('data-srcset');
    });
  }
  function aplicarPausa() {
    heroe.classList.toggle('en-pausa', oculta || fuera);
  }
  function marcarPasos() {
    for (var i = 0; i < pasos.length; i++) {
      pasos[i].classList.toggle('actual', i === actual);
      pasos[i].classList.toggle('hecho', i < actual);
      if (i === actual) pasos[i].setAttribute('aria-current', 'step'); else pasos[i].removeAttribute('aria-current');
    }
  }
  function siguiente() {
    var antes = imagenes[actual];
    actual = (actual + 1) % imagenes.length;
    var ahora = imagenes[actual];
    for (var i = 0; i < imagenes.length; i++) imagenes[i].classList.remove('saliendo');
    antes.classList.remove('activa'); antes.classList.add('saliendo');
    ahora.classList.add('activa');
    // reinicia el llenado del paso aunque sea el mismo nodo
    var barra = pasos[actual] && pasos[actual].querySelector('.carrusel-paso__barra span');
    if (barra) { barra.style.animation = 'none'; void barra.offsetWidth; barra.style.animation = ''; }
    marcarPasos();
  }
  function arrancar() {
    carrusel.classList.add('carrusel--activo');
    heroe.classList.add('carrusel-visible');
    control.hidden = false;
    marcarPasos();
    heroe.addEventListener('animationend', function (e) {
      if (e.animationName === 'llenar') siguiente();
    });
    document.addEventListener('visibilitychange', function () { oculta = document.hidden; aplicarPausa(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entradas) { fuera = !entradas[0].isIntersecting; aplicarPausa(); }).observe(heroe);
    }
    aplicarPausa();
  }
  function iniciar() {
    Promise.all(Array.prototype.slice.call(imagenes, 1).map(cargar)).then(arrancar);
  }
  if (document.readyState === 'complete') iniciar();
  else window.addEventListener('load', iniciar);
})();

/* ============================= COMPARADOR ANTES / DESPUÉS =============================
   El control es un <input type="range"> (ratón, dedo y teclado). Al verse por primera vez,
   la línea se mueve sola una vez para mostrar que se puede arrastrar. */
(function () {
  document.querySelectorAll('[data-comparador]').forEach(function (caja) {
    var control = caja.querySelector('.comparador__control');
    var tocado = false;
    function poner(v) { caja.style.setProperty('--pos', v + '%'); }
    control.addEventListener('input', function () { tocado = true; poner(control.value); });
    control.addEventListener('pointerdown', function () { tocado = true; });
    if (SIN_MOVIMIENTO || !('IntersectionObserver' in window)) return;
    var obs = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      obs.disconnect();
      var inicio = null;
      function cuadro(t) {
        if (tocado) return;
        if (inicio === null) inicio = t;
        var p = Math.min((t - inicio) / 3200, 1);
        var v = 50 + Math.sin(p * Math.PI * 2) * 34 * (1 - p * 0.25);
        control.value = v; poner(v);
        if (p < 1) requestAnimationFrame(cuadro); else { control.value = 50; poner(50); }
      }
      requestAnimationFrame(cuadro);
    }, { threshold: 0.5 });
    obs.observe(caja);
  });
})();

/* ============================= RECORRIDO DE 5 ETAPAS =============================
   En computador se abre un panel a la vez: al pasar el mouse o al llegar con el teclado.
   Mientras nadie lo toque y esté en pantalla, avanza solo cada 3 segundos. */
(function () {
  document.querySelectorAll('[data-recorrido]').forEach(function (lista) {
    var etapas = Array.prototype.slice.call(lista.children);
    var actual = 0, reloj = null, tocado = false;
    var ancho = window.matchMedia('(min-width: 900px)');
    function abrir(i) {
      actual = i;
      lista.classList.add('listo'); // las transiciones empiezan con el primer cambio, no durante la carga
      etapas.forEach(function (e, j) { e.classList.toggle('activa', j === i); });
    }
    function parar() { clearInterval(reloj); reloj = null; }
    function andar() {
      if (reloj || tocado || SIN_MOVIMIENTO || !ancho.matches) return;
      reloj = setInterval(function () { abrir((actual + 1) % etapas.length); }, 3000);
    }
    etapas.forEach(function (e, i) {
      e.addEventListener('mouseenter', function () { tocado = true; parar(); abrir(i); });
      e.addEventListener('focusin', function () { tocado = true; parar(); abrir(i); });
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (x) { if (x[0].isIntersecting) andar(); else parar(); }, { threshold: 0.35 }).observe(lista);
    }
  });
})();

/* ============================= LISTA DE CANALES =============================
   La foto cambia al pasar por cada canal (o al llegar con el teclado). Toda la fila lleva al canal. */
(function () {
  document.querySelectorAll('[data-canales]').forEach(function (lista) {
    var filas = Array.prototype.slice.call(lista.children);
    filas.forEach(function (fila) {
      function activar() { filas.forEach(function (f) { f.classList.toggle('activo', f === fila); }); }
      fila.addEventListener('mouseenter', activar);
      fila.addEventListener('focusin', activar);
      fila.addEventListener('click', function (e) {
        if (!e.target.closest('a')) fila.querySelector('a').click();
      });
      fila.style.cursor = 'pointer';
    });
  });
})();
