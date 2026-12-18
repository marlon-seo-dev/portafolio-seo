# Kairos — sitio web

Página de Kairos: <https://portafolio-seo.pages.dev>

**Posicionamiento:** "Conectamos tu marketing, tus ventas y tus números alrededor de tu cliente." Kairos es un servicio de RevOps para emprendedores y pymes. Su mensaje es "La IA automatiza. La relación con tu cliente la diseñamos contigo."

- **El centro del sistema:** implementación y manejo de CRM (HubSpot CRM gratis), con los paquetes Ordena, Conecta y Escala.
- **Los canales** (cómo atraemos clientes): diseño, redes, páginas web, SEO y AEO.
- **"Números"** son métricas comerciales: ventas, ticket promedio, recompra, costo por cliente, rentabilidad por cliente y proyección. No son contabilidad, impuestos ni asesoría financiera.

## Arquitectura

| URL | Papel |
|---|---|
| `/` | El sistema completo: diagrama, antes/después, diagnóstico de 3 preguntas, paquetes y canales |
| `/revops` | Qué es RevOps, las cinco etapas y las métricas que medimos |
| `/implementacion-crm` | Servicio protagonista: CRM, ventas por WhatsApp y paquetes |
| `/servicios` | "Canales": los cinco canales y cómo llenan el CRM |
| `/diseno-de-piezas-publicitarias`, `/manejo-de-redes-sociales`, `/paginas-web-economicas`, `/posicionamiento-seo`, `/aeo-geo` | Cada canal enlaza a `/revops` y a `/implementacion-crm` |
| `/precios` | Paquetes de CRM (a cotizar), diagnóstico y precios de los canales |
| `/nosotros`, `/asesoria-gratuita`, `/guias/*` | Empresa, diagnóstico gratis y guías |

Menú: Cómo funciona · CRM · Canales · Precios · Guías · Nosotros, más el botón de WhatsApp. Máximo 6 enlaces.

## Cómo funciona

- Las páginas **se generan** con Node a partir de los módulos de `scripts/sitio/`. Los `.html` de la raíz y de `guias/` son el resultado: **no se editan a mano**, porque se sobrescriben cada vez que se genera.
- Con cada push a `main`, Cloudflare Pages publica la carpeta tal cual, sin paso de compilación. Por eso los `.html` generados también se suben a GitHub.
- La página no usa plugins ni librerías: HTML, un archivo CSS y un archivo JS.

## Carpetas

```
├── index.html, precios.html, …        ← generados (no editar)
├── guias/                             ← guías generadas (no editar)
├── assets/
│   ├── css/style.css                  ← todos los estilos (colores y medidas al inicio)
│   ├── js/main.js                     ← menú, animaciones, barra de marcas, pestañas de precios, diagnóstico, formulario
│   ├── fonts/                         ← tipografías propias
│   └── images/
│       ├── fotos/                     ← fotos de Unsplash en WebP (800, 1200 y 1600 px)
│       ├── marcas/                    ← logos de clientes (transparentes, 200 px)
│       ├── certificaciones/           ← certificados del director, insignias y logos de los emisores
│       └── kairos-*, marlon-herrera-* ← logo, favicon, íconos y fotos de Marlon
├── scripts/
│   ├── sitio/
│   │   ├── generar.mjs                ← construye todas las páginas y sitemap.xml
│   │   ├── validar.mjs                ← revisión SEO antes de publicar
│   │   ├── comun.mjs                  ← piezas compartidas: precios, marcas, menú, pie, <head> y datos para Google (JSON-LD)
│   │   ├── plantilla-servicio.mjs     ← plantilla de los canales (diseño, redes, web, SEO, AEO)
│   │   └── paginas/*.mjs              ← contenido de cada página, una por archivo
│   ├── herramientas/logos/            ← prepara los logos de clientes
│   └── indexnow.mjs                   ← avisa a Bing (y a ChatGPT y Copilot) de los cambios
├── functions/api/enviar-asesoria.js   ← envía a tu correo el formulario de asesoría gratuita
├── _headers, _redirects               ← caché, seguridad y redirecciones 301 (Cloudflare)
├── sitemap.xml                        ← generado
├── llms.txt, robots.txt, manifest.json
└── marketing/                         ← solo en tu PC (no se sube): plan off-page, créditos de fotos, logos originales
```

