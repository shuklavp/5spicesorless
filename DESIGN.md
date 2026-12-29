# 5 Spices or Less: DESIGN.md

Visual identity, colour tokens, typography, illustration standard, and component contract for **5spicesorless.com**.
Universal interaction and accessibility rules live in the shared `ui-and-micro-interaction-craft` skill; this file locks in the exact brand tokens and editorial rules for 5 Spices or Less.

## 1. Visual Direction
- **Mood:** Calm, tactile editorial publication paired with quiet founder advisory. Crisp white and cool alabaster paper in light mode; deep midnight navy in dark mode. Zero beige, zero dull brown, and zero heavy dark-box SaaS clutter on light editorial pages.
- **Editorial ink:** Deep midnight ink (`#0C1427`) for headlines and prose, paired with Electric Berry Magenta (`#DE2573` / `#D4186C`) as the lead editorial accent and Cobalt Blue (`#1C4094` / `#2563EB`) for sketches and structured diagrams.
- **Reading comfort:** Generous whitespace, solid paper-like reading surfaces, comfortable line length, and stories ordered newest first across the home page and every desk.

## 2. Colour Tokens (WCAG AA >= 4.5:1 Verified)

### Core Surfaces and Ink

| Role | Token / Class | Light Mode | Dark Mode | Use |
| --- | --- | --- | --- | --- |
| Primary canvas | `canvas-pure` / `canvas-dark` | `#FFFFFF` | `#080D18` | Reading pages, hero, main ground |
| Subtle surface | `canvas-subtle` / `canvas-darkCard` | `#F8FAFC` | `#0F1829` | Resting cards, blockquotes, newsletter well |
| Elevated layer | `dark:bg-[#162238]` | n/a | `#162238` | Dark-mode popovers, modals, dropdowns, and the mobile navigation drawer, one step lighter than resting cards |
| Section ground | `bg-[#F4F6F9]` / `bg-[#F1F2F4]` | `#F4F6F9` / `#F1F2F4` | `#080D18` | Home desks band, Advisory page canvas |
| Structural border | `canvas-border` / `canvas-darkBorder` | `#E2E8F0` | `#1E293B` | 1px hairline card and section dividers |
| Footer ground | `bg-[#070D1B]` | `#070D1B` | `#070D1B` | Persistent dark footer (`#18233C` top rule) |
| Headline ink | `ink-950` / `ink-900` | `#060B14` / `#0C1427` | `#E8EDF5` | Page titles, headings, primary labels. Dark mode softens `dark:text-white` to about 90% off-white (`#E8EDF5`) so headings sit calmly beside `#CBD5E1` body copy |
| Body prose ink | `ink-700` | `#1E293B` | `#CBD5E1` | Long-form story paragraphs and lists |
| Secondary ink | `ink-500` | `#475569` | `#94A3B8` | Captions, metadata, helper copy |

### Brand Accents

| Role | Token / Class | Light Mode | Dark Mode | Use |
| --- | --- | --- | --- | --- |
| Lead berry accent | `berry-600` / `berry-700` | `#DE2573` / `#C2185B` | `#E93B86` / `#F06292` | Primary CTAs, drop caps, keyboard focus rings |
| Editorial prose accent | `.story-prose a` / `.punchline` | `#D4186C` | `#E93B86` | Underlined inline links and restrained punchlines |
| Advisory dark link | `dark:text-[#F472B6]` | `#C2185B` | `#F472B6` | Resources link on Advisory (verified `6.32:1` in dark mode) |
| Cobalt secondary | `cobalt-600` / `cobalt-700` | `#2563EB` / `#1D5EC9` | `#3B82F6` / `#93C5FD` | Links, secondary cues, sketch ink family |
| Advisory terracotta | `bg-[#BC5259]` | `#BC5259` | `#2A1417` | Mutual Fit band and Advisory primary form actions |
| Proof stat emerald | `text-[#146B53]` | `#146B53` | `#6FD3B3` | SmarterHomes proof figures and confirmation ticks |

### Five Essentials Sibling Palette (`/advisory/`, `.fe-c0` to `.fe-c4`)

Each Essential carries its own distinct ink, tint, border line, and diagram fill so the five pillars never look like identical boxes. Before states stay muted stone (`#8C756C` stroke / `#F4ECE8` fill in light mode; `#B7A69C` / `#23242E` in dark mode) on `#F7F9FC` light paper (`#0C1424` dark).

| Essential | Class | Light Ink / Tint / Line / Fill | Dark Ink / Tint / Line / Fill |
| --- | --- | --- | --- |
| The Foundations | `.fe-c0` (Cobalt) | `#1C4094` / `#EFF4FC` / `#B9C8E2` / `#E7EEF8` | `#7CA4FF` / `#14213A` / `#3D5688` / `#16294A` |
| Plain Truth | `.fe-c1` (Ochre) | `#A45218` / `#FBF3EC` / `#E6C7AC` / `#F8EBDD` | `#F0A56B` / `#2A211A` / `#6E4E34` / `#33271D` |
| Cohesion | `.fe-c2` (Teal) | `#126B61` / `#EDF7F5` / `#ACD6D0` / `#DDF0EC` | `#5EC9BC` / `#102724` / `#2F6660` / `#123330` |
| Calculated Risk | `.fe-c3` (Claret) | `#7D2954` / `#F9F0F5` / `#E2BCD0` / `#F4E1EB` | `#E48BB7` / `#2A1A24` / `#6E3D58` / `#351F2D` |
| Restraint | `.fe-c4` (Slate) | `#374151` / `#F2F4F7` / `#C9D0DA` / `#E6E9EE` | `#CBD5E1` / `#1B2331` / `#4B5768` / `#232C3B` |

