# Plan B — Hero Section + GSAP Animations

**Phase:** 01 — Foundation & Visual Identity
**Wave:** 1 (parallel with Plan A — independent component work)
**Depends on:** Plan A (needs BaseLayout and theme tokens to exist)
**Actual wave:** 2 (must run after Plan A completes scaffold)

**Note:** Although the Hero component is conceptually independent, it requires the Astro project, Tailwind theme tokens, and BaseLayout to exist. Plan B executes after Plan A.

**Estimated scope:** 2 tasks, 3 files

---

## Must-Haves

```yaml
must_haves:
  truths:
    - "Hero section renders full-viewport with name, tagline, and ambient motion"
    - "GSAP animations play on page load: name reveals letter-by-letter, tagline fades in, background has subtle motion"
    - "Hero section is visually striking on both mobile and desktop viewports"
  artifacts:
    - path: "src/components/Hero.astro"
      provides: "Hero section markup with animation-ready elements"
      contains: "data-animate attributes for GSAP targeting"
    - path: "src/scripts/animations.ts"
      provides: "GSAP animation timelines for hero section"
      contains: "gsap.timeline, SplitText or character animation"
    - path: "src/pages/index.astro"
      provides: "Home page with Hero component integrated"
      contains: "<Hero"
  key_links:
    - from: "src/pages/index.astro"
      to: "src/components/Hero.astro"
      via: "Astro component import"
      pattern: "import Hero"
    - from: "src/components/Hero.astro"
      to: "src/scripts/animations.ts"
      via: "script tag import or inline script"
      pattern: "import.*animations|gsap"
    - from: "src/scripts/animations.ts"
      to: "gsap"
      via: "GSAP library import"
      pattern: "import.*gsap"
```

---

## Files Modified

```
src/components/Hero.astro
src/scripts/animations.ts
src/pages/index.astro (update — replace placeholder with Hero)
```

---

## Tasks

### Task 01: Build Hero component with animation-ready markup

<files>src/components/Hero.astro, src/pages/index.astro</files>

<action>
1. Create `src/components/Hero.astro`:
   - Full-viewport section: `min-h-screen` with flex centering
   - Name element: `<h1>` with text "LEX CHRISTOPHERSON" — wrap each character in a `<span>` with class `char` for GSAP SplitText-style animation (or use a single element with `data-animate="name"` for SplitText to split at runtime)
   - Tagline: `<p>` with "Music Artist · Software Creator · Label Founder" with `data-animate="tagline"` attribute
   - Subtle decorative element: a `<div>` with `data-animate="glow"` for ambient background glow effect (radial gradient or blurred circle, gold-tinted)
   - Use Tailwind classes for layout: centered content, proper spacing, responsive text sizes
   - Text sizing: name should be `text-5xl md:text-7xl lg:text-8xl`, tagline `text-lg md:text-xl`
   - Set initial opacity of animated elements to 0 via inline style or Tailwind `opacity-0` — GSAP will animate them in
   - Name uses `font-heading` (Space Grotesk), tagline uses `font-body` (Inter)
   - Gold accent: tagline separator dots or a subtle gold underline on the name

2. Update `src/pages/index.astro`:
   - Import `Hero` component
   - Replace the placeholder `<h1>` and `<p>` content with `<Hero />`
   - Keep inside `<main>` tag within `<BaseLayout>`
</action>

<verify>
- `npm run build` succeeds
- Built HTML contains the hero section with name and tagline text
- Elements have `data-animate` attributes present in output
- Hero section has `min-h-screen` class for full viewport
</verify>

<done>
Hero component renders full-viewport section with name, tagline, and decorative glow element. All animated elements have data attributes for GSAP targeting. Initial state is invisible (opacity 0) awaiting animation.
</done>

---

### Task 02: Implement GSAP hero animations

<files>src/scripts/animations.ts, src/components/Hero.astro</files>

<action>
1. Create `src/scripts/animations.ts`:
   - Import `gsap` and register any needed plugins
   - Create a `initHeroAnimations()` function:
     a. **Name reveal:** Select the name element (`[data-animate="name"]`). Either use GSAP SplitText to split into characters, or manually split if SplitText import has issues in Astro. Animate characters in with stagger: `opacity: 0 → 1`, `y: 20 → 0`, stagger 0.04s, duration 0.6s, ease "power3.out"
     b. **Tagline fade-in:** Select `[data-animate="tagline"]`. Fade in after name completes: `opacity: 0 → 1`, `y: 10 → 0`, duration 0.8s, ease "power2.out"
     c. **Ambient glow:** Select `[data-animate="glow"]`. Subtle pulsing animation: scale 1 → 1.1, opacity cycling, duration 4s, repeat infinite, yoyo true
   - Use `gsap.timeline()` to sequence name → tagline
   - Glow animation runs independently (not on the timeline)
   - Export `initHeroAnimations`

2. Wire animations in `src/components/Hero.astro`:
   - Add a `<script>` tag at the bottom of the component
   - Import and call `initHeroAnimations()` from `src/scripts/animations.ts`
   - Wrap in `document.addEventListener('DOMContentLoaded', ...)` or use Astro's built-in script handling (Astro `<script>` tags are automatically bundled and deferred)

**GSAP in Astro note:** Astro `<script>` tags are processed by Vite — standard ES imports work. The script runs on the client after DOM is ready. No special hydration needed.

**Fallback if SplitText doesn't work in Astro's build:** Manually split text into `<span>` elements in the Astro template and animate those spans directly with GSAP stagger. This is more reliable and avoids plugin import issues.
</action>

<verify>
- `npm run build` succeeds with no GSAP-related errors
- `npm run dev` — hero animations play on page load (name characters stagger in, tagline fades in after)
- Glow element pulses continuously
- No console errors related to GSAP imports
</verify>

<done>
GSAP timeline animates hero section on page load: name characters reveal with stagger, tagline fades in sequentially, ambient glow pulses. Animations are smooth and performant.
</done>
