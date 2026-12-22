import { B, HOY, ID, entidad, faqLd, faqHtml, ofertasLd, OG_MARCA, ctaFinal, seccionMarcas, franjaCredenciales, firmaDirector, trabajosHtml, etapasHtml, comparador, paquetesHtml, icono, iconoVivo, resaltado, foto, precargaFoto, pesos, desde } from '../comun.mjs';

const RUTA = '/';
const TITULO = 'CRM y Marketing para Emprendedores y Pymes | Kairos';
const DESC = 'Conectamos el marketing, las ventas y los números de tu negocio: implementación de CRM, RevOps y marketing digital para emprendedores y pymes en Bogotá.';
const TEXTO_WA = 'Hola Kairos, quiero organizar el marketing y las ventas de mi negocio.';

const FAQ = [
  ['¿Qué es Kairos?', 'Kairos es una agencia de Bogotá que conecta el marketing, las ventas y los números de emprendedores y pymes. Implementamos tu CRM, atraemos clientes con redes, páginas web, SEO y AEO, y medimos cada mes qué funciona. La dirige Marlon Herrera.'],
  ['¿Cuánto cuesta trabajar con Kairos?', `Los canales tienen precios publicados: una pieza publicitaria desde ${pesos(desde('diseno'))}, redes desde ${pesos(desde('redes'))} al mes y una página web desde ${pesos(desde('web'))}. La implementación del CRM se cotiza después del diagnóstico gratis. Todo está en <a href="/precios">precios</a>.`],
  ['¿Cómo empiezo a trabajar con Kairos?', 'Pide el <a href="/asesoria-gratuita">diagnóstico gratis</a> o escríbenos por WhatsApp. Si aún no sabes qué necesitas, responde el <a href="/precios#diagnostico">diagnóstico de 3 preguntas</a>. Te respondemos con una recomendación y un precio cerrado antes de empezar.'],
];

export const meta = {
  ruta: RUTA, titulo: TITULO, descripcion: DESC, ...OG_MARCA,
  ogTitulo: 'Kairos — Tu marketing, ventas y números en un solo sistema',
  ogDescripcion: 'CRM, RevOps y marketing digital para emprendedores y pymes, alrededor de tu cliente.',
  textoWa: TEXTO_WA,
  preload: precargaFoto('kairos-hero-estrategia', '100vw', true, true),
  graph: [
    ...entidad(),
    { '@type': 'WebPage', '@id': `${B}/#webpage`, url: `${B}/`, name: TITULO, description: DESC, isPartOf: { '@id': ID.web }, about: { '@id': ID.org }, primaryImageOfPage: `${B}/assets/images/kairos-og.jpg`, author: { '@id': ID.org }, datePublished: '2026-07-16', dateModified: HOY, inLanguage: 'es-CO' },
    { '@type': 'OfferCatalog', '@id': `${B}/#catalogo`, name: 'Servicios de Kairos con precio publicado', itemListElement: ['diseno', 'redes', 'web', 'seo', 'combo'].flatMap((c) => ofertasLd(c)) },
    faqLd('/', FAQ),
  ],
};