### Home Desk Card Tints (`src/components/ValueProps.jsx`)

Light mode uses calm, tinted cards with dark ink (`#0F172A`) and distinct sibling accents so they never read as heavy dark blocks on a light editorial page. Dark mode retains deep tonal gradients.

| Desk | Light Ground / Border / Accent / Kicker | Dark Gradient | Approved Watermark |
| --- | --- | --- | --- |
| Life | `#EDF6F0` / `#BFDCCB` / `#1F7A4D` / `#14603C` | `#0F3822` via `#0B2A1A` to `#071D12` | Faint `01` |
| Food | `#FBF3E4` / `#E8D3AE` / `#B45309` / `#8A4B08` | `#221611` via `#170E0A` to `#0D0705` | Faint `02` |
| Work | `#EAF1FA` / `#C3D5EC` / `#1D5FA8` / `#174E8C` | `#132238` via `#0D1829` to `#070D17` | Faint `03` |

## 3. Typography
All fonts are self-hosted variable WOFF2 files in `public/fonts/` (declared in `src/styles/fonts-fraunces.css` and `src/styles/fonts-base.css`).

- **Editorial Serif:** `Fraunces`, `Playfair Display`, `Georgia`, `serif` (weights `300` to `900`, `font-optical-sizing: auto`, normal and true italic). Used for body copy, page headings, story prose (`1.125rem` / `18px`, `line-height: 1.85`, weight `300`), and editorial drop caps (`3.8rem`, weight `800`, `#DE2573`).
- **UI Sans:** `"Plus Jakarta Sans"`, `Inter`, `system-ui`, `sans-serif` (weights `400` to `700`). Used on the Fractional Operator pillar page and inside Five Essentials diagram labels.
- **Monospace:** `"JetBrains Mono"`, `monospace` (weights `400` to `700`, normal and true italic). Used for desk kickers, navigation items, dates, form labels, and machine text.
- **Dark-mode heading weight:** Heavy `font-black` headings step one weight lighter in dark mode (`font-weight: 800`) where halation makes strokes look bloated.
- **Defaults:** `font-synthesis: none`, `text-wrap: balance` on `h1` to `h4`, `text-wrap: pretty` on `p`, and `font-variant-numeric: tabular-nums` on proof stats and numeric metrics.
- **Readable minimums:** Keep mobile stat captions and footer lines at `>= 14px` (`text-sm`). Keep all mobile `<input>`, `<select>`, and `<textarea>` controls at `>= 16px` (`text-base sm:text-sm`) so iOS Safari never auto-zooms on focus.

## 4. Illustration, Artwork, and Editorial Diagrams
- **Borderless raster sketches:** Every editorial illustration must be real raster PNG or WebP artwork blended borderlessly directly onto the page surface (zero borders, zero white or cream boxes, zero drop shadows on `.story-prose img`).
- **Light and dark ink standard:** Light mode uses rich, lively hues of blue ink blended into the light canvas. Dark mode uses borderless silver-slate or charcoal tonal engraving on a dark ground so illustrations never glow neon.
- **Strict prohibition:** Never ship LLM-coded inline SVG doodles or SVG `feTurbulence` wobble filters as editorial illustrations.
- **Dark-mode image dimming:** Non-sketch photographs and document previews (such as the checklist preview on `/resources/`) carry `.dm-photo-dim`, which applies `filter: brightness(0.84) contrast(1.04)` in dark mode so bright white areas do not glare. Line sketches never use this dimming; they switch to their own transparent silver-slate `-dark.png` asset instead.
- **Automatic dark-mode sketches:** `npm run build` first runs `scripts/make-dark-sketches.mjs` (then `scripts/optimize-images.mjs`). For blue line sketches on the explicit allowlist in that script, it creates a transparent silver-blue `<name>-dark-auto.webp` with `scripts/convert_dark_sketch.py` (ink `#C2D3EA`, max alpha `0.85`) when no hand-made `<name>-dark.png` sits beside the source. A hand-made `-dark.png` always wins, so the Home house (`/sketches/house-sketch-dark.png`), the Letterbox streetscape (`/streetscape-sketch-dark.png`) and the British Library (`/illustrations/british-library-lucknow-dark.png`) keep their hand-made dark versions. Photos, logos, footer art and the legacy light-on-dark `*-sketch.jpeg` files (life, food, work) are never converted, and the About portrait (`profile-sketch*`) is always left as it is. The generated `*-dark-auto.webp` files are committed, so the build still works when Python, Pillow or numpy are unavailable; the prebuild step only warns and never fails the build. Pages use the auto WebP only when no hand-made dark file exists: today that is the Food, Life and Work desk sketches (`/food-sketch-blue-dark-auto.webp`, `/life-sketch-blue-dark-auto.webp`, `/work-sketch-blue-dark-auto.webp`). `/sketches/postbox-sketch.png` also has an auto version, but no page uses it yet. Story images fall back to the auto WebP through `src/utils/optimizeMarkdownImages.js` when their hand-made dark file is missing. Serve the compressed `/optimized/` copies, never the lossless source WebP.
- **About Genesis card in dark mode:** The About-page Genesis card uses a dark navy tonal surface (`dark:bg-[#0F1829]`, `dark:border-slate-800/80`, `.edge-lit-dm`) with `#E8EDF5` headings and `slate-300` body copy, and the kitchen sketch swaps to the borderless silver-slate `/genesis-kitchen-dark.png`.
- **Explicit portrait exception:** The About-page charcoal portrait sketch (`/profile-sketch-charcoal.png` in `src/components/AboutPage.jsx`) keeps its white interior (`#FFFFFF`) inside a `#F8FAFC` (`bg-canvas-subtle`) frame with a subtle `#E2E8F0` (`border-canvas-border`) border. In dark mode the framed portrait stays light, gently softened (`dark:bg-[#E4E9F0]` frame and `dark:brightness-90` on the sketch) so it honours the exception without glaring.
- **Editorial diagrams:** Any custom HTML or SVG explainer or framework diagram (such as the Five Essentials Before/After wipe) must stay flat with no drop shadows, inherit the site's exact palette and fonts, and stay within **9 nodes, 12 arrows, and 2 accent elements** per diagram. Split into two diagrams if a concept needs more.

