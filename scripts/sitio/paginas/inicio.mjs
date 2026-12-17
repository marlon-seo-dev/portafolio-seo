import { B, HOY, ID, entidad, faqLd, faqHtml, foto, PLANES, pesos, desde, ofertasLd, OG_MARCA, ctaFinal, seccionMarcas, franjaCredenciales, diagramaSistema, etapasHtml, antesDespues, diagnosticoHtml, paquetesHtml } from '../comun.mjs';

const RUTA = '/';
const TITULO = 'CRM y Marketing para Emprendedores y Pymes | Kairos';
const DESC = 'Conectamos el marketing, las ventas y los números de tu negocio: implementación de CRM, RevOps y marketing digital para emprendedores y pymes en Bogotá.';
const TEXTO_WA = 'Hola Kairos, quiero organizar el marketing y las ventas de mi negocio.';

const FAQ = [
  ['¿Qué es Kairos?', 'Kairos es una agencia de Bogotá que conecta el marketing, las ventas y los números de emprendedores y pymes. Implementamos tu CRM, atraemos clientes con redes, páginas web, SEO y AEO, y medimos cada mes qué funciona. La dirige Marlon Herrera.'],
  ['¿Qué es RevOps?', 'RevOps (revenue operations u operaciones de ingresos) es conectar marketing, ventas y servicio al cliente en un solo sistema, con los mismos datos. Para un negocio pequeño significa saber de dónde llegan tus clientes y a quién hacer seguimiento. Lo explicamos en <a href="/revops">cómo funciona</a>.'],
  ['¿Cuánto cuesta trabajar con Kairos?', `Los canales tienen precios publicados: una pieza publicitaria desde ${pesos(desde('diseno'))}, redes desde ${pesos(desde('redes'))} al mes y una página web desde ${pesos(desde('web'))}. La implementación del CRM se cotiza después del diagnóstico gratis. Todo está en <a href="/precios">precios</a>.`],
  ['¿Trabajan con negocios fuera de Bogotá?', 'Sí. Estamos en Bogotá, pero atendemos emprendedores y pymes de toda Colombia de forma remota, por WhatsApp, correo y videollamada.'],
  ['¿Cómo empiezo a trabajar con Kairos?', 'Haz el diagnóstico de 3 preguntas de esta página, escríbenos por WhatsApp o pide el <a href="/asesoria-gratuita">diagnóstico gratuito</a>. Te respondemos con una recomendación y un precio cerrado antes de empezar.'],
];

export const meta = {
  ruta: RUTA, titulo: TITULO, descripcion: DESC, ...OG_MARCA,
  ogTitulo: 'Kairos — Conectamos tu marketing, tus ventas y tus números',
  ogDescripcion: 'CRM, RevOps y marketing digital para emprendedores y pymes, alrededor de tu cliente.',
  textoWa: TEXTO_WA,
  graph: [
    ...entidad(),
    { '@type': 'WebPage', '@id': `${B}/#webpage`, url: `${B}/`, name: TITULO, description: DESC, isPartOf: { '@id': ID.web }, about: { '@id': ID.org }, primaryImageOfPage: `${B}/assets/images/marlon-herrera-crecimiento-digital-1600.webp`, author: { '@id': ID.org }, datePublished: '2026-07-16', dateModified: HOY, inLanguage: 'es-CO' },
    { '@type': 'OfferCatalog', '@id': `${B}/#catalogo`, name: 'Servicios de Kairos con precio publicado', itemListElement: ['diseno', 'redes', 'web', 'seo', 'combo'].flatMap((c) => ofertasLd(c)) },
    faqLd('/', FAQ),
  ],
};

