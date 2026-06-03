# Atomity — Multi-Cloud Cost Topology
### Frontend Engineering Challenge Submission

---

## Feature: Option B — 0:45–0:55 (Multi-Cloud Cost Topology)

The reference clip showed a basic network diagram with cloud logos and a simple bar chart. I took the concept and rebuilt it as a **cinematic dark-themed experience** with 3D effects, particle physics, and a fully interactive topology.

---

## What Makes It Stand Out

### 1. 3D Particle Canvas (Background)
A `<canvas>` element renders a perspective-scrolling infinite grid with mouse-parallax particle field. The grid uses perspective projection math to create genuine depth. Particles connect via proximity lines. Mouse movement shifts the entire field subtly — makes the background feel alive.

### 2. Glassmorphism + True Dark Theme
Every card uses `backdrop-filter: blur(24px) saturate(180%)` with layered translucent dark backgrounds. Provider-specific color accents bleed into card headers as radial gradients. The entire palette is a deep space dark — `#020408` base — intentionally avoiding the overused "dark gray" aesthetic.

### 3. 3D Bar Charts
Each bar has three faces: a main fill, a side face (depth), and a top cap — creating a genuine 3D extruded look using CSS positioning. Bars animate in with spring physics (`ease:[0.34,1.1,0.64,1]`) with a staggered delay chain.

### 4. Interactive Topology with Live Data Packets
Clicking any cloud node: re-selects it, re-animates all bars, fires pulse rings, and starts a glowing data-packet traveling down the connection line via SVG `<animateMotion>`. Each provider has its own brand color that permeates the entire selected state.

### 5. Count-Up Numbers (rAF-driven)
`AnimatedNumber` uses `requestAnimationFrame` with a quartic ease-out curve, triggered by `useInView` with `once: true`. Numbers roll up from 0 exactly as the element enters the viewport.

### 6. Cinematic Hero Section
The hero uses a multi-stop gradient text (green → blue → purple) for the headline, a scroll indicator, and connects visually to the topology section via the particle background that persists.

---

## Architecture

```
app/
  layout.tsx         — Root layout: fonts, QueryProvider, ParticleCanvas
  page.tsx           — Hero + CloudTopologySection
  globals.css        — All design tokens as CSS custom properties

tokens/
  index.ts           — TypeScript token references (var(--...) strings)

components/
  ParticleCanvas.tsx    — Canvas 2D: perspective grid + particle field + mouse parallax
  CloudTopologySection  — Main scroll-triggered section (IntersectionObserver)
  CloudNode.tsx         — Octagon node: pulsing rings, hex pods, brand icons, hover spring
  CostChart.tsx         — Glassmorphism card: 3D bars, stats, provider strip
  DataFlowLines.tsx     — SVG: glowing dotted lines + traveling data packets (animateMotion)
  AnimatedNumber.tsx    — rAF count-up triggered by useInView
  QueryProvider.tsx     — TanStack Query client wrapper

hooks/
  useCloudData.ts    — Fetch + transform DummyJSON → 4 cloud providers × 6 metrics
```

---

## Design Token Architecture

All values defined once in `globals.css`:

```css
:root {
  --color-bg-primary:    #020408;
  --color-accent-primary:#00ff88;
  --color-accent-blue:   #4d9fff;
  --color-aws:           #ff9900;
  /* ... 20+ tokens */
}
```

TypeScript tokens in `tokens/index.ts` export `"var(--...)"` strings. Components never hardcode hex values.

---

## Data Fetching & Caching

**Source:** `https://dummyjson.com/products?limit=24`

24 products → 4 providers × 6 resource metrics each. Product `price` → cost value, `stock` → pod count, `rating` → efficiency score.

**Caching via TanStack Query:**
- `staleTime: 5 minutes` — no network request on revisit within 5 min
- `gcTime: 30 minutes` — data kept in memory
- `retry: 2` — graceful error handling
- Network tab: **1 request total** per session

---

## Modern CSS Features

| Feature | Usage |
|---------|-------|
| CSS custom properties | All tokens: colors, spacing, radius |
| `color-mix()` | Badge backgrounds, hover overlays |
| `clamp()` | Every font-size and spacing value — fully fluid |
| Logical properties | `inline-size`, `block-size`, `margin-block`, `padding-inline` everywhere |
| `container-type: inline-size` | CostChart adapts at narrow widths |
| `@container` | KPI stats hide at ≤340px container width |
| `backdrop-filter` | Glassmorphism card surfaces |
| CSS nesting | Within `<style jsx>` blocks |

---

## Animation Architecture

| Animation | Technique |
|-----------|-----------|
| Page entrance | `framer-motion` `useInView` once + staggered `delay` |
| Cloud nodes | Spring physics `stiffness:220, damping:20` |
| Bar chart | `scaleY` spring with `ease:[0.34,1.1,0.64,1]` stagger |
| Pulse rings | `animate` loop `scale:[1,1.18]` + `opacity:[0.5,0]` |
| Data packets | SVG `<animateMotion dur="1.6s" repeatCount="indefinite">` |
| Count-up numbers | `requestAnimationFrame` quartic ease-out |
| Particle field | Canvas 2D `requestAnimationFrame`, mouse-reactive |
| `prefers-reduced-motion` | Global CSS disables all animations |

---

## Responsiveness

Layout uses CSS Grid `grid-template-columns: auto 1fr auto` — the center chart flexes while nodes stay fixed. `clamp()` on all dimensions. Tested at 375/768/1280px.

---

## Accessibility

- `<section aria-labelledby="topo-heading">` — semantic structure
- `<button aria-pressed={isSelected}>` — state announced to screen readers  
- `role="alert"` on error state, `aria-busy="true"` on loading
- `:focus-visible` ring on all interactive elements
- `prefers-reduced-motion` respected globally

---

## Libraries

| Library | Reason |
|---------|--------|
| `framer-motion` | Spring physics, `useInView`, `AnimatePresence`, `layout` |
| `@tanstack/react-query` | Best-in-class caching + async state |
| Next.js App Router | Fast builds, file routing, font optimization |
| TypeScript | Type safety across tokens and data layer |

Zero pre-built UI component libraries. Every component hand-crafted.

---

## Tradeoffs & Decisions

1. **Canvas vs Three.js for background** — Chose 2D Canvas for the particle field. Three.js would be heavier (WebGL init, geometry allocation) for what is essentially a 2D effect. Canvas gives the same visual result with better startup performance.

2. **`styled-jsx` for component styles** — Keeps styles co-located and component-scoped without a build-step overhead. Token variables flow through naturally. Production path would be full Tailwind or CSS Modules.

3. **SVG `animateMotion` for data packets** — Native browser animation, runs off main thread, zero JS overhead. Framer Motion alternative would work but this is lighter.

4. **DummyJSON seeding** — Deterministic derivation from product prices gives stable, realistic-looking numbers without a real cloud billing API.

---

## What I'd Add With More Time

- Hover tooltip on each bar showing exact $, delta vs last period, and optimization suggestion
- Click-to-drill from bar → per-namespace breakdown (Option A's drill-down, nested within Option B)
- Real-time WebSocket simulation with live cost tickers
- Canvas-based 3D WebGL node visualization (Three.js + instanced mesh)
- Lottie animation for the `$$$`-to-topology transition (exactly like 0:45s)
- `ResizeObserver` on the grid for pixel-perfect SVG line routing
- Playwright E2E: loading state → data render → node selection → cache hit

---

## Deploy

```bash
unzip atomity-cloud.zip
cd atomity-cloud
npm install
npm run dev   # http://localhost:3000
```

Push to GitHub → connect Vercel → one-click deploy.

