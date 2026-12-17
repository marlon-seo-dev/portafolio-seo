import { paginaServicio } from '../plantilla-servicio.mjs';
import { pesos, desde, PLANES } from '../comun.mjs';

const P = PLANES.diseno.planes;

export const { meta, cuerpo } = paginaServicio({
  ruta: '/diseno-de-piezas-publicitarias',
  titulo: 'Diseño de Piezas Publicitarias desde $35.000 | Kairos',
  descripcion: 'Diseño de piezas publicitarias para redes sociales: posts, historias, flyers y banners profesionales para emprendedores desde $35.000, con entrega en 48 horas.',
  miga: 'Diseño de piezas publicitarias',
  cat: 'diseno',
  nombreServicio: 'Diseño de piezas publicitarias para redes sociales',
  tipoServicio: 'Diseño gráfico publicitario',
  descripcionServicio: 'Diseño de publicaciones, historias, flyers y banners para emprendedores y pymes, con la identidad de la marca y archivos listos para publicar o imprimir.',
  textoWa: 'Hola Kairos, quiero cotizar diseño de piezas publicitarias para mi negocio.',
  palabra: 'DISEÑO',
  etiqueta: 'Canal · Diseño gráfico para redes',
  h1: 'Diseño de piezas publicitarias <em>para redes sociales</em>',
  entradilla: 'Publicaciones, historias, flyers y banners con tu logo y tus colores, listos para publicar o imprimir.',
  foto: ['disenador-grafico-escritorio', 'Diseñador gráfico creando piezas publicitarias para redes sociales en su escritorio'],
  sello: [`Desde ${pesos(desde('diseno'))}`, 'entrega en 48 horas hábiles'],
  insignias: ['Posts e historias', 'Flyers y banners', '2 rondas de ajustes'],
  respuestaTitulo: '¿Qué es una pieza publicitaria?',
  respuesta: `<p><strong>Una pieza publicitaria es un diseño hecho para comunicar tu oferta y vender:</strong> una publicación, una historia, un flyer o un banner. En Kairos la diseñamos con tu logo, tus colores y un mensaje claro, desde ${pesos(P[0].precio)} la pieza.</p>`,
  incluyeTitulo: 'Piezas para cada lugar donde te ven',
  incluye: ['Publicaciones para Instagram, Facebook y TikTok', 'Historias en formato vertical', 'Flyers para imprimir o compartir por WhatsApp', 'Banners para tu página web o tus portadas', 'Tu logo, tus colores y tu tipografía', 'Archivos PNG, JPG o PDF listos para usar'],
  fotoIncluye: ['diseno-piezas-publicitarias', 'Paleta de colores, tableta de diseño y computador para crear piezas publicitarias'],
  sistema: ['Cada pieza lleva una sola acción: escribirte por WhatsApp o dejar sus datos.', 'Quien responde queda en tu CRM con la promoción que lo trajo.'],
  planesTitulo: 'Precios de diseño de piezas publicitarias',
  planesTexto: 'Una pieza suelta o un paquete. Mientras más piezas, menor el precio por pieza.',
  pasos: [
    ['Nos cuentas tu idea', 'Por WhatsApp: el texto, tu logo y ejemplos que te gusten.'],
    ['Primera versión', 'Diseñamos la pieza con tu identidad.'],
    ['Ajustes', 'Dos rondas incluidas para dejarla como la quieres.'],
    ['Entrega', 'Archivos listos para publicar o imprimir.'],
  ],
  faqTitulo: 'Preguntas frecuentes sobre diseño de piezas',
  faq: [
    ['¿Cuánto cuesta diseñar una publicación para redes sociales?', `En Kairos una pieza (publicación, historia, flyer o banner) cuesta ${pesos(P[0].precio)}. El Pack Emprende de 4 piezas cuesta ${pesos(P[1].precio)} y el Pack Marca Activa de 8 piezas y una portada, ${pesos(P[2].precio)}.`],
    ['¿Qué necesito enviar para empezar?', 'Tu logo, el texto o la promoción que quieres comunicar, tus fotos si las tienes y, si quieres, ejemplos de diseños que te gusten.'],
    ['¿De dónde salen las imágenes de las piezas?', 'Usamos tus propias fotos o imágenes de bancos con licencia libre para uso comercial, para que tu marca no tenga problemas de derechos de autor.'],
    ['¿Puedo pedir cambios?', 'Sí. Cada pieza incluye dos rondas de ajustes. Si necesitas más cambios después, los cotizamos antes de hacerlos.'],
    ['¿En qué formatos entregan los archivos?', 'En PNG o JPG listos para redes sociales, y en PDF cuando la pieza es para imprimir. Si necesitas otro formato, nos dices.'],
  ],
  cta: { titulo: '¿Diseñamos tu <em>próxima pieza</em>?', texto: 'Cuéntanos qué quieres comunicar. Una pieza puede estar lista en 48 horas hábiles.' },
});
