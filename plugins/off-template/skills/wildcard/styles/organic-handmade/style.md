# Organic handmade

<!-- moodboard:start -->
**Mood board** (open and look at every image before designing):

![Organic handmade ref 1](refs/ref-1.jpg)
![Organic handmade ref 2](refs/ref-2.jpg)
![Organic handmade ref 3](refs/ref-3.jpg)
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
- Nothing perfectly straight or round: wobble, tilt, rough edges
- Flat earthy inks + paper grain; no digital gradients
- Handwriting + soft or wonky serif / chunky display voice
- Illustration drawn with the same hand as the UI
- First-person, specific copy (names, times, small jokes)

## Free (vary every time)
- Palette (bakery, garden, lino three-ink… or invent one)
- Physical metaphor for components: taped note, seed packet, ticket stub, signpost, stamp
- Illustration technique: line drawing, cut paper, lino print
- Wobble intensity (gentler on text)
- Layout: poster, shop window, noticeboard, scattered cards

## Human marks allowed (only these)
all of them: wobble filters, grain, tape, stamps, handwriting, tilt, cut-paper edges (gentler on text).

---

## Essence
Warm, imperfect and visibly made by a hand: wobbly lines, cut-paper shapes, handwriting, paper grain and earthy colour. It feels like a small shop's chalkboard, a seed packet or a lino print; friendly, local and unhurried.

## Core principles
- Nothing is perfectly straight, round or aligned: edges wobble, shapes are slightly off, items tilt.
- Earthy, slightly muted palette with one or two confident accents; flat colour, no digital gradients.
- Texture everywhere: paper grain, rough ink edges, visible fills.
- Handwriting and soft, wonky serifs or chunky display faces; no neutral geometric sans as the voice.
- Illustration over photography: simple shapes drawn with the same hand as the UI.
- Human, first-person, specific copy (names, times, small jokes).

## Typical tokens (as used in the refs)
**Palettes**
- Bakery: cream `#F4E9D5`, cocoa `#3B2A1E`, rust `#B8502A`, olive `#5B6B3A`, crust `#C98A4B`, wheat `#E6C98F`
- Garden: sage `#DCE2C8`, forest `#22301F`/`#2F4A2C`/`#4E6B3C`, terracotta `#B5442E`, marigold `#EFA83A`, paper `#F6EFDC`
- Lino print: mustard `#E9B739`, ink blue `#1F2E5C`, tomato `#C8432B`, bone `#F7EBCF` (three inks + paper)

**Fonts used by the refs (off limits):** Fraunces (SOFT 100, WONK 1) + Caveat · DM Serif Display + Patrick Hand + Karla · Caprasimo + Kalam + Bitter
**Other fonts of this character (allowed):** Gloock, Young Serif, Reenie Beanie, Nanum Pen Script, Gochi Hand, Londrina Solid. (Check apostrophes in handwriting fonts: Gaegu's curly apostrophe renders full-width.)

**Radius:** irregular blobs (`border-radius: 58% 42% 55% 45% / 48% 60% 40% 52%`) or rough rectangles; never a uniform 12px.
**Borders:** 2–3px hand-wobbled strokes, dashed inner rings on stamps.
**Shadows:** none, or a flat offset tint like a paper cut-out lifted off the page.
**Texture recipe:** (1) SVG `feTurbulence` + `feDisplacementMap` filter applied to shapes for wobbly edges: low frequency (.02) and scale 6–7 for a hand-drawn wobble, higher frequency (.05–.06) scale 4–5 for rough lino/cut edges; use a gentler copy (scale 2–2.5) on anything containing small text. (2) Full-page grain overlay: `feTurbulence` noise, multiply blend, 50–60% opacity.
**Motion:** small wiggles, boil (alternate displacement seeds), things settling with a slight rotate; slow and gentle.

## Signature moves
- Hand-drawn squiggle underline (two overlapping SVG strokes) under one phrase.
- Taped note / chalkboard list with handwritten prices, a crossed-out sold-out item and a scribbled aside.
- Circular rubber stamp with dashed inner ring, rotated.
- Blob of flat colour behind a hero illustration.
- Seed-packet / polaroid cards, each rotated differently and vertically staggered.
- Cut-paper landscape: jagged `clip-path` hills, a polygon sun, all passed through a rough-edge filter.
- Wooden signpost or ticket stubs as components instead of buttons and cards.
- Lino-print poster: three flat inks, chunky display type with one word in the paper colour, slightly rotated.
- Arrows and annotations in handwriting pointing at things.
- Speech bubbles and starburst price tags cut from the same "paper".
- Signature / "from us" sign-off in handwriting.
- Curtain, bunting or scalloped edges built from `clip-path` zigzags.

## Common mistakes / clichés
- A clean modern layout with one script font added: reads as fake.
- Over-displacing small text until it is illegible; wobble the container, not the paragraph.
- Beige-on-beige with no contrast or accent ("wellness brand" blandness).
- Identical rotation and spacing on every card (the imperfection looks computed).
- Too many handwriting fonts; one hand per page.
- Generic botanical line-art clip-art leaves in every corner.

## AI tells to avoid in this style
- The "organic" SaaS look: soft pastel blobs with blur, rounded-2xl cards, sage green + Inter. Handmade means rough edges and flat ink, not soft gradients.
- Perfect vector illustrations with uniform stroke and perfectly round circles.
- Symmetric centred hero with a script-font tagline.
- Three matching "values" cards with leaf icons.
- Copy like "Crafted with love" or "Naturally inspired". Use real names, real hours, real quirks ("usually gone by 1").
- Uniform grain used as the only imperfection on an otherwise rigid grid.

## Reference captions (already done: off limits to copy)
- ref-1: Fennel & Fig bakery. Cream/rust/olive: Fraunces soft-wonk headline with squiggle underline, hand-drawn loaf on a wheat blob, taped "Today's bake" note with crossed-out item, rubber-stamp opening hours, handwritten sign-off and arrow.
- ref-2: Thistle Lane Community Garden. Sage and forest cut-paper: jagged hills and polygon sun, DM Serif headline, four staggered seed-packet cards with rough edges, wooden signpost notice, handwriting nav.
- ref-3: Odd Sock Puppet Theatre. Three-ink lino poster: mustard ground, tomato curtains and zigzag valance, chunky Caprasimo title, sock-wolf puppet, ticket-stub showtimes, starburst price.

