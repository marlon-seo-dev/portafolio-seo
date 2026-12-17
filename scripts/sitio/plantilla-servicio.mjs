// Plantilla de los canales (diseño, redes, web, SEO, AEO): misma estructura corta en todos.
// Cada canal es la etapa "Atraer" del sistema y enlaza al sistema (/revops) y al CRM.
import { palabraFondo, grafoServicio, migasHtml, foto, precargaFoto, planesHtml, NOTA_PRECIOS, faqHtml, ctaFinal, OG_MARCA, wa } from './comun.mjs';

/* s = {
  ruta, titulo, descripcion, miga, cat, nombreServicio, tipoServicio, descripcionServicio,
  etiqueta, palabra (texto gigante de fondo del héroe), h1 (≤10 palabras), entradilla (≤20 palabras), foto: [nombre, alt], sello: [valor, texto], insignias: [..],
  respuestaTitulo, respuesta (html, ≤50 palabras),
  incluyeTitulo, incluye: [..], fotoIncluye: [nombre, alt],
  sistema: [qué atrae este canal, qué pasa después en el CRM],
  planesTitulo, planesTexto,
  pasos: [[titulo, texto] x4], extra (html opcional), faq (≤5), faqTitulo, enlacesFaq?, cta: {titulo, texto}, textoWa
} */
export function paginaServicio(s) {
  const meta = {
    ruta: s.ruta, titulo: s.titulo, descripcion: s.descripcion, ...OG_MARCA,
    ogImagen: `/assets/images/fotos/${s.foto[0]}-1200.webp`, ogAlt: s.foto[1], ogAncho: 1200, ogAlto: 800,
    textoWa: s.textoWa,
    preload: precargaFoto(s.foto[0], '(min-width: 1024px) 560px, calc(100vw - 32px)'),
    graph: grafoServicio({ ruta: s.ruta, titulo: s.titulo, descripcion: s.descripcion, nombreServicio: s.nombreServicio, tipoServicio: s.tipoServicio, descripcionServicio: s.descripcionServicio, imagen: s.foto[0], cat: s.cat, faq: s.faq, miga: s.miga, publicada: s.publicada }),
  };

  const cuerpo = `${migasHtml([['Inicio', '/'], ['Canales', '/servicios'], [s.miga, s.ruta]])}

  <section class="hero-split hero-oscuro" id="inicio" aria-labelledby="titulo-principal">
    ${palabraFondo(s.palabra)}
    <div class="contenedor hero-split__grid">
      <div>
        <p class="etiqueta">${s.etiqueta}</p>
        <h1 id="titulo-principal">${s.h1}</h1>
        <p class="entradilla">${s.entradilla}</p>
        <div class="botones">
          <a href="${wa(s.textoWa)}" target="_blank" rel="noopener" class="btn btn--primario">Cotizar por WhatsApp</a>
        </div>
        <p class="hero-split__enlace"><a class="enlace-flecha" href="#planes">Ver precios</a></p>
        <ul class="insignias">${s.insignias.map((i) => `<li class="insignia">${i}</li>`).join('')}</ul>
      </div>
      <figure class="hero-split__foto">
        ${foto(s.foto[0], s.foto[1], { prioridad: true, sizes: '(min-width: 1024px) 560px, calc(100vw - 32px)' })}
        <figcaption class="hero-split__sello"><strong>${s.sello[0]}</strong>${s.sello[1]}</figcaption>
      </figure>
    </div>
  </section>

  <section class="seccion seccion--compacta seccion--borde" id="que-es" aria-labelledby="titulo-que-es">
    <div class="contenedor dos-columnas">
      <div class="revelar">
        <p class="etiqueta"><span class="etiqueta__num">01</span> En palabras simples</p>
        <h2 class="titulo-l" id="titulo-que-es">${s.respuestaTitulo}</h2>
      </div>
      <div class="respuesta revelar" data-retraso="1">
        <p class="respuesta__titulo">Respuesta corta</p>
        ${s.respuesta}
      </div>
    </div>
  </section>

  <section class="seccion seccion--alterna" id="que-incluye" aria-labelledby="titulo-incluye">
    <div class="contenedor bloque-imagen bloque-imagen--invertido">
      <figure class="bloque-imagen__foto revelar">${foto(s.fotoIncluye[0], s.fotoIncluye[1])}</figure>
      <div class="bloque-imagen__texto revelar" data-retraso="1">
        <p class="etiqueta"><span class="etiqueta__num">02</span> Qué incluye</p>
        <h2 class="titulo-l" id="titulo-incluye">${s.incluyeTitulo}</h2>
        <ul class="lista-check">${s.incluye.map((i) => `<li>${i}</li>`).join('')}</ul>
      </div>
    </div>
  </section>

  <section class="seccion seccion--compacta seccion--oscura" id="sistema" aria-labelledby="titulo-sistema">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">03</span> Parte de un solo sistema</p>
        <h2 class="titulo-l" id="titulo-sistema">Este canal atrae. <em>El sistema convierte.</em></h2>
      </div>
      <ol class="rejilla rejilla--3 revelar">
        <li class="tarjeta"><span class="tarjeta__num" aria-hidden="true">01</span><h3 class="titulo-m">Atraer</h3><p>${s.sistema[0]}</p></li>
        <li class="tarjeta"><span class="tarjeta__num" aria-hidden="true">02</span><h3 class="titulo-m">Hacer seguimiento</h3><p>${s.sistema[1]}</p></li>
        <li class="tarjeta"><span class="tarjeta__num" aria-hidden="true">03</span><h3 class="titulo-m">Medir</h3><p>Ves cuántos clientes trae este canal y cuánto te venden.</p></li>
      </ol>
      <div class="enlaces-seccion">
        <a class="enlace-flecha" href="/implementacion-crm">Implementación de CRM</a>
        <a class="enlace-flecha" href="/revops">Cómo funciona el sistema</a>
      </div>
    </div>
  </section>

  <section class="seccion seccion--alterna" id="planes" aria-labelledby="titulo-planes">
    <div class="contenedor">
      <div class="encabezado-seccion encabezado-seccion--fila revelar">
        <div>
          <p class="etiqueta"><span class="etiqueta__num">04</span> Precios</p>
          <h2 class="titulo-l" id="titulo-planes">${s.planesTitulo}</h2>
        </div>
        <p class="entradilla">${s.planesTexto}</p>
      </div>
      <div class="revelar">
      ${planesHtml(s.cat)}
      </div>
      <p class="nota-precios">${NOTA_PRECIOS} <a href="/precios">Ver todos los precios</a>.</p>
    </div>
  </section>
${s.extra || ''}
  <section class="seccion" id="proceso" aria-labelledby="titulo-proceso">
    <div class="contenedor">
      <div class="encabezado-seccion revelar">
        <p class="etiqueta"><span class="etiqueta__num">05</span> Cómo trabajamos</p>
        <h2 class="titulo-l" id="titulo-proceso">${s.pasosTitulo || 'Así trabajamos, paso a paso'}</h2>
      </div>
      <ol class="pasos revelar">
        ${s.pasos.map(([t, d]) => `<li class="paso"><h3 class="titulo-m">${t}</h3><p>${d}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </section>

  <section class="seccion seccion--borde" id="preguntas" aria-labelledby="titulo-preguntas">
    <div class="contenedor dos-columnas dos-columnas--fija">
      <div>
        <p class="etiqueta"><span class="etiqueta__num">06</span> Preguntas frecuentes</p>
        <h2 class="titulo-l" id="titulo-preguntas">${s.faqTitulo}</h2>
        <div class="enlaces-seccion enlaces-seccion--columna">
          ${(s.enlacesFaq || [['/precios', 'Ver todos los precios'], ['/asesoria-gratuita', 'Pedir diagnóstico gratis']]).map(([r, t]) => `<a class="enlace-flecha" href="${r}">${t}</a>`).join('\n          ')}
        </div>
      </div>
      <div class="faq">
${faqHtml('faq-servicio', s.faq)}
      </div>
    </div>
  </section>
${ctaFinal({ etiqueta: 'Kairos · Marketing, ventas y números', titulo: s.cta.titulo, texto: s.cta.texto, textoWa: s.textoWa })}
`;
  return { meta, cuerpo };
}
