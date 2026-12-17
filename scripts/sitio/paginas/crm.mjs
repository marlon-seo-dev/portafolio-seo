import { icono, palabraFondo, grafoServicio, migasHtml, foto, faqHtml, ctaFinal, OG_MARCA, wa, antesDespues, paquetesHtml } from '../comun.mjs';

const RUTA = '/implementacion-crm';
const TITULO = 'Implementación de CRM para Pymes en Colombia | Kairos';
const DESC = 'Implementación de CRM para emprendedores y pymes en Colombia: HubSpot CRM gratis con embudo de ventas, seguimiento por WhatsApp, automatizaciones y recompra.';
const TEXTO_WA = 'Hola Kairos, quiero organizar los clientes de mi negocio en un CRM.';
const FOTO = ['emprendedor-celular-ventas', 'Emprendedor respondiendo a un cliente por WhatsApp desde el celular'];

const FAQ = [
  ['¿Qué CRM usar si tengo un emprendimiento?', 'Uno gratis y sencillo que de verdad uses todos los días. Por eso en Kairos implementamos HubSpot CRM gratis: guarda contactos, embudo de ventas, tareas y formularios sin costo de licencia. Si tu negocio crece, puedes pasar a un plan de pago de HubSpot sin cambiar de herramienta.'],
  ['¿Cuánto cuesta implementar un CRM en Colombia?', 'Depende de cuántos contactos, canales y seguimientos tengas. En Kairos la licencia de HubSpot CRM gratis no tiene costo y la implementación se cotiza después del diagnóstico gratuito, con precio cerrado antes de empezar. Los paquetes Ordena, Conecta y Escala están en <a href="/precios#paquetes">precios</a>.'],
  ['¿Un CRM sirve para vender por WhatsApp?', 'Sí. El CRM no reemplaza a WhatsApp: le da memoria. Cada cliente que te escribe queda registrado con su etapa de venta y una tarea de seguimiento, y te dejamos respuestas rápidas para cada etapa. Así ningún cliente se queda esperando.'],
  ['¿Necesito saber de tecnología para usar el CRM?', 'No. Lo dejamos configurado con las etapas de tu negocio y en una sesión de capacitación aprendes lo básico: registrar un contacto, mover una venta de etapa y ver tus tareas del día.'],
  ['¿De quién son los datos de mis clientes?', 'Tuyos. La cuenta del CRM queda a nombre de tu negocio, con tu correo como administrador. Nosotros trabajamos con un usuario que puedes quitar cuando quieras.'],
];

export const meta = {
  ruta: RUTA, titulo: TITULO, descripcion: DESC, ...OG_MARCA,
  ogImagen: `/assets/images/fotos/${FOTO[0]}-1200.webp`, ogAlt: FOTO[1], ogAncho: 1200, ogAlto: 800,
  textoWa: TEXTO_WA,
  graph: grafoServicio({
    ruta: RUTA, titulo: TITULO, descripcion: DESC, miga: 'Implementación de CRM', padre: null, imagen: FOTO[0], faq: FAQ, publicada: '2026-12-17',
    nombreServicio: 'Implementación y manejo de CRM para emprendedores y pymes',
    tipoServicio: 'Implementación de CRM',
    descripcionServicio: 'Configuración de HubSpot CRM gratis, importación de contactos, embudo de ventas, seguimiento de clientes por WhatsApp, automatizaciones, campañas de recompra y tablero de métricas de ventas para emprendedores y pymes.',
  }),
};

const QUE_HACEMOS = [
  ['Organizar tus clientes', 'Todos tus contactos en un solo lugar, con su historial.', 'usuarios'],
  ['Embudo de ventas', 'Las etapas de tu venta, para saber en qué va cada cliente.', 'convertir'],
  ['Seguimiento por WhatsApp', 'Tareas y respuestas rápidas para no dejar a nadie esperando.', 'chat'],
  ['Automatizaciones', 'Correos de bienvenida y recordatorios que te avisan a tiempo.', 'seguimiento'],
  ['Recompra y fidelización', 'Campañas para quien ya te compró y puede volver.', 'fidelizar'],
  ['Métricas de ventas', 'Un tablero con ventas, ticket promedio y recompra.', 'medir'],
];

const CANALES = [
  ['/manejo-de-redes-sociales', 'Redes sociales'],
  ['/paginas-web-economicas', 'Página web'],
  ['/posicionamiento-seo', 'Google y Google Maps'],
  ['/aeo-geo', 'Buscadores con IA'],
  ['/diseno-de-piezas-publicitarias', 'Piezas publicitarias'],
];

