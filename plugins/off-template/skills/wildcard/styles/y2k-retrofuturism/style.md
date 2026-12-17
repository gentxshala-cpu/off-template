# Y2K retro-futurism

<!-- moodboard:start -->
**Mood board** (open and look at every image before designing):

![Y2K retro-futurism ref 1](refs/ref-1.jpg)
![Y2K retro-futurism ref 2](refs/ref-2.jpg)
![Y2K retro-futurism ref 3](refs/ref-3.jpg)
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
- Surfaces as materials: chrome, gel, plastic, with explicit highlights and bevels
- Techno/wide display type + pixel/bitmap small text
- Interface nostalgia as content: windows, LCDs, counters, marquees
- Synthetic high-saturation colour
- Earnest, slightly silly, personal voice

## Free (vary every time)
- Sub-genre: aqua chrome, bubblegum personal-web, or acid HUD (or a new one)
- Palette within that sub-genre
- The central gadget/widget the page is built around
- Shape language: blobs and pills vs. chamfered HUD
- Motion toys: marquee, blink, cursor trail, equaliser

## Human marks allowed (only these)
pixel dingbats, cursor trails, scanlines, hit counters, stickers, wobbly hand-placed windows, a guestbook voice.

---

## Essence
The turn-of-the-millennium idea of the future: liquid chrome, glossy aqua buttons, bubble shapes, pixel fonts, lens flares and wireframe globes, delivered with total optimism and zero restraint. It feels like a skinned media player, a personal homepage with a hit counter, or a rave flyer from 2001.

## Core principles
- Surfaces are materials: chrome, gel, glass, plastic. Highlights and bevels are explicit.
- Round, blobby, pill and capsule shapes; or hard chamfered HUD corners in the cyber variant.
- Techno display type (wide, squared) and bitmap/pixel fonts for small text.
- High-saturation, synthetic colour: silver + aqua, hot pink + lime, black + acid green.
- Interface nostalgia as content: windows with title bars, LCD read-outs, equalisers, counters, marquees.
- Earnest, lo-fi, slightly silly voice. It must read as made by a person who loves this stuff.

## Typical tokens (as used in the refs)
**Palettes**
- Aqua chrome: silver `#DCE3EC`/`#9DA9BA`, deep navy `#0B1A3A`, aqua blue `#0A6CFF`, sky `#7FD4FF`, LCD green `#7CFFB2`
- Bubblegum web: hot pink `#FF2E97`/`#FF5FB7`, lime `#C8FF3E`, violet `#8A2BE2`, ice `#9BF0FF`, plum `#3A0B4F`
- Acid HUD: black `#050607`, acid `#D7FF3A`, white, chrome greys `#9AA3AD`/`#22272D`

**Fonts used by the refs (off limits):** Michroma + Tektur + DotGothic16 · Bagel Fat One + Silkscreen + Pixelify Sans · Unbounded + Audiowide + Share Tech Mono
**Other fonts of this character (allowed):** Orbitron (sparingly), Press Start 2P, VT323, Bungee, Rubik Bubbles.

**Radius:** full pills, 20–60px asymmetric blobs; or 0 with `clip-path` chamfers for HUD.
**Borders:** 1px dark outline + inner 1px white highlight (bevel); 3px plum outlines in kitsch mode.
**Shadows:** inset top highlight + inset bottom shade + coloured drop glow for gel; hard offset for sticker windows.
**Gradients:** multi-stop vertical "horizon" gradients (light, mid, dark band at 50%, light) for chrome and gel.
**Motion:** marquee, blink, cursor trails, spinning stars, equaliser bars, hover gloss sweep. Step-based or linear, never springy-modern.

## Signature moves
- Chrome text: multi-stop gradient clipped to text with a white 1–2px drop highlight (repeat the gradient per line with `background-size`).
- Gel button/orb: radial gradient + inset shadows + an elliptical white highlight pseudo-element.
- Skinned player window with asymmetric corner radii, LCD screen (scanline overlay, glow), round metal transport keys.
- Faux OS windows with gradient title bars and `_□X`, scattered and slightly rotated.
- Tiled sparkle/dot backgrounds; four-point stars.
- Marquee strip, visitor counter, webring links, "best viewed at 1024×768".
- Wireframe globe, orbit ellipses and perspective grid floor in single-colour line work.
- HUD frame with chamfered corners, crosshair labels ("FIG.1"), barcodes, countdown cells.
- Swoosh curves and orbit rings behind content.
- Scanline overlay (`repeating-linear-gradient`) over the whole page in dark mode.
- Starburst "NEW!" stickers with bubble lettering and double offset text-shadow.
- Pixel-font micro-copy with underscores, tildes and asterisks.

## Common mistakes / clichés
- Applying chrome and gloss to everything; pick one hero material and let the rest be flat.
- Confusing Y2K with vaporwave (pastel statues, Japanese text, sunset grids) or with synthwave (80s neon). Different decades.
- Modern soft shadows and tasteful spacing, which neutralise the look.
- Unreadable body text in display or pixel fonts at long length.
- Novelty without content; the best versions have a real, specific subject.

## AI tells to avoid in this style
- Purple-to-pink "cyber" gradient with glowing blurred blobs and a glass card: that is 2023 AI landing page, not 2001.
- Neon glow on everything (`text-shadow: 0 0 20px`) in place of real bevel/gel construction.
- Orbitron headline + Inter body on a dark navy background.
- Emoji used as the sparkles and icons. Draw the stars; use pixel dingbats.
- Clean symmetric hero with a pill badge. Y2K pages are cluttered panels, windows and widgets.
- Generic "Welcome to the future" copy; write like a specific person running a specific odd little site.

## Reference captions (already done: off limits to copy)
- ref-1: CHROMA.FM net radio. Silver/aqua chrome: brushed-metal pill nav, chrome headline, gel "LIVE" orb, skinned player with green LCD, equaliser and metal transport buttons, blue swoosh.
- ref-2: Glitterbomb Nail Bar. Bubblegum personal-web: pink dotted wallpaper, faux OS windows, bubble-letter logo with lime shadow, pixel fonts, guestbook, booking calendar, starburst sticker, visitor counter.
- ref-3: ORBIT-9 sneaker drop. Acid-green on black HUD: chamfered frame, solid acid + chrome wordmark, wireframe globe, chrome shoe illustration, dashed spec table, countdown cells, perspective grid floor, scanlines.

