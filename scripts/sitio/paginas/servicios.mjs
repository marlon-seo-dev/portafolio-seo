import { palabraFondo, B, HOY, ID, entidad, migas, migasHtml, faqLd, faqHtml, foto, precargaFoto, pesos, desde, PLANES, OG_MARCA, ctaFinal, wa } from '../comun.mjs';

const RUTA = '/servicios';
const TITULO = 'Servicios de Marketing Digital para Emprendedores | Kairos';
const DESC = 'Canales de marketing digital para emprendedores y pymes: diseño de piezas, redes sociales, páginas web, SEO y AEO, conectados a tu CRM y con precios publicados.';
const TEXTO_WA = 'Hola Kairos, quiero saber qué canal de marketing le conviene a mi negocio.';

const CANALES = [
  ['diseno-piezas-publicitarias', 'Diseño de piezas publicitarias', 'Posts, historias, flyers y banners con tu identidad.', '/diseno-de-piezas-publicitarias', `Desde ${pesos(desde('diseno'))}`],
  ['manejo-redes-sociales-celular', 'Manejo de redes sociales', 'Calendario, diseño, textos y programación cada mes.', '/manejo-de-redes-sociales', `Desde ${pesos(desde('redes'))} / mes`],
  ['pagina-web-economica-laptop', 'Páginas web económicas', 'Tu página propia con pago único y hosting gratis.', '/paginas-web-economicas', `Desde ${pesos(desde('web'))}`],
  ['analitica-seo-posicionamiento', 'Posicionamiento SEO', 'Auditoría y arquitectura para Google y Google Maps.', '/posicionamiento-seo', `Desde ${pesos(desde('seo'))}`],
  ['aeo-geo-chat-inteligencia-artificial', 'AEO y GEO', 'Tu marca preparada para la búsqueda con inteligencia artificial.', '/aeo-geo', 'Incluido en SEO + IA'],
  ['emprendedor-trabajando-laptop', 'Kit Emprendedor Digital', 'Página, 4 piezas y Google Maps para negocios nuevos.', '/precios#combo', pesos(PLANES.combo.planes[0].precio)],
];

const FAQ = [
  ['¿Qué servicios ofrece Kairos?', 'Implementación y manejo de CRM, que es el centro del sistema, y cinco canales para atraer clientes: diseño de piezas publicitarias, manejo de redes sociales, páginas web, posicionamiento SEO y AEO/GEO para buscadores con IA.'],
  ['¿Por qué canal debería empezar?', `Por el que usan tus clientes para buscarte. Si tu negocio es nuevo, el Kit Emprendedor Digital (${pesos(PLANES.combo.planes[0].precio)}) te da página, piezas y Google Maps en un solo pago. Si ya te escriben, empieza por ordenar tus ventas con un <a href="/implementacion-crm">CRM</a>.`],
  ['¿Cómo se conectan los canales con el CRM?', 'Cada canal termina en tu WhatsApp o en un formulario, y ese contacto entra al CRM con el canal que lo trajo. Así sabes qué canal te trae clientes y cuál no.'],
  ['¿Puedo contratar un solo canal?', 'Sí. Cada canal se contrata por separado y puedes sumar otros, o el CRM, cuando tu negocio lo necesite.'],
];

export const meta = {
  ruta: RUTA, titulo: TITULO, descripcion: DESC, ...OG_MARCA, textoWa: TEXTO_WA,
  preload: precargaFoto('estrategia-marketing-reunion', '(min-width: 1024px) 560px, calc(100vw - 32px)'),
  graph: [
    ...entidad(),
    { '@type': 'CollectionPage', '@id': `${B}${RUTA}#webpage`, url: `${B}${RUTA}`, name: TITULO, description: DESC, isPartOf: { '@id': ID.web }, about: { '@id': ID.org }, breadcrumb: { '@id': `${B}${RUTA}#migas` }, mainEntity: { '@type': 'ItemList', itemListElement: [['Implementación de CRM', '/implementacion-crm'], ...CANALES.map(([, t, , r]) => [t, r])].map(([t, r], i) => ({ '@type': 'ListItem', position: i + 1, name: t, url: `${B}${r}` })) }, dateModified: HOY, inLanguage: 'es-CO' },
    migas(RUTA, [['Inicio', '/'], ['Canales', RUTA]]),
    faqLd(RUTA, FAQ),
  ],
};

