# Inocuar Web

Sitio corporativo de Inocuar, enfocado en la gestión de limpieza y desinfección de plantas de alimentos. Desarrollado con Astro, Tailwind CSS, Anime.js y CSS personalizado.

## Desarrollo local

```bash
npm install
npm run dev
```

Astro inicia la vista previa en `http://localhost:4321/`.

## Contacto por WhatsApp

El número de WhatsApp confirmado es `+57 300 151 6187`. Para cambiarlo, copiar `.env.example` a `.env` y actualizar `PUBLIC_WHATSAPP_NUMBER` con el código de país y sin símbolos ni espacios. Reiniciar el servidor de desarrollo o volver a compilar para aplicar el cambio.

El botón de WhatsApp abre una conversación directa con un mensaje predefinido. Si se configura un número vacío o inválido, el botón aparece deshabilitado. El enlace al Instagram facilitado por Inocuar está habilitado.

Cada tarjeta del catálogo lleva a `/contacto/` con el servicio seleccionado. En contacto se pueden seleccionar varios servicios o dejar la consulta general. El mensaje de WhatsApp se actualiza con toda la selección.

## Compilación

```bash
npm run build
```

La salida estática se genera en `dist/`, con inicio, contacto, página 404, robots, sitemap e imágenes WebP optimizadas.

## Referencias visuales

La identidad se basa en el logotipo proporcionado y en la paleta naranja, negro y blanco de las maquetas del PDF de referencia. Las secciones de ocho servicios, seis sectores, proceso, respaldo y propósito corporativo se derivan de las primeras nueve páginas de la propuesta. El reporte digital de ejemplo representa su estructura ilustrativa. Las fotografías incluidas en `src/assets/` son imágenes ilustrativas generadas con IA y pueden sustituirse por fotografías oficiales de Inocuar. Las referencias extraídas de Kode Dot permanecen en `kode-diy-analysis/`.

En escritorio, el hero y el catálogo de servicios usan escenas fijadas al desplazamiento vertical. En pantallas estrechas y con la preferencia de movimiento reducido, el hero vuelve a un diseño fluido y el catálogo a desplazamiento horizontal nativo.

## SEO y publicación

El dominio canónico predeterminado es `https://inocuar-blond.vercel.app/`.
`SITE_URL` permite cambiarlo. Configurar `SITE_NOINDEX=false` en producción;
Vercel Preview se sirve con `noindex` automáticamente.

La configuración SEO incluye canonical, Open Graph, tarjeta social con el logo,
datos estructurados, robots y sitemap. Para verificar una propiedad de Search
Console por HTML, configurar `PUBLIC_GOOGLE_SITE_VERIFICATION` con su token y
volver a compilar.

```bash
npm run check
npm run build
npm run test:seo
npm run test:preview
```

El informe y los pasos después del despliegue están en [docs/seo.md](docs/seo.md).
Las pruebas se ejecutan contra la compilación de producción. `test:preview`
genera copias separadas en `dist-preview/` para comprobar la exclusión de
indexación; no sustituye la salida de producción en `dist/`.
