import { palabraFondo, B, HOY, ID, entidad, migas, migasHtml, faqLd, faqHtml, OG_MARCA, ctaFinal, iconoVivo, foto, precargaFoto, etapasHtml, antesDespues } from '../comun.mjs';

const RUTA = '/revops';
const TITULO = 'Qué es RevOps: Sistema Comercial para Pymes | Kairos';
const DESC = 'Qué es RevOps (revenue operations) y cómo conectamos marketing, ventas y métricas de ventas de emprendedores y pymes en un solo sistema, con CRM en Bogotá.';
const TEXTO_WA = 'Hola Kairos, quiero conectar el marketing y las ventas de mi negocio.';
const RESPUESTA = 'RevOps (revenue operations u operaciones de ingresos) es conectar marketing, ventas y servicio al cliente en un solo sistema, con los mismos datos y metas. Para un negocio pequeño significa saber de dónde llegan tus clientes, a quién hacer seguimiento, quién vuelve a comprar y cuánto te deja cada uno.';

const FAQ = [
  ['¿Qué métricas de ventas debe medir un negocio pequeño?', 'Cinco bastan para empezar: ventas del mes, ticket promedio, tasa de recompra, costo de conseguir un cliente y rentabilidad por cliente. Con esos datos se arma una proyección de ingresos sencilla. En Kairos las dejamos en un tablero del CRM y las revisamos contigo cada mes en el paquete Escala.'],
  ['¿RevOps sirve para un emprendimiento o solo para empresas grandes?', 'Sirve desde que tienes clientes. Las empresas grandes lo hacen con equipos enteros; un emprendimiento lo hace con un CRM gratis, un embudo de ventas sencillo y cinco métricas. Lo importante es que marketing y ventas trabajen con la misma información.'],
  ['¿En qué se diferencia RevOps del marketing digital?', 'El marketing digital atrae clientes. RevOps conecta ese marketing con lo que pasa después: la conversación, el seguimiento, la venta, la recompra y los números. En Kairos el marketing digital es la etapa "atraer" del sistema.'],
  ['¿Kairos lleva la contabilidad de mi negocio?', 'Nos enfocamos en los números comerciales: ventas, clientes, recompra y rentabilidad por cliente. La contabilidad, los impuestos y las decisiones de inversión siguen con tu contador o asesor financiero, y nuestros reportes le sirven como insumo.'],
  ['¿Por dónde empiezo?', 'Por el <a href="/asesoria-gratuita">diagnóstico gratis</a> o el diagnóstico de 3 preguntas de la página de <a href="/precios#diagnostico">precios</a>. Ahí vemos qué parte de tu sistema conviene ordenar primero: atraer, hacer seguimiento, fidelizar o medir.'],
];

const METRICAS = [
  ['Ventas del mes', 'Cuánto vendiste y por cuál canal.', 'medir'],
  ['Ticket promedio', 'Cuánto gasta cada cliente por compra.', 'chat'],
  ['Tasa de recompra', 'Qué parte de tus clientes vuelve a comprar.', 'fidelizar'],
  ['Costo de conseguir un cliente', 'Lo que inviertes en marketing por cada cliente nuevo.', 'atraer'],
  ['Rentabilidad por cliente', 'Cuánto te deja cada cliente después de costos.', 'usuarios'],
  ['Proyección de ingresos', 'Cuánto puedes esperar vender el próximo mes.', 'calendario'],
];

export const meta = {
  ruta: RUTA, titulo: TITULO, descripcion: DESC, ...OG_MARCA, textoWa: TEXTO_WA,
  ogTitulo: 'RevOps para emprendedores y pymes: un solo sistema comercial',
  preload: precargaFoto('kairos-numeros', '(min-width: 1024px) 52vw, calc(100vw - 32px)'),
  graph: [
    ...entidad(),
    { '@type': 'WebPage', '@id': `${B}${RUTA}#webpage`, url: `${B}${RUTA}`, name: TITULO, description: DESC, isPartOf: { '@id': ID.web }, about: { '@id': `${B}${RUTA}#revops` }, breadcrumb: { '@id': `${B}${RUTA}#migas` }, author: { '@id': ID.persona }, publisher: { '@id': ID.org }, datePublished: '2026-12-17', dateModified: HOY, inLanguage: 'es-CO' },
    { '@type': 'DefinedTerm', '@id': `${B}${RUTA}#revops`, name: 'RevOps', alternateName: ['Revenue Operations', 'Operaciones de ingresos'], description: RESPUESTA, url: `${B}${RUTA}`, inLanguage: 'es-CO' },
    migas(RUTA, [['Inicio', '/'], ['Cómo funciona', RUTA]]),
    faqLd(RUTA, FAQ),
  ],
};

