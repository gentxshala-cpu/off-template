---
name: contact-sheet
description: Use for ANY static graphic that includes photography, such as an Instagram or Facebook post (1:1, 4:5), story (9:16), carousel, Meta ad, poster, flyer or web banner, even when no style is named, so the result looks art-directed by a human and not AI-generic. Especially when the user names a look (documentary, editorial, luxury, bold promo, retail, flash, zine, clinical, clean, swiss, poster, y2k, chrome, collage, cut-out, handmade, local, dark, premium), asks for "post designs for a client", "ad creatives", "a campaign look", "something different" or "surprise me", or gives product, food, people or place photos to design with. For websites and landing pages use the wildcard skill instead.
---

# Contact Sheet (design styles)

A library of static design styles for social posts, ads and posters that
**include photography**, each with a mood board of reference designs (one to three per style).
The goal is a **unique, high-quality design every time**: recognizably in the
chosen style, never a copy of the references or of a previous result, and
never AI-generic. It is the static-image sibling of `wildcard` (website styles) and
follows the same contract.

## Styles

| Style | Feel | Good for | Needs |
|---|---|---|---|
| [Documentary human](styles/documentary-human/) | a real moment, a kind sentence, one action | nonprofits, community fitness, clinics, schools, real estate with a story | one honest photo and a small specific story |
| [Editorial luxe](styles/editorial-luxe/) | magazine still life, serif drama, lots of air | skincare, fashion, patisserie, jewellery, boutique hotels | a genuinely good photo; very little copy |
| [Bold retail](styles/bold-retail/) | one offer, shouted well: cut-outs on flat colour | DTC, food deals, shops, gym offers, automotive services | a real offer; a product that cuts out cleanly |
| [Flash zine](styles/flash-zine/) | direct flash, photocopier, label maker | streetwear, late-night food, boxing, gigs, barbers, tattoo | a voice with attitude; flash photos |
| [Clinical trust](styles/clinical-trust/) | calm daylight, plain words, a named human | dental, medical, vets, physio, dermo-skincare, childcare | approved wording; ideally real staff and rooms |
| [Swiss poster](styles/swiss-poster/) | grid, grotesk, facts in rows, one photo rectangle | festivals, listings, timetables, itineraries, courses | real facts; without data it is empty |
| [Chrome nightlife](styles/chrome-nightlife/) | liquid metal, gel light, early-2000s screen furniture | club nights, music, drops, sneakers, make-up, gaming | a playful voice; a date or a drop |
| [Cut-out collage](styles/cutout-collage/) | scissors, paper, scale jumps | food, travel, kids, markets, events, nonprofits | 3+ objects that cut out; a playful voice |
| [Handmade local](styles/handmade-local/) | window light, kraft paper, somebody's handwriting | bakeries, cafés, honey and farm, florists, guesthouses, craft | a real place and a real person behind it |
| [Dark premium](styles/dark-premium/) | one light, one object, a lot of dark | audio and tech hardware, coffee, spirits, detailing, watches | a product with a good material; almost no copy |

Visual overview: `preview-1.jpg, preview-2.jpg` and `gallery.html`. Each style folder holds `style.md`, `cover.jpg` (thumbnail) and `refs/` (the mood board: open every ref image before designing). `manifest.json` lists every style and file for apps that load this skill.

Styles cut across niches. A bakery can be handmade-local, bold-retail or
editorial-luxe; the choice says who the bakery is.

## Workflow

1. **Get the brief.** You need: the client and niche, the one message, the
   action (CTA), the format(s), brand assets (logo, colours, fonts) and
   which photos exist. If the message or the format is missing, ask once; for
   everything else make a sensible choice and state it. One design = one message.
2. **Pick the style.**
   - The user named one: use it.
   - They asked for options: list 2–3 that fit (one line each) and stop.
   - They gave content and asked for a design: name the 2–3 you considered
     in one line each, pick one using **Good for / Needs**, and continue in
     the same turn.
   - "Surprise me": you pick (still name the 2–3 considered) and may blend
     two (e.g. 70% swiss-poster + 30% flash-zine).
   - A client's existing brand wins over a style's free choices: keep their
     colours, fonts and logo and take the style's structure and photo treatment.
3. If the client is in the **same niche as one of the style's refs**, change
   the object, the layout skeleton and the palette family, not just the words.
   **Read only that style's files**: `styles/<slug>/style.md`, then look at
   every image in `styles/<slug>/refs/`.
4. **Mood board, not blueprint.** Write down 3–5 principles from the refs
   and the Fixed list. Design from those principles, not from a ref.