// Héroe: 3 imágenes que cuentan el sistema (estrategia → sistema → relación). La 1 es la imagen
// principal (LCP); la 2 y la 3 se descargan después del evento load (main.js). PIXEL: imagen vacía
// válida mientras tanto. [id del archivo kairos-hero-<id>-<ancho>.webp, alt, nombre del paso]
const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const CARRUSEL = [
  ['estrategia', 'Equipo de trabajo dibujando un embudo de ventas en una pared de vidrio durante una sesión de estrategia', 'Estrategia'],
  ['sistema', 'Emprendedor organizando sus clientes en un tablero de CRM en una pantalla grande', 'Sistema'],
  ['relacion', 'Emprendedora entregando con una sonrisa una compra a una clienta que vuelve a su tienda', 'Relación'],
];
// Los tres frentes que RevOps conecta: [ícono, nombre, frase, [foto, alt], enlace, texto del enlace]
const PILARES = [
  ['atraer', 'Marketing', 'Redes, página web, Google y la IA traen gente nueva a tu negocio.', ['kairos-marketing', 'Artesano fotografiando un bolso de cuero con su celular para publicarlo'], '/servicios', 'Ver los canales'],
  ['chat', 'Ventas', 'Cada mensaje queda en tu CRM, con su etapa y su próximo paso.', ['kairos-ventas', 'Dueña de una floristería entregando un ramo a un cliente mientras se ríen'], '/implementacion-crm', 'Ver el CRM'],
  ['medir', 'Números', 'Ves qué canal vende, quién vuelve y cuánto te deja cada cliente.', ['kairos-numeros', 'Dos socios de una marca de ropa revisando los números del mes en su taller'], '/revops', 'Ver cómo se mide'],
];
const CAMBIOS = [
  ['usuarios', 'Pedidos en papelitos y chats', 'Cada cliente en tu CRM'],
  ['seguimiento', 'Seguimiento de memoria', 'Recordatorios a tiempo'],
  ['medir', 'Ventas a ojo', 'Ventas y recompra en números claros'],
];
// Canales: [ruta, nombre, frase, precio, foto, alt]
const CANALES = [
  ['/manejo-de-redes-sociales', 'Redes sociales', 'Contenido cada mes, listo y programado', `Desde ${pesos(desde('redes'))} al mes`, 'creacion-de-contenido-redes', 'Creadora grabando contenido para las redes de un negocio'],
  ['/paginas-web-economicas', 'Páginas web', 'Tu página propia, sin mensualidad de hosting', `Desde ${pesos(desde('web'))}`, 'diseno-pagina-web-emprendedor', 'Página web de una tienda abierta en una laptop'],
  ['/diseno-de-piezas-publicitarias', 'Piezas publicitarias', 'Publicaciones, historias, flyers y banners', `Desde ${pesos(desde('diseno'))}`, 'diseno-piezas-publicitarias', 'Diseñador trabajando con muestras de color y tableta gráfica'],
  ['/posicionamiento-seo', 'Google y Google Maps', 'Que te encuentren cuando te buscan', `Desde ${pesos(desde('seo'))}`, 'google-maps-negocio-celular', 'Ficha de un negocio en Google Maps en un celular'],
  ['/aeo-geo', 'Buscadores con IA', 'ChatGPT, Gemini y Perplexity entienden tu negocio', 'Incluido en SEO + IA', 'inteligencia-artificial-marketing', 'Ilustración 3D de una mano humana y una robótica junto a las letras AI'],
];
// Para quién trabajamos: [nombre, frase, foto, alt]
const SECTORES = [
  ['Tiendas y moda', 'Clientes frecuentes y campañas de recompra.', 'sector-tienda-moda', 'Dueña de una tienda de ropa entre percheros y estanterías'],
  ['Belleza y estética', 'Citas, recordatorios y clientas que vuelven.', 'sector-belleza-estetica', 'Estilista secando el cabello de una clienta en un salón de belleza'],
  ['Cafeterías y comida', 'Pedidos por WhatsApp en un solo lugar.', 'emprendedora-negocio-local', 'Dueña de una cafetería con delantal frente a su barra'],
  ['Salud y consultorios', 'Pacientes, citas y controles con recordatorio.', 'sector-salud-consultorio', 'Odontólogo conversando con una paciente en su consultorio'],
  ['Servicios profesionales', 'Cotizaciones con seguimiento hasta cerrar.', 'sector-servicios-profesionales', 'Profesional independiente trabajando en su escritorio'],
  ['Educación y cursos', 'Interesados e inscripciones sin perder a nadie.', 'sector-educacion-cursos', 'Profesor preparando un curso en su laptop'],
];