Qué módulo genera cada página está en la lista `PAGINAS` de `scripts/sitio/generar.mjs`.

## Comandos

Desde la carpeta del proyecto, en la terminal de VS Code:

| Para qué | Comando |
|---|---|
| Generar todas las páginas y el sitemap | `node scripts/sitio/generar.mjs` |
| Revisar el SEO (debe terminar sin errores) | `node scripts/sitio/validar.mjs` |
| Ver la página en tu PC (abre http://localhost:8788) | `npx wrangler@4 pages dev . --port 8788` |
| Avisar a Bing de todas las URLs (con la página ya publicada) | `node scripts/indexnow.mjs` |
| Avisar solo de algunas URLs | `node scripts/indexnow.mjs / /precios` |

En Git Bash, las rutas que empiezan con `/` se dañan: escribe `MSYS_NO_PATHCONV=1` antes del comando de IndexNow. En PowerShell no hace falta.

## Cómo publicar un cambio

1. Edita el módulo que corresponde (ver la tabla de abajo).
2. Ejecuta `node scripts/sitio/generar.mjs` y luego `node scripts/sitio/validar.mjs`.
3. Haz commit y push a `main` desde VS Code. Cloudflare publica en uno o dos minutos.
4. Con el cambio ya en vivo, ejecuta IndexNow. En Google, para páginas nuevas o cambios grandes: Search Console → Inspección de URLs → Solicitar indexación.

## Sistema visual

- **Colores**: azul marino `#041238`, rojo `#AC2A14`, blanco y grises. Para texto rojo sobre azul marino se usa `--rojo-sobre-oscuro` (`#E5532F`, contraste 4.8:1); el rojo de la marca queda para botones, curvas, la barra de anuncio y bloques de color.
- **Tipografía**: solo Schibsted Grotesk (la serif se retiró). Titulares extra gruesos y apretados; etiquetas en mayúsculas con espaciado de 0.2em.
- **Ritmo de secciones**: héroe azul marino (con las migas en la misma banda) → blanco → gris → bloque rojo de llamada a la acción → pie azul. Cada página tiene al menos una sección oscura y una de color.
- **Un solo recurso de resaltado**: el trazo rojo dibujado a mano bajo la palabra clave del H1.
- **Tarjetas**: blancas, borde de 1 px, radio de 14 px y sombra sutil que crece al pasar el mouse (`--radio-tarjeta`, `--sombra-tarjeta`).
- **Movimiento**: solo al cargar o al pasar el mouse, nunca en bucle (salvo la barra de marcas), y desactivado con "reducir movimiento".

## Dónde se cambia cada cosa

| Quiero cambiar… | Dónde |
|---|---|
| Un precio o un plan de los canales | `PLANES` en `scripts/sitio/comun.mjs`. Se actualiza en todas las páginas y en los datos para Google |
| Los paquetes de CRM (Ordena, Conecta, Escala) | `PAQUETES` en `comun.mjs`. Hoy van "a cotizar" y sin `Offer` en el JSON-LD. Cuando tengan precio real, agrégalo allí y en el `Service` de `paginas/crm.mjs` |
| Las 5 etapas del sistema (línea de pasos, frases de máx. 8 palabras) | `ETAPAS` en `comun.mjs` |
| Mockup del embudo de ventas del héroe (inicio y /revops; texto de ejemplo con `aria-hidden`) | `mockupProducto()` y `MOCKUP_COLUMNAS` en `comun.mjs` |
| Íconos de trazo (24 px, grosor 1.75) | `TRAZOS` e `icono(nombre)` en `comun.mjs` |
| Palabra gigante de fondo de cada héroe | `palabraFondo('TEXTO')` en el héroe de cada página; en los canales, el campo `palabra` |
| Carrusel de fotos del héroe del inicio (3 imágenes, textos alternativos y nombres del indicador) | `CARRUSEL` en `paginas/inicio.mjs`; movimiento y pausas en `assets/js/main.js` (bloque CARRUSEL DEL HÉROE); encuadre por imagen en `style.css` (`.carrusel__img--…`). Si cambias las fotos, actualiza también su lista en `generar.mjs` (sitemap de imágenes) |
| Subrayado a mano del titular | automático en el `<em>` del H1 (`resaltarH1` en `comun.mjs`); a mano con `resaltado('texto')` |
| Barra roja de anuncio | `cabecera()` en `comun.mjs`; se cierra con `main.js` (preferencia en `localStorage`) |
| Bloques de "Para quién trabajamos" | `SECTORES` en `paginas/inicio.mjs` |
| Foto recortada del director ("Quién está detrás") | `FOTO_DIRECTOR` en `paginas/inicio.mjs` (vacía: solo se ve la forma roja) |
| Las preguntas del diagnóstico | `PREGUNTAS_DX` en `comun.mjs`; la lógica de la recomendación está en `assets/js/main.js` |
| El número de WhatsApp | `WA` en `comun.mjs` |
| El menú | `NAV` en `comun.mjs` |
| El pie de página | `pie()` en `comun.mjs` |
| Los logos de clientes | `MARCAS` en `comun.mjs` (ver "Agregar un logo de cliente") |
| Las certificaciones del director | `CREDENCIALES` en `comun.mjs` (ver "Agregar un certificado") |
| El texto de una página | su módulo en `scripts/sitio/paginas/` |
| Las guías destacadas del inicio | `GUIAS` en `paginas/inicio.mjs` |
| Colores, tipografías y espacios | las variables del inicio de `assets/css/style.css` (`--acento`, `--tinta`, …) |
| La fecha de última modificación | `HOY` en `comun.mjs`. Cámbiala solo cuando cambie el contenido de verdad |
| `llms.txt` (resumen para las IA) | se edita a mano: actualiza la fecha y los datos si cambian precios, servicios o clientes |

## Tareas frecuentes

### Agregar un logo de cliente

1. Guarda la imagen que te mandó el cliente en `marketing/logos-clientes/`.
2. Solo la primera vez en cada PC: `npm install --prefix scripts/herramientas/logos`
3. Ejecuta `node scripts/herramientas/logos/nuevo-logo.mjs marketing/logos-clientes/<archivo> "<Nombre de la marca>"`
4. Mira la vista previa en `scripts/herramientas/logos/vistas/`. Si el comando muestra avisos (fondo oscuro, letras blancas, logo muy ancho), el logo necesita una receta a mano como las de `recetas-clientes.mjs`.
5. Pega en `MARCAS` la línea que imprime el comando. Agrega el nombre en "Algunos clientes" de `llms.txt`. Después: generar, validar y push.

El logo sale en el inicio, en Nosotros y en la ficha "Algunos clientes".

### Agregar un certificado

Los certificados salen en Nosotros (`#certificaciones`), en la franja del inicio y de las páginas de SEO y AEO, en la caja de autor de las guías y en los datos para Google (`hasCredential`). Todo sale de `CREDENCIALES`.

1. Convierte el PDF en imagen. **Publica solo la imagen, nunca el PDF.** Antes de publicarla, difumina las firmas (son de otras personas y se pueden copiar para falsificar documentos) y cualquier dato privado: apellidos que no uses en el sitio, cédula, correo o teléfono. Agrega la marca de agua "Kairos · portafolio-seo.pages.dev", para que nadie reutilice el certificado como propio.
2. Guarda en `assets/images/certificaciones/` dos WebP del certificado, `<nombre>-640.webp` y `<nombre>-1280.webp`, más la insignia o el logo del emisor (112 px de alto, fondo transparente). Pon el emisor y "marlon-herrera" en el nombre del archivo.
3. Agrega la credencial a `CREDENCIALES` con los datos tal como dicen en el documento: nombre, tipo (Certificación, Diploma de realización, Certificado de asistencia…), emisor, fechas, código y enlace de verificación si lo tiene.
4. Agrégala también en "Formación y certificaciones" de `llms.txt`. Después: generar, validar y push.

Cuando una certificación vence, sale sola de las franjas y la tarjeta dice "Venció el…". Al renovarla, cambia las fechas y sube la imagen nueva con otro nombre.

### Agregar una guía

1. En `scripts/sitio/paginas/`, copia una guía parecida (por ejemplo `guia-maps.mjs`) con un nombre nuevo y cambia sus datos: ruta, título (máximo 60 caracteres), descripción (110 a 160), preguntas frecuentes…
2. Regístrala en `PAGINAS` de `generar.mjs`, con su imagen para el sitemap.
3. Agrégala a `GUIAS` en `paginas/guias.mjs` (índice de guías).
4. Foto: WebP en `assets/images/fotos/` con versiones `-800` y `-1200`, y su crédito en `marketing/creditos-imagenes.md`.
5. Generar, validar, push, IndexNow y solicitar la indexación en Search Console.

### Cambiar o quitar una URL

Nunca borres una URL que Google ya conoce. Agrega una redirección en `_redirects`, con y sin `.html`:

```
/ruta-vieja        /ruta-nueva  301
/ruta-vieja.html   /ruta-nueva  301
```

### Cambiar una imagen o un logo

Los navegadores guardan las imágenes 30 días (`_headers`). Usa siempre un **nombre de archivo nuevo**; con el mismo nombre, muchos visitantes seguirán viendo la imagen vieja. El CSS y el JS no tienen ese problema.

## Reglas para no romper nada

- No edites los `.html` generados ni `sitemap.xml`.
- Cada página lleva un solo H1, título de máximo 60 caracteres, descripción de 110 a 160 y preguntas frecuentes visibles iguales a las del JSON-LD. El validador lo revisa.
- **Menos texto.** El validador también exige:
  - un H1 de máximo 10 palabras;
  - en el primer pantallazo, un subtítulo de máximo 20 palabras y un solo botón (lo demás, como enlace de texto);
  - una respuesta corta de máximo 50 palabras;
  - ningún párrafo de más de 60 palabras;
  - máximo 5 preguntas frecuentes por página.

  Si una idea no cabe, pásala a tarjetas, pasos o una lista.
- No se inventan clientes, testimonios, resultados, cifras ni precios. No se prometen posiciones ni ventas: se describen entregables.
- Enlaces internos sin `.html`: `/servicios`, no `/servicios.html`.
- No quites de la plantilla Google Tag Manager (verifica la propiedad en Search Console) ni Microsoft Clarity.
- Fotos solo con licencia libre (Unsplash) y con su crédito. Nunca de Pinterest ni de la competencia, y nunca copiar textos de otros sitios.
- No borres `a8d4ce5375174b71a99434caa311a934.txt` ni `7f2d1fd4d16ec4e2a9e26c8b76d38b77.txt`: son las claves de IndexNow.
- **Todo lo que está en el repositorio se publica en la web**, incluido este archivo. No guardes aquí contraseñas ni datos privados: van en las variables de Cloudflare o en `marketing/`.

## Formulario de asesoría

`functions/api/enviar-asesoria.js` recibe el formulario de `/asesoria-gratuita` y lo envía a tu correo con [Resend](https://resend.com) (plan gratis). Necesita la variable `RESEND_API_KEY` en Cloudflare: tu proyecto → Settings → Environment variables, guardada como **Secret**.

## Copia de seguridad

La carpeta `marketing/` no se sube a GitHub para que no quede publicada. Cópiala a Google Drive u OneDrive cada vez que cambie: tiene el plan off-page, los créditos de las fotos y los logos originales de los clientes.
