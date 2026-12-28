# Graph Report - Limp  (2026-12-28)

## Corpus Check
- 19 files · ~65,912 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .woff2 2, .css 2, .example 1)

## Summary
- 148 nodes · 207 edges · 9 communities
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fc46dacc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- index.astro
- Kode.diy — análisis de diseño y movimiento
- BaseLayout.astro
- Inocuar Web
- package.json
- Header.astro
- scenes.ts
- Footer.astro
- contacto.astro

## God Nodes (most connected - your core abstractions)
1. `@lucide/astro` - 11 edges
2. `Kode.diy — análisis de diseño y movimiento` - 7 edges
3. `clamp()` - 6 edges
4. `updateScenes()` - 5 edges
5. `Inocuar Web` - 5 edges
6. `scripts` - 4 edges
7. `astro` - 4 edges
8. `services` - 4 edges
9. `configureScenes()` - 4 edges
10. `1. Lenguaje visual` - 4 edges

## Surprising Connections (you probably didn't know these)
- `4. Diseño responsive` --references--> `clamp()`  [INFERRED]
  kode-diy-analysis/informe.md → src/scripts/scenes.ts

## Import Cycles
- None detected.

## Communities (9 total, 0 thin omitted)

### Community 0 - "index.astro"
Cohesion: 0.13
Nodes (7): @lucide/astro, hasWhatsapp, whatsappNumber, steps, sectors, Service, services

### Community 1 - "Kode.diy — análisis de diseño y movimiento"
Cohesion: 0.13
Nodes (14): 1. Lenguaje visual, 2. Composición y secuencia narrativa, 3. Animaciones y transiciones, 4. Diseño responsive, 5. Implementación técnica observada, 6. Evidencia de extracción, Animación vinculada al scroll, Catálogo de keyframes CSS (+6 more)

### Community 2 - "BaseLayout.astro"
Cohesion: 0.14
Nodes (9): floatingContact, phone, validPhone, Props, canPlayDesktop(), desktopEntrance, motionPreference, play() (+1 more)

### Community 3 - "Inocuar Web"
Cohesion: 0.33
Nodes (5): Compilación, Contacto por WhatsApp, Desarrollo local, Inocuar Web, Referencias visuales

### Community 4 - "package.json"
Cohesion: 0.13
Nodes (18): dependencies, animejs@^5.1.0, astro@^7.5.3, @lucide/astro@^1.96.0, tailwindcss@^4.1.18, @tailwindcss/vite@^4.1.18, name, private (+10 more)

### Community 5 - "Header.astro"
Cohesion: 0.24
Nodes (9): header, headerInner, links, mobileMenu, positionMarker(), reducedMotion, scheduleUpdate(), toggle (+1 more)

### Community 6 - "scenes.ts"
Cohesion: 0.11
Nodes (24): cards, clamp(), configureScenes(), count, goToOffset(), hero, heroCopy, heroImage (+16 more)

### Community 7 - "Footer.astro"
Cohesion: 0.29
Nodes (4): links, mapDestination, year, Props

### Community 8 - "contacto.astro"
Cohesion: 0.10
Nodes (21): back, clear, form, frequencies, gallery, galleryTitle, hoverPointer, installations (+13 more)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@lucide/astro` connect `index.astro` to `contacto.astro`, `package.json`, `Header.astro`, `Footer.astro`?**
  _High betweenness centrality (0.188) - this node is a cross-community bridge._
- **Should `index.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.1339031339031339 - nodes in this community are weakly interconnected._
- **Why does `clamp()` connect `scenes.ts` to `Kode.diy — análisis de diseño y movimiento`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **Should `Kode.diy — análisis de diseño y movimiento` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `4. Diseño responsive` connect `Kode.diy — análisis de diseño y movimiento` to `scenes.ts`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **Should `BaseLayout.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.14166666666666666 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.12631578947368421 - nodes in this community are weakly interconnected._