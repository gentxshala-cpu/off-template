# Editorial magazine

<!-- moodboard:start -->
**Mood board** (open and look at every image before designing):

![Editorial magazine ref 1](refs/ref-1.jpg)
![Editorial magazine ref 2](refs/ref-2.jpg)
![Editorial magazine ref 3](refs/ref-3.jpg)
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
- Characterful serif display face leads the identity
- Editorial hierarchy: kicker → headline → dek → byline → body
- Print furniture: rules, folios, issue no., captions, credits
- Near-monochrome palette: paper, ink, one accent
- Real micro-typography: small mono/grotesk labels against huge display
- Radius 0, no shadows

## Free (vary every time)
- Serif pairing and whether roman/italic mix
- Spread type: broadsheet columns, fashion cover, split spread, contents page
- Accent colour and any flat colour panel
- Which print devices to feature (drop cap, pull quote, contents list, blend-mode headline)
- Paper grain / halftone intensity

## Human marks allowed (only these)
paper grain, halftone illustration, crop and registration marks, proof-reader's marks, hand-ruled underlines, drop caps, hand-ruled lines, an offset or indented list item, vertical credits.

---

## Essence
The page behaves like a printed spread: a masthead, a clear lead story, columns, captions, pull quotes and a strong typographic voice built on serif display faces. It feels authored and paced; you are being shown things in an order someone chose.

## Core principles
- Typography leads; images support. A characterful serif display face carries the identity.
- Clear editorial hierarchy: kicker → headline → dek → byline → body, each with its own typographic role.
- Asymmetric, multi-column grid with deliberate variation in column width.
- Restrained palette: paper, ink, one accent.
- Print furniture: rules (hairline and double), folios, issue numbers, captions, credits, drop caps.
- Contrast of scale and of typeface classes (high-contrast serif against small mono or grotesque labels).

## Typical tokens (as used in the refs)
**Palettes**
- Broadsheet: paper `#F3EDE0`, ink `#1A1714`, brick `#B3391F`
- Fashion dark: black `#0E0D0C`, bone `#EDE6DA`, vermilion `#E8552B` (plus one image colour field)
- Food title: tomato `#E3412A`, cream `#F6EFE3`, ink `#201A16`, yolk `#F4C95D`

**Fonts used by the refs (off limits):** Gloock + Newsreader + IBM Plex Mono · Bodoni Moda (italic, high optical size) + Syne · Instrument Serif + Familjen Grotesk
**Other fonts of this character (allowed):** Fraunces, DM Serif Display, Cormorant, Libre Caslon, Young Serif.

**Radius:** 0. **Borders:** 1px rules; 4px double rules under mastheads; column dividers. **Shadows:** none.
**Spacing:** tight leading on display (0.85–0.95), comfortable on body (1.4); narrow gutters with rules, wide outer margins.
**Texture:** light paper grain (SVG `feTurbulence`, multiply) and halftone dot overlays on illustrations.
**Motion:** quiet: fades, slow parallax on the lead image, underline draws on links.

## Signature moves
- Masthead: centred or full-width nameplate between rules, with issue/date/price in tiny mono either side.
- Lead story with oversized headline mixing roman and italic of two different serifs.
- Italic dek (standfirst) directly under the headline.
- Drop cap in the accent colour.
- Multi-column body text with ruled column dividers and a side rail of secondary stories.
- Numbered contents list with large italic numerals and page numbers.
- Pull quote set large in italic, boxed by double rules.
- Giant display word overlapping an image field, using `mix-blend-mode` so it changes colour across the edge.
- Split spread: one flat-colour panel with a huge issue numeral, one paper panel with text.
- Vertical photo credits; mono captions under figures.
- Uppercase letter-spaced section nav with the current section in the accent.
- One indented or offset item in a list to break the rhythm.

## Common mistakes / clichés
- Serif headline dropped onto an otherwise standard SaaS layout; the grid has to change too.
- Justified text in narrow columns (rivers) or columns too wide to read.
- Too many accents; editorial palettes are almost monochrome.
- Fake Latin filler. The style lives on real headlines, real bylines, real captions.
- Giant type with no small type to contrast against; the micro-typography is half the look.

## AI tells to avoid in this style
- A single elegant serif headline centred over a soft beige gradient with a pill button underneath.
- Playfair Display + Inter as the default pairing, used at timid sizes.
- "Featured articles" as three equal cards with rounded image tops and a "Read more →".
- Headlines that say nothing ("Stories that inspire"). Write specific headlines with a point of view.
- Uniform card grid for the whole page; real issues have one lead, a few seconds, and briefs.
- Stock-photo-style gradient placeholders; use flat illustration, type or colour fields instead.

## Reference captions (already done: off limits to copy)
- ref-1: The Slow Quarterly. Cream broadsheet with brick accent: ruled masthead, three unequal columns, Gloock/Newsreader lead headline with italic word, drop cap, halftone illustration, numbered index and double-ruled pull quote.
- ref-2: MERIDIAN, issue 19. Black fashion cover: 330px Bodoni italic "Wool, again." crossing a vertical vermilion image panel with blend-mode inversion, contents list with small-caps credits, vertical caption.
- ref-3: Salt & Ember, the tomato number. Split spread: tomato panel with giant "08" and overhead plate illustration, cream panel with Instrument Serif headline, offset dek and ruled roman-numeral contents.

