# SolveX design system

The site uses one set of design tokens in `src/styles/design-tokens.css`.
Every public route loads `public/design-system.css` after its structural CSS.
`public/solvex-identity.css` then applies the studio's floating navigation,
editorial layouts, rounded media and shared typographic footer.
The admin console uses the same tokens with `public/admin-design-system.css`.

## Studio identity

The homepage is composed from dedicated SolveX components: `StudioIntro`, the
service explorer, `HomeProjects`, `FocusAreas`, `StudioProcess` and the journal.
The capability list changes its preview on pointer hover and keyboard focus.
Project cards use a featured first project followed by a two-column gallery.
Client logos and the map appear when real managed data is available.

`StudioFooter` is shared by public pages, with the real contact form enabled on
the homepage. Its fields have persistent labels. The compact footer preserves
the contact-page settings and office data from the admin panel. Navigation uses
Work, Services, Studio and Insights; all existing public routes remain available.

## Spacing and containers

Use the 8-point scale: **8, 16, 24, 32, 40, 48, 64, 80, 96, 128 px**.
Borders, small icon strokes and optical corrections may use smaller values.
Typography uses a 4-pixel baseline where needed for comfortable reading.

| Element | Desktop | Tablet | Phone |
| --- | --- | --- | --- |
| Maximum content width | 1280 px | Fluid | Fluid |
| Page gutter | 40 px | 32 px | 24 px; 16 px at 360 px or less |
| Section vertical padding | 96 px | 80 px | 64 px |
| Card padding | 32 px | 32 px | 24 px |
| Main contact form padding | 48 px | 48 px | 24 px |
| Grid gap | 24 px | 24 px | 24 px |
| Large split-layout gap | 64 px | 40 px | 32 px |
| Section heading to content | 48 px | 48 px | 32 px |
| Header height | 72 px | 72 px | 72 px |
| Main button height | 56 px | 56 px | 56 px |

Use `--sx-card-padding`, `--sx-gutter` and `--sx-section-space` rather than
introducing component-specific spacing. Media cards put padding on the text
area and keep the image flush with the outer edge. Text never touches card edges.

## Colour: 60 / 30 / 10

The ratio describes visual emphasis across the site, not a pixel-by-pixel quota.

| Share | Role | Palette |
| --- | --- | --- |
| 60% | Quiet content surfaces | White `#FFFFFF`, soft neutral `#F5F7FB` |
| 30% | Brand structure and depth | Navy `#081727`, dark raised surface `#102238` |
| 10% | Actions, labels and emphasis | Blue `#1673FF`, light blue `#87BCFF` on dark |

Body text uses `#12243A`; supporting copy uses `#52647A` on light backgrounds.
Dark sections use `#F5F8FF` for headings and `#BDCADB` for supporting copy.
Cards share the `#DCE4EF` border. Keep status colours for actual status messages.
Avoid adding unrelated accent colours or decorative gradients to content cards.

## Type scale

Headings use **Plus Jakarta Sans**; body copy and labels use **Inter**. Both fonts are
self-hosted. Use a weight of 600 for headings, 500–600 for labels and 400 for body.

| Role | Size | Line height |
| --- | --- | --- |
| Home display | 56–104 px; 44–64 px on narrow phones | 1.08–1.12 |
| Page heading | 48–80 px | 1.12–1.15 |
| Section heading | 32–48 px | 1.2 |
| Card / subsection heading | 24 px | 32 px |
| Intro / lead | 20 px | 32 px |
| Body | 16 px | 28 px |
| Long-form article | 18 px | 32 px |
| Action / form label | 14 px | 24 px |
| Caption / eyebrow | 12 px | 24 px |

Use short, meaningful labels. Give paragraphs a readable measure of about 60–64
characters. Avoid using uppercase for paragraphs. Uppercase eyebrows are short
and have additional letter spacing.

## Components

- Base content cards: 16 px radius; studio and service cards use 24 px rounded
  surfaces. Shared padding and restrained hover remain consistent.
- Major image containers: 24 px radius. Studio buttons: 12 px; inputs: 8 px.
- Card hierarchy: label, 16 px gap, headline, 16 px gap, body, 24 px gap, action.
- Buttons use a clear verb and one dominant blue action per action group.
- Forms have persistent labels, 56 px controls, 24 px field spacing and visible focus.
- Responsive grids collapse to one column instead of compressing their copy.
- Hero sections contain a background image, headline, short introduction and actions.
  They contain no floating cards or dashboard panels.

## Motion

`src/lib/motion.js` registers GSAP and ScrollTrigger. Home hero text uses a
staggered entrance, while the background has a restrained scroll-linked parallax.
`Reveal.jsx` and `PageMotion.jsx` provide once-only section and card entrances.
Dynamic API content is registered when it mounts. GSAP contexts are reverted
on route changes, and media-query changes clean up their associated animations.

The hero's Three.js scene is dynamically imported. It adds subtle light traces
over the image, rather than replacing the image with UI cards. Pixel ratio is
capped, rendering is limited to roughly 30 fps, and the loop pauses when the
hero or browser tab is hidden. GPU resources are disposed on unmount.

`prefers-reduced-motion: reduce` disables parallax, entrance motion and the
Three.js scene. Without WebGL or if the 3D chunk fails, the background image,
content and navigation continue to work.

Implementation references: [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/),
[ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/),
[Three.js scene lifecycle](https://threejs.org/manual/pages/creating-a-scene.html).

## Hero image provenance

Created with the built-in image generation tool. The generated original remains
in the local generated-images library. Production derivatives are:

- `public/assets/solvex-hero-flow.webp` — desktop, 1672 × 941.
- `public/assets/solvex-hero-flow-mobile.webp` — mobile, 1008 × 568.

Final generation prompt:

> Use case: stylized-concept. Asset type: full bleed cinematic website hero background for SolveX software and AI studio. Create a premium abstract architectural landscape: one immense flowing ribbon of fine cobalt-blue optical fibers, sweeping from lower right into a distant horizon, a few elegant reflective silver-blue sculptural surfaces on the far right, subtle atmospheric midnight-navy depth, precision studio lighting, crisp tactile material detail. Wide landscape composition, 16:9 or wider. Keep the entire left 58 percent very dark navy and visually quiet, with only subtle light falloff, for large white HTML headlines. Right side carries the beautiful luminous abstract flowing structure. Restrained sophisticated enterprise technology art direction; electric blue is the sole chromatic accent, fine film grain, no purple. No UI, no cards, no panels, no charts, no floating widgets, no device mockups, no people, no letters, no text, no logos, no watermark. Background image only.
