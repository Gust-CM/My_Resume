# Jose Calvo — Personal Portfolio

A premium personal portfolio for a **Business Intelligence & Automation Engineer**, built with a modern engineering stack and an executive-dashboard visual identity.

> Matte black · graphite · cyan · glassmorphism · soft glow · subtle motion.

---

## ✨ Tech stack

- **Framework** — [Next.js 14 (App Router)](https://nextjs.org)
- **Language** — TypeScript (strict)
- **Styling** — TailwindCSS with a custom dark design system
- **Motion** — Framer Motion
- **Icons** — lucide-react
- **Fonts** — Inter (UI), Space Grotesk (display), JetBrains Mono (mono)

No backend dependencies — fully static-renderable and edge-deployable to Vercel or any static host.

---

## 🧱 Architecture

```
src/
├─ app/                       Next.js App Router (layout, page, SEO files)
│  ├─ layout.tsx              Fonts, metadata, Navbar + Footer chrome
│  ├─ page.tsx                Homepage composition
│  ├─ globals.css             Design tokens + utility classes
│  ├─ robots.ts               SEO: robots policy
│  └─ sitemap.ts              SEO: sitemap
│
├─ components/
│  ├─ ui/                     Reusable primitives (Button, GlassCard, KPICard…)
│  ├─ effects/                Visual effects (ParticleField, GradientOrbs, MiniChart)
│  ├─ layout/                 Navbar + Footer
│  └─ sections/               Page sections (Hero, About, Skills, Projects…)
│
└─ lib/
   ├─ constants/              Single source of truth for site content
   ├─ hooks/                  Reusable hooks (useReveal, useScrollProgress)
   └─ utils/                  Helpers (cn classname utility)
```

### Design principles

- **Component-first.** Every UI surface composes from primitives in `components/ui`. The `GlassCard`, `Badge`, `KPICard`, `Button`, and `SectionHeading` cover ~90% of the visual language.
- **Content as data.** All copy lives in `lib/constants/*`. Editing a project, skill, or KPI is a single-file change. No content is buried inside JSX.
- **Effects are isolated.** `ParticleField`, `GradientOrbs`, `GridBackdrop`, `MiniChart`, and `ScanLine` are independent decoration layers. They can be composed in any section without conflict.
- **Motion is intentional.** Animation honors `prefers-reduced-motion` and uses GPU-accelerated transforms. Counters ease in on viewport entry. Cards lift on hover. Nothing distracts.
- **Accessibility-first defaults.** Skip-to-content link, semantic landmarks, focus rings, aria labels on decorative regions, and reduced-motion fallbacks.

---

## 🚀 Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
# → open http://localhost:3000

# 3. Production build
npm run build && npm run start

# 4. Type-check
npm run type-check
```

> Tested with Node 18+.

---

## 🎨 Customising the portfolio

### 1. Identity & socials
`src/lib/constants/personal.ts` — name, role, tagline, email, location, social links, bio paragraphs, philosophy.

### 2. KPI hero strip
`src/lib/constants/kpis.ts` — the four floating executive KPIs.

### 3. Skill matrix
`src/lib/constants/skills.ts` — five categories (Data & BI, Automation, Development, Business Strategy, AI & Innovation). Each skill has a 0–100 proficiency level that drives the animated bar.

### 4. Projects
`src/lib/constants/projects.ts` — title, summary, architecture, impact, metrics, technologies, status, year, accent color.

### 5. Experience timeline
`src/lib/constants/experience.ts` — role, company, period, highlights, stack.

### 6. Certifications
`src/lib/constants/certifications.ts` — title, issuer, year, credential ID, category.

### 7. Visual identity
`tailwind.config.ts` — palette, fonts, keyframes, shadows. The `accent` (cyan) and `electric` (blue) ramps drive every accent surface.

---

## 🧩 Sections shipped

| #  | Section          | Key features                                                                 |
|----|------------------|------------------------------------------------------------------------------|
| 01 | Hero             | Headline, KPI tiles, animated dashboard mockup, tooling marquee              |
| 02 | About            | 3-paragraph bio, philosophy callout, 6 capability pillars                    |
| 03 | Skills           | 5 categories × animated proficiency bars                                     |
| 04 | Featured Work    | 5 expandable project cards, metrics, architecture & impact drill-down        |
| 05 | Experience       | Vertical alternating timeline, accent rail, pulsing "current" indicator      |
| 06 | Certifications   | Animated credential cards, category-tinted glow                              |
| 07 | Contact          | Validated form (mailto handoff), direct channels, availability callout       |

---

## 🌐 SEO & performance

- App Router `metadata` + Open Graph + Twitter Card.
- `robots.ts` and `sitemap.ts` generated at build time.
- `next/font` for zero-CLS typography.
- `optimizePackageImports` for `lucide-react` and `framer-motion`.
- No raster screenshots — all "screenshots" are composed from SVG primitives, keeping page weight minimal.
- Particle canvas pauses when the tab is hidden and respects reduced-motion.

---

## 🪪 License

MIT — fork it, re-skin it, ship your own.
