# Glassmorphism (de-AI'd)

<!-- moodboard:start -->
**Mood board** (open and look at every image before designing):

![Glassmorphism ref 1](refs/ref-1.jpg)
![Glassmorphism ref 2](refs/ref-2.jpg)
![Glassmorphism ref 3](refs/ref-3.jpg)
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
- Real glass construction: backdrop blur + low-alpha fill + light top/left edge + one deep cast shadow
- A strong, designed backdrop (flat colour fields, giant type, illustration), never a mesh gradient
- 1–3 panes per view; everything else solid
- Text on glass passes contrast against the worst part of the backdrop
- Grain on the backdrop, not on the glass

## Free (vary every time)
- Palette (never purple/indigo/blue blobs; earthy, print or unexpected pairs)
- Pane shapes: asymmetric radii, arches, sharp rectangles, reeded strips
- What sits behind the glass: type, objects, colour boundaries
- Pane rotation and overlap
- Light glass on dark vs. milk glass on light

## Human marks allowed (only these)
grain and halftone on the backdrop, rotated panes, reeded-glass distortion, slight print misregistration in backdrop shapes. Never grain on the glass itself.

---

## Essence
Translucent, frosted panels floating over a vivid backdrop, so depth comes from what you see through the surface. Done with opinion it feels like looking through a shop window or a fluted glass screen at a strong poster; done lazily it is the most generic look on the web.

## Core principles
- The backdrop does the work. Glass is only interesting over strong shapes, type or colour edges; design the backdrop first as a poster.
- Few panes. One to three glass surfaces per view (NN/g: best used sparingly); everything else is solid.
- Real glass construction: `backdrop-filter: blur()` + low-alpha fill + 1px light border (brighter top/left) + inner top highlight + one deep, soft cast shadow.
- Legibility is non-negotiable: raise fill opacity where text sits, check contrast against the worst part of the backdrop.
- Characterful type on the glass and behind it; the glass should refract something worth looking at.
- Grain on the backdrop (not on the glass) so the blur has something to smear.

## Typical tokens (as used in the refs)
**Palettes (deliberately not purple/blue)**
- Olive + tangerine: olive `#5C6B1E`, tangerine `#F26A1B`, bone `#E9DFC3`, mustard `#D8C43A`, ink `#1E2408`
- Newsprint + cobalt: newsprint `#EDE6D3`, cobalt `#1437D6`, navy ink `#0E1B4D`, signal orange `#FF5A36`
- Oxblood + bottle green: oxblood `#4A0F18`/`#2A0B10`, bottle `#143B2E`, amber `#E8A33A`, parchment `#F3E3C8`

**Fonts used by the refs (off limits):** Young Serif + Anybody (width axis, condensed black for backdrop type) + DM Mono · Big Shoulders Display + IBM Plex Mono + IBM Plex Serif italic · Italiana + Cormorant Garamond + Syne Mono.
**Other fonts:** choose your own of the same character (never Inter/Geist/Poppins).

**Glass recipe:** `background: linear-gradient(135deg, rgba(255,255,255,.33), rgba(255,255,255,.11)); backdrop-filter: blur(14–18px) saturate(1.2–1.3); border: 1px solid rgba(255,255,255,.55); box-shadow: 0 30px 60px -20px <dark backdrop colour at 60%>, inset 0 1px 0 rgba(255,255,255,.65);` For text-heavy panes raise fill to .5–.8.
**Reeded/fluted glass:** same blur plus `repeating-linear-gradient(90deg, light 0 2px, clear 2px 11px, dark 11px 14px, faint 14px 22px)`.
**Radius:** asymmetric (e.g. `4px 40px 4px 40px`), arch tops (`200px 200px 6px 6px`), or sharp rectangles; avoid uniform 16–24px.
**Motion:** panes drift or tilt slightly with pointer; backdrop type scrolls behind glass at a different speed; blur amount animates on focus.
**Fallbacks:** `@supports not (backdrop-filter: blur(1px))` → solid fill; honour `prefers-reduced-transparency`.

## Signature moves
- Giant poster typography in the backdrop, partly visible through a frosted pane.
- Flat colour-field backdrop (two or three hard-edged blocks + one circle) instead of a gradient.
- Panes rotated 2–4° in different directions, overlapping colour boundaries so each pane shows two or three hues.
- Asymmetric or arched pane shapes.
- A full-height strip of reeded glass distorting objects behind it.
- Simple flat illustration (branch, bottles, sun, waves) as the thing being refracted.
- One solid, opaque element (button, sticker) for contrast with the glass.
- Dense, useful content on the glass: spec table, tide times, menu, with mono labels.
- Halftone or grain on backdrop shapes so the blur reads as photographic.
- Light glass on dark backdrops vs nearly opaque "milk glass" on light ones.
- Border highlight only on top/left edges to imply a light source.

## Common mistakes / clichés
- Glass over a flat or low-contrast background: it just looks like a grey box.
- Text over the busiest part of the backdrop with too little fill; fails contrast.
- Glass on every card, nav, button and footer; expensive to render and visually mushy.
- Identical panes in a grid.
- Heavy outer glow instead of a proper cast shadow and edge highlight.

## AI tells to avoid in this style
- Purple/indigo-to-blue or pink mesh gradient with blurred glowing blobs behind a centred glass card. This is the single most recognisable AI layout.
- Gradient text on a glass hero; pill badge + headline + two buttons inside the card.
- Three equal glass feature cards with emoji or line icons.
- Dark navy background with neon cyan accents and Inter/Poppins.
- Uniform `rounded-2xl` on every pane, all axis-aligned, all the same size.
- Abstract "tech" subject with empty copy. Give the glass a concrete subject and real data.

## Reference captions (already done: off limits to copy)
- ref-1: Frantoio Bellocchio olive oil. Olive/tangerine/bone colour fields with giant condensed "OLIO NUOVO" behind; two rotated asymmetric-radius panes (story + harvest numbers table), pill chip, olive branch and mustard sun, Young Serif on glass.
- ref-2: Cold Water Club tide times. Newsprint sky, cobalt sea, halftone orange sun, 300px "COLD WATER" behind; milk-glass tide card with big time and tide curve, two lighter panes on the sea, one solid orange button.
- ref-3: Bar Vetro vermouth bar. Oxblood wall, bottle-green counter, amber lamp disc, flat bottles; full-height reeded-glass strip distorting the bottles, arched glass menu, Italiana display type.

