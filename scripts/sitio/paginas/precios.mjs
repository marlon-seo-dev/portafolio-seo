import { B, HOY, ID, entidad, migas, migasHtml, faqLd, faqHtml, pesos, PLANES, planesHtml, ofertasLd, NOTA_PRECIOS, OG_MARCA, ctaFinal, diagnosticoHtml, paquetesHtml } from '../comun.mjs';

const RUTA = '/precios';
const TITULO = 'Precios de CRM y Marketing Digital en Colombia | Kairos';
const DESC = 'Precios en pesos para emprendedores y pymes: implementación de CRM a cotizar, piezas desde $35.000, redes desde $249.000 al mes y páginas web desde $200.000.';
const TEXTO_WA = 'Hola Kairos, vi sus precios y quiero cotizar para mi negocio.';

const CATS = [['diseno', 'Diseño'], ['redes', 'Redes sociales'], ['web', 'Páginas web'], ['seo', 'SEO + IA'], ['combo', 'Combo']];

const FAQ = [
  ['¿Cuánto cuesta implementar un CRM en Colombia?', 'Depende de cuántos contactos, canales y seguimientos tengas. En Kairos implementamos HubSpot CRM gratis, así que no pagas licencia, y la implementación se cotiza después del diagnóstico gratuito, con precio cerrado antes de empezar.'],
  ['¿Cuánto cobra una agencia de marketing digital en Colombia?', 'Hay agencias que publican planes desde $800.000 al mes y planes de SEO desde $700.000 al mes. En Kairos una pieza cuesta desde $35.000 y el manejo de redes desde $249.000 al mes. Lo explicamos en la <a href="/guias/cuanto-cobra-una-agencia-de-marketing-digital">guía de precios</a>.'],
  ['¿Los precios incluyen la pauta o licencias de software?', 'La pauta es el dinero que se le paga a Meta o a Google por tus anuncios, y la decides tú. HubSpot CRM gratis no tiene licencia; si más adelante quieres funciones de pago, se pagan directamente a HubSpot.'],
  ['¿Hay permanencia en los planes mensuales?', 'No. Los planes mensuales se renuevan mes a mes y puedes pausarlos avisando antes del siguiente ciclo.'],
  ['¿Cómo se paga?', 'Cuando confirmas el plan por WhatsApp te enviamos los medios de pago disponibles y la fecha de entrega.'],
];

export const meta = {
  ruta: RUTA, titulo: TITULO, descripcion: DESC, ...OG_MARCA, textoWa: TEXTO_WA,
  graph: [
    ...entidad(),
    { '@type': 'WebPage', '@id': `${B}${RUTA}#webpage`, url: `${B}${RUTA}`, name: TITULO, description: DESC, isPartOf: { '@id': ID.web }, about: { '@id': `${B}${RUTA}#catalogo` }, breadcrumb: { '@id': `${B}${RUTA}#migas` }, dateModified: HOY, inLanguage: 'es-CO' },
    migas(RUTA, [['Inicio', '/'], ['Precios', RUTA]]),
    { '@type': 'OfferCatalog', '@id': `${B}${RUTA}#catalogo`, name: 'Planes y precios de Kairos', itemListElement: CATS.map(([c]) => ({ '@type': 'OfferCatalog', name: PLANES[c].nombre, itemListElement: ofertasLd(c) })) },
    faqLd(RUTA, FAQ),
  ],
};

