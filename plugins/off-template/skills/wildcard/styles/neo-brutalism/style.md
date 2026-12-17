# Neo-brutalism

<!-- moodboard:start -->
**Mood board** (open and look at every image before designing):

![Neo-brutalism ref 1](refs/ref-1.jpg)
![Neo-brutalism ref 2](refs/ref-2.jpg)
![Neo-brutalism ref 3](refs/ref-3.jpg)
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
- Thick solid ink borders on every surface, one consistent weight
- Hard offset shadows with zero blur, one direction
- Flat fills only: no gradients, blur or transparency
- Heavy display type with mono labels; extreme size contrast
- Press state: element moves into its shadow

## Free (vary every time)
- Palette (invent one: off-white or saturated ground + 2–3 fighting accents)
- Sharp corners vs. the 'soft-brutal' chunky radius variant
- Layout skeleton: table-cell grid, sticker-sheet scatter, product-wall, poster
- Which fake UI objects / spot illustrations tell the story
- How much rotation (always some, never everything)

## Human marks allowed (only these)
rotation (on about ¼ of elements at most), tape, stamps/seals, hand-drawn SVG strokes, offset misregistration with flat colour, hard-stop patterns (dot grid, ruler ticks, stripes). No grain, blur or soft texture.

## Rules of thumb (numbers)
- Display type ≥ 8× body size on desktop; mono labels 11–12px.
- Rotation: ±1–6°, on no more than about a quarter of elements.
- Shadows: 3–4 named steps tied to element size (e.g. 4 / 7 / 12px).
- On dark fills, borders flip to the paper colour at the same weight.
  Elements under about 28px may drop one border weight.
- Press state: shadowed elements move into their shadow; shared-border cells
  invert or swap fill instead; fused units (input + button) move as one.

---

## Essence
Flat, loud and blunt: thick black outlines, hard offset shadows with zero blur, and saturated colour blocks on an off-white ground. It feels like a zine or a sticker sheet turned into an interface: cheerful, a bit rude, and completely unambiguous about what is clickable.

## Core principles
- Every surface is outlined: 2–5px solid black (or near-black) borders on cards, buttons, inputs, images.
- Shadows are solid shapes, not light: `box-shadow: 6px 6px 0 #111`, never blurred, always the same direction.
- Flat fills only. No gradients, no transparency, no glass.
- Saturated, slightly clashing palette on a warm off-white, with black doing the structural work.
- Heavy, tight display type; mono for labels. Size contrast is extreme.
- Structure is exposed: visible grid lines, table-like layouts, labels stuck onto things.

## Typical tokens (as used in the refs)
**Palettes**
- Sticker sheet: ink `#111111`, cream `#FFF8E7`, yellow `#FFD23F`, pink `#FF6B9D`, cobalt `#2B4BFF`, mint `#00C48C`
- Photocopier: black `#0A0A0A`, paper `#FFFDF5`, violet `#7B61FF`, vermilion `#FF4B1F`, pale aqua `#B8F2E6`, yellow `#FFE14D`
- Soft-brutal: ink `#1B1B1B`, oat `#F4EFE6`, orange `#FF8A3D`, lilac `#C9B6FF`, lime `#B6E36C`, sky `#8FD3FF`

**Fonts used by the refs (off limits):** Space Grotesk + Space Mono · Archivo Black + Archivo + JetBrains Mono · Bricolage Grotesque + DM Mono
**Other fonts of this character (allowed):** Lexend Mega, Unbounded, Familjen Grotesk, Syne.

**Radius:** 0 by default; or one consistent chunky radius (16–20px) plus full pills for the "soft" variant. Never mixed subtle radii.
**Borders:** 2.5–4px solid ink. **Shadows:** 4–10px offset, 0 blur, ink colour (or a second accent).
**Spacing:** generous padding inside boxes, tight gaps between them (boxes can share borders, table-style).
**Motion:** on hover/press the element translates into its shadow (`translate(4px,4px)` + shadow to 0). Snappy, 80–120ms, no easing flourishes. Marquees are fair game.

## Signature moves
- Highlighted word: one word of the headline in a bordered, shadowed, rotated colour box.
- Full-bleed header/footer made of bordered cells sharing borders (newspaper/table feel).
- Giant outlined display word (white fill, black stroke, hard text-shadow).
- Starburst / seal stickers overlapping box edges at an angle.
- Fake UI objects as illustration: invoice, ticket, chart, email thread, each a bordered box rotated 2–6°.
- Mono, uppercase micro-labels ("WHEN", "DUE 14 MAR") sitting on top of big values.
- Marquee strip in black with accent text.
- Stat cells of unequal width with one huge number each.
- Dot-grid or plain graph-paper background.
- Simple thick-line spot illustrations with flat fills (same stroke weight as the UI).
- Input + button fused into one bordered unit instead of two floating buttons.
- One card rotated or nudged off-grid in an otherwise strict grid.

## Common mistakes / clichés
- Adding blur or opacity to shadows (instantly becomes generic "card UI").
- Using every colour at equal volume; pick a dominant ground and let 2–3 accents fight.
- Borders of inconsistent weight; mixing subtle 1px greys with 3px blacks.
- Illegible novelty for its own sake: poor text contrast on saturated fills, tiny mono body copy.
- Everything rotated. Rotation is seasoning; the grid should still be legible.

## AI tells to avoid in this style
- The "Gumroad clone": yellow background, pink button, centred headline, pill badge with a sparkle, two buttons side by side.
- Three identical bordered feature cards with emoji icons.
- Lavender-to-pink gradient sneaking into a "brutalist" card, or soft shadows under hard borders.
- Inter/Poppins bold as the display face. Use something with character (Archivo Black, Bricolage, Space Grotesk at heavy weights).
- Generic SaaS copy ("Supercharge your workflow"). The style needs blunt, specific, funny copy to make sense.
- Uniform rotation (every card exactly −2°) and uniform shadow sizes regardless of element scale.

## Reference captions (already done: off limits to copy)
- ref-1: Tally-Ho invoicing app. Cream dot-grid, yellow/pink/cobalt/mint; left-aligned headline with one boxed word, fused email+button CTA, tilted invoice, "PAID" stamp, bar chart and auto-chase email stack, black marquee.
- ref-2: STAPLE! zine fair. Violet ground, vermilion/aqua/yellow; table-cell nav, giant outlined wordmark, shared-border programme column, unequal stat cells as footer, starburst sticker.
- ref-3: Mudlark Ceramics shop. Soft-brutal variant: oat ground, rounded 18px cards, pill filters, thick-line product illustrations on flat colour, one tall orange hero tile, slightly wonky card rotation.

