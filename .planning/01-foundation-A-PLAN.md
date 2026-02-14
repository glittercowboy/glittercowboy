# Plan A — Project Scaffold + Theme + Layout

**Phase:** 01 — Foundation & Visual Identity
**Wave:** 1 (no dependencies)
**Estimated scope:** 3 tasks, 7 files

---

## Must-Haves

```yaml
must_haves:
  truths:
    - "Astro project builds successfully with `npm run build` producing static output"
    - "Tailwind v4 processes custom theme tokens (colors, fonts) in built CSS"
    - "Base layout renders dark background, correct fonts, and consistent spacing"
    - "Self-hosted fonts (Space Grotesk, Inter) load without external requests"
  artifacts:
    - path: "package.json"
      provides: "Project dependencies (astro, tailwind, gsap, fontsource)"
    - path: "astro.config.mjs"
      provides: "Astro config with Tailwind v4 Vite plugin"
    - path: "src/styles/global.css"
      provides: "Tailwind import + @theme tokens (colors, fonts, spacing)"
    - path: "src/layouts/BaseLayout.astro"
      provides: "HTML shell with meta, font imports, global CSS, slot"
    - path: "src/pages/index.astro"
      provides: "Home page using BaseLayout"
    - path: "src/components/Footer.astro"
      provides: "Global footer component"
  key_links:
    - from: "astro.config.mjs"
      to: "@tailwindcss/vite"
      via: "Vite plugin registration"
      pattern: "tailwindcss.*vite"
    - from: "src/layouts/BaseLayout.astro"
      to: "src/styles/global.css"
      via: "CSS import in frontmatter"
      pattern: "import.*global\\.css"
    - from: "src/layouts/BaseLayout.astro"
      to: "@fontsource-variable"
      via: "Font imports in frontmatter"
      pattern: "import.*fontsource"
    - from: "src/pages/index.astro"
      to: "src/layouts/BaseLayout.astro"
      via: "Layout wrapper"
      pattern: "<BaseLayout"
```

---

## Files Modified

```
package.json
astro.config.mjs
src/styles/global.css
src/layouts/BaseLayout.astro
src/pages/index.astro
src/components/Footer.astro
tsconfig.json
```

---

## Tasks

### Task 01: Initialize Astro project with Tailwind v4 and dependencies

<files>package.json, astro.config.mjs, tsconfig.json</files>

<action>
1. Create new Astro project: `npm create astro@latest . -- --template minimal --no-install --no-git`
2. Install core dependencies: `npm install`
3. Add Tailwind v4 via Astro CLI: `npx astro add tailwind` (this installs `@tailwindcss/vite` and configures the Vite plugin in `astro.config.mjs`)
4. Install animation and font packages: `npm install gsap @fontsource-variable/space-grotesk @fontsource-variable/inter`
5. Verify `astro.config.mjs` has `@tailwindcss/vite` as a Vite plugin — NOT the deprecated `@astrojs/tailwind` integration
6. Ensure `tsconfig.json` extends `astro/tsconfigs/strict`

**Important:** If `npx astro add tailwind` produces a different config structure than expected, manually configure `@tailwindcss/vite` as a Vite plugin:
```js
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({ vite: { plugins: [tailwindcss()] } });
```
</action>

<verify>
- `npm run build` succeeds with zero errors
- `node_modules/gsap` exists
- `node_modules/@fontsource-variable/space-grotesk` exists
- `astro.config.mjs` contains tailwindcss vite plugin reference
</verify>

<done>
Astro project initialized with Tailwind v4, GSAP, and font packages installed. Build passes cleanly.
</done>

---

### Task 02: Configure Tailwind theme tokens and global styles

<files>src/styles/global.css</files>

<action>
Create `src/styles/global.css` with:

1. Tailwind import: `@import "tailwindcss";`
2. `@theme` block defining all custom design tokens:
   - Colors: `--color-bg: #0a0a0a`, `--color-surface: #141414`, `--color-surface-light: #1e1e1e`, `--color-text: #e5e5e5`, `--color-text-bright: #ffffff`, `--color-accent: #d4af37`, `--color-accent-light: #e5c76b`
   - Fonts: `--font-heading: 'Space Grotesk Variable', sans-serif`, `--font-body: 'Inter Variable', sans-serif`
3. Base styles (NOT in `@theme`, use regular CSS):
   - `body`: background `--color-bg`, color `--color-text`, font-family `--font-body`, antialiased rendering
   - `h1, h2, h3, h4, h5, h6`: font-family `--font-heading`, color `--color-text-bright`
   - `a`: color `--color-accent`, hover transitions
   - `::selection`: gold background with dark text
   - Smooth scrolling on `html`

**Note:** Tailwind v4 uses CSS-first config. NO `tailwind.config.js` file. All tokens go in `@theme {}`.
</action>

<verify>
- `npm run build` succeeds
- Built CSS output contains the custom color values (#0a0a0a, #d4af37)
- No `tailwind.config.js` file exists (Tailwind v4 CSS-first)
</verify>

<done>
Custom theme tokens defined. Dark color palette, typography scale, and base element styles configured via Tailwind v4 CSS-first config.
</done>

---

### Task 03: Build BaseLayout and initial page structure

<files>src/layouts/BaseLayout.astro, src/pages/index.astro, src/components/Footer.astro</files>

<action>
1. Create `src/layouts/BaseLayout.astro`:
   - Frontmatter: import `global.css`, import both `@fontsource-variable` packages
   - Accept `title` and `description` props (with defaults: "Lex Christopherson", "Music artist, software creator, label founder")
   - HTML shell: `<!DOCTYPE html>`, `<html lang="en">`, proper `<head>` with charset, viewport, title, description meta, favicon link
   - `<body>` with `<slot />` for page content
   - Include `<Footer />` component at bottom of body
   - Add class to body for global styling hook

2. Create `src/components/Footer.astro`:
   - Simple footer with copyright: "© 2026 Lex Christopherson"
   - Styled with Tailwind: muted text, centered, padded, border-top using surface-light color
   - Keep minimal — no social links yet (Phase 03)

3. Update `src/pages/index.astro`:
   - Import and wrap with `<BaseLayout>`
   - Add temporary content: `<main>` with an `<h1>` saying "Lex Christopherson" and a `<p>` with "Music · Software · Glitter Cowboy" — just enough to verify layout renders
   - This placeholder content will be REPLACED by the Hero component in Plan B

4. Delete `src/pages/index.astro` default Astro welcome content if it exists from the template
</action>

<verify>
- `npm run build` succeeds
- `npm run dev` serves the site (check it starts without errors)
- Built HTML contains: `<html lang="en">`, viewport meta, the title, font references
- Body has dark background, Space Grotesk on headings, Inter on body text
- Footer renders at bottom
</verify>

<done>
BaseLayout with proper HTML head, font loading, and global CSS renders a dark-themed page. Index page shows placeholder content with correct typography. Footer displays at bottom.
</done>
