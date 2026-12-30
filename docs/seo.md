# Auditoría e implementación SEO de INOCUAR

## Alcance y estado

Proyecto revisado: `C:/Users/siadeveloper3/Downloads/Inocuar`.
Dominio canónico: <https://inocuar-blond.vercel.app/>.
Páginas indexables actuales: inicio y contacto. La página de error queda excluida.

La implementación está terminada y comprobada localmente sobre la compilación
estática. No se ha publicado desde esta sesión ni se ha accedido a una cuenta de
Search Console. El dominio público consultado durante la auditoría mostraba otra
versión del sitio; sus resultados no se atribuyen a esta carpeta.

## Hallazgos y cambios

| Área                    | Situación inicial en esta carpeta                         | Resultado implementado                                                             |
| ----------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Dominio                 | Astro sin `site`                                          | Origen HTTPS configurado y sustituible por `SITE_URL`                              |
| Canonical               | Ausente                                                   | Una URL absoluta limpia por página, sin parámetros del cotizador ni campañas       |
| Títulos y descripciones | Generales                                                 | Textos propios para inicio y contacto, con intención de servicio y cobertura local |
| Idioma                  | `es`                                                      | `es-CO`, coherente con el contenido y `og:locale`                                  |
| Rastreo                 | Sin robots ni sitemap                                     | `robots.txt`, `sitemap-index.xml` y sitemap de las páginas indexables              |
| Previews                | Sin política diferenciada                                 | `noindex, follow` en Vercel Preview o con `SITE_NOINDEX=true`, sin sitemap         |
| Redes sociales          | Open Graph parcial                                        | Título, descripción, URL, marca e imagen JPEG 1200 × 630, además de Twitter Cards  |
| Marca                   | Favicon apuntando a `/Marca/Logo_Master.png`, inexistente | Favicon real, icono Apple 180 × 180 y logo público con contraste                   |
| Datos estructurados     | Ausentes                                                  | JSON-LD de LocalBusiness, WebSite, WebPage/ContactPage y catálogo de 13 Service    |
| Información local       | Repartida en componentes                                  | Dirección y teléfono centralizados; teléfono también visible en el footer          |
| Servicios               | Tarjetas sin identificador de destino                     | Anclas estables para cada servicio, enlazadas desde el catálogo estructurado       |
| Contenido               | Explicación comercial y catálogo                          | Cobertura local más explícita y cinco preguntas útiles visibles y accesibles       |
| Error 404               | Página genérica de Astro                                  | 404 propio, estado HTTP real y `noindex`, sin canonical hacia inicio               |
| Fuentes                 | Descubrimiento mediante CSS                               | Preload de las dos fuentes locales que ya utiliza el diseño                        |
| Formulario              | WhatsApp dependía de un bloque retirado de contacto       | URL del envío configurada directamente desde el número oficial                     |
| Verificación            | Sin pruebas SEO                                           | Ocho pruebas de integración y dos escenarios de indexación de previews             |

## Contenido y datos

Se conserva el diseño, sus títulos visuales y la navegación. Se mejora el texto
visible de cobertura en Medellín y Bogotá y la información necesaria para cotizar.
Las preguntas se muestran mediante `details` nativos, también sin JavaScript.

Los datos estructurados describen únicamente contenido existente: marca,
dirección de Medellín que ya figuraba en el footer, número de WhatsApp, perfiles
sociales, cobertura y catálogo. No se añadieron horarios, coordenadas, precios,
reseñas, puntuaciones ni acreditaciones nuevas. Las fotografías generadas siguen
siendo recursos de presentación, no pruebas de trabajos de clientes.

La dirección se centraliza en `src/data/business.ts`. Los cambios de oficina,
cobertura o perfiles sociales deben hacerse allí. El teléfono respeta
`PUBLIC_WHATSAPP_NUMBER`.

Las 13 tarjetas de servicio están presentes en el HTML del inicio, con texto,
imágenes, atributos alternativos y enlaces rastreables. Una ancla no constituye
una página indexable adicional. Para desarrollar búsquedas específicas por
servicio en una siguiente fase, conviene preparar páginas propias con alcance,
condiciones y evidencia reales y diferenciados; no duplicar la misma página
cambiando unas palabras.

## Verificación realizada

- `npm run check`: sin errores ni warnings; permanecen avisos informativos de
  APIs de iconos y estilos de compatibilidad preexistentes.
