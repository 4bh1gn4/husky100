---
name: Abhigna
description: A calm personal portfolio with one small living companion, a blue blob that naps on a sketched couch and follows the visitor through the pages.
colors:
  ground: "#0f1218"
  ink: "#eceff4"
  ink-soft: "#aab1c0"
  ink-mute: "#8c94a5"
  line: "rgba(236, 239, 244, 0.09)"
  fill: "rgba(236, 239, 244, 0.055)"
  fill-hover: "rgba(236, 239, 244, 0.1)"
  solid: "#eceff4"
  on-solid: "#0f1218"
  sketch: "rgba(236, 239, 244, 0.82)"
  pool-a: "#1d3566"
  pool-b: "#2a2550"
  pool-c: "#173f4a"
  speck: "#cfdcf5"
  blob-hi: "#6aa6ff"
  blob-lo: "#2f6fe0"
  blob-eye: "#0f1218"
  focus: "#8fbaff"
  ground-light: "#f3f4f7"
  ink-light: "#141822"
  ink-soft-light: "#4a5263"
  ink-mute-light: "#5d6576"
  line-light: "rgba(20, 24, 34, 0.1)"
  fill-light: "rgba(20, 24, 34, 0.045)"
  fill-hover-light: "rgba(20, 24, 34, 0.08)"
  solid-light: "#141822"
  on-solid-light: "#f3f4f7"
  sketch-light: "rgba(20, 24, 34, 0.78)"
  pool-a-light: "#b9cdf5"
  pool-b-light: "#d9cff2"
  pool-c-light: "#bfe3e6"
  speck-light: "#6a7a9c"
  blob-eye-light: "#141822"
  focus-light: "#2f6fe0"
  lamp-glow: "rgba(255, 238, 208, 0.16)"
  lamp-glow-edge: "rgba(255, 238, 208, 0.05)"
  lamp-glow-light: "rgba(255, 214, 150, 0.32)"
  lamp-glow-edge-light: "rgba(255, 214, 150, 0.1)"
  lamp-bulb: "#fff1d6"
  room-dim: "rgba(4, 6, 10, 0.38)"
  room-dim-light: "rgba(20, 24, 34, 0.07)"
  blob-shadow: "rgba(96, 150, 255, 0.34)"
  blob-shadow-edge: "rgba(96, 150, 255, 0.1)"
  blob-shadow-light: "rgba(20, 24, 34, 0.34)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, sans-serif"
    fontSize: "clamp(3.25rem, 7.4vw, 6rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.015em"
    fontVariation: "opsz auto"
  headline:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, sans-serif"
    fontSize: "clamp(3rem, 7vw, 5.75rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.015em"
  section:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, sans-serif"
    fontSize: "clamp(1.9rem, 3.2vw, 2.6rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  subtitle:
    fontFamily: "Bricolage Grotesque, Hanken Grotesk, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.6rem)"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "clamp(1.1rem, 1.5vw, 1.35rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1
rounded:
  pill: "999px"
  panel: "1.6rem"
spacing:
  page-x: "clamp(1.25rem, 8vw, 10rem)"
  pill-gap: "0.75rem"
  stack-sm: "1.4rem"
  stack-md: "2.5rem"
  section: "6rem"
components:
  pill:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.4rem"
    height: "2.75rem"
  pill-hover:
    backgroundColor: "{colors.fill-hover}"
  pill-solid:
    backgroundColor: "{colors.solid}"
    textColor: "{colors.on-solid}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.4rem"
    height: "2.75rem"
  nav:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    padding: "0 0.4rem 0 1.5rem"
    height: "3.5rem"
  nav-mobile:
    rounded: "{rounded.panel}"
    padding: "0.4rem 0.4rem 0.4rem 1.1rem"
  nav-link:
    textColor: "{colors.ink-mute}"
    rounded: "{rounded.pill}"
    padding: "0 1.05rem"
    height: "2.6rem"
  nav-link-hover:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.ink}"
  nav-link-active:
    backgroundColor: "{colors.solid}"
    textColor: "{colors.on-solid}"
  theme-toggle:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.pill}"
    size: "2.6rem"
  next-link:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "6rem 0 4.5rem"
---

# Design System: Abhigna

