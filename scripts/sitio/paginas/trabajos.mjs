// Trabajos: qué hicimos para cada cliente, con capturas reales (datos en TRABAJOS, comun.mjs).
import { palabraFondo, B, HOY, ID, entidad, migas, migasHtml, foto, OG_MARCA, ctaFinal, seccionMarcas, TRABAJOS } from '../comun.mjs';

const RUTA = '/trabajos';
const TITULO = 'Trabajos: Páginas Web para Negocios de Bogotá | Kairos';
const DESC = 'Trabajos reales de Kairos para negocios de Bogotá: la página web, el SEO local y el kit de logo de Arepa Mía, y la página web con catálogo de London Urus.';

export const meta = {
  ruta: RUTA, titulo: TITULO, descripcion: DESC, ...OG_MARCA,
  ogTitulo: 'Trabajos de Kairos para emprendedores y pymes',
  graph: [
    ...entidad(),
    { '@type': 'CollectionPage', '@id': `${B}${RUTA}#webpage`, url: `${B}${RUTA}`, name: TITULO, description: DESC, isPartOf: { '@id': ID.web }, publisher: { '@id': ID.org }, breadcrumb: { '@id': `${B}${RUTA}#migas` }, mainEntity: { '@type': 'ItemList', itemListElement: TRABAJOS.map((t, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'CreativeWork', name: `${t.cliente}: ${t.tipo.toLowerCase()}`, description: t.negocio, image: `${B}/assets/images/fotos/${t.fotos[0][0]}-1200.webp`, url: t.url || `${B}${RUTA}#${t.id}`, creator: { '@id': ID.org } } })) }, dateModified: HOY, inLanguage: 'es-CO' },
    migas(RUTA, [['Inicio', '/'], ['Trabajos', RUTA]]),
  ],
};

const caso = (t, i) => `
  <section class="seccion caso${i % 2 ? ' seccion--gris' : ''}" id="${t.id}" aria-labelledby="titulo-${t.id}">
    <div class="contenedor">
      <div class="caso__fotos caso__fotos--${t.fotos.length} revelar">
        ${t.fotos.map(([img, alt], n) => `<figure>${foto(img, alt, { sizes: n === 0 ? '(min-width: 900px) 820px, calc(100vw - 32px)' : '(min-width: 900px) 400px, 50vw' })}</figure>`).join('\n        ')}
      </div>
      <div class="caso__texto">
        <div class="revelar">
          <p class="etiqueta"><span class="etiqueta__num">0${i + 1}</span> ${t.cliente}</p>
          <h2 class="titulo-l" id="titulo-${t.id}">${t.titulo}</h2>
          <p class="entradilla">${t.negocio}</p>
          <div class="enlaces-seccion">
            ${t.url ? `<a class="enlace-flecha" href="${t.url}" target="_blank" rel="noopener">${t.urlTexto}</a>` : ''}
            <a class="enlace-flecha" href="${t.canal[0]}">Ver el canal: ${t.canal[1]}</a>
          </div>
        </div>
        <div class="revelar" data-retraso="1">
          <h3 class="caso__subtitulo">Lo que hicimos</h3>
          <ul class="lista-check">${t.hicimos.map((h) => `<li>${h}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
  </section>`;

export const cuerpo = `${migasHtml([['Inicio', '/'], ['Trabajos', RUTA]])}

  <section class="hero-interno hero-oscuro hero-trabajos" id="inicio" aria-labelledby="titulo-principal">
    ${palabraFondo('TRABAJOS')}
    <div class="contenedor">
      <p class="etiqueta">Trabajos</p>
      <h1 class="titulo-xl hero-interno__titulo-ancho" id="titulo-principal">Trabajos reales <em>para negocios reales</em></h1>
      <p class="entradilla">Mira cómo una marca, su página y su WhatsApp empiezan a trabajar juntos.</p>
      <ul class="hero-trabajos__indice">${TRABAJOS.map((t) => `<li><a href="#${t.id}">${t.cliente}<span>${t.tipo}</span></a></li>`).join('')}</ul>
    </div>
  </section>
${TRABAJOS.map(caso).join('\n')}
${seccionMarcas()}
${ctaFinal({ etiqueta: 'El próximo puede ser el tuyo', titulo: '¿Qué necesita <em>tu negocio</em>?', texto: 'Cuéntanos qué vendes y cómo te escriben tus clientes. Te respondemos con una propuesta clara y un precio cerrado.', textoWa: 'Hola Kairos, vi sus trabajos y quiero algo así para mi negocio.' })}
`;