## 5. Elevation, Structure, Glass, and Restraint
- **Elevation vs structure:** Use `1px` borders (`#E2E8F0` light / `#1E293B` dark) to define structure on resting cards and sections. Reserve shadows for genuine elevation (scrolled sticky header, floating mobile navigation drawer, modal overlays, and subtle `2px` hover lifts). In dark mode, `.edge-lit` and `.edge-lit-dm` apply a quiet directional `1px` top-left rim highlight. Dark surfaces step progressively lighter as they come closer: `#080D18` page ground, then `#0F1829` resting cards, then `#162238` elevated layers (popovers, modals, dropdowns, and the mobile navigation drawer).
- **Restrained frosted glass:** Limit `backdrop-filter: blur(18px) saturate(160%)` strictly to the scrolled sticky `.site-header` and transient `.mobile-menu`, with solid fallbacks for `@supports not (backdrop-filter)` and `@media (prefers-reduced-transparency: reduce)`. Reading pages stay solid and paper-like.
- **Icons and alignment:** Use Lucide icons matched to neighbouring text weight and optically aligned with labels and arrows.
- **Visual restraint:** Omit decorative zero-padded `01`/`02`/`03` prefixes on cards, dropdowns, and Letterbox steps (sole approved exception: the faint `01`/`02`/`03` watermarks on the three Home desk cards). Cut redundant uppercase eyebrow subtitles and repeated adjacent framework explanations.
- **Editorial story accents:** Inline links inside story prose carry a subtle berry underline (`.story-prose a`); key punchlines use `.punchline` or `.punchline-italic` sparingly (2 to 3 per story).

## 6. Motion, Mobile Touch Polish, and Verification
- **Explicit transitions only:** Never use `transition: all` or Tailwind `transition-all`. Animate only explicit properties (`transform`, `opacity`, `background-color`, `border-color`, `color`, `box-shadow`, `width`).
- **Natural scale and asymmetric exits:** Never animate from `scale(0)` (start from `0.95` to `0.97` with `opacity: 0`). Make exit transitions mirror entries and run slightly faster (for example, `.mobile-menu` opens in `250ms` and closes in `200ms`). Prefer interruptible CSS transitions over rigid keyframes for interactive toggles, and honour `prefers-reduced-motion`.
- **Touch and mobile-native polish:**
  - Scope all hover states to hover-capable pointers via `future: { hoverOnlyWhenSupported: true }` in `tailwind.config.js` and `@media (hover: hover)` in `src/index.css` so phone taps never leave sticky hover states.
  - Suppress the default grey tap flash (`-webkit-tap-highlight-color: transparent`) on interactive elements and prevent accidental long-press text selection (`user-select: none`) on buttons.
  - Use dynamic viewport height (`min-h-dvh` / `100dvh`) instead of `100vh` / `min-h-screen` to avoid mobile address-bar jumps.
  - Keep `overscroll-behavior: contain` on the mobile navigation drawer and modal overlays.
  - Include `viewport-fit=cover` in `<meta name="viewport">` and apply `env(safe-area-inset-*)` padding on the sticky header, mobile drawer, and footer.
- **Verification:** Inspect rendered pages across `1440px`, `1280px`, `1024px`, `768px`, and `390px` in both light and dark modes, including a worst-case extra-long essay title check at `390px` to confirm zero horizontal overflow and intact card geometry.