export const cuerpo = `${migasHtml([['Inicio', '/'], ['Precios', RUTA]])}

  <section class="hero-interno" id="inicio" aria-labelledby="titulo-principal">
    <div class="contenedor">
      <p class="etiqueta">Precios 2026 · Pesos colombianos</p>
      <h1 class="titulo-xl hero-interno__titulo-ancho" id="titulo-principal">Precios de CRM y marketing <em>para emprendedores</em></h1>
      <p class="entradilla">Tres paquetes para ordenar tus ventas y todos los canales con su precio a la vista.</p>
      <div class="botones">
        <a href="#diagnostico" class="btn btn--primario">Haz el diagnóstico (1 minuto)</a>
      </div>
      <ul class="insignias"><li class="insignia">Piezas desde ${pesos(PLANES.diseno.planes[0].precio)}</li><li class="insignia">HubSpot CRM gratis</li><li class="insignia">Sin permanencia</li></ul>
    </div>
  </section>

  <section class="seccion seccion--alterna" id="paquetes" aria-labelledby="titulo-paquetes">
    <div class="contenedor">
      <div class="encabezado-seccion encabezado-seccion--fila revelar">
        <div>
          <p class="etiqueta"><span class="etiqueta__num">01</span> El sistema</p>
          <h2 class="titulo-l" id="titulo-paquetes">Paquetes de CRM: <em>Ordena, Conecta y Escala</em></h2>
        </div>
        <p class="entradilla">Responde tres preguntas y te decimos por cuál empezar.</p>
      </div>
      ${diagnosticoHtml()}
      <div class="mt-l">
      ${paquetesHtml()}
      </div>
    </div>
  </section>

  <section class="seccion" id="planes" aria-labelledby="titulo-planes">
    <div class="contenedor">
      <div class="encabezado-seccion encabezado-seccion--fila revelar">
        <div>
          <p class="etiqueta"><span class="etiqueta__num">02</span> Los canales</p>
          <h2 class="titulo-l" id="titulo-planes">Precios de los canales</h2>
        </div>
        <p class="entradilla">Lo que atrae clientes a tu sistema, con precio publicado.</p>
      </div>
      <div class="pestanas" role="tablist" aria-label="Categorías de planes">
        ${CATS.map(([c, n], i) => `<button type="button" class="pestana" role="tab" id="pestana-${c}" aria-controls="${c}" aria-selected="${i === 0}">${n}</button>`).join('\n        ')}
      </div>
      ${CATS.map(([c]) => `<div class="panel-precios" id="${c}" role="tabpanel" aria-labelledby="pestana-${c}">
        <h3 class="panel-precios__titulo">${PLANES[c].nombre}</h3>
        <p class="panel-precios__intro">${PLANES[c].intro}${c !== 'combo' ? ` <a href="${PLANES[c].ruta}">Ver el canal</a>.` : ''}</p>
        ${planesHtml(c)}
      </div>`).join('\n      ')}
      <p class="nota-precios"><strong>Importante:</strong> ${NOTA_PRECIOS}</p>
    </div>
  </section>

  <section class="seccion seccion--alterna seccion--compacta" id="combinar" aria-labelledby="titulo-combinar">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">03</span> Cómo se combinan</p>
        <h2 class="titulo-l" id="titulo-combinar">Un canal atrae, <em>el CRM no deja escapar</em></h2>
      </div>
      <ol class="rejilla rejilla--3 revelar">
        <li class="tarjeta"><span class="tarjeta__num" aria-hidden="true">01</span><h3 class="titulo-m">Elige un canal</h3><p>Redes, página web, SEO o AEO, según dónde están tus clientes.</p></li>
        <li class="tarjeta"><span class="tarjeta__num" aria-hidden="true">02</span><h3 class="titulo-m">Ordena tus ventas</h3><p>El paquete Ordena o Conecta recibe a cada cliente nuevo.</p></li>
        <li class="tarjeta"><span class="tarjeta__num" aria-hidden="true">03</span><h3 class="titulo-m">Mide y escala</h3><p>Con Escala revisamos tus números cada mes.</p></li>
      </ol>
    </div>
  </section>

  <section class="seccion" id="comparacion" aria-labelledby="titulo-comparacion">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">04</span> Kairos vs. el mercado</p>
        <h2 class="titulo-l" id="titulo-comparacion">¿Cuánto cuesta en otras agencias y cuánto en Kairos?</h2>
        <p class="entradilla">Precios publicados por otras empresas en Colombia. Los alcances no son idénticos: compara por lo que recibes.</p>
      </div>
      <div class="tabla-envoltura revelar">
        <table class="tabla">
          <thead><tr><th scope="col">Servicio</th><th scope="col">Referencia del mercado</th><th scope="col">En Kairos</th></tr></thead>
          <tbody>
            <tr><th scope="row">Plan mensual de marketing digital</th><td>Plan básico de $953.000 a $1.270.000 al mes <sup>1</sup>; plan integral de $3.500.000 <sup>2</sup></td><td>Redes Básico: ${pesos(PLANES.redes.planes[0].precio)} al mes</td></tr>
            <tr><th scope="row">Community manager en nómina</th><td>Salario promedio de $3.640.000 al mes, más prestaciones <sup>3</sup></td><td>Redes Plus: ${pesos(PLANES.redes.planes[1].precio)} al mes</td></tr>
            <tr><th scope="row">Landing page</th><td>De $1.500.000 a $3.500.000 <sup>4</sup></td><td>${pesos(PLANES.web.planes[0].precio)}, pago único</td></tr>
            <tr><th scope="row">Web de varias páginas</th><td>De $4.000.000 a $9.000.000 (5 a 10 páginas) <sup>4</sup></td><td>${pesos(PLANES.web.planes[1].precio)} (hasta 5 secciones)</td></tr>
            <tr><th scope="row">SEO con agencia</th><td>Planes desde $700.000 al mes <sup>5</sup></td><td>Plan Visibilidad: ${pesos(PLANES.seo.planes[1].precio)}, pago único</td></tr>
          </tbody>
        </table>
      </div>
      <p class="fuente mt-s">Fuentes, consultadas en octubre de 2026: <sup>1</sup> <a href="https://findme.digital/planes-precios-marketing-digital/" target="_blank" rel="noopener">FindMe Digital</a>, plan básico mensual. <sup>2</sup> <a href="https://www.laboratorioweb.com.co/agencia-de-marketing-digital-precios/" target="_blank" rel="noopener">Laboratorio Web</a>, plan integral. <sup>3</sup> <a href="https://www.magneto365.com/co/preguntas-frecuentes/community-manager/cual-es-salario-de-un-community-manager-en-colombia" target="_blank" rel="noopener">Magneto</a>, salario promedio de un community manager en Colombia. <sup>4</sup> <a href="https://cangrejodigital.com/diseno-web/cuanto-cuesta-pagina-web-colombia/" target="_blank" rel="noopener">Cangrejo Digital</a>, rangos de referencia del mercado. <sup>5</sup> Plan de SEO publicado por una agencia de Bogotá.</p>
    </div>
  </section>

  <section class="seccion seccion--borde" id="preguntas" aria-labelledby="titulo-preguntas">
    <div class="contenedor dos-columnas dos-columnas--fija">
      <div>
        <p class="etiqueta"><span class="etiqueta__num">05</span> Preguntas frecuentes</p>
        <h2 class="titulo-l" id="titulo-preguntas">Sobre precios y pagos</h2>
        <div class="enlaces-seccion enlaces-seccion--columna">
          <a class="enlace-flecha" href="/implementacion-crm">Implementación de CRM</a>
          <a class="enlace-flecha" href="/asesoria-gratuita">Pedir diagnóstico gratis</a>
        </div>
      </div>
      <div class="faq">
${faqHtml('faq-precios', FAQ)}
      </div>
    </div>
  </section>
${ctaFinal({ etiqueta: 'Precios claros, trabajo directo', titulo: '¿Elegiste <em>por dónde empezar</em>?', texto: 'Escríbenos con el paquete o el plan que te interesa y te confirmamos precio y fecha.', textoWa: TEXTO_WA, segundo: ['/asesoria-gratuita', 'Pedir diagnóstico gratis'] })}
`;
