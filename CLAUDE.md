# Churrería Porfirio — Landing Page

Premium landing page for Churrería Porfirio, a Mexican artisanal churro brand with 40+ locations across Mexico and Latin America. Dark navy theme (`#192330`) with blue accents (`#4A9EFF`). The visual language is clean, bold, and modern — not folksy or kitschy.

---

## Workflow: Design first, then code

**Every new section follows this order:**

1. **Design in Figma** — desktop frame (1440px) + mobile frame (390px) before writing any code.
   - Use the `figma@claude-plugins-official` plugin (MCP) to read and write designs.
   - Design both breakpoints in the same pass so the responsive layout is planned upfront.
   - The Figma file is the source of truth for layout, spacing, and typography decisions.

2. **Implement in Astro** — translate the Figma design to code once it's approved.
   - Static sections → `.astro` components with scoped `<style>` blocks.
   - Interactive sections (maps, carousels, etc.) → React `.tsx` with `client:visible`.
   - Animate with GSAP (skills: `gsap-core`, `gsap-scrolltrigger`, `gsap-timeline`).

3. **Verify** — run `npm run dev` and check at 390px, 768px, and 1440px.

---

## Tech stack

| Tool | Version | Purpose |
|---|---|---|
| Astro | ^6.1.3 | Static site framework, component routing |
| React | ^19.2.4 | Interactive islands via `client:visible` |
| Tailwind CSS | ^4.2.2 | Utility classes (Tailwind v4, `@import "tailwindcss"`) |
| GSAP | ^3.14.2 | All animations — entrance, scroll, parallax |
| react-simple-maps | ^3.0.0 | World map with location dots |

---

## Project structure

```
web/
├── public/
│   └── assets/
│       └── hero-churros.png       # Product hero image (transparent PNG on navy)
├── src/
│   ├── layouts/
│   │   └── Layout.astro           # HTML shell: lang="es", meta, font import
│   ├── styles/
│   │   └── global.css             # Design tokens (@theme), fonts, body reset
│   ├── pages/
│   │   └── index.astro            # Page composition — imports all sections
│   ├── components/
│   │   ├── Hero.astro             # Hero section (pure Astro + inline GSAP script)
│   │   ├── Locations.astro        # Thin wrapper: <LocationsMap client:visible />
│   │   └── LocationsMap.tsx       # React: map + search + infinite carousel
│   └── data/
│       └── locations.ts           # All 45 locations with lat/lng, hours, metadata
```

New sections get their own `.astro` file in `components/` and are added to `index.astro`.

---

## Design tokens

Defined in `src/styles/global.css` as CSS `@theme` variables:

```css
--color-navy:     #192330   /* page background */
--color-navy-dk:  #0F172A   /* darker variant */
--color-blue:     #4A9EFF   /* primary accent */
--color-blue-dim: #2563EB   /* hover / pressed */
--color-cream:    #E6DACB   /* warm secondary text */
--color-white:    #FAFAF5   /* primary text */

--font-display:   'Outfit', sans-serif    /* headings — ExtraBold 800 */
--font-body:      'DM Sans', sans-serif   /* body, labels — Regular 400 / Medium 500 */
```

Spacing follows a 4pt base scale: 4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64px.

---

## Sections

### ✅ Hero (`Hero.astro`)
Two-column CSS Grid: left = text content, right = product image.

- Desktop: `grid-template-columns: 1fr 1fr`
- Tablet (≤900px): single column, image hidden
- Mobile (≤600px): nav links hidden, tighter typography

GSAP entrance timeline fires on load. Uses `window.matchMedia('prefers-reduced-motion')` — **not** `gsap.matchMedia()` — to skip animations when reduced motion is preferred. No `opacity: 0` in CSS; all hidden states set via `gsap.set()`.

ScrollTrigger: product image parallax (`y: -80`) + content fade on scroll exit.

### ✅ Sucursales (`Locations.astro` + `LocationsMap.tsx`)
React island with three parts:

1. **World map** — `react-simple-maps`, `geoNaturalEarth1` projection, dotted country fill via SVG `<pattern>`. Location dots animate in on scroll via GSAP ScrollTrigger (600ms timeout to wait for GeoJSON fetch).
2. **Search bar** — filters all 45 locations by name, state, or country.
3. **Carousel** — infinite auto-scroll via `requestAnimationFrame`. Duplicates the list for a seamless loop. Pauses on hover. When search is active: no duplication, cards center-align with `flexWrap: wrap`.

Hover behavior:
- Map dot → neon cyan (`#00EAFF`) with SVG glow filter, rendered last in DOM for correct z-order.
- Card hover → all other map dots hide, only the active dot shows.
- Map tooltip shows location name + hours (Lun–Vie / Sáb–Dom).

### 🔲 Menú / Catálogo — pending
### 🔲 Nosotros — pending
### 🔲 Contacto — pending

---

## Key patterns

**Astro component with GSAP:**
Write the animation in a `<script>` tag directly in the `.astro` file. Import `gsap` and `ScrollTrigger` there. Always check `prefers-reduced-motion` with `window.matchMedia`, not `gsap.matchMedia()`.

**React island:**
Use `client:visible` so the component only hydrates when it enters the viewport. Import GSAP inside `useEffect` as normal.

**Typography sizing:**
Desktop target sizes are calibrated to 1440px viewport. Use `clamp(mobile, Xvw, desktop)` where `X = (desktop_px / 1440) * 100`. Example: `clamp(52px, 7.5vw, 116px)` → 108px at 1440px.

**Do not** add `opacity: 0` to CSS for elements that GSAP will animate — it causes a blank screen on mobile before JS loads. Always use `gsap.set({ autoAlpha: 0 })` instead.

---

## Running locally

```bash
cd web
npm install
npm run dev      # http://localhost:4321
npm run build    # production build
npm run preview  # preview production build
```

Node ≥ 22.12.0 required.

---

## Skills & MCPs needed

| Tool | Install |
|---|---|
| Figma MCP + figma-use skill | `claude plugins install figma@claude-plugins-official` |
| gsap-core | copy `~/.claude/skills/gsap-core` from partner's machine |
| gsap-scrolltrigger | copy `~/.claude/skills/gsap-scrolltrigger` |
| gsap-timeline | copy `~/.claude/skills/gsap-timeline` |
| ui-ux-pro-max | copy `~/.claude/skills/ui-ux-pro-max` |
