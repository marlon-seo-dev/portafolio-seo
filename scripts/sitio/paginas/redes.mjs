import { paginaServicio } from '../plantilla-servicio.mjs';
import { pesos, desde, PLANES } from '../comun.mjs';

const P = PLANES.redes.planes;

export const { meta, cuerpo } = paginaServicio({
  ruta: '/manejo-de-redes-sociales',
  titulo: 'Manejo de Redes Sociales: Precios 2026 | Kairos',
  descripcion: 'Manejo de redes sociales para emprendedores desde $249.000 al mes: diseño, textos, calendario y programación en Instagram y Facebook, sin permanencia mínima.',
  miga: 'Manejo de redes sociales',
  cat: 'redes',
  nombreServicio: 'Manejo de redes sociales para emprendedores',
  tipoServicio: 'Gestión de redes sociales',
  descripcionServicio: 'Planeación, diseño, redacción y programación mensual de contenido para Instagram y Facebook de emprendedores y pymes.',
  textoWa: 'Hola Kairos, quiero cotizar el manejo de redes sociales de mi negocio.',
  palabra: 'REDES',
  etiqueta: 'Canal · Instagram y Facebook',
  h1: 'Manejo de redes sociales <em>para emprendedores</em>',
  entradilla: 'Calendario, diseño, textos y programación de tu Instagram y Facebook, cada mes y sin permanencia.',
  foto: ['manejo-redes-sociales-celular', 'Celular con las aplicaciones de redes sociales de un emprendimiento'],
  sello: [`Desde ${pesos(desde('redes'))}`, 'al mes, sin permanencia'],
  insignias: ['Calendario mensual', 'Diseño y textos', 'Sin permanencia mínima'],
  respuestaTitulo: '¿Qué incluye el manejo de redes sociales?',
  respuesta: `<p><strong>Es el servicio en el que nos encargamos de tu contenido de Instagram y Facebook cada mes:</strong> calendario, diseño, textos y programación. En Kairos cuesta desde ${pesos(P[0].precio)} al mes y se renueva mes a mes, sin permanencia mínima.</p>`,
  incluyeTitulo: 'Tus redes activas todo el mes',
  incluye: ['Calendario de contenido mensual', 'Diseño de publicaciones (e historias en Redes Plus)', 'Textos y hashtags para cada publicación', 'Programación en Instagram y Facebook', 'Optimización de tu perfil (en Redes Plus)', 'Reporte mensual con lo que funcionó'],
  fotoIncluye: ['creacion-de-contenido-redes', 'Emprendedora grabando contenido para sus redes sociales'],
  sistema: ['Publicaciones constantes que invitan a escribirte por WhatsApp.', 'Quien escribe entra a tu CRM con su etapa de venta y una tarea de seguimiento.'],
  planesTitulo: 'Precios de manejo de redes sociales',
  planesTexto: 'Dos planes mensuales. Puedes cambiar de plan o pausar al mes siguiente.',
  pasos: [
    ['Revisión de tu perfil', 'Vemos tus redes y lo que vende tu negocio.'],
    ['Calendario del mes', 'Te proponemos temas y fechas.'],
    ['Diseño y textos', 'Creamos el contenido y tú lo apruebas.'],
    ['Programación y reporte', 'Programamos todo y al cierre te enviamos el reporte.'],
  ],
  faqTitulo: 'Preguntas frecuentes sobre manejo de redes',
  faq: [
    ['¿Cuánto cuesta el manejo de redes sociales en Colombia?', `En Kairos el plan Redes Básico cuesta ${pesos(P[0].precio)} al mes (8 publicaciones) y Redes Plus ${pesos(P[1].precio)} al mes (12 publicaciones y 8 historias). Lo comparamos con el costo de un empleado en la guía <a href="/guias/cuanto-cobra-un-community-manager-en-colombia">cuánto cobra un community manager en Colombia</a>.`],
    ['¿Responden los mensajes de mis clientes?', 'Los mensajes los respondes tú, que conoces tu negocio y tus precios del día. Lo que sí hacemos es organizar ese seguimiento con un <a href="/implementacion-crm">CRM</a>, para que ningún mensaje se quede sin respuesta.'],
    ['¿El plan incluye pauta o anuncios pagados?', 'La pauta es el dinero que se le paga a Meta para mostrar tus publicaciones a más gente, y la decides tú. Te recomendamos qué publicaciones pautar y con qué presupuesto empezar.'],
    ['¿En qué redes sociales trabajan?', 'Instagram y Facebook. Si tu negocio necesita TikTok u otra red, escríbenos y lo revisamos.'],
    ['¿Tengo que darles mi contraseña?', 'No. Te pedimos acceso como colaborador desde Meta Business Suite, así nunca compartes tu contraseña y puedes quitarnos el acceso cuando quieras.'],
  ],
  cta: { titulo: '¿Dejamos tus redes <em>en buenas manos</em>?', texto: 'Escríbenos con el enlace de tu Instagram y te decimos qué plan le conviene a tu negocio.' },
});
