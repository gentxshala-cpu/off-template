# Bento tech (de-AI'd)

<!-- moodboard:start -->
**Mood board** (open and look at every image before designing):

![Bento tech ref 1](refs/ref-1.jpg)
![Bento tech ref 2](refs/ref-2.jpg)
![Bento tech ref 3](refs/ref-3.jpg)
<!-- moodboard:end -->

## How to use this file
- Look at all three images in `refs/`. They show the **range** of the style
  (three different subjects, layouts and palettes). They are a mood board:
  never copy a layout, palette, illustration or wording from them.
- Read the captions near the end to see what each ref demonstrates.
- Keep everything under **Fixed**. Choose everything under **Free** fresh for
  every build, and make it different from all three refs.
- The palettes and font pairings under "Typical tokens" are the ones the refs
  already use. Treat them as a description of the character, and **don't reuse
  them**. Invent a new palette, and choose fonts of the same character.
- Use **at most 3** signature moves per build, and add at least one motif that
  comes from the user's subject and appears in no ref.

## Fixed (always keep)
- One shared grid module and gap for every tile
- One idea per tile, and tiles of genuinely different KINDS (number, diagram, table, type, terminal…)
- Irregular rhythm: no two neighbours the same size
- Colour marks only 2–3 hero tiles
- Specific, honest content: numbers with units and caveats

## Free (vary every time)
- Palette (warm paper, putty, forest… not dark + glow)
- Which tile types and in what arrangement
- Font trio (serif or condensed display + mono + handwriting)
- Corner treatment: small radii with one or two exaggerated corners
- Hand-drawn element (diagram, annotation, map)

## Human marks allowed (only these)
hand-drawn diagrams and handwritten annotations (light displacement filter), scribbles, stamps, light page grain.

---

## Essence
A product told as a tray of compartments: tiles of different sizes on one shared grid, each holding exactly one idea (a number, a diagram, a spec table, a sentence). It feels organised and scannable, like a well-designed spec sheet. The direction here is print/editorial and warm rather than dark-mode-with-glow.

## Core principles
- One base unit: every tile is a multiple of the same column/row module with a consistent gap.
- One idea per tile; larger tiles hold richer content.
- Real variety of tile types: giant number, hand-drawn diagram, dense table, type-only statement, code/terminal, illustration, swatches, quote, price.
- Irregular rhythm: no two neighbours the same size; a headline can be an unboxed "tile".
- Limited palette where colour marks 2–3 hero tiles and the rest stay neutral.
- Specific, honest content (numbers with caveats, real spec lines) makes the grid worth reading.

## Typical tokens (as used in the refs)
**Palettes (warm/odd, not dark+glow)**
- Paper + kiln: paper `#EFE8DA`/`#F7F2E7`, ink `#1C1915`, tomato `#D9441E`, mustard `#F2B53A`
- Field kit: putty `#B9B5A2`/`#E4E0D0`/`#D6D1BE`, ink-green `#1D211A`, moss `#4E5638`, lifeboat orange `#E8481C`, yellow `#F2C230`
- Forest log: deep forest `#0E1F19`/`#07130F`, cream `#EFE6D2`, coral `#FF6B4A`, ice `#BFE3E0`, pollen `#F3C851`

**Fonts used by the refs (off limits):** Instrument Serif + Schibsted Grotesk + JetBrains Mono + Reenie Beanie · Archivo (width axis, condensed black) + Martian Mono + Nanum Pen Script · Fraunces (light + italic) + Spline Sans Mono + Gochi Hand.
**Other fonts:** choose your own of the same character (never Inter/Geist/Poppins).

**Grid:** 12 columns, gap 8–12px, rows either fixed heights that differ (e.g. 232/172/176/190) or 6–12 equal rows with varied spans.
**Radius:** small (0–10px) with one or two exaggerated asymmetric corners (46–90px) on hero tiles; not uniform 24px.
**Borders:** 1–1.5px solid ink on paper tiles, or none on filled tiles. **Shadows:** none.
**Texture:** light page grain; hand-drawn SVG passed through a small displacement filter.
**Motion:** tiles reveal in reading order; number counts up; diagram draws its strokes; hover inverts a tile. No glow follow-cursor effects.

## Signature moves
- Giant number tile with a unit in small mono and an honest footnote.
- "Fig. 1" hand-drawn architecture diagram with handwriting labels inside a ruled tile.
- Dense spec table in mono with hairline rows, including "no" rows in the accent colour.
- Type-only tile: three-line condensed uppercase statement, last line in the accent.
- Unboxed serif headline occupying a tile's space on the grid.
- Terminal/code tile with real, short output.
- Product line-drawing tile with handwritten annotations and arrows.
- 90-day uptime dot grid with one flagged dot and a scribbled note.
- Struck-through "things it does not have" list.
- Colour-swatch tile (three circles) with a one-line caption.
- Price tile that is the entire pricing page.
- Map tile with a hand-drawn route.
- Small rotated sticker/stamp or command chip breaking a tile edge.

## Common mistakes / clichés
- Every tile the same treatment (icon top-left, title, two lines of grey text).
- Too many tiles; 6–9 per viewport is plenty.
- Tiles as decoration with no information; filler gradients and abstract shapes.
- Long prose inside tiles; bento is for facts, not articles.
- Ignoring reading order; the eye should have an obvious first tile.

## AI tells to avoid in this style
- Near-black background, 1px `white/10` borders, purple/blue radial glow in tile corners, gradient text headline. The canonical AI bento.
- All tiles `rounded-2xl`/`3xl` with identical padding and a soft shadow.
- Inter or Geist everywhere, with a tiny uppercase "FEATURES" eyebrow above a centred heading.
- Emoji or generic line icons as the content of a tile.
- Fake dashboards with meaningless charts; fake avatars and star-rating testimonials.
- Vague feature names ("Blazing fast", "Secure by default", "Seamless integrations"). Replace with a number, a unit and a caveat.

## Reference captions (already done: off limits to copy)
- ref-1: Kiln static hosting. Paper with tomato and mustard: unboxed Instrument Serif headline, "38 ms" number tile with one big corner radius, "$4" price tile, hand-drawn architecture diagram, mono spec table with "no" rows, terminal, 90-day uptime dots with scribble, quote tile.
- ref-2: Finch M1 field recorder. Putty/moss/orange hardware sheet: device line drawing with handwritten annotations, condensed "NO SCREEN. NO MENUS. NO CLIPPING.", giant "38h" battery tile, hand-drawn frequency curve, spec table, swatches, struck-through feature list, price tile.
- ref-3: Tern bird-migration API. Deep forest with coral, ice and pollen tiles: hand-drawn flyway map, Fraunces headline, "71,204" km tile, JSON curl example, five-endpoint table, cream quote tile with stamp, pricing tile.

