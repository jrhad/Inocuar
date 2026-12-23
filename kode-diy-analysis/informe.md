# Kode.diy — análisis de diseño y movimiento

Referencia visual y técnica de la página pública de [Kode Dot](https://kode.diy/). Extracción realizada el 23 de diciembre de 2026 con Scrapling 0.5.4, mediante solicitudes HTTP e inspección de Chromium en 1440 × 900 px y 390 × 844 px.

## 1. Lenguaje visual

La composición combina el diseño editorial de gran formato, un catálogo de producto industrial y una estética lúdica de hardware. Utiliza tipografía geométrica, titulares de gran escala, renders de producto recortados, superficies cálidas, botones de color saturado y pequeñas referencias al hardware retro.

La narrativa se organiza en escenas, con cambios de ritmo entre presentaciones a pantalla completa, collages, carruseles horizontales, fotografías de uso y fichas técnicas. El producto tiene protagonismo incluso cuando se superpone a los titulares y a otros elementos gráficos.

![Hero en escritorio](hero-desktop.png)

### Paleta extraída de las variables CSS

| Uso | Valor CSS |
|---|---|
| Fondo general | `#DED7CD` |
| Superficie secundaria / arena grisácea | `#C2BAB3` |
| Texto principal y superficies oscuras | `#191919` |
| Primario / botones de compra | `#FFAC00` |
| Primario profundo | `#E59B00` |
| Acento azul | `#028AC2` |
| Acento rojo | `#C9303D` |
| Rojo de marca | `#FF5E5E` |
| Texto secundario | `#6E6A64` |
| Texto secundario intenso | `#4A4742` |
| Texto sobre oscuro | `#E8E8E8` |
| Borde | `#C2BAB0` |
| Tarjeta clara | `#FFFFFFEB` |

La paleta por sección incluye también púrpuras oscuros y azules, turquesas, tonos pastel, degradados y grano. El naranja permanece como color reconocible de acción incluso sobre escenas con otra paleta.

### Tipografía

La familia visual dominante es **Outfit Variable**, con pesos de 100 a 900. El `font-family` declara DM Sans antes de Outfit, pero la fuente DM Sans descargada solo admite caracteres numéricos `U+0030–0039`; los demás caracteres recurren a Outfit. Ambas usan `font-display: swap`.

| Elemento | Escritorio | Móvil | Peso |
|---|---:|---:|---:|
| Nombre del producto en hero | 36.72 px | 17 px | 400 |
| Título típico de sección | 60 px | 40 px | 400, con énfasis interno |
| Título de sección destacado | 100 px | 52 px | 400, con énfasis interno |
| Encabezados de público | 80.64 px | 50.7 px | 400 |
| Título del collage | 236 px | 83.85 px | 900 |
| Título del cierre | 244.8 px | 152.1 px | 900 |

Los textos de gran tamaño usan tracking negativo, aproximadamente `-0.025em` a `-0.045em`, e interlineados ajustados de `0.82` a `1`. En el collage, la primera línea es más ligera y pequeña que la segunda. El texto habitual de escritorio aparece con frecuencia entre 15 y 18.33 px.

### Formas y espacio

- Márgenes laterales de aproximadamente 16.66 px en escritorio y 12 px en móvil en varias secciones.
- Espaciado vertical de unos 81–116.64 px en escenas amplias. En móvil se observa con frecuencia 72 px.
- Tarjetas audiovisuales con esquinas de aproximadamente 34 px en escritorio. Las tarjetas multimedia grandes usan también un radio de aproximadamente 33 px.
- Botones con forma de cápsula, fondo naranja y texto oscuro. Los controles inferiores tienen 52 px de altura en escritorio.
- Imágenes sin marco o a sangre, márgenes estrechos y agrupación de elementos mediante superficies de color.
- Sombras difusas en elementos flotantes y producto, en combinación con bordes limpios y superficies visualmente planas.

## 2. Composición y secuencia narrativa

La página de escritorio mide 21.259 px de alto y la móvil 15.419 px en las capturas. La siguiente tabla recoge las secciones del DOM y sus dimensiones aproximadas.

| Escena | Alto escritorio | Alto móvil | Composición |
|---|---:|---:|---|
| Hero | 2.070 px | 1.509 px | Mensaje centrado, CTA, producto recortado y marca monumental detrás. Escena fijada por scroll. |
| Presentación audiovisual | 1.043 px | 555 px | Titular y bloque multimedia panorámico. |
| Collage de uso | 2.429 px | 782 px | Tipografía central enorme y miniaturas de distintas escalas y rotaciones. En escritorio, escenario sticky. |
| Herramientas | 900 px | 927 px | Fondo naranja a pantalla completa y presentación de aplicaciones. |
| Tipos de público | 2.428 px | 865 px | Secuencia lateral de imágenes y texto para tres perfiles, fijada al scroll en escritorio. |
| Radio | 873 px | 743 px | Tarjeta de color profundo, producto en primer plano, cifras gigantes y anillos de señal. |
| IA | 900 px | 1.102 px | Escena explicativa de hardware e interfaz conversacional. |
| Comunidad | 921 px | 1.047 px | Titular centrado, iconografía y tarjetas de contenido. |
| Potencia | 864 px | 837 px | Escena oscura, producto y elementos de información técnica. |
| Módulos | 870 px | 666 px | Galería de accesorios y producto. |
| Interacción física | 955 px | 815 px | Presentación interactiva del dispositivo y sus controles. |
| Especificaciones | 1.838 px | 2.064 px | Información técnica desglosada. |
| Contenido de caja y compra | 3.193 px | 1.671 px | Exposición de componentes y conversión comercial. |
| Personas y reseñas | 1.020 px | 579 px | Prueba social y contenidos de usuarios. |
| Cierre | 893 px | 1.186 px | Texto monumental, cápsulas decorativas y footer. |

### Patrones compositivos principales

1. **Hero por capas.** El mensaje comercial está centrado arriba. La imagen del producto cruza un logotipo monumental de fondo, con una sombra suave que aporta separación y profundidad. La estructura CSS utiliza posicionamiento absoluto y niveles de `z-index` para controlar el solapamiento.
2. **Collage editorial.** Las tarjetas verticales rodean el titular central, con rotaciones, desplazamientos y tamaños distintos. Los medios usan `object-fit: cover` y mantienen una silueta redondeada. El título funciona como una capa gráfica.
3. **Escenas de color.** El fondo claro principal alterna con paneles naranjas, neutros, oscuros y superficies con degradados. Las escenas ocupan casi toda la altura del viewport para dar autonomía visual a cada demostración.
4. **Narración horizontal.** Las parejas de texto y render de producto se presentan en una banda lateral que avanza con el scroll vertical.
5. **Navegación persistente.** Carrito a la izquierda, control de navegación en el centro y compra a la derecha, anclados al borde inferior. Esta composición permanece visible mientras cambia el contenido superior.
6. **Cierre tipográfico.** Se recuperan grandes letras con tracking negativo, piezas gráficas flotantes y acciones comerciales.

![Collage editorial](vista-3.png)

![Paneles y transición hacia la escena técnica](vista-6.png)

## 3. Animaciones y transiciones

Se identificaron 18 bloques `@keyframes` y 101 reglas CSS que declaran propiedades relacionadas con movimiento. El navegador también registró animaciones y transiciones activas, y cambios de matrices de transformación durante el desplazamiento. Los paquetes JavaScript públicos incluyen GSAP y ScrollTrigger.

### Animación vinculada al scroll

| Escena | Mecanismo comprobado | Comportamiento |
|---|---|---|
| Hero | Contenedor fijado y transformaciones progresivas | El texto se desplaza verticalmente y el producto cambia de escala alrededor de 1.3384×, con desplazamiento de −133 px en una muestra a 900 px de scroll. |
| Collage | `position: sticky; top: 0` en escritorio | El título conserva su posición central. La composición de tarjetas emplea transformaciones 3D CSS, rotaciones y escalas variables. La altura del tramo de scroll incorpora `140svh` adicionales. |
| Perfiles / público | GSAP, elementos fijados y traslación de banda | La tira pasa de cerca de −188 px a −935 px entre muestras del desplazamiento. Imágenes interiores tienen desplazamientos propios que generan paralaje. |
| Caja del producto | Escena `sticky` de 100% del viewport | El marco permanece visible mientras progresa la presentación de los contenidos. |

Los valores de scroll dependen del viewport y del instante de muestreo. Las matrices anteriores corresponden a observaciones reales a 1440 × 900 px.

### Movimiento de interfaz

| Interacción / efecto | Duración | Movimiento y curva |
|---|---:|---|
| Transición general | 150 ms | `cubic-bezier(.4,0,.2,1)` |
| Botones de navegación | 200 ms | Misma curva de aceleración/desaceleración |
| Presión / respuesta activa | 120 ms | Respuesta corta en botones y controles |
| Entrada con ascenso | 500 ms | Opacidad 0→1 y `translateY(12px)`→0, `ease-out` |
| Revelado de titulares y elementos | 700–950 ms | Movimiento por transformación observado al llegar a secciones |
| Aparición inicial del producto | 1.150 ms + 400 ms de espera | Traslación inicial del 64% vertical y curva de resorte |
| Hover de tarjetas | 550 ms | Corrige la rotación, amplía la tarjeta y eleva su orden de apilado. La curva CSS simula un muelle, con sobrepaso de aproximadamente 16.3% |
| Imagen → vídeo de tarjeta | 400 ms | Fundido de opacidad. Verificada la variación de opacidad hasta 1 al pasar el puntero |
| Aparición de burbujas | 350 ms | Escala 0.2→1.12→1, `cubic-bezier(.34,1.56,.64,1)` |
| Transición de imagen de juego | 900 ms | `cubic-bezier(.16,1,.3,1)` |
| Señal de radio | 5 s | Razón de escala hasta 1.3 y progresión casi lineal |
| Banda de contenidos | 88 s | Movimiento lineal continuo observado en escritorio |
| Marquee de aplicaciones declarado | 70 / 80 s | `linear`, repetición infinita, direcciones opuestas |

La curva de resorte de las tarjetas se expresa con `linear()` y múltiples puntos de control. Supera 1 alrededor del 27% del movimiento y oscila antes de estabilizarse. La curva extendida exacta está en `evidence.json`.

### Catálogo de keyframes CSS

| Nombre semántico | Efecto |
|---|---|
| `float` | Oscilación vertical de 0 a −8 px |
| `fade-in-up` | Fundido y desplazamiento vertical de 12 px |
| `stage-in` | Fundido y escala 0.94→1 |
| `bubble-pop` | Entrada elástica con sobrepaso |
| `gift-ring` | Movimiento del trazo SVG por `stroke-dashoffset` |
| `float-sway` | Oscilación vertical de −9 px combinada con giro de ±2.4° |
| `signal-flash` | Parpadeo de señal con rampa de opacidad |
| `app-marquee` | Desplazamiento horizontal de −50% |
| `tools-ball` | Recorrido de una forma mediante `offset-distance` y opacidad |
| `float-drift` | Flotación de 0 a −16 px |
| `chip-indeterminate` | Indicador móvil horizontal de −100% a 300% |
| `pulse` | Reducción de opacidad hasta 0.5 |
| Señal IA | Animación lineal de trazo SVG en 550 ms |
| Voz IA | Escala vertical 0.35→1, 420 ms en alternancia y retardos escalonados |
| Entrada hero | Traslación inicial de 64% vertical |
| Recordatorio de juego | Pequeños desplazamientos laterales, ciclo de 5.5 s |
| Pulso radio | Crecimiento de escala hasta 1.3 |
| `st-marquee` | Desplazamiento continuo horizontal de −100% |

## 4. Diseño responsive

![Hero en móvil](hero-mobile.png)

- Las escenas de escritorio que dependen de posicionamiento absoluto/scroll cambian especialmente a partir de 1024 px.
- El collage pasa de una instalación editorial sticky de gran altura a tarjetas desplazables con `scroll-snap-align: center`, rotaciones alternas de ±2° y ancho `min(62vw, 19rem, 42svh)`.
- La sección de público cambia de parejas horizontales fijadas a tarjetas de `84vw`, con límite de 30 rem y scroll-snap horizontal.
- El producto del hero pasa de un tamaño máximo ligado a `56vw` a uno ligado a `126vw` en móvil, ajustado también según la altura del contenedor. Esto conserva la importancia visual del producto incluso en una pantalla estrecha.
- La geometría escala con `clamp()`, `min()`, `calc()`, unidades `vw`, `svh` y unidades de consulta de contenedor como `cqw` y `cqh`.
- El corte principal de composición es de 1024 px. Se detectaron también puntos de ajuste de 640, 768, 1200, 1280 y 1800 px, además de consultas para orientación/tamaño, puntero y hover.
- La hoja de estilos contempla `prefers-reduced-motion: reduce`, desactivando varios bucles y transiciones, y ofreciendo alternativas de desplazamiento. Los comportamientos dependientes de hover se limitan mediante consultas de capacidad del puntero.

## 5. Implementación técnica observada

| Tecnología | Evidencia |
|---|---|
| Next.js y React | Rutas `/_next/static/` y chunks de aplicación |
| Tailwind CSS | Variables `--tw-*`, utilidades y breakpoints |
| CSS Modules | Clases de componentes con nombres y hashes |
| GSAP / ScrollTrigger | Presencia en varios bundles, incluido el chunk de página, y cambios de transformaciones durante scroll |
| CSS Animations y Transitions | 18 keyframes y 101 reglas relacionadas con movimiento |
| Web APIs | Indicadores de `IntersectionObserver` y `requestAnimationFrame` en los bundles |
| Medios | 65 imágenes, 11 vídeos, 26 SVG y 0 canvas en el DOM observado inicialmente |

La presencia de un identificador en un bundle JavaScript se considera evidencia de una dependencia o referencia incluida. No determina por sí sola dónde se activa cada función. Los efectos de scroll citados arriba fueron observados en el navegador. El muestreo de hover constató el fundido del vídeo, mientras que la regla CSS permite identificar la ampliación y la corrección de rotación.

## 6. Evidencia de extracción

- [Estilos, composición, keyframes, transiciones y observaciones del navegador](evidence.json).
- [Tokens de diseño resumidos](tokens.json).
- [Primera hoja CSS pública](https://kode.diy/_next/static/css/633e49d1da2953ae.css).
- [Segunda hoja CSS pública](https://kode.diy/_next/static/css/61686a4dac6cab1c.css).
- [Bundle público de la página](https://kode.diy/_next/static/chunks/app/page-c42abf7e0f89b68c.js).

El JSON conserva los valores calculados, las condiciones responsive, las observaciones de movimiento, las declaraciones CSS relacionadas con las escenas, y los indicadores localizados en los bundles. Los datos son una instantánea de la versión de la página inspeccionada.