export const cuerpo = `
  <!-- ============================= HERO: foto real a todo el ancho ============================= -->
  <section class="hero-foto" id="inicio" aria-labelledby="titulo-principal">
    <div class="carrusel" data-carrusel>
      ${CARRUSEL.map(([id, alt], i) => {
        const set = [800, 1200, 1600, 1920].map((w) => `/assets/images/fotos/kairos-hero-${id}-${w}.webp ${w}w`).join(', ');
        const src = `/assets/images/fotos/kairos-hero-${id}-1200.webp`;
        return i === 0
          ? `<img class="carrusel__img carrusel__img--${id} activa" src="${src}" srcset="${set}" sizes="100vw" width="1920" height="1080" fetchpriority="high" alt="${alt}">`
          : `<img class="carrusel__img carrusel__img--${id}" src="${PIXEL}" data-src="${src}" data-srcset="${set}" sizes="100vw" width="1920" height="1080" decoding="async" alt="${alt}">`;
      }).join('\n      ')}
    </div>
    <div class="contenedor hero-foto__contenido">
      <p class="etiqueta">RevOps para emprendedores y pymes</p>
      <h1 id="titulo-principal">Tu marketing, ventas y números <em>en ${resaltado('un solo sistema')}</em></h1>
      <p class="entradilla">Implementamos tu CRM y conectamos cada canal para que ningún cliente se pierda.</p>
      <div class="botones">
        <a href="/asesoria-gratuita" class="btn btn--primario">Pedir diagnóstico gratis</a>
      </div>
      <p class="hero-split__enlace"><a class="enlace-discreto" href="/precios#diagnostico">¿No sabes qué necesitas? Haz el diagnóstico de 3 preguntas <span aria-hidden="true">→</span></a></p>
      <ul class="hero-foto__senales">
        <li>${icono('escudo')}Certificados en HubSpot y Google</li>
        <li>${icono('reloj')}Diagnóstico gratis en menos de 24 h hábiles</li>
        <li>${icono('ubicacion')}Atención directa desde Bogotá</li>
      </ul>
    </div>
    <div class="carrusel-control contenedor" hidden>
      <ol class="carrusel-pasos" aria-label="El sistema Kairos en tres pasos">
        ${CARRUSEL.map(([, , nombre], i) => `<li class="carrusel-paso"><span class="carrusel-paso__barra"><span></span></span><span class="carrusel-paso__nombre"><b>0${i + 1}</b> ${nombre}</span></li>`).join('')}
      </ol>
    </div>
    <a class="hero-foto__bajar" href="#vitrina" aria-label="Bajar a la siguiente sección"><span aria-hidden="true"></span></a>
  </section>

  <!-- ============================= QUÉ HACEMOS: marketing + ventas + números ============================= -->
  <section class="seccion pilares" id="vitrina" aria-labelledby="titulo-vitrina">
    <div class="contenedor">
      <div class="encabezado-seccion encabezado-seccion--fila revelar">
        <div>
          <p class="etiqueta">Qué hacemos</p>
          <h2 class="titulo-l" id="titulo-vitrina">Unimos lo que en tu negocio <em>anda por separado</em></h2>
        </div>
        <p class="entradilla">Eso es RevOps: que tu marketing, tus ventas y tus números trabajen para el mismo cliente.</p>
      </div>
      <ol class="pilares__grid">
        ${PILARES.map(([ic, nombre, frase, img, ruta, texto], i) => `<li class="pilar revelar" data-retraso="${i}">
          <div class="pilar__foto">${foto(img[0], img[1], { sizes: '(min-width: 900px) 400px, calc(100vw - 32px)' })}</div>
          <div class="pilar__cuerpo">
            ${iconoVivo(ic)}
            <h3><a href="${ruta}">${nombre}</a></h3>
            <p>${frase}</p>
            <span class="pilar__mas" aria-hidden="true">${texto}</span>
          </div>
        </li>`).join('\n        ')}
      </ol>
    </div>
  </section>

  <!-- ============================= TRABAJOS: lo primero que muestra una agencia ============================= -->
  <section class="seccion seccion--oscura" id="trabajos" aria-labelledby="titulo-trabajos">
    <div class="contenedor">
      <div class="encabezado-seccion encabezado-seccion--fila revelar">
        <div>
          <p class="etiqueta">Trabajos</p>
          <h2 class="titulo-l" id="titulo-trabajos">Hecho para negocios <em>como el tuyo</em></h2>
        </div>
        <p class="entradilla">Páginas web que llevan a una sola acción: que el cliente te escriba.</p>
      </div>
      ${trabajosHtml()}
      <div class="enlaces-seccion"><a class="enlace-flecha" href="/trabajos">Ver los trabajos por dentro</a></div>
    </div>
  </section>
${seccionMarcas()}
  <!-- ============================= CÓMO FUNCIONA (respuesta corta + recorrido de 5 etapas) ============================= -->
  <section class="seccion" id="como-funciona" aria-labelledby="titulo-como">
    <div class="contenedor">
      <div class="dos-columnas dos-columnas--cabecera revelar">
        <div>
          <p class="etiqueta">Cómo funciona</p>
          <h2 class="titulo-l" id="titulo-como">¿Qué es Kairos <em>y cómo funciona?</em></h2>
        </div>
        <div class="respuesta">
          <p class="respuesta__titulo">Respuesta corta</p>
          <p><strong>Kairos es una agencia de Bogotá que conecta el marketing, las ventas y los números de emprendedores y pymes.</strong> Implementamos tu CRM y atraemos clientes con marketing digital, con precios publicados. La dirige <a href="/nosotros">Marlon Herrera</a>.</p>
        </div>
      </div>
      ${etapasHtml()}
    </div>
  </section>
  <!-- ============================= ANTES / DESPUÉS: la misma panadería con y sin sistema ============================= -->
  <section class="seccion seccion--oscura cambio" id="lo-que-cambia" aria-labelledby="titulo-cambia">
    <div class="contenedor cambio__grid">
      <div class="revelar">
        ${comparador(
          ['kairos-sin-sistema', 'Dueña de una panadería agobiada entre un cuaderno de pedidos, recibos y una llamada', 'Sin sistema'],
          ['kairos-con-sistema', 'La misma dueña, tranquila, con el mostrador despejado y sus clientes organizados en la laptop', 'Con sistema'])}
      </div>
      <div class="cambio__texto">
        <p class="etiqueta">Lo que cambia</p>
        <h2 class="titulo-l" id="titulo-cambia">El mismo negocio, <em>con todo en su lugar</em></h2>
        <ul class="cambio__lista">
          ${CAMBIOS.map(([ic, antes, despues], i) => `<li class="revelar" data-retraso="${i}">${iconoVivo(ic, 'anillo--chico')}<span><s>${antes}</s><strong>${despues}</strong></span></li>`).join('\n          ')}
        </ul>
        <a class="enlace-flecha" href="/implementacion-crm">Cómo lo implementamos</a>
      </div>
    </div>
  </section>

  <!-- ============================= CANALES ============================= -->
  <section class="seccion seccion--gris" id="canales" aria-labelledby="titulo-canales">
    <div class="contenedor">
      <div class="encabezado-seccion encabezado-seccion--fila revelar">
        <div>
          <p class="etiqueta">Canales</p>
          <h2 class="titulo-l" id="titulo-canales">Por dónde <em>llegan tus clientes</em></h2>
        </div>
        <p class="entradilla">Elige uno o combina varios. Todos terminan en el mismo CRM y tienen precio publicado.</p>
      </div>
      <ul class="canales" data-canales>
        ${CANALES.map(([ruta, nombre, frase, precio, img, alt], i) => `<li class="canal${i === 0 ? ' activo' : ''}">
          <div class="canal__foto">${foto(img, alt, { sizes: '(min-width: 1024px) 520px, 120px' })}</div>
          <div class="canal__texto">
            <h3><a href="${ruta}">${nombre}</a></h3>
            <p>${frase}</p>
            <span class="canal__precio">${precio}</span>
          </div>
          <span class="canal__flecha" aria-hidden="true">→</span>
        </li>`).join('\n        ')}
      </ul>
    </div>
  </section>

  <!-- ============================= PARA QUIÉN TRABAJAMOS ============================= -->
  <section class="sectores" id="para-quien" aria-labelledby="titulo-para-quien">
    <div class="contenedor encabezado-seccion encabezado-seccion--fila revelar">
      <div>
        <p class="etiqueta">Para quién trabajamos</p>
        <h2 class="titulo-l" id="titulo-para-quien">Negocios que viven <em>de sus clientes</em></h2>
      </div>
      <p class="entradilla">Si vendes por WhatsApp y quieres que tus clientes vuelvan, el sistema es para ti.</p>
    </div>
    <ul class="sectores__grid">
      ${SECTORES.map(([nombre, linea, img, alt]) => `<li class="sector">
        ${foto(img, alt, { sizes: '(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw' })}
        <h3 class="sector__nombre">${nombre}</h3>
        <p>${linea}</p>
      </li>`).join('\n      ')}
    </ul>
  </section>

  <!-- ============================= PAQUETES ============================= -->
  <section class="seccion seccion--gris" id="paquetes" aria-labelledby="titulo-paquetes">
    <div class="contenedor">
      <div class="encabezado-seccion encabezado-seccion--fila revelar">
        <div>
          <p class="etiqueta">Paquetes de CRM</p>
          <h2 class="titulo-l" id="titulo-paquetes">Empieza por <em>donde lo necesitas</em></h2>
        </div>
        <p class="entradilla">Tres paquetes para ordenar, conectar y hacer crecer tus ventas.</p>
      </div>
      ${paquetesHtml({ compacto: true })}
      <div class="enlaces-seccion">
        <a class="enlace-flecha" href="/precios">Ver todos los precios</a>
        <a class="enlace-flecha" href="/implementacion-crm">Implementación de CRM</a>
      </div>
    </div>
  </section>

  <!-- ============================= QUIÉN ESTÁ DETRÁS ============================= -->
  <section class="seccion seccion--oscura detras" id="quien" aria-labelledby="titulo-quien">
    <div class="contenedor detras__grid">
      <div class="detras__foto revelar">${foto('estrategia-marketing-reunion', 'Reunión de trabajo para planear la estrategia de un negocio', { sizes: '(min-width: 900px) 500px, calc(100vw - 32px)' })}</div>
      <div class="revelar">
        <p class="etiqueta">Quién está detrás</p>
        <h2 class="titulo-l" id="titulo-quien">Trato directo <em>con quien hace el trabajo</em></h2>
        <p class="entradilla">Marlon Herrera dirige Kairos y trabaja contigo en tu CRM y tus canales.</p>
        <p class="entradilla">Sin intermediarios: hablas con quien configura, diseña y mide.</p>
        ${firmaDirector()}
        <p class="credenciales-titulo">Formación certificada</p>
        ${franjaCredenciales()}
      </div>
    </div>
  </section>

  <!-- ============================= PREGUNTAS ============================= -->
  <section class="seccion" id="preguntas" aria-labelledby="titulo-preguntas">
    <div class="contenedor dos-columnas dos-columnas--fija">
      <div>
        <p class="etiqueta">Preguntas frecuentes</p>
        <h2 class="titulo-l" id="titulo-preguntas">Lo que preguntan <em>antes de escribirnos</em></h2>
        <p class="entradilla mt-s">¿Tu pregunta no está aquí? Escríbenos y te respondemos directamente.</p>
        <div class="enlaces-seccion">
          <a class="enlace-flecha" href="/nosotros">Conocer a Kairos</a>
          <a class="enlace-flecha" href="/precios">Ver precios</a>
        </div>
      </div>
      <div class="faq">
${faqHtml('faq-inicio', FAQ)}
      </div>
    </div>
  </section>
${ctaFinal({ etiqueta: 'Hablemos de tu negocio', titulo: '¿Conectamos <em>tu negocio</em>?', texto: 'Cuéntanos qué vendes y cómo atiendes a tus clientes. Te respondemos con una propuesta clara y un precio cerrado.', textoWa: TEXTO_WA })}
`;