5. **Plan before pixels.** Write these lines first:
   - *Differentiation:* "ref-1 does ___ (ref-2 does ___ …); mine does ___."
     Name a different layout skeleton, palette and font family than every ref.
   - *Palette:* new hex values (or the client's). Don't reuse ref palettes.
   - *Fonts:* same character as style.md describes, not the refs' families.
     Check the font has the client's language (Albanian needs ë and ç;
     Serbian needs č ć š ž đ; test the real headline, not "Aa").
   - *Layout devices:* **at most 3** from the style's list. Things the Fixed
     list requires, human marks and the twist's own artifact don't count.
   - *The twist:* one idea that comes **from the client's subject**, not from
     the style's device list. Write **three** candidates, discard the most
     obvious (the first metaphor anyone would reach for: a tooth for a
     dentist, a key for an estate agent), and pick the most surprising of the
     rest that still fits. Write: "This version's twist is ___."
   - *Shot list:* each photo needed, whether it is full-bleed or a cut-out,
     where the type will sit on it, and its source (see Images).
6. **Get the images** (rules below). Look at every image at full size before
   you use it.
7. **Compose** in HTML/CSS at exact pixel size and render with
   `node tools/render.js design.html out.png W H [scale]` (see Compose and export).
8. **Check.**
   - Look at the rendered PNG at full size **and** scaled to 25% (phone-feed
     size). At 25% the message and the brand must still be readable in two
     seconds.
   - Could it be mistaken for a ref? Compare layout, palette **and motifs**.
     If yes, change it. Could it be mistaken for a template? Push the style.
   - Safe zones respected for the format (table below).
   - Run the anti-AI checklist and the style's "AI tells to avoid".
   - **Fact check the copy:** list every claim not in the client's content
     (prices, numbers, dates, awards, results, "best", "no. 1", health or
     product claims) and delete it or mark it as a placeholder to confirm.
   - Run `python3 tools/check.py out.png [format]`: contrast against the real
     pixels under each text line, safe zones, minimum type size, plus a 25%
     preview to look at. Fix every FAIL (decorative giant type may sit outside
     the safe zone only if the message doesn't depend on it).
   - **Language:** if the client's name or product uses diacritics (ë, ç…),
     check that a design device (dropping a dot, a ligature) doesn't turn it
     into another word in English ("Borë" → "Bore").
   - Inspect each photo for the image defects listed under Anti-AI.

For a **campaign** (several posts) or a **carousel**, plan the set first:
the constant elements (logo position, type, palette, the mark) and what
varies per piece (photo, layout skeleton, highlight word). Vary at least the
photo crop and the layout between consecutive pieces. For AI images, keep
the product consistent: generate the hero shot first, then pass it as an
`imageReferences` entry when generating the other shots (same cup, same bag). A carousel cover must
work alone; the last slide carries the CTA; never mix aspect ratios in one carousel.

## Formats and safe zones

Platform specs shift and published sources disagree, so treat these as safe
defaults and check the live app or Ads Manager preview for paid work.

| Format | Size (px) | Keep clear |
|---|---|---|
| IG/FB feed portrait (default) | 1080×1350 (4:5) | The profile grid crops to about 3:4: keep text inside the central 1012 px width, 60 px from every edge. Put the key message in the central 1080×1080 if it must survive square crops |
| IG/FB feed square | 1080×1080 (1:1) | 60 px margins top/bottom; keep text inside the **central 810 px** width so it survives the profile-grid crop |
| Carousel | 1080×1350 or 1080×1080, all slides the same | As feed. Leave the bottom 70 px free of small text (slide dots). Up to 20 slides organic, 10 for ads |
| Story (organic) | 1080×1920 (9:16) | No text or logo in the top 270 px or the bottom 380 px; 65 px side margins. Photo and colour still bleed to the edges |
| Story/Reels ad (9:16) | 1080×1920 | Top 270 px (14%) and bottom 670 px (35%) clear; 65 px sides. The CTA button is Meta's, so don't draw one at the bottom |
| Meta feed ad | 1080×1350 or 1080×1080 (upload 1440 px wide if available) | One message. The 20% text rule is gone, but less text still tends to deliver better: headline + offer + logo, the rest goes in the ad's primary text |
| Link ad / web banner | 1200×628 (1.91:1) | 40 px margins; assume a headline is shown beneath it |
| Display banners | 300×250, 728×90, 160×600, 970×250, 320×50 | Logo + 3–6 words + CTA. 1 px border if the ground is white |
| Poster / flyer | A4 2480×3508, A3 3508×4961 (300 dpi) | Build at 1240×1754 CSS px and render at `deviceScaleFactor` 2 (A4) or at 1754×2480 ×2 (A3). 5 mm quiet margin. Ask the printer about bleed (usually 3 mm) and CMYK: the browser renders RGB |

Minimum type on a 1080-wide canvas: 24 px for anything that must be read,
16 px for legal small print, 60 px+ for the headline. The brand must be
readable at 25%: either the product/brand name is a big element, or the
wordmark has a cap height of at least 40 px. Dim/secondary text still needs
4.5:1 against the photo under it.

## Images

**Order of preference**
1. **The client's own photos.** Always ask first. Real beats perfect: crop
   hard, straighten, colour-correct gently, cut out if the style needs it.
2. **AI-generated images**, when the client has none or for pitch mock-ups.
3. Never stock-looking clichés, from any source: handshakes, laptop smiles,
   hat-from-behind travel girl, rainbow hands, tooth with sparkle.

**Honesty rules (no exceptions)**
- Tell the client which images are AI-generated, every time, in the handover
  note, and name files accordingly (`-ai` in the name). For a single post the
  label lives in the handover and file names; in a pitch deck, also on the
  slide ("concept: AI placeholder imagery").
- Never present an AI person as a real customer, patient, beneficiary or
  staff member. No AI testimonials, no AI "before/after", no AI-generated
  results or proof of any kind.
- Never generate the thing being sold when its real appearance is the
  promise: a property listing, a hotel room, a specific dish on a menu, a
  finished haircut. Use AI only for mood, details and objects, or as a
  clearly labelled placeholder to be replaced.
- No real brands, logos, celebrities or recognisable private people.
- Real people in client photos need consent; children need a guardian's.
  For charities, prefer backs of heads, hands, rooms and objects.
- Don't add product claims a photo implies but the client hasn't made (a
  "vegan" leaf, an award badge, a star rating).

**Getting AI images into the design:** if the Canva connector is available,
follow `tools/canva-image-pipeline.md` (generate → place on a page in a scratch
design → export → download at full size). Its preview alone is only ~160 px,
never use that. Otherwise use whatever image tool the environment offers, or
honest placeholders (see "No photos yet?").

**Prompting for photographs**
- Write it like a photographer's note: subject, action, setting, angle,
  lens feel (28/35/50/85 mm, macro), light (window, direct flash, strip
  light, dawn), background, mood, and imperfections ("crumbs", "a scuff",
  "one fingerprint", "slightly crooked").
- Say where the empty space is ("upper third is plain wall") so type has a home.
- End every prompt with "no text, no logos, no watermark". **All words are
  set in HTML**, including product labels, signs and chrome lettering.
- For cut-outs: one object, hard or even light, on a **plain background that
  contrasts with the object** (blue for warm food, red or green for
  silver, grey for bright objects). Then remove the background and check
  the edge for halos, especially hair, glass, steam and translucent things.
- Design around AI's weak points: hide hands (in pockets, in fur, out of
  frame), crop faces or shoot from behind, keep packaging blank, avoid
  signage, screens, clocks, keyboards, tyre walls and book spines.