// Tablero de ejemplo: solo nombres de etapa y etiquetas, sin clientes ni cifras.
const TABLERO = [
  ['Nuevo contacto', ['WhatsApp', 'Instagram']],
  ['En conversación', ['Tarea: escribir hoy', 'Página web']],
  ['Cotización enviada', ['Recordatorio: mañana']],
  ['Cliente', ['Recompra']],
];

export const cuerpo = `${migasHtml([['Inicio', '/'], ['Implementación de CRM', RUTA]])}

  <section class="hero-split hero-oscuro" id="inicio" aria-labelledby="titulo-principal">
    ${palabraFondo('CRM')}
    <div class="contenedor hero-split__grid">
      <div>
        <p class="etiqueta">CRM · HubSpot · Bogotá y Colombia</p>
        <h1 id="titulo-principal">Implementación de CRM <em>para emprendedores y pymes</em></h1>
        <p class="entradilla">Ordenamos tus clientes, tu embudo de ventas y tu seguimiento por WhatsApp en un CRM que sí vas a usar.</p>
        <div class="botones">
          <a href="${wa(TEXTO_WA)}" target="_blank" rel="noopener" class="btn btn--primario">Cotizar mi CRM por WhatsApp</a>
        </div>
        <p class="hero-split__enlace"><a class="enlace-flecha" href="#paquetes">Ver paquetes</a></p>
        <ul class="insignias"><li class="insignia">HubSpot CRM gratis</li><li class="insignia">Embudo de ventas</li><li class="insignia">Seguimiento por WhatsApp</li></ul>
      </div>
      <figure class="hero-split__foto hero-split__foto--visual">
        <div class="tablero" role="img" aria-label="Ejemplo de embudo de ventas en un CRM con cuatro etapas: nuevo contacto, en conversación, cotización enviada y cliente. Cada contacto lleva su canal de origen y su tarea de seguimiento.">
          ${TABLERO.map(([etapa, chips]) => `<div class="tablero__col"><p class="tablero__etapa">${etapa}</p>${chips.map((c) => `<div class="tablero__tarjeta"><span class="tablero__linea"></span><span class="tablero__linea tablero__linea--corta"></span><span class="tablero__chip">${c}</span></div>`).join('')}</div>`).join('\n          ')}
        </div>
        <figcaption class="hero-split__sello"><strong>HubSpot CRM</strong>configurado para tu negocio</figcaption>
      </figure>
    </div>
  </section>

  <section class="seccion seccion--compacta seccion--borde" id="que-es" aria-labelledby="titulo-que-es">
    <div class="contenedor dos-columnas">
      <div class="revelar">
        <p class="etiqueta"><span class="etiqueta__num">01</span> En palabras simples</p>
        <h2 class="titulo-l" id="titulo-que-es">¿Qué es implementar un CRM?</h2>
      </div>
      <div class="respuesta revelar" data-retraso="1">
        <p class="respuesta__titulo">Respuesta corta</p>
        <p><strong>Implementar un CRM es reunir a todos tus clientes y sus conversaciones en un solo lugar, con etapas de venta y recordatorios de seguimiento.</strong> En Kairos usamos HubSpot CRM gratis: lo configuramos para tu negocio, importamos tus contactos y te enseñamos a usarlo.</p>
      </div>
    </div>
  </section>

  <section class="seccion seccion--alterna" id="antes-despues" aria-labelledby="titulo-antes">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">02</span> Lo que cambia</p>
        <h2 class="titulo-l" id="titulo-antes">Del chat desordenado <em>a un embudo claro</em></h2>
      </div>
      <div class="revelar">
      ${antesDespues([
        ['Los clientes se pierden entre chats', 'Cada contacto queda en el CRM con su historial'],
        ['Nadie recuerda a quién escribirle', 'El CRM te recuerda a quién escribir y cuándo'],
        ['Las cotizaciones se quedan sin respuesta', 'Ves en qué etapa va cada venta'],
        ['El cliente compra una vez y no vuelve', 'Una campaña de recompra lo invita a volver'],
      ], ['Sin CRM', 'Con tu CRM'])}
      </div>
    </div>
  </section>

  <section class="seccion" id="que-hacemos" aria-labelledby="titulo-hacemos">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">03</span> Qué hacemos</p>
        <h2 class="titulo-l" id="titulo-hacemos">Tu CRM, listo para vender</h2>
      </div>
      <ul class="rejilla rejilla--3">
        ${QUE_HACEMOS.map(([t, d, ic], i) => `<li class="tarjeta revelar" data-retraso="${i % 3}"><span class="tarjeta__icono">${icono(ic)}</span><h3 class="titulo-m">${t}</h3><p>${d}</p></li>`).join('\n        ')}
      </ul>
    </div>
  </section>

  <section class="seccion seccion--alterna" id="whatsapp" aria-labelledby="titulo-whatsapp">
    <div class="contenedor bloque-imagen">
      <figure class="bloque-imagen__foto revelar">${foto(FOTO[0], FOTO[1])}</figure>
      <div class="bloque-imagen__texto revelar" data-retraso="1">
        <p class="etiqueta"><span class="etiqueta__num">04</span> Ventas por WhatsApp</p>
        <h2 class="titulo-l" id="titulo-whatsapp">¿Vendes por WhatsApp? <em>El CRM le da memoria</em></h2>
        <ul class="lista-check">
          <li>Cada cliente que escribe queda registrado</li>
          <li>Sabes en qué etapa va cada conversación</li>
          <li>Te llega la tarea de escribirle a quien no respondió</li>
          <li>Respuestas rápidas para cada etapa de la venta</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="seccion" id="paquetes" aria-labelledby="titulo-paquetes">
    <div class="contenedor">
      <div class="encabezado-seccion encabezado-seccion--fila revelar">
        <div>
          <p class="etiqueta"><span class="etiqueta__num">05</span> Paquetes</p>
          <h2 class="titulo-l" id="titulo-paquetes">Ordena, Conecta o Escala</h2>
        </div>
        <p class="entradilla">Empieza por lo que más te urge. <a href="/precios#diagnostico">Haz el diagnóstico de 3 preguntas</a> si no sabes cuál elegir.</p>
      </div>
      <div class="revelar">
      ${paquetesHtml()}
      </div>
    </div>
  </section>

  <section class="seccion seccion--compacta seccion--oscura" id="canales" aria-labelledby="titulo-canales">
    <div class="contenedor dos-columnas">
      <div class="revelar">
        <p class="etiqueta"><span class="etiqueta__num">06</span> Los canales</p>
        <h2 class="titulo-l" id="titulo-canales">Los canales que <em>llenan tu CRM</em></h2>
        <p class="entradilla mt-s">El CRM ordena a tus clientes. Estos canales los atraen.</p>
      </div>
      <ul class="lista-enlaces revelar" data-retraso="1">
        ${CANALES.map(([r, t]) => `<li><a class="enlace-flecha" href="${r}">${t}</a></li>`).join('\n        ')}
        <li><a class="enlace-flecha" href="/revops">Cómo funciona todo el sistema</a></li>
      </ul>
    </div>
  </section>

  <section class="seccion" id="proceso" aria-labelledby="titulo-proceso">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">07</span> Cómo trabajamos</p>
        <h2 class="titulo-l" id="titulo-proceso">Así implementamos tu CRM</h2>
      </div>
      <ol class="pasos revelar">
        <li class="paso"><h3 class="titulo-m">Diagnóstico gratis</h3><p>Vemos cómo vendes hoy y dónde se pierden clientes.</p></li>
        <li class="paso"><h3 class="titulo-m">Diseño del embudo</h3><p>Definimos contigo las etapas de tu venta.</p></li>
        <li class="paso"><h3 class="titulo-m">Configuración</h3><p>Dejamos HubSpot listo e importamos tus contactos.</p></li>
        <li class="paso"><h3 class="titulo-m">Capacitación</h3><p>Aprendes a usarlo y lo ajustamos contigo.</p></li>
      </ol>
    </div>
  </section>

  <section class="seccion seccion--borde" id="preguntas" aria-labelledby="titulo-preguntas">
    <div class="contenedor dos-columnas dos-columnas--fija">
      <div>
        <p class="etiqueta"><span class="etiqueta__num">08</span> Preguntas frecuentes</p>
        <h2 class="titulo-l" id="titulo-preguntas">Preguntas sobre implementación de CRM</h2>
        <div class="enlaces-seccion enlaces-seccion--columna">
          <a class="enlace-flecha" href="/revops">Qué es RevOps</a>
          <a class="enlace-flecha" href="/asesoria-gratuita">Pedir diagnóstico gratis</a>
        </div>
      </div>
      <div class="faq">
${faqHtml('faq-crm', FAQ)}
      </div>
    </div>
  </section>
${ctaFinal({ etiqueta: 'Kairos · Marketing, ventas y números', titulo: '¿Ordenamos <em>tus clientes</em>?', texto: 'Cuéntanos cómo vendes hoy y te decimos qué paquete te conviene.', textoWa: TEXTO_WA, segundo: ['/precios#paquetes', 'Ver paquetes'] })}
`;