export const cuerpo = `${migasHtml([['Inicio', '/'], ['Cómo funciona', RUTA]])}

  <section class="hero-split hero-oscuro" id="inicio" aria-labelledby="titulo-principal">
    ${palabraFondo('REVOPS')}
    <div class="contenedor hero-split__grid">
      <div>
        <p class="etiqueta">RevOps · Operaciones de ingresos para pymes</p>
        <h1 id="titulo-principal">Qué es RevOps y cómo <em>ordena tus ventas</em></h1>
        <p class="entradilla">Así diseñamos el sistema comercial de tu negocio, con la relación con tu cliente en el centro.</p>
        <div class="botones">
          <a href="/asesoria-gratuita" class="btn btn--primario">Pedir diagnóstico gratis</a>
        </div>
        <p class="hero-split__enlace"><a class="enlace-flecha" href="#metricas">Qué medimos</a></p>
      </div>
      <figure class="hero-split__foto">
        ${foto('kairos-numeros', 'Dos socios de una marca de ropa revisando juntos los números del mes en su taller', { prioridad: true, sizes: '(min-width: 1024px) 52vw, calc(100vw - 32px)' })}
        <figcaption class="hero-split__sello"><strong>Marketing + ventas + números</strong>un solo sistema para tu negocio</figcaption>
      </figure>
    </div>
  </section>

  <section class="seccion seccion--compacta seccion--borde" id="que-es" aria-labelledby="titulo-que-es">
    <div class="contenedor dos-columnas">
      <div class="revelar">
        <p class="etiqueta"><span class="etiqueta__num">01</span> En palabras simples</p>
        <h2 class="titulo-l" id="titulo-que-es">¿Qué es RevOps?</h2>
      </div>
      <div class="respuesta revelar" data-retraso="1">
        <p class="respuesta__titulo">Respuesta corta</p>
        <p>${RESPUESTA.replace(/^(RevOps[^.]*\.)/, '<strong>$1</strong>')}</p>
      </div>
    </div>
  </section>

  <section class="seccion" id="etapas" aria-labelledby="titulo-etapas">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">02</span> El sistema</p>
        <h2 class="titulo-l" id="titulo-etapas">Cinco etapas, <em>un solo cliente</em></h2>
      </div>
      ${etapasHtml()}
    </div>
  </section>

  <section class="seccion seccion--alterna" id="separado" aria-labelledby="titulo-separado">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">03</span> La diferencia</p>
        <h2 class="titulo-l" id="titulo-separado">Piezas sueltas <em>o un sistema</em></h2>
      </div>
      <div class="revelar">
      ${antesDespues([
        ['Las redes traen mensajes que nadie registra', 'Cada mensaje entra al CRM con el canal que lo trajo'],
        ['Ventas no sabe qué promoción vio el cliente', 'Marketing y ventas ven la misma información'],
        ['El cliente compra una vez y se olvida', 'Una campaña de recompra lo invita a volver'],
        ['Los números se calculan a ojo', 'Un tablero muestra ventas, ticket y recompra'],
      ], ['Por separado', 'En un solo sistema'])}
      </div>
    </div>
  </section>

  <section class="seccion" id="metricas" aria-labelledby="titulo-metricas">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">04</span> Números claros</p>
        <h2 class="titulo-l" id="titulo-metricas">Las métricas de ventas que medimos</h2>
      </div>
      <ul class="rejilla rejilla--3">
        ${METRICAS.map(([t, d, ic], i) => `<li class="tarjeta revelar" data-retraso="${i % 3}">${iconoVivo(ic)}<h3 class="titulo-m">${t}</h3><p>${d}</p></li>`).join('\n        ')}
      </ul>
      <p class="aviso mt-l">Son números comerciales para decidir mejor. La contabilidad, los impuestos y las inversiones siguen con tu contador o asesor financiero.</p>
    </div>
  </section>

  <section class="seccion seccion--alterna" id="ia" aria-labelledby="titulo-ia">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">05</span> Personas y tecnología</p>
        <h2 class="titulo-l" id="titulo-ia">La IA automatiza. <em>La relación con tu cliente la diseñamos contigo.</em></h2>
      </div>
      <div class="revelar">
      ${antesDespues([
        ['Registrar cada contacto y su origen', 'Cómo le hablas a tu cliente'],
        ['Recordatorios de seguimiento', 'Qué le ofreces en cada etapa'],
        ['Correos de bienvenida', 'Cuándo conviene una llamada o una visita'],
        ['Reportes de ventas', 'Qué hacer con los números cada mes'],
      ], ['Lo que automatizamos', 'Lo que diseñamos contigo'], true)}
      </div>
      <div class="enlaces-seccion">
        <a class="enlace-flecha" href="/implementacion-crm">Implementación de CRM</a>
        <a class="enlace-flecha" href="/servicios">Canales para atraer clientes</a>
        <a class="enlace-flecha" href="/precios#paquetes">Paquetes Ordena, Conecta y Escala</a>
      </div>
    </div>
  </section>

  <section class="seccion seccion--borde" id="preguntas" aria-labelledby="titulo-preguntas">
    <div class="contenedor dos-columnas dos-columnas--fija">
      <div>
        <p class="etiqueta"><span class="etiqueta__num">06</span> Preguntas frecuentes</p>
        <h2 class="titulo-l" id="titulo-preguntas">Preguntas sobre RevOps</h2>
      </div>
      <div class="faq">
${faqHtml('faq-revops', FAQ)}
      </div>
    </div>
  </section>
${ctaFinal({ etiqueta: 'Kairos · Marketing, ventas y números', titulo: '¿Diseñamos <em>tu sistema</em>?', texto: 'Cuéntanos cómo consigues y atiendes clientes hoy. Te decimos qué ordenar primero.', textoWa: TEXTO_WA, segundo: ['/implementacion-crm', 'Ver el servicio de CRM'] })}
`;