- Generate at or above final size; never upscale a small image to full-bleed.

## Composition rules

- **Hierarchy in this order:** the photo's subject, the headline, the
  action, the logo. Squint: if two of them fight, shrink one.
- **The photo and the type must want each other.** Plan the type's place
  before the photo is made; put type in the photo's quiet area or on a panel.
- **Legibility over photos:** use, in order of preference, a naturally calm
  area; a solid strip, panel or sticker behind the text; a local gradient
  under the text only. Never a full-image grey dim, never a drop shadow as
  the only fix. Text over photo needs 4.5:1 against the darkest/lightest
  pixels beneath it.
- **Break the centre.** Off-centre subject, flush-left type, something cut
  by the frame, something overlapping the photo's edge.
- **One highlight.** One word or phrase in the accent colour, not three.
- **Logo:** small (8–14% of the width), in a corner or on the action bar,
  with clear space equal to its height, on a calm ground. Use the client's
  file; never redraw or recolour a real logo. If there is none, set a plain
  wordmark and say it is a placeholder.
- **CTA:** one verb phrase, specific ("Reserve a loaf", not "Learn more").
  On organic posts it is a visual cue, not a button; on story ads leave the
  bottom to Meta's own button.
- **Small print** (dates, terms, allergens, disclaimers) is designed, not
  hidden: aligned, readable, 16 px minimum.
- **Human marks** come only from the style's "Human marks allowed" list and
  are drawn as SVG paths. Emoji are never design elements.