## Overview

**Creative North Star: "A Quiet Room, One Small Guest"**

The site is a calm, dim room. The walls are a near-black blue-grey, slow pools of blue and violet light drift behind the words, and a few faint specks float like dust in lamplight. Everything a recruiter needs (name, one plain sentence, the way into the work) sits in clean, generous type. The only thing alive is a small blue blob. It naps on a hand-drawn loveseat between two potted plants and an unlit floor lamp. On the first click, key or scroll it wakes, the lamp clicks on, the room brightens a touch, and the blob follows the visitor from ledge to ledge down every page.

Warmth comes from the companion, never from decoration. The page refuses the dark-plus-neon developer template, the cold corporate product page, the generic portfolio template, anything busy or cluttered, and anything that reads as a toy. The blob stays small (64px) and the sketches stay quiet so the work leads.

Props are drawn, not rendered: they should look like someone really drew them by hand, never graphical. Every stroke wobbles, bows, overshoots and doubles back the way a pen does, with light hatching and no filled shapes. The ink is white on the dark ground and flips to dark ink on the pale ground in light mode. Ink is the material; its colour follows the paper.

**Key Characteristics:**
- Dark default (#0f1218) with a full light theme (#f3f4f7) swapped by one `data-theme` attribute.
- One saturated hue, the blob's blue, which also carries focus and text selection.
- Every pill is fully rounded on a faint translucent fill with a hairline border.
- Bricolage Grotesque display over Hanken Grotesk body, both self-hosted variable fonts.
- A lively but quiet backdrop: three blurred light pools and ten drifting specks that lean toward the cursor.
- A physics-driven companion with sleep, wake, hop, ledge landing and a dive through the next-page link.
- A room light: Home opens slightly dimmed with the lamp off, and waking the blob turns it on with a faint warm glow.

## Colors

A near-monochrome blue-grey palette in two themes, with one blue reserved for the living thing on the page.

### Primary
- **Blob Blue** (#6aa6ff highlight to #2f6fe0 base): the blob's radial-gradient body, identical in both themes. The base blue also fills `::selection` (white text) and is the light-theme focus ring.
- **Focus Blue** (#8fbaff dark / #2f6fe0 light): the 2px focus outline, offset 3px, fully rounded.

### Neutral
- **Night Ground** (#0f1218) / **Paper Ground** (#f3f4f7): page and html background; also the meta theme-color.
- **Ink** (#eceff4 dark / #141822 light): headings, body, solid pill fill.
- **Soft Ink** (#aab1c0 / #4a5263): lead sentences, subtitle line, row descriptions, toggle icon.
- **Mute Ink** (#8c94a5 / #5d6576): inactive nav links, the "Next" lead word, arrow icons, placeholder copy.
- **Hairline** (ink at 9% / 10%): every border and divider.
- **Veil** (ink at 5.5% / 4.5%, hover 10% / 8%): pill and toggle fills.
- **Sketch Ink** (ink at 82% / 78%): couch, lamp and sleep "z" strokes.

### Tertiary (atmosphere only)
- **Pool Blue, Pool Violet, Pool Teal** (#1d3566, #2a2550, #173f4a dark; #b9cdf5, #d9cff2, #bfe3e6 light): the three backdrop light pools, at 0.55 opacity dark and 0.7 light. Never used on text or components.
- **Speck** (#cfdcf5 / #6a7a9c): 2px to 3px drifting dust points at 0.2 to 0.35 opacity.

### Light (lamp and shadow only)
- **Lamp Glow** (rgba(255,238,208,0.16) fading to 0.05 in dark mode; rgba(255,214,150,0.32) fading to 0.1 in light mode): a 520px radial pool centred on the lamp shade, plus a blurred beam (bulb #fff1d6 at 0.55 opacity fading to 0, shown at 0.6) under the shade. It shows only when the lamp is on.
- **Room Dim** (rgba(4,6,10,0.38) dark / rgba(20,24,34,0.07) light): a fixed veil over the backdrop while the lamp is off. It sits under the page content, so it never dims text.
- **Blob Shadow** (rgba(96,150,255,0.34) fading to rgba(96,150,255,0.1) in dark mode; rgba(20,24,34,0.34) in light mode): the contact shadow under the blob.

### Named Rules
**The One Blue Rule.** The blob's blue family is the only saturated colour on the page, and it marks only the companion, focus and selection. Components stay ink on veil. The lamp's warm glow is light in the room, not a second accent: it never colours text, borders or components.

**The Ink Follows the Paper Rule.** Sketch strokes, sleep marks, the blob's eyes and the contact shadow take their colour from the theme: light ink on the dark ground, dark ink on the pale ground. A white-ink prop on the light theme is a bug.

## Typography

**Display Font:** Bricolage Grotesque (fallback Hanken Grotesk, sans-serif), variable on weight (200 to 800), width (75% to 100%) and optical size, with `font-optical-sizing: auto`. Its soft, slightly quirky grotesque shapes carry the personality the user asked for without turning playful.
**Body Font:** Hanken Grotesk (fallback sans-serif), variable 100 to 900. Plain, warm and easy to skim.

Both are self-hosted from `public/fonts` as latin and latin-ext woff2 subsets with `font-display: swap`; the two latin files are preloaded.

### Hierarchy
- **Display** (600, clamp(3.25rem, 7.4vw, 6rem), 1.02, -0.015em): the Home name-led headline only.
- **Headline** (600, clamp(3rem, 7vw, 5.75rem), 1.02, -0.015em): each inner page's h1.
- **Title** (600, clamp(2rem, 4vw, 3.25rem), 1): the next-page link label; room rows use a smaller step (clamp(1.6rem, 2.6vw, 2.25rem)).
- **Section** (600, clamp(1.9rem, 3.2vw, 2.6rem)): h2 section headings.
- **Subtitle** (display face, 500, clamp(1.25rem, 2vw, 1.6rem), 1.25, Soft Ink): one muted line directly under the Home headline.
- **Lead** (400, clamp(1.1rem, 1.5vw, 1.35rem), 1.55, Soft Ink, max 36rem): the one plain sentence under a headline.
- **Body** (400, 1.0625rem, 1.6): running text.
- **Label** (500, 1rem / 0.95rem in nav, line-height 1): pills and nav links.

All h1 to h3 use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.

### Named Rules
**The Shared Tracking Rule.** Every display-face size uses -0.015em tracking and weight 600 (500 for the subtitle line). No uppercase, no wide-tracked labels.

## Layout

- **Page gutter:** one horizontal inset, `--page-x` (clamp(1.25rem, 8vw, 10rem)), used by the nav bar, every section and the next-page footer.
- **Home hero:** a two-column grid (1.25fr copy, 1fr nook), at least one viewport tall minus the nav (calc(100svh - 5.1rem)). The copy and the nook scene (up to 560px wide, 2:1) are both vertically centred, so the couch lines up with the intro text. Below 860px it collapses to one column with the couch left-aligned under the copy.
- **Inner pages:** a single left-aligned intro (7rem top padding, min-height 62vh), a lead capped at 36rem, and content capped at 44rem below a hairline.
- **Rhythm:** 1.1rem to 1.4rem between headline, subtitle and lead; 2.5rem to the action row; 0.75rem between pills; 4rem to 6rem between sections; the next-page footer sits 6rem below content with 4.5rem below it.
- **Breakpoints:** 860px (Home hero and room rows stack), 760px (nav goes two-row).
- **Lists as rows:** the Home "Have a look around" list is full-width rows (grid: 10rem to 18rem title, flexible description, arrow) separated by hairlines, 2.6rem vertical padding (1.8rem on phones).

## Elevation & Depth

Flat surfaces with atmospheric depth. No component casts a box-shadow. Depth comes from four sources:

- **Light pools:** three radial-gradient ellipses (56vw, 44vw, 34vw wide) blurred 70px, fixed behind everything, drifting on 38s, 46s and 52s alternate loops and leaning up to 28px toward the cursor with a 0.04 easing follow.
- **Translucent nav:** the nav panel is ground at 90% with an 18px backdrop blur, so pools glow faintly through it.
- **The room light:** on Home the room starts with the Room Dim veil over the backdrop (z-index -1 inside main). When the blob wakes, `html[data-lamp="on"]` is set, the dim fades out over 1.8s, and the Lamp Glow and beam fade in over 1.6s. The brightening is deliberately small, never a dramatic contrast. The lamp stays on for the session and starts on under reduced motion.
- **The contact shadow:** a soft blue radial ellipse (54px by 10px) under the blob that shrinks and fades as the blob rises, gone by 160px of height. In light mode it is ink at 34%.

**Shadow Vocabulary**
- `radial-gradient(closest-side, rgba(96,150,255,0.34), rgba(96,150,255,0.1) 60%, transparent)`: blob contact shadow, dark theme.
- `radial-gradient(closest-side, rgba(20,24,34,0.34), transparent)`: blob contact shadow, light theme.

**Build note:** declare `backdrop-filter` unprefixed only. lightningcss collapses a `-webkit-backdrop-filter` plus `backdrop-filter` pair, and the unprefixed declaration is what ships.

### Named Rules
**The Lit Room Rule.** Depth is light in the room, not shadows under cards. Add a pool or the lamp's glow before adding a shadow, and never give a component a drop shadow. Room-light changes stay subtle and never dim the text.

## Shapes

- **Pills (999px):** every interactive pill (buttons, nav links, theme toggle, skip link) and the desktop nav panel are fully rounded. The focus ring follows the same radius.
- **Panel (1.6rem):** the only non-pill radius, used when the nav wraps to two rows on phones and a full pill would distort.
- **Organic:** pools, specks and the contact shadow are ellipses (50%). The blob is a soft bell drawn as one closed path, no limbs.
- **Lines:** 1px hairlines for borders and row dividers. Sketch strokes are generated by rough.js: 1.5px, roughness 1.1 to 1.25 (1.6 for hatching), bowing 1.4, a double pass and fixed seeds. They then go through a "pen" filter (feTurbulence fractalNoise at baseFrequency 0.035, feDisplacementMap scale 1.8) so the ink wobbles. Hatching is 0.9px at 55% opacity. All strokes are round-capped and round-joined. UI icon strokes are 1.7px to 1.8px, round and clean (not rough).

### Named Rules
**The Soft Corner Rule.** Nothing clickable has a square or slightly rounded corner. If it is a pill it is 999px; if it cannot be a pill it is the 1.6rem panel.

## Components

### Pills
Quiet, tactile, Apple-calm.
- **Ghost pill:** veil fill, hairline border, ink text, 500 1rem, 2.75rem min height, 0 1.4rem padding, 0.55em icon gap, 1em stroked icon. Hover: fill-hover. Active: scale(0.97).
- **Solid pill:** ink fill and border, ground-coloured text. Hover: lifts 1px. Used once per view for the primary action.
- Transitions: colours 0.3s, transform 0.4s, all on the shared ease-out.

### Navigation
A floating pill centred at the top, sticky, with 1.6rem top inset.
- Panel: 3.5rem tall, hairline border, ground at 90% plus 18px backdrop blur.
- Order: name (display 600, 1.06rem), Home, Experience, Research, Projects, Resume, theme toggle.
- Links: Mute Ink, 2.6rem tall pills. Hover: veil fill, ink text. Current page: solid pill with `aria-current="page"`.
- Resume renders only when `public/resume.pdf` exists, so there is never a dead link.
- **Theme toggle:** 2.6rem round button on veil, moon and sun icons cross-fading with a 60deg turn and 0.6 scale; it swaps theme inside a view transition (instantly under reduced motion), stores the choice in localStorage, and updates the theme-color meta and its own aria-label.
- **Phones (760px and below):** one panel, two rows. Row one: name, Resume, toggle. Row two: the four page links spread edge to edge. 0.75rem inset, 1.6rem corners.

### Room Rows
Full-width hairline rows on Home linking to the three inner pages: display title, Soft Ink description, Mute Ink arrow. Hover nudges the arrow 6px right and turns it ink. Each row is a blob ledge.

### Next-Page Link (signature pattern)
Every page ends with one link to the next page in the fixed order Home, Experience, Research, Projects. Anatomy: a Mute Ink lead word ("Next"), the destination name in Title type, and a stroked arrow. Hover: underline at 2px with 0.18em offset, arrow slides 6px. It is also the blob's final ledge: a plain left click makes the blob jump and fall through it, and the page changes 420ms later.

### The Nook (Sketch Props)
Hand-drawn ink in Sketch Ink. The Home scene (viewBox 560 by 280) has, from left to right, a tall snake-plant pot and a small pothos pot, the loveseat with a pillow, and a floor lamp. Strokes are rough.js paths baked at build time, so there is no runtime cost, and they run through the pen filter. Each path uses `pathLength="1"` and draws on over 1.5s, staggered 0.035s per stroke, with hatching starting after 0.8s. No fills and no colour beyond Sketch Ink; the lamp's light is a separate glow layer.
- **Lamp off / on:** see the room light under Elevation & Depth. The lamp turns on with the `blob:wake` document event.

### The Blob (signature component)
A 64 by 56px blue bell with two dark oval eyes, tiny white catchlights and a faint white sheen stroke. No arms, legs or mouth.
- **Asleep** (Home, first visit): sits on the right cushion ledge, eyes drawn as closed arcs, deep breathing (scale 1.02, 0.95 over 3.4s). Sleep marks: three tiny rough.js hand-drawn "z" strokes in Sketch Ink, in a 30 by 34px box, single stroke, floating up on a staggered 3.6s loop and peaking at only 0.62 opacity. They stay super subtle.
- **Wake:** first pointerdown, key, wheel, touch or scroll. Dispatches `blob:wake` (which turns the lamp on), then a double blink, then a 380px/s hop off the couch, then it seeks the nearest ledge. Awake state persists for the session.
- **Awake:** gentle breathing (4.2s), random blinks every 2.6s to 6.4s (a quarter of them double), pupils track the cursor up to 2.4px.
- **Ledges:** any element with `data-ledge`. `data-ledge-x` sets the landing point as a fraction of the width (default 0.9) and `data-ledge-dx` adds a pixel offset. On scroll it jumps to the ledge nearest 55% of the viewport.
- **Flight and landing:** ballistic arcs under 2600px/s² gravity, stretched in flight and squashed on impact, then a damped spring (stiffness 340, damping 15) settles the squash.
- **Hop:** clicking the blob blinks it and hops it in place.
- **Dive:** on the next-page link it jumps up at 420px/s and falls off the page; the next page opens with it dropping in from above onto the first ledge in view (the page title).
- **Reduced motion:** shown awake and still on its ledge, no breathing, blinking, hops or flights; the "z" marks hold still at 0.4 opacity; the lamp starts on; only the eyes follow the cursor. The next-page link navigates normally.

## Do's and Don'ts

### Do:
- **Do** read every colour from the custom properties so both themes stay in sync; a new colour needs a dark and a light value.
- **Do** make every pill 999px with a hairline border on the veil fill (rgba ink at 5.5%), and use the solid pill for at most one primary action per view.
- **Do** end every page with the next-page link and give it `data-ledge="next"` and `data-next-link`.
- **Do** mark the surfaces the blob should rest on with `data-ledge`, especially page titles and row items.
- **Do** draw new props as rough.js Sketch Ink line work (roughness 1.1 to 1.25, bowing 1.4, fixed seed) through the pen filter in `var(--sketch)`, so they look really hand-drawn and flip with the theme.
- **Do** keep every animation on `cubic-bezier(0.16, 1, 0.3, 1)` and give every motion a reduced-motion fallback.
- **Do** declare `backdrop-filter` unprefixed only.

### Don't:
- **Don't** introduce a second saturated colour, neon accents or glow effects; the blue belongs to the blob.
- **Don't** add drop shadows to cards, pills or panels; depth comes from the light pools.
- **Don't** give the blob arms, legs, a mouth or a larger size than 64px, and don't add a second character.
- **Don't** fill sketched props with colour, draw them with clean geometric strokes, or swap them for rendered illustrations or stock imagery.
- **Don't** make the lamp change a dramatic contrast: the dim veil stays at or under 0.38 (dark) and 0.07 (light) opacity, and it never sits over text.
- **Don't** put an eyebrow, kicker pill or uppercase label above a heading.
- **Don't** use a photo of Abhigna.
- **Don't** let the backdrop compete with the text: pools stay blurred at 70px and specks stay under 0.35 opacity.
