# Graph Report - Limp  (2026-12-24)

## Corpus Check
- 17 files · ~63,651 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: .css 2, .example 1, (none) 1)

## Summary
- 145 nodes · 200 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `982afd4b`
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
- SectorGrid.astro
- contacto.astro

## God Nodes (most connected - your core abstractions)
1. `@lucide/astro` - 10 edges
2. `Kode.diy — análisis de diseño y movimiento` - 7 edges
3. `clamp()` - 6 edges
4. `updateScenes()` - 5 edges
5. `Inocuar Web` - 5 edges
6. `scripts` - 4 edges
7. `configureScenes()` - 4 edges
8. `1. Lenguaje visual` - 4 edges
9. `3. Animaciones y transiciones` - 4 edges
10. `@fontsource-variable/dm-sans` - 3 edges

## Surprising Connections (you probably didn't know these)
- `4. Diseño responsive` --references--> `clamp()`  [INFERRED]
  kode-diy-analysis/informe.md → src/scripts/scenes.ts

## Import Cycles
- None detected.

## Communities (9 total, 1 thin omitted)

### Community 0 - "index.astro"
Cohesion: 0.17
Nodes (8): @lucide/astro@^1.96.0, @lucide/astro, hasWhatsapp, whatsappNumber, links, year, steps, services

### Community 1 - "Kode.diy — análisis de diseño y movimiento"
Cohesion: 0.14
Nodes (13): 1. Lenguaje visual, 2. Composición y secuencia narrativa, 3. Animaciones y transiciones, 5. Implementación técnica observada, 6. Evidencia de extracción, Animación vinculada al scroll, Catálogo de keyframes CSS, Formas y espacio (+5 more)

### Community 2 - "BaseLayout.astro"
Cohesion: 0.20
Nodes (5): animejs, Props, motionPreference, play(), reveal()

### Community 3 - "Inocuar Web"
Cohesion: 0.33
Nodes (5): Compilación, Contacto por WhatsApp, Desarrollo local, Inocuar Web, Referencias visuales

### Community 4 - "package.json"
Cohesion: 0.12
Nodes (20): dependencies, animejs@^5.1.0, astro@^7.5.3, @fontsource-variable/dm-sans@^5.2.8, @fontsource-variable/outfit@^5.2.8, tailwindcss@^4.1.18, @tailwindcss/vite@^4.1.18, name (+12 more)

### Community 5 - "Header.astro"
Cohesion: 0.24
Nodes (9): header, headerInner, links, mobileMenu, positionMarker(), reducedMotion, scheduleUpdate(), toggle (+1 more)

### Community 6 - "scenes.ts"
Cohesion: 0.10
Nodes (25): 4. Diseño responsive, cards, clamp(), configureScenes(), count, goToOffset(), hero, heroCopy (+17 more)

### Community 8 - "contacto.astro"
Cohesion: 0.09
Nodes (20): back, clear, form, frequencies, gallery, galleryCount, galleryTitle, installations (+12 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `4. Diseño responsive` connect `scenes.ts` to `Kode.diy — análisis de diseño y movimiento`?**
  _High betweenness centrality (0.169) - this node is a cross-community bridge._
- **Should `Kode.diy — análisis de diseño y movimiento` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `Kode.diy — análisis de diseño y movimiento` connect `Kode.diy — análisis de diseño y movimiento` to `scenes.ts`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.11688311688311688 - nodes in this community are weakly interconnected._
- **Should `scenes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10461538461538461 - nodes in this community are weakly interconnected._
- **Should `contacto.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._