- `npm run build`: compilación estática correcta, incluidos robots, sitemap y 404.
- `npm run test:seo`: ocho pruebas aprobadas.
- `npm run test:preview`: dos compilaciones verificadas; una con bloqueo explícito
  de indexación y otra simulando `VERCEL_ENV=preview`.

Las pruebas cubren metadatos sin JavaScript; títulos y descripciones distintos;
canonical limpio; consulta con servicio preseleccionado; sitemap sin 404 ni
parámetros; JSON-LD y sus destinos; imágenes, logo y favicon disponibles; enlaces
internos y anclas; error HTTP 404; ausencia de desbordamiento horizontal en 320,
390, 768, 1024, 1440 y 1920 px; validación de ciudad; navegación entre pasos,
persistencia de datos y mensaje final correcto para WhatsApp.

No se atribuye una puntuación Lighthouse, una validación remota de Google ni
Core Web Vitals de usuarios reales a estas comprobaciones locales.

## Mantenimiento

```bash
npm install
npm run check
npm run build
npm run test:seo
npm run test:preview
```

Para instalar el navegador de las pruebas en una máquina nueva:

```bash
npx playwright install chromium
```

Los assets sociales se incluyen en `public/images/`. Si cambia el logo maestro:

```bash
npm run prepare:seo-assets
npm run build
```

La generación usa `src/assets/brand/inocuar-master.png`. El logo público conserva
sus colores y añade fondo oscuro para mantener el contraste del texto blanco.

Variables de entorno:

| Variable                          | Uso                                                                   |
| --------------------------------- | --------------------------------------------------------------------- |
| `SITE_URL`                        | Origen público HTTPS; por defecto `https://inocuar-blond.vercel.app/` |
| `SITE_NOINDEX`                    | `true` para copias de prueba, `false` en producción                   |
| `PUBLIC_WHATSAPP_NUMBER`          | Número internacional, sin espacios ni `+`                             |
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | Token de verificación HTML de Search Console, cuando esté disponible  |

Las páginas de preview siguen permitiendo el rastreo para que el robot pueda
leer `noindex`; no se utiliza un bloqueo en robots que impida leer esa señal.
El sitemap de producción contiene solo las dos URLs canónicas. No incluye
parámetros del formulario, la página 404 ni las vistas previas.

## Después de publicar

1. Desplegar la compilación de este proyecto en el dominio configurado.
2. Verificar inicio, contacto, 404, `robots.txt`, `sitemap-index.xml`, logo,
   favicon e imagen social en el dominio público, sin protección por contraseña.
3. Verificar la propiedad en Google Search Console mediante DNS o añadiendo el
   token a `PUBLIC_GOOGLE_SITE_VERIFICATION` y reconstruyendo.
4. Enviar `https://inocuar-blond.vercel.app/sitemap-index.xml` y usar Inspección
   de URLs para inicio y contacto. El rastreo y la indexación los decide Google.
5. Revisar los datos publicados con Rich Results Test y Schema Markup Validator.
6. Si este despliegue sustituye la versión actualmente publicada con más rutas,
   preparar antes un mapa de redirecciones 301/308 para cada URL que tenga un
   equivalente real. No redirigir indiscriminadamente todas las 404 al inicio.
7. Mantener coherentes nombre, dirección, teléfono y cobertura con Google Business
   Profile. Revisar consultas, clics e indexación en Search Console y los datos de
   Core Web Vitals cuando haya tráfico suficiente.

No se garantiza una posición concreta ni que Google muestre todos los datos
estructurados. El trabajo deja resueltas las condiciones técnicas comprobables
del sitio actual; la presencia local también depende de contenido real, demanda,
reputación, enlaces y mantenimiento de la propiedad de Google.

## Fuentes de referencia

- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Canonical y consolidación de URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Datos estructurados de negocio local](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Datos de organización](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [Nombre del sitio](https://developers.google.com/search/docs/appearance/site-names)
- [SEO de imágenes](https://developers.google.com/search/docs/appearance/google-images)
- [Integración oficial sitemap de Astro](https://docs.astro.build/en/guides/integrations-guide/sitemap/)

## Rutas inexistentes y barra final

Astro acepta URLs con y sin barra final en desarrollo y preview mediante
`trailingSlash: 'ignore'`. Esto permite que ambas formas de una ruta inexistente
muestren la página 404 de INOCUAR en lugar del diagnóstico interno de Astro.
Las URLs canónicas y el sitemap conservan la barra final; `vercel.json` mantiene
la normalización de producción. Se verificaron rutas inexistentes con barra,
sin barra y con extensión `.html`, conservando estado HTTP 404 y `noindex`.