const CANALES = [
  ['diseno-piezas-publicitarias', 'Diseño de piezas publicitarias', 'Posts, historias y flyers que invitan a escribirte.', '/diseno-de-piezas-publicitarias', `Desde ${pesos(desde('diseno'))}`],
  ['manejo-redes-sociales-celular', 'Manejo de redes sociales', 'Instagram y Facebook activos todo el mes.', '/manejo-de-redes-sociales', `Desde ${pesos(desde('redes'))} / mes`],
  ['pagina-web-economica-laptop', 'Páginas web económicas', 'Tu página propia, conectada a WhatsApp y al CRM.', '/paginas-web-economicas', `Desde ${pesos(desde('web'))}`],
  ['analitica-seo-posicionamiento', 'Posicionamiento SEO', 'Que te encuentren en Google y Google Maps.', '/posicionamiento-seo', `Desde ${pesos(desde('seo'))}`],
  ['aeo-geo-chat-inteligencia-artificial', 'AEO y GEO', 'Tu marca lista para ChatGPT, Gemini y Google.', '/aeo-geo', 'Incluido en SEO + IA'],
  ['emprendedor-trabajando-laptop', 'Kit Emprendedor Digital', 'Página, 4 piezas y Google Maps para negocios nuevos.', '/precios#combo', pesos(PLANES.combo.planes[0].precio)],
];

const GUIAS = [
  ['precios-marketing-digital-presupuesto', 'Precios 2026', '¿Cuánto cobra una agencia de marketing digital en Colombia?', '/guias/cuanto-cobra-una-agencia-de-marketing-digital'],
  ['estrategia-marketing-reunion', 'Plan paso a paso', 'Plan de marketing digital para emprendedores (con ejemplo)', '/guias/plan-de-marketing-digital-para-emprendedores'],
  ['google-maps-negocio-celular', 'Google Maps', 'Cómo aparecer en Google Maps con tu negocio, gratis', '/guias/como-aparecer-en-google-maps'],
  ['inteligencia-artificial-marketing', 'ChatGPT e IA', 'Cómo aparecer en ChatGPT y que la IA recomiende tu negocio', '/guias/como-aparecer-en-chatgpt'],
];

