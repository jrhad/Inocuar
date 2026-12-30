# Graph Report - Limp  (2026-12-30)

## Corpus Check
- 33 files · ~70,363 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: .css 4, .woff2 2, .example 1)

## Summary
- 223 nodes · 299 edges · 15 communities (12 shown, 3 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d6a4c02b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- index.astro
- Kode.diy — análisis de diseño y movimiento
- BaseLayout.astro
- Auditoría e implementación SEO de INOCUAR
- package.json
- Header.astro
- scenes.ts
- Footer.astro
- contacto.astro
- motion.ts
- tsconfig.json
- verify-preview.mjs
- service-images.md
- vercel.json
- scripts

## God Nodes (most connected - your core abstractions)
1. `@lucide/astro` - 11 edges
2. `Auditoría e implementación SEO de INOCUAR` - 9 edges
3. `scripts` - 8 edges
4. `Kode.diy — análisis de diseño y movimiento` - 7 edges
5. `clamp()` - 6 edges
6. `Inocuar Web` - 6 edges
7. `astro` - 5 edges
8. `services` - 5 edges
9. `updateScenes()` - 5 edges
10. `@playwright/test` - 4 edges

## Surprising Connections (you probably didn't know these)
- `4. Diseño responsive` --references--> `clamp()`  [INFERRED]
  kode-diy-analysis/informe.md → src/scripts/scenes.ts

## Import Cycles
- None detected.

## Communities (15 total, 3 thin omitted)

### Community 0 - "index.astro"
Cohesion: 0.09
Nodes (8): @lucide/astro, hasWhatsapp, whatsappNumber, steps, sectors, questions, Service, services

### Community 1 - "Kode.diy — análisis de diseño y movimiento"
Cohesion: 0.13
Nodes (14): 1. Lenguaje visual, 2. Composición y secuencia narrativa, 3. Animaciones y transiciones, 4. Diseño responsive, 5. Implementación técnica observada, 6. Evidencia de extracción, Animación vinculada al scroll, Catálogo de keyframes CSS (+6 more)

### Community 2 - "BaseLayout.astro"
Cohesion: 0.12
Nodes (6): ../assets/fonts/montserrat-latin.woff2?url, ../assets/fonts/open-sans-latin.woff2?url, floatingContact, phone, validPhone, Props

### Community 3 - "Auditoría e implementación SEO de INOCUAR"
Cohesion: 0.12
Nodes (15): Alcance y estado, Auditoría e implementación SEO de INOCUAR, Contenido y datos, Después de publicar, Fuentes de referencia, Hallazgos y cambios, Mantenimiento, Rutas inexistentes y barra final (+7 more)

### Community 4 - "package.json"
Cohesion: 0.08
Nodes (28): environment, site, dependencies, animejs@^5.1.0, astro@^7.5.3, @astrojs/sitemap@^3.7.8, @lucide/astro@^1.96.0, tailwindcss@^4.1.18 (+20 more)

### Community 5 - "Header.astro"
Cohesion: 0.24
Nodes (9): header, headerInner, links, mobileMenu, positionMarker(), reducedMotion, scheduleUpdate(), toggle (+1 more)

### Community 6 - "scenes.ts"
Cohesion: 0.11
Nodes (24): cards, clamp(), configureScenes(), count, goToOffset(), hero, heroCopy, heroImage (+16 more)

### Community 7 - "Footer.astro"
Cohesion: 0.16
Nodes (12): links, year, canonical, image, Props, schema, business, configuredPhone (+4 more)

### Community 8 - "contacto.astro"
Cohesion: 0.09
Nodes (21): Props, back, clear, form, frequencies, gallery, galleryTitle, hoverPointer (+13 more)

### Community 9 - "motion.ts"
Cohesion: 0.38
Nodes (5): canPlayDesktop(), desktopEntrance, motionPreference, play(), reveal()

### Community 10 - "tsconfig.json"
Cohesion: 0.40
Nodes (4): astro/tsconfigs/strict, exclude, extends, include

### Community 14 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, check, dev, prepare:seo-assets, preview, test:preview, test:seo

## Knowledge Gaps
- **3 isolated node(s):** `../assets/fonts/montserrat-latin.woff2?url`, `../assets/fonts/open-sans-latin.woff2?url`, `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 140 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@lucide/astro` connect `index.astro` to `contacto.astro`, `package.json`, `Header.astro`, `Footer.astro`?**
  _High betweenness centrality (0.194) - this node is a cross-community bridge._
- **What connects `../assets/fonts/montserrat-latin.woff2?url`, `../assets/fonts/open-sans-latin.woff2?url`, `astro/tsconfigs/strict` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `index.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.09243697478991597 - nodes in this community are weakly interconnected._
- **Why does `clamp()` connect `scenes.ts` to `Kode.diy — análisis de diseño y movimiento`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `Kode.diy — análisis de diseño y movimiento` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `4. Diseño responsive` connect `Kode.diy — análisis de diseño y movimiento` to `scenes.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `BaseLayout.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._