export const cuerpo = `${migasHtml([['Inicio', '/'], ['Canales', RUTA]])}

  <section class="hero-split hero-oscuro" id="inicio" aria-labelledby="titulo-principal">
    ${palabraFondo('CANALES')}
    <div class="contenedor hero-split__grid">
      <div>
        <p class="etiqueta">Canales de marketing digital · Precios publicados</p>
        <h1 id="titulo-principal">Canales para atraer clientes <em>a tu negocio</em></h1>
        <p class="entradilla">Diseño, redes, página web, SEO y AEO: cada canal trae clientes a tu WhatsApp y a tu CRM.</p>
        <div class="botones">
          <a href="#canales" class="btn btn--primario">Ver los canales</a>
        </div>
        <p class="hero-split__enlace"><a class="enlace-flecha" href="${wa(TEXTO_WA)}" target="_blank" rel="noopener">Pregúntanos por WhatsApp</a></p>
      </div>
      <figure class="hero-split__foto">
        ${foto('estrategia-marketing-reunion', 'Reunión de estrategia para elegir los canales de marketing digital de un negocio', { prioridad: true, sizes: '(min-width: 1024px) 560px, calc(100vw - 32px)' })}
        <figcaption class="hero-split__sello"><strong>5 canales + CRM</strong>con precio publicado</figcaption>
      </figure>
    </div>
  </section>

  <section class="seccion seccion--compacta seccion--oscura" id="sistema" aria-labelledby="titulo-sistema">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">01</span> Dónde encajan</p>
        <h2 class="titulo-l" id="titulo-sistema">Los canales atraen. <em>El CRM convierte.</em></h2>
      </div>
      <ol class="rejilla rejilla--3 revelar">
        <li class="tarjeta"><span class="tarjeta__num" aria-hidden="true">01</span><h3 class="titulo-m">Atraer</h3><p>Estos canales traen clientes nuevos.</p></li>
        <li class="tarjeta"><span class="tarjeta__num" aria-hidden="true">02</span><h3 class="titulo-m"><a href="/implementacion-crm">Convertir y hacer seguimiento</a></h3><p>El CRM recibe a cada cliente y te recuerda escribirle.</p></li>
        <li class="tarjeta"><span class="tarjeta__num" aria-hidden="true">03</span><h3 class="titulo-m"><a href="/revops">Fidelizar y medir</a></h3><p>Recompra y números claros cada mes.</p></li>
      </ol>
    </div>
  </section>

  <section class="seccion seccion--alterna" id="canales" aria-labelledby="titulo-canales">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">02</span> Catálogo</p>
        <h2 class="titulo-l" id="titulo-canales">Elige el canal que tu negocio necesita hoy</h2>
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

  <section class="seccion" id="como-elegir" aria-labelledby="titulo-elegir">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">03</span> Guía rápida</p>
        <h2 class="titulo-l" id="titulo-elegir">¿Por dónde empezar? Según tu situación</h2>
      </div>
      <div class="tabla-envoltura revelar">
        <table class="tabla">
          <thead><tr><th scope="col">Si tu situación es…</th><th scope="col">Te recomendamos</th><th scope="col">Inversión</th></tr></thead>
          <tbody>
            <tr><th scope="row">Me escriben, pero pierdo clientes en el chat</th><td><a href="/implementacion-crm">CRM: paquete Ordena</a></td><td>A cotizar</td></tr>
            <tr><th scope="row">Mi negocio es nuevo y no existe en internet</th><td><a href="/precios#combo">Kit Emprendedor Digital</a></td><td>${pesos(PLANES.combo.planes[0].precio)} pago único</td></tr>
            <tr><th scope="row">Tengo redes, pero se ven poco profesionales</th><td><a href="/diseno-de-piezas-publicitarias">Pack Emprende</a></td><td>${pesos(PLANES.diseno.planes[1].precio)}</td></tr>
            <tr><th scope="row">No tengo tiempo para publicar</th><td><a href="/manejo-de-redes-sociales">Redes Básico</a></td><td>${pesos(PLANES.redes.planes[0].precio)} al mes</td></tr>
            <tr><th scope="row">Vendo solo por redes y quiero algo propio</th><td><a href="/paginas-web-economicas">Landing Page</a></td><td>${pesos(PLANES.web.planes[0].precio)} pago único</td></tr>
            <tr><th scope="row">Quiero aparecer en Google y en la IA</th><td><a href="/posicionamiento-seo">Auditoría SEO + IA</a></td><td>${pesos(PLANES.seo.planes[0].precio)}</td></tr>
          </tbody>
        </table>
      </div>
      <div class="enlaces-seccion"><a class="enlace-flecha" href="/precios#diagnostico">Haz el diagnóstico de 3 preguntas</a></div>
    </div>
  </section>

  <section class="seccion seccion--borde" id="preguntas" aria-labelledby="titulo-preguntas">
    <div class="contenedor dos-columnas dos-columnas--fija">
      <div>
        <p class="etiqueta"><span class="etiqueta__num">04</span> Preguntas frecuentes</p>
        <h2 class="titulo-l" id="titulo-preguntas">Sobre los canales</h2>
      </div>
      <div class="faq">
${faqHtml('faq-servicios', FAQ)}
      </div>
    </div>
  </section>
${ctaFinal({ etiqueta: 'Te ayudamos a elegir', titulo: '¿Qué necesita <em>tu negocio</em>?', texto: 'Escríbenos qué vendes y qué te urge resolver. Te recomendamos por dónde empezar.', textoWa: TEXTO_WA })}
`;