export const cuerpo = `
  <!-- ============================= HERO ============================= -->
  <section class="hero-split hero-split--inicio" id="inicio" aria-labelledby="titulo-principal">
    <div class="contenedor hero-split__grid">
      <div>
        <p class="etiqueta">Kairos · CRM y RevOps para emprendedores y pymes</p>
        <h1 id="titulo-principal">Conectamos tu marketing, tus ventas <em>y tus números</em></h1>
        <p class="entradilla">Un solo sistema alrededor de tu cliente: marketing que atrae, ventas con seguimiento, clientes que vuelven y números claros.</p>
        <div class="botones">
          <a href="#diagnostico" class="btn btn--primario">Haz el diagnóstico (1 minuto)</a>
        </div>
        <ul class="insignias"><li class="insignia">HubSpot CRM gratis</li><li class="insignia">Precios publicados</li><li class="insignia">Trato directo</li></ul>
      </div>
      <figure class="hero-split__foto hero-split__foto--visual">
        ${diagramaSistema()}
      </figure>
    </div>
  </section>

  <!-- ============================= QUÉ ES KAIROS (respuesta corta) ============================= -->
  <section class="seccion seccion--compacta seccion--borde" id="que-es-kairos" aria-labelledby="titulo-que-es">
    <div class="contenedor dos-columnas">
      <div class="revelar">
        <p class="etiqueta"><span class="etiqueta__num">01</span> En pocas palabras</p>
        <h2 class="titulo-l" id="titulo-que-es">¿Qué es Kairos?</h2>
      </div>
      <div class="respuesta revelar" data-retraso="1">
        <p class="respuesta__titulo">Respuesta corta</p>
        <p><strong>Kairos es una agencia de Bogotá que conecta el marketing, las ventas y los números de emprendedores y pymes alrededor de su cliente.</strong> Implementamos tu CRM y atraemos clientes con marketing digital, con precios publicados. La dirige <a href="/nosotros">Marlon Herrera</a>.</p>
      </div>
    </div>
  </section>
${seccionMarcas()}
  <!-- ============================= ANTES / DESPUÉS ============================= -->
  <section class="seccion" id="lo-que-cambia" aria-labelledby="titulo-cambia">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">02</span> Lo que cambia</p>
        <h2 class="titulo-l" id="titulo-cambia">De piezas sueltas <em>a un solo sistema</em></h2>
      </div>
      <div class="revelar">
      ${antesDespues([
        ['Publicas, pero no sabes qué trae clientes', 'Cada cliente llega con el canal que lo trajo'],
        ['Los mensajes se pierden entre chats', 'Cada contacto queda en tu CRM'],
        ['El seguimiento depende de tu memoria', 'El CRM te recuerda a quién escribir'],
        ['Los números se calculan a ojo', 'Ves ventas, ticket promedio y recompra'],
      ])}
      </div>
    </div>
  </section>

  <!-- ============================= EL SISTEMA ============================= -->
  <section class="seccion seccion--oscura" id="sistema" aria-labelledby="titulo-sistema">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">03</span> Cómo trabajamos</p>
        <h2 class="titulo-l" id="titulo-sistema">La IA automatiza. <em>La relación con tu cliente la diseñamos contigo.</em></h2>
      </div>
      ${etapasHtml()}
      <div class="enlaces-seccion">
        <a class="enlace-flecha" href="/revops">Cómo funciona el sistema</a>
        <a class="enlace-flecha" href="/implementacion-crm">Implementación de CRM</a>
      </div>
    </div>
  </section>

  <!-- ============================= DIAGNÓSTICO Y PAQUETES ============================= -->
  <section class="seccion seccion--alterna" id="por-donde-empezar" aria-labelledby="titulo-empezar">
    <div class="contenedor">
      <div class="encabezado-seccion encabezado-seccion--fila revelar">
        <div>
          <p class="etiqueta"><span class="etiqueta__num">04</span> Por dónde empezar</p>
          <h2 class="titulo-l" id="titulo-empezar">Tres preguntas, <em>una ruta clara</em></h2>
        </div>
        <p class="entradilla">Responde y te decimos qué paquete o canal te conviene primero.</p>
      </div>
      ${diagnosticoHtml()}
      <div id="paquetes" class="mt-l">
      ${paquetesHtml()}
      </div>
    </div>
  </section>

  <!-- ============================= CANALES ============================= -->
  <section class="seccion" id="canales" aria-labelledby="titulo-canales">
    <div class="contenedor">
      <div class="encabezado-seccion encabezado-seccion--fila revelar">
        <div>
          <p class="etiqueta"><span class="etiqueta__num">05</span> Canales</p>
          <h2 class="titulo-l" id="titulo-canales">Cómo atraemos <em>clientes a tu sistema</em></h2>
        </div>
        <p class="entradilla">Cada canal tiene precio publicado y termina en tu WhatsApp y tu CRM.</p>
      </div>
      <ul class="servicios-grid">
        ${CANALES.map(([img, t, d, r, p], i) => `<li class="tarjeta-servicio revelar" data-retraso="${i % 3}">
          <div class="tarjeta-servicio__imagen">${foto(img, t, { sizes: '(min-width: 1024px) 400px, (min-width: 640px) 50vw, calc(100vw - 32px)' })}</div>
          <div class="tarjeta-servicio__cuerpo">
            <span class="tarjeta-servicio__precio">${p}</span>
            <h3><a href="${r}">${t}</a></h3>
            <p>${d}</p>
            <span class="tarjeta-servicio__mas" aria-hidden="true">Ver canal</span>
          </div>
        </li>`).join('\n        ')}
      </ul>
    </div>
  </section>

  <!-- ============================= DIRECTOR (E-E-A-T) ============================= -->
  <section class="seccion seccion--alterna" id="director" aria-labelledby="titulo-director">
    <div class="contenedor director">
      <figure class="director__foto revelar">
        <picture>
          <source type="image/avif" srcset="/assets/images/marlon-herrera-crecimiento-digital-800.avif 800w, /assets/images/marlon-herrera-crecimiento-digital-1200.avif 1200w" sizes="(min-width: 900px) 520px, calc(100vw - 32px)">
          <img src="/assets/images/marlon-herrera-crecimiento-digital-800.webp" srcset="/assets/images/marlon-herrera-crecimiento-digital-800.webp 800w, /assets/images/marlon-herrera-crecimiento-digital-1200.webp 1200w" sizes="(min-width: 900px) 520px, calc(100vw - 32px)" width="1600" height="893" loading="lazy" decoding="async" alt="Marlon Herrera, director de Kairos, junto al mensaje: Somos tu agencia de crecimiento digital">
        </picture>
      </figure>
      <div class="director__texto revelar" data-retraso="1">
        <p class="etiqueta"><span class="etiqueta__num">06</span> Quién lo hace</p>
        <h2 class="titulo-l" id="titulo-director">Marlon Herrera, <em>director</em></h2>
        <p class="entradilla">Implementa tu CRM, diseña tus piezas, programa tu página y hace tu SEO. Hablas directo con quien hace el trabajo.</p>
        <p class="credenciales-titulo">Formación certificada</p>
        ${franjaCredenciales()}
        <div class="botones"><a href="/nosotros" class="btn btn--contorno">Conocer a Kairos</a></div>
      </div>
    </div>
  </section>

  <!-- ============================= GUÍAS ============================= -->
  <section class="seccion" id="guias" aria-labelledby="titulo-guias">
    <div class="contenedor">
      <div class="encabezado-seccion encabezado-seccion--fila revelar">
        <div>
          <p class="etiqueta"><span class="etiqueta__num">07</span> Guías gratuitas</p>
          <h2 class="titulo-l" id="titulo-guias">Aprende a hacer crecer tu negocio</h2>
        </div>
        <p class="entradilla">Precios reales, pasos concretos y cero tecnicismos.</p>
      </div>
      <ul class="guias-grid">
        ${GUIAS.map(([img, tipo, t, r], i) => `<li class="guia-tarjeta revelar" data-retraso="${i}">
          <div class="guia-tarjeta__imagen">${foto(img, t, { sizes: '(min-width: 1100px) 290px, (min-width: 640px) 50vw, calc(100vw - 32px)' })}</div>
          <span class="guia-tarjeta__tipo">${tipo}</span>
          <h3><a href="${r}">${t}</a></h3>
        </li>`).join('\n        ')}
      </ul>
    </div>
  </section>

  <!-- ============================= FAQ ============================= -->
  <section class="seccion seccion--borde" id="preguntas" aria-labelledby="titulo-preguntas">
    <div class="contenedor dos-columnas dos-columnas--fija">
      <div>
        <p class="etiqueta"><span class="etiqueta__num">08</span> Preguntas frecuentes</p>
        <h2 class="titulo-l" id="titulo-preguntas">Lo que preguntan antes de escribirnos</h2>
        <div class="enlaces-seccion enlaces-seccion--columna">
          <a class="enlace-flecha" href="/precios">Ver precios</a>
          <a class="enlace-flecha" href="/asesoria-gratuita">Pedir diagnóstico gratis</a>
        </div>
      </div>
      <div class="faq">
${faqHtml('faq-inicio', FAQ)}
      </div>
    </div>
  </section>
${ctaFinal({ etiqueta: 'Hablemos de tu negocio', titulo: '¿Conectamos <em>tu negocio</em>?', texto: 'Cuéntanos qué vendes y cómo atiendes a tus clientes. Te respondemos con una propuesta clara y un precio cerrado.', textoWa: TEXTO_WA })}
`;