## Anti-AI look (the whole point of this skill)

Every design must look like an opinionated human art director made it.

**Remove these layout tells**
- Everything centred: photo, headline, pill button, logo, in a stack
- Purple-blue or peach-pink gradients, glowing blur blobs, gradient text, glass cards
- Product floating on a gradient with a soft halo and a reflection
- "✨" and other emoji as decoration; sparkles scattered evenly
- Everything rounded with soft drop shadows; identical spacing everywhere
- Poppins/Inter/Montserrat for everything; a script font for "elegance"
- Copy like "Elevate your…", "Unlock", "Discover the difference", "Your
  journey starts here", "Indulge"; fake urgency; fake reviews and star ratings
- A grey dim over the whole photo so that white centred text is readable

**Reject these image tells** (regenerate, crop or retouch)
- Plastic poreless skin, identical too-white teeth, glassy eyes
- Hands: wrong finger count, fused fingers, hands melting into objects
- Warped or gibberish text anywhere: labels, signs, spines, screens, tyres
- Over-smooth "render" products with no dust, seam, scuff or fingerprint
- Cloned details: identical figs, petals, sesame seeds, crowd faces
- Impossible physics: liquid, reflections, shadows pointing two ways
- "Cinematic" teal-and-orange grading, HDR glow, fake bokeh balls
- Symmetrical, perfectly styled scenes: real life has crumbs

**Instead**
- **Make specific choices.** One idea per design, carried all the way through.
- **Use characterful type.** A real pairing with a point of view.
- **Leave human marks** the style allows: hand-drawn strokes, tape, stamps,
  grain, halftone, slight rotation, misregistration.
- **Write real copy.** Specific, witty, written for this one business, in
  its voice and language. You may rephrase and connect the client's facts;
  you may not add facts.
- **Have a point of view.** If a choice feels like the default, pick another.

## No photos yet?

- For a pitch: use AI images, label the deck "concept: AI placeholder
  imagery", and include the shot list so the client knows which real
  photos would replace them.
- If image generation is unavailable: build the design with honest
  placeholders (a flat colour field in the photo's place with a small
  caption such as "photo: hands shaping dough, window light"), never a
  grey box with an icon and never a fake photo drawn in CSS.
- Prices, dates, addresses and names you don't have are written as obvious
  placeholders ("€00", "Sample Street") and listed in the handover.

## Compose and export

- **Method:** one HTML file per design; `body` is exactly the canvas size in
  px with `overflow: hidden`; all colours, fonts and sizes in CSS custom
  properties at the top; images as local files. Render with Playwright:
  set the viewport to the canvas size, wait for `document.fonts.ready` and
  for images to decode, then `page.screenshot`. Use `deviceScaleFactor: 1`
  for social (the canvas already is the export size) and 2 for print.
- Fonts from Google Fonts (or the client's licensed files). render.js prints
  the fonts used and any that failed: a silent fallback to a system font is
  a common failure. If Google Fonts can't load, download the woff2 files
  next to the HTML and use `@font-face`.
- Texture layers (grain, halftone, paper) are absolutely positioned inside
  the canvas, not `position: fixed`.
- **Files:** PNG for anything with flat colour, type or dark gradients; JPG
  (quality 90+) only for photo-heavy pieces that must be small. sRGB.
  Meta accepts up to 30 MB, but stay under 5 MB.
- **Naming:** `client_campaign_format_nn_vN.png`, e.g.
  `milasoven_sourdough_4x5_01_v2.png`; carousels `..._4x5_c1-01.png` in
  slide order; AI imagery sources `..._img-a-ai.png`.
- Keep the HTML and the source images with the export so text edits take
  minutes.
- **Handover note** (short): what was made and in which sizes, the style
  and twist in one line each, which images are AI-generated, which facts
  are placeholders to confirm, and suggested caption text if asked.

## Always

- One message per design; real copy for the client's subject; no lorem ipsum.
- The client's language and correct diacritics.
- Text contrast checked; nothing important outside the safe zone.
- No invented statistics, testimonials, awards, prices or results.
- No real third-party brands, logos or people.
- Health, finance, alcohol, gambling and children's products have ad rules:
  keep to the client's approved claims and say when a design may need review.
- Private details (personal phone, home address) only if the client asks.

## Fixed vs. free

Each `style.md` lists what is **fixed** (always keep it; this is what makes
the style recognizable) and what is **free** (choose it fresh every time,
different from every ref). A client's brand palette and fonts replace
the style's free choices but not its fixed structure. When in doubt, keep
the fixed rules and take risks on everything else.
