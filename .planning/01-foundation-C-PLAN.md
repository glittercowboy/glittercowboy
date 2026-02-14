# Plan C — Navigation + Pages + Responsive + Deploy

**Phase:** 01 — Foundation & Visual Identity
**Wave:** 2 (depends on Plan A for layout + theme, Plan B for hero integration)
**Depends on:** Plan A, Plan B
**Estimated scope:** 3 tasks, 6 files

---

## Must-Haves

```yaml
must_haves:
  truths:
    - "Global navigation links to Music, Software, About, and Contact sections"
    - "Navigation is visible and usable on both mobile and desktop"
    - "All placeholder pages exist and render with correct layout"
    - "Site deploys to Vercel preview and loads in under 2 seconds"
    - "Dark theme renders consistently across mobile and desktop breakpoints"
  artifacts:
    - path: "src/components/Navigation.astro"
      provides: "Global nav with links to all sections"
      contains: "Music, Software, About, Contact links"
    - path: "src/pages/music.astro"
      provides: "Music page placeholder"
    - path: "src/pages/software.astro"
      provides: "Software page placeholder"
    - path: "src/pages/about.astro"
      provides: "About page placeholder"
    - path: "src/pages/contact.astro"
      provides: "Contact page placeholder"
    - path: "src/layouts/BaseLayout.astro"
      provides: "Updated layout with Navigation integrated"
      contains: "<Navigation"
  key_links:
    - from: "src/layouts/BaseLayout.astro"
      to: "src/components/Navigation.astro"
      via: "Astro component import"
      pattern: "import Navigation"
    - from: "src/components/Navigation.astro"
      to: "src/pages/*.astro"
      via: "href links"
      pattern: "href=./(music|software|about|contact)"
    - from: "src/pages/*.astro"
      to: "src/layouts/BaseLayout.astro"
      via: "Layout wrapper"
      pattern: "<BaseLayout"
```

---

## Files Modified

```
src/components/Navigation.astro
src/layouts/BaseLayout.astro (update — add Navigation)
src/pages/music.astro
src/pages/software.astro
src/pages/about.astro
src/pages/contact.astro
```

---

## Tasks

### Task 01: Build Navigation component with mobile support

<files>src/components/Navigation.astro, src/layouts/BaseLayout.astro</files>

<action>
1. Create `src/components/Navigation.astro`:
   - Fixed/sticky nav at top of page: `fixed top-0 w-full z-50`
   - Background: semi-transparent dark with backdrop blur (`bg-bg/80 backdrop-blur-md`)
   - Logo/brand: "glittercowboy" text link to `/`, using `font-heading`, gold accent color
   - Desktop nav links (visible `md:flex`, hidden on mobile): Music, Software, About, Contact
   - Links styled: `text-text hover:text-accent` transition, uppercase tracking-wide, small text
   - Active page detection: use `Astro.url.pathname` to highlight current page link with `text-accent`
   - Mobile hamburger button (visible on small screens, hidden `md:hidden` on desktop):
     - Three-line icon using divs or SVG
     - Toggle a mobile menu overlay on click
   - Mobile menu: full-screen overlay with centered links, slide-in animation
   - Mobile menu uses a small `<script>` for toggle behavior (vanilla JS — add/remove a class)
   - Close mobile menu on link click (navigate away closes it naturally in Astro MPA)

2. Update `src/layouts/BaseLayout.astro`:
   - Import `Navigation` component
   - Add `<Navigation />` above the `<slot />`
   - Add `pt-16` or similar padding to body/main to account for fixed nav height
</action>

<verify>
- `npm run build` succeeds
- Nav renders with all 4 section links
- At desktop width: horizontal link layout visible
- At mobile width: hamburger icon visible, clicking it shows/hides menu
- Logo links to `/`
- Current page link is highlighted with gold accent
</verify>

<done>
Global navigation renders with desktop horizontal layout and mobile hamburger menu. All section links present. Active page highlighted. Fixed positioning with backdrop blur on dark background.
</done>

---

### Task 02: Create placeholder pages for all sections

<files>src/pages/music.astro, src/pages/software.astro, src/pages/about.astro, src/pages/contact.astro</files>

<action>
1. Create each page file with identical structure:
   - Import `BaseLayout`
   - Wrap content in `<BaseLayout title="Section Name — Lex Christopherson">`
   - `<main>` with `min-h-screen` and proper padding (`pt-24 px-6`)
   - `<h1>` with the section name (e.g., "Music", "Software", "About", "Contact") — styled large, `font-heading`, `text-text-bright`
   - `<p>` with "Coming soon." in muted text — placeholder for Phase 02/03 content
   - Each page is minimal but proves routing and layout work

2. Page-specific titles:
   - `/music` → "Music — Lex Christopherson"
   - `/software` → "Software — Lex Christopherson"
   - `/about` → "About — Lex Christopherson"
   - `/contact` → "Contact — Lex Christopherson"

**Keep these pages minimal.** Real content comes in Phase 02 and 03. The goal here is to verify navigation routing and consistent layout rendering across all pages.
</action>

<verify>
- `npm run build` succeeds — all pages in build output
- Each page accessible at `/music`, `/software`, `/about`, `/contact`
- All pages render with BaseLayout (nav, footer, dark theme, correct fonts)
- Browser title tag updates per page
</verify>

<done>
All four section pages exist with correct layout, titles, and placeholder content. Navigation links work — clicking each link lands on the correct page with consistent dark theme.
</done>

---

### Task 03: Responsive polish and Vercel deployment

<files>src/components/Hero.astro (minor tweaks), src/components/Navigation.astro (minor tweaks)</files>

<action>
1. **Responsive audit:**
   - Run `npm run dev` and test at common breakpoints: 375px (mobile), 768px (tablet), 1280px (desktop)
   - Hero: verify text doesn't overflow on mobile, name scales down properly, glow doesn't cause horizontal scroll
   - Navigation: verify hamburger appears on mobile, desktop links on wider screens
   - Footer: verify it sits at bottom, text doesn't clip
   - Fix any overflow, spacing, or readability issues found

2. **Performance check:**
   - Run `npm run build` and check build output size
   - Verify no unnecessary JS bundles (Astro should produce minimal JS — only GSAP scripts and nav toggle)
   - Check that fonts are bundled from node_modules (not external CDN requests)

3. **Deploy to Vercel:**
   - Initialize git repo if not already: `git init` (already exists per context)
   - Ensure `.gitignore` includes `node_modules/`, `dist/`, `.astro/`
   - Commit all project files
   - Push to GitHub (create remote repo if needed via `gh repo create glittercowboy --public --source=. --push`)
   - Connect to Vercel: `npx vercel --yes` for first deploy, or push to GitHub and let Vercel auto-detect
   - Verify preview URL loads, renders correctly, loads under 2 seconds

**Deploy notes:**
- Vercel auto-detects Astro — no special config needed
- Static output is the default — no SSR adapter required
- If `vercel` CLI isn't installed: `npm install -g vercel`
</action>

<verify>
- Site renders correctly at 375px, 768px, and 1280px widths
- No horizontal scroll overflow on any viewport
- `npm run build` output size is reasonable (< 500KB total)
- Vercel preview URL is accessible and loads
- Page load time < 2 seconds on preview URL
</verify>

<done>
Site is responsive across mobile, tablet, and desktop. Deployed to Vercel preview URL. Loads under 2 seconds. All Phase 01 success criteria met: build works, hero animates, nav links to all sections, dark theme consistent, deployed to preview.
</done>
