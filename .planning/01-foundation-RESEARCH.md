# Research — Phase 01: Foundation & Visual Identity

**Research Level:** 2 (Standard — new project, choosing between options, new integrations)
**Phase Goal:** Working Astro + Tailwind site with global layout, navigation, dark aesthetic theme, typography system, and animated hero section deployed to preview URL.

## Findings

### 1. Astro 5 + Tailwind CSS v4 Integration

- **Astro 5.2+** supports Tailwind v4 natively via `npx astro add tailwind`. This installs `@tailwindcss/vite` as a Vite plugin — the old `@astrojs/tailwind` integration is deprecated for v4.
- Setup is 3 steps: (1) run `npx astro add tailwind`, (2) creates `src/styles/global.css` with `@import "tailwindcss"`, (3) import that CSS in your layout.
- **Tailwind v4 uses CSS-first configuration.** No more `tailwind.config.js`. Custom theme values go in `@theme {}` directives inside CSS. Example:
  ```css
  @import "tailwindcss";
  @theme {
    --color-midnight: #121063;
    --color-gold: #d4af37;
  }
  ```
- Astro is static by default — `npm run build` outputs static HTML/CSS/JS with zero config. No SSR adapter needed unless using server features.

### 2. Dark Theme Approach

- Tailwind v4 `dark:` variant uses `prefers-color-scheme` media query by default. Can also configure class-based toggling.
- For a portfolio that IS dark (not toggle-able), simplest approach: **design dark-first**. Set base colors to dark values. No need for `dark:` variants at all — the site is always dark.
- Custom color tokens via `@theme {}`:
  - Background: near-black (#0a0a0a or similar)
  - Surface: slightly lighter (#111111, #1a1a1a)
  - Text: off-white (#e5e5e5) with bright white (#ffffff) for emphasis
  - Accent: gold/amber (#d4af37) — fits "glitter cowboy" brand identity

### 3. Typography

- **Self-hosted fonts via `@fontsource`** — better performance than Google Fonts CDN (no external requests, no FOIT/FOUT issues, works offline).
- Recommended pairing for dark creative portfolio:
  - **Headings: Space Grotesk** — modern geometric sans-serif with personality, excellent contrast on dark backgrounds
  - **Body: Inter** — highly readable, designed for screens, excellent at small sizes on dark backgrounds
  - Alternative heading: Syne (more artistic/edgy) or Epilogue (cleaner)
- Install: `npm install @fontsource-variable/space-grotesk @fontsource-variable/inter`
- Import in layout component, define in Tailwind `@theme {}` as `--font-heading` and `--font-body`.

### 4. Animation Library — GSAP

- **GSAP is now 100% free** (as of 2025, sponsored by Webflow). All plugins included: ScrollTrigger, SplitText, MorphSVG, DrawSVG — no license concerns for commercial use.
- GSAP works perfectly with Astro — use in `<script>` tags within `.astro` components. No framework adapter needed.
- Key plugins for hero section:
  - **gsap.timeline()** — sequence multiple animations
  - **SplitText** — animate individual characters/words (name reveal)
  - **ScrollTrigger** — scroll-based animations for sections below the fold
- Pattern for Astro: import GSAP in a `<script>` tag, target elements with `data-*` attributes or class selectors, run on `DOMContentLoaded` or Astro's built-in hydration.
- Install: `npm install gsap`

### 5. Project Structure

Standard Astro project structure for this portfolio:
```
src/
  layouts/
    BaseLayout.astro       # HTML shell, meta, global CSS, nav, footer
  pages/
    index.astro            # Home with hero + section previews
  components/
    Navigation.astro       # Global nav
    Hero.astro             # Animated hero section
    Footer.astro           # Global footer
  styles/
    global.css             # Tailwind import + @theme tokens
  scripts/
    animations.ts          # GSAP animation setup
public/
  fonts/                   # If not using @fontsource
  favicon.svg
```

### 6. Deployment

- Vercel auto-detects Astro and deploys static sites with zero config. No adapter needed for static output.
- Just push to GitHub and connect repo to Vercel — automatic preview deploys on every push.
- Performance target (< 2s load) is easily achievable with static Astro — typical Astro sites score 95+ on Lighthouse.

## Decisions

1. **Tailwind v4 via `@tailwindcss/vite` plugin** — not the deprecated `@astrojs/tailwind` integration. CSS-first config in `global.css`.

2. **Dark-first design, no theme toggle** — the site IS dark. Base styles are dark. No `dark:` variants needed. Simpler CSS, fewer classes.

3. **GSAP for animations** — now fully free, most capable animation library available. ScrollTrigger + SplitText for hero and scroll animations. No reason to use lesser alternatives.

4. **Self-hosted fonts via @fontsource** — Space Grotesk (headings) + Inter (body). Better performance than CDN, variable font support for optimal file size.

5. **Vercel for deployment** — zero-config static deploy. Push to GitHub → auto preview URL.

6. **Color palette:**
   - `--color-bg: #0a0a0a` (near-black background)
   - `--color-surface: #141414` (elevated surfaces)
   - `--color-surface-light: #1e1e1e` (hover states, borders)
   - `--color-text: #e5e5e5` (body text)
   - `--color-text-bright: #ffffff` (headings, emphasis)
   - `--color-accent: #d4af37` (gold — glitter cowboy brand)
   - `--color-accent-light: #e5c76b` (hover/active accent)

## Constraints Discovered

- **Tailwind v4 has no `tailwind.config.js`** — all customization goes in CSS `@theme {}` directives. Plugins are imported via CSS `@plugin` directive, not JS config.
- **GSAP in Astro requires `<script>` tags** — no React/Vue hydration. Animations run as vanilla JS on the client. This is actually simpler and more performant.
- **@fontsource variable fonts require importing the variable version** — use `@fontsource-variable/space-grotesk` not `@fontsource/space-grotesk` for variable weight support.

## Recommendations for Planning

1. **Split Phase 01 into 2-3 plans:**
   - Plan A (Wave 1): Project scaffold + Tailwind theme + typography + base layout — this is pure setup, no visual design yet
   - Plan B (Wave 1, parallel): Hero section with GSAP animations — independent component work
   - Plan C (Wave 2, depends on A): Navigation + page routing + responsive polish + deploy

2. **File ownership is clean** — Plan A owns config + layout + styles, Plan B owns Hero component + animation scripts, Plan C owns Navigation + pages + deploy config. No overlap.

3. **Keep animation scope tight in Phase 01** — hero section animations only. Scroll-triggered animations for content sections belong in Phase 02/03 when content exists.

4. **Test early** — run `npm run build` after Plan A completes. Catch config issues before layering on components.

5. **Verify mobile responsiveness during Plan C**, not at the end. Tailwind makes this easy with responsive prefixes.
