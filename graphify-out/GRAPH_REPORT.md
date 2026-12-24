# Graph Report - Limp  (2026-12-24)

## Corpus Check
- 19 files · ~64,123 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: .css 2, .example 1, (none) 1)

## Summary
- 153 nodes · 211 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e300a099`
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
Nodes (7): @lucide/astro, hasWhatsapp, whatsappNumber, links, year, steps, Props

### Community 1 - "Kode.diy — análisis de diseño y movimiento"
Cohesion: 0.13
Nodes (14): 1. Lenguaje visual, 2. Composición y secuencia narrativa, 3. Animaciones y transiciones, 4. Diseño responsive, 5. Implementación técnica observada, 6. Evidencia de extracción, Animación vinculada al scroll, Catálogo de keyframes CSS (+6 more)

### Community 2 - "BaseLayout.astro"
Cohesion: 0.14
Nodes (7): floatingContact, phone, validPhone, Props, motionPreference, play(), reveal()

### Community 3 - "Inocuar Web"
Cohesion: 0.33
Nodes (5): Compilación, Contacto por WhatsApp, Desarrollo local, Inocuar Web, Referencias visuales

### Community 4 - "package.json"
Cohesion: 0.11
Nodes (22): dependencies, animejs@^5.1.0, astro@^7.5.3, @fontsource-variable/dm-sans@^5.2.8, @fontsource-variable/outfit@^5.2.8, @lucide/astro@^1.96.0, tailwindcss@^4.1.18, @tailwindcss/vite@^4.1.18 (+14 more)

### Community 5 - "Header.astro"
Cohesion: 0.24
Nodes (9): header, headerInner, links, mobileMenu, positionMarker(), reducedMotion, scheduleUpdate(), toggle (+1 more)

### Community 6 - "scenes.ts"
Cohesion: 0.11
Nodes (24): cards, clamp(), configureScenes(), count, goToOffset(), hero, heroCopy, heroImage (+16 more)

### Community 8 - "contacto.astro"
Cohesion: 0.09
Nodes (22): back, clear, form, frequencies, gallery, galleryTitle, hoverPointer, installations (+14 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `clamp()` connect `scenes.ts` to `Kode.diy — análisis de diseño y movimiento`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **Should `Kode.diy — análisis de diseño y movimiento` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `4. Diseño responsive` connect `Kode.diy — análisis de diseño y movimiento` to `scenes.ts`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **Should `BaseLayout.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10869565217391304 - nodes in this community are weakly interconnected._
- **Should `scenes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11 - nodes in this community are weakly interconnected._
- **Should `contacto.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._