import { icono, palabraFondo, B, HOY, ID, WA, entidad, migas, migasHtml, faqLd, faqHtml, OG_MARCA, ctaFinal, wa, seccionMarcas, nombresMarcas, seccionCredenciales, credencialesTexto } from '../comun.mjs';

const CRED = credencialesTexto();

const RUTA = '/nosotros';
const TITULO = 'Sobre Kairos: Agencia de Marketing Digital en Bogotá';
const DESC = 'Kairos es una agencia de Bogotá que conecta el marketing, las ventas y los números de emprendedores y pymes, dirigida por Marlon Herrera. Quiénes somos.';
const TEXTO_WA = 'Hola Kairos, quiero conocer cómo trabajan.';

const FAQ = [
  ['¿Quién está detrás de Kairos?', 'Kairos la dirige Marlon Herrera, que ejecuta personalmente la implementación de CRM, el diseño, el desarrollo web, el SEO y el AEO de la agencia. Cuando trabajas con Kairos hablas directamente con él.'],
  ['¿Qué significa Kairos?', 'En griego, kairós significa "el momento oportuno". Para un negocio, es el instante en que el cliente decide a quién comprarle o si vuelve a comprar. Kairos existe para que tu negocio esté ahí en ese momento, con el mensaje y el seguimiento correctos.'],
  ['¿Kairos es una agencia o un freelance?', 'Kairos es una agencia en crecimiento con un equipo pequeño. Ese tamaño es justamente lo que nos permite ofrecer precios accesibles y trato directo, sin intermediarios.'],
  ['¿Dónde está ubicada Kairos?', 'En Bogotá, Colombia. Atendemos emprendedores de Bogotá y de cualquier ciudad del país de forma remota, por WhatsApp, correo y videollamada.'],
  ['¿Qué certificaciones tiene el director de Kairos?', `Marlon Herrera está certificado ${CRED.certificaciones}, y tiene formación ${CRED.cursos}. En esta página están las imágenes de cada certificado, con su fecha, su vigencia y cómo verificarlo.`],
];

export const meta = {
  ruta: RUTA, titulo: TITULO, descripcion: DESC, ...OG_MARCA, textoWa: TEXTO_WA,
  ogTitulo: 'Sobre Kairos y su director, Marlon Herrera',
  graph: [
    ...entidad(),
    { '@type': 'AboutPage', '@id': `${B}${RUTA}#webpage`, url: `${B}${RUTA}`, name: TITULO, description: DESC, isPartOf: { '@id': ID.web }, about: { '@id': ID.org }, mainEntity: { '@id': ID.org }, breadcrumb: { '@id': `${B}${RUTA}#migas` }, primaryImageOfPage: `${B}/assets/images/marlon-herrera-crecimiento-digital-1600.webp`, datePublished: '2026-10-18', dateModified: HOY, inLanguage: 'es-CO' },
    migas(RUTA, [['Inicio', '/'], ['Nosotros', RUTA]]),
    faqLd(RUTA, FAQ),
  ],
};

export const cuerpo = `${migasHtml([['Inicio', '/'], ['Nosotros', RUTA]])}

  <section class="hero-split hero-oscuro" id="inicio" aria-labelledby="titulo-principal">
    ${palabraFondo('KAIROS')}
    <div class="contenedor hero-split__grid">
      <div>
        <p class="etiqueta">Sobre Kairos</p>
        <h1 id="titulo-principal">Una agencia pequeña, <em>con trato directo</em></h1>
        <p class="entradilla">Conectamos el marketing, las ventas y los números de emprendedores y pymes. Hablas con quien hace el trabajo.</p>
        <div class="botones">
          <a href="${wa(TEXTO_WA)}" target="_blank" rel="noopener" class="btn btn--primario">Hablar con Kairos</a>
        </div>
        <p class="hero-split__enlace"><a class="enlace-flecha" href="#certificaciones">Ver certificaciones</a></p>
      </div>
      <figure class="hero-split__foto">
        <picture>
          <source type="image/avif" srcset="/assets/images/marlon-herrera-crecimiento-digital-800.avif 800w, /assets/images/marlon-herrera-crecimiento-digital-1200.avif 1200w" sizes="(min-width: 1024px) 560px, calc(100vw - 32px)">
          <img src="/assets/images/marlon-herrera-crecimiento-digital-800.webp" srcset="/assets/images/marlon-herrera-crecimiento-digital-800.webp 800w, /assets/images/marlon-herrera-crecimiento-digital-1200.webp 1200w" sizes="(min-width: 1024px) 560px, calc(100vw - 32px)" width="1600" height="893" fetchpriority="high" alt="Marlon Herrera, director de Kairos, junto al mensaje: Somos tu agencia de crecimiento digital">
        </picture>
        <figcaption class="hero-split__sello"><strong>Marlon Herrera</strong>Director de Kairos</figcaption>
      </figure>
    </div>
  </section>

  <section class="seccion seccion--compacta seccion--borde" id="quienes-somos" aria-labelledby="titulo-quienes">
    <div class="contenedor dos-columnas">
      <div class="revelar">
        <p class="etiqueta"><span class="etiqueta__num">01</span> Quiénes somos</p>
        <h2 class="titulo-l" id="titulo-quienes">Kairos, en pocas palabras</h2>
      </div>
      <div class="respuesta revelar" data-retraso="1">
        <p class="respuesta__titulo">Respuesta corta</p>
        <p><strong>Kairos es una agencia de Bogotá, Colombia, que conecta el marketing, las ventas y los números de emprendedores y pymes alrededor de su cliente.</strong> Implementa CRM y atrae clientes con diseño, redes, páginas web, SEO y AEO, con precios publicados. La dirige Marlon Herrera.</p>
      </div>
    </div>
  </section>

  <section class="seccion seccion--alterna" id="historia" aria-labelledby="titulo-historia">
    <div class="contenedor bloque-imagen">
      <figure class="bloque-imagen__foto revelar">
        <img src="/assets/images/marlon-herrera-posicionamiento-digital-800.webp" srcset="/assets/images/marlon-herrera-posicionamiento-digital-800.webp 800w, /assets/images/marlon-herrera-posicionamiento-digital-1200.webp 1200w" sizes="(min-width: 900px) 560px, calc(100vw - 32px)" width="1687" height="767" loading="lazy" decoding="async" alt="Marlon Herrera presentando el mensaje: Somos tu agencia de posicionamiento digital">
      </figure>
      <div class="bloque-imagen__texto revelar" data-retraso="1">
        <p class="etiqueta"><span class="etiqueta__num">02</span> De dónde venimos</p>
        <h2 class="titulo-l" id="titulo-historia">De diseñar piezas <em>a diseñar sistemas</em></h2>
        <p>Kairos empezó diseñando publicidad para pequeños negocios en Bogotá. Con cada cliente aparecía otra pregunta: <strong>"¿y cómo hago para que me encuentren y me vuelvan a comprar?"</strong></p>
        <p>Por eso sumamos redes, páginas web, SEO, AEO y CRM: para que el marketing, las ventas y los números trabajen juntos alrededor del cliente.</p>
      </div>
    </div>
  </section>

${seccionMarcas()}

  <section class="seccion" id="director" aria-labelledby="titulo-director">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">03</span> Director</p>
        <h2 class="titulo-l" id="titulo-director">Marlon Herrera, <em>director de Kairos</em></h2>
        <p class="entradilla">Certificado ${CRED.certificaciones}. Ejecuta personalmente el trabajo técnico de Kairos.</p>
      </div>
      <div class="rejilla rejilla--2">
        <article class="tarjeta revelar"><span class="tarjeta__icono">${icono('usuarios')}</span><h3 class="titulo-m">CRM y ventas</h3><p>HubSpot CRM configurado con embudo de ventas, contactos y tareas de seguimiento.</p></article>
        <article class="tarjeta revelar" data-retraso="1"><span class="tarjeta__icono">${icono('buscar')}</span><h3 class="titulo-m">SEO on-page y técnico</h3><p>Títulos por intención de búsqueda, datos estructurados, sitemap, redirecciones y velocidad.</p></article>
        <article class="tarjeta revelar"><span class="tarjeta__icono">${icono('ia')}</span><h3 class="titulo-m">AEO y GEO</h3><p>Respuestas cortas citables, preguntas frecuentes marcadas y archivo llms.txt.</p></article>
        <article class="tarjeta revelar" data-retraso="1"><span class="tarjeta__icono">${icono('web')}</span><h3 class="titulo-m">Diseño y desarrollo</h3><p>Piezas publicitarias y páginas web programadas con HTML, CSS y JavaScript.</p></article>
      </div>
      <p class="nota-precios mt-l">Todo lo anterior está aplicado en el sitio que estás leyendo y se puede verificar en su código.</p>
      <div class="enlaces-seccion">
        <a class="enlace-flecha" href="#certificaciones">Ver sus certificaciones</a>
        <a class="enlace-flecha" href="https://www.fiverr.com/s/m580G09" target="_blank" rel="noopener">Perfil de Marlon Herrera en Fiverr</a>
        <a class="enlace-flecha" href="https://www.instagram.com/kairos_publicistas" target="_blank" rel="noopener">Trabajos de Kairos en Instagram</a>
      </div>
    </div>
  </section>
${seccionCredenciales('04')}

  <section class="seccion seccion--oscura" id="principios" aria-labelledby="titulo-principios">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">05</span> Cómo pensamos</p>
        <h2 class="titulo-l" id="titulo-principios">Cuatro principios que no negociamos</h2>
      </div>
      <div class="rejilla rejilla--4">
        <article class="tarjeta revelar"><span class="tarjeta__num" aria-hidden="true">01</span><h3 class="titulo-m">Accesible de verdad</h3><p>Precios pensados para emprendedores, no para grandes empresas.</p></article>
        <article class="tarjeta revelar" data-retraso="1"><span class="tarjeta__num" aria-hidden="true">02</span><h3 class="titulo-m">Precios a la vista</h3><p>Publicamos lo que cuesta cada servicio antes de que nos escribas.</p></article>
        <article class="tarjeta revelar" data-retraso="2"><span class="tarjeta__num" aria-hidden="true">03</span><h3 class="titulo-m">Entregables claros</h3><p>Sabes qué vas a recibir, cuándo y cómo lo vamos a medir.</p></article>
        <article class="tarjeta revelar" data-retraso="3"><span class="tarjeta__num" aria-hidden="true">04</span><h3 class="titulo-m">Primero en casa</h3><p>Cada técnica que ofrecemos la probamos antes en nuestro propio sitio.</p></article>
      </div>
    </div>
  </section>

  <section class="seccion" id="datos" aria-labelledby="titulo-datos">
    <div class="contenedor dos-columnas">
      <div>
        <p class="etiqueta"><span class="etiqueta__num">06</span> Datos de contacto</p>
        <h2 class="titulo-l" id="titulo-datos">Kairos, ficha rápida</h2>
        <p class="entradilla mt-s">Los mismos datos que encontrarás en todos nuestros canales.</p>
      </div>
      <div class="tabla-envoltura">
        <table class="tabla">
          <tbody>
            <tr><th scope="row">Nombre</th><td>Kairos (Kairos Publicistas)</td></tr>
            <tr><th scope="row">Qué hace</th><td>Conecta marketing, ventas y números de emprendedores y pymes: implementación de CRM, RevOps y marketing digital</td></tr>
            <tr><th scope="row">Director</th><td>Marlon Herrera</td></tr>
            <tr><th scope="row">Certificaciones</th><td>${CRED.lista} · <a href="#certificaciones">ver certificados</a></td></tr>
            <tr><th scope="row">Algunos clientes</th><td>${nombresMarcas()}</td></tr>
            <tr><th scope="row">Ubicación</th><td>Bogotá, Colombia · atención remota en todo el país</td></tr>
            <tr><th scope="row">WhatsApp</th><td><a href="${WA}" target="_blank" rel="noopener">+57 321 345 7681</a></td></tr>
            <tr><th scope="row">Correo</th><td><a href="mailto:marlonsherrera7002@gmail.com">marlonsherrera7002@gmail.com</a></td></tr>
            <tr><th scope="row">Instagram</th><td><a href="https://www.instagram.com/kairos_publicistas" target="_blank" rel="noopener">@kairos_publicistas</a></td></tr>
            <tr><th scope="row">Sitio web</th><td>${B.replace('https://', '')}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="seccion seccion--borde" id="preguntas" aria-labelledby="titulo-preguntas">
    <div class="contenedor dos-columnas dos-columnas--fija">
      <div>
        <p class="etiqueta"><span class="etiqueta__num">07</span> Preguntas frecuentes</p>
        <h2 class="titulo-l" id="titulo-preguntas">Sobre Kairos</h2>
      </div>
      <div class="faq">
${faqHtml('faq-nosotros', FAQ)}
      </div>
    </div>
  </section>
${ctaFinal({ etiqueta: 'Hablas directo con quien hace el trabajo', titulo: '¿Trabajamos <em>juntos</em>?', texto: 'Cuéntanos qué vendes y qué necesitas. Te respondemos con una propuesta clara, con precio y fecha de entrega.', textoWa: 'Hola Kairos, quiero trabajar con ustedes.', segundo: ['/revops', 'Ver cómo trabajamos'] })}
`;
