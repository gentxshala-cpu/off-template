---
name: wildcard
description: Use for ANY website, landing page, portfolio, shop or HTML page build or restyle, even when no style is named, so the result looks human-designed and not AI-generic. Especially when the user names a visual style (neo-brutalism, glassmorphism, swiss, minimal, editorial, magazine, y2k, retro, bento, apple-style, organic, handmade, maximalist, collage) or asks for "a different style", "something unique" or "surprise me". Also use it to make a site secure and client-ready for launch (security headers, CSP, SEO and share tags, 404, privacy, e-commerce or checkout safety, handover).
---

# Wildcard (website styles)

A library of visual styles, each with a mood board of reference images. The goal
is a **unique, high-quality design every time**: recognizably in the chosen
style, never a copy of the references or of a previous result, and never
AI-generic.

## Styles

| Style | Feel | Good for | Needs |
|---|---|---|---|
| [Neo-brutalism](styles/neo-brutalism/) | loud, raw, hard shadows, thick borders | apps, events, shops, creatives with a blunt voice | type + simple drawn objects only |
| [Glassmorphism](styles/glassmorphism/) | frosted panes over bold, textured backdrops | hospitality, products, data-light showcases | a strong backdrop (colour fields, big type, illustration) |
| [Swiss minimal](styles/swiss-minimal/) | strict grid, type-driven, precise | architects, museums, studios, festivals, CVs | type only; little copy per screen |
| [Editorial magazine](styles/editorial-magazine/) | print spread, serif drama, columns | writers, journals, food, fashion, long reads | lots of real copy; works best with imagery |
| [Y2K retro-futurism](styles/y2k-retrofuturism/) | chrome, gel, pixels, early-2000s web | music, fashion drops, nightlife, fun personal sites | illustration/CSS objects; a playful voice |
| [Bento tech](styles/bento-tech/) | irregular tiles, each a different kind | products, APIs, hardware, tools | real numbers, specs, diagrams |
| [Organic handmade](styles/organic-handmade/) | earthy, wobbly, hand-drawn | food, local shops, gardens, kids, craft | hand-drawn illustration (SVG) |
| [Maximalist collage](styles/maximalist-collage/) | layered, clashing, stickers | record shops, markets, restaurants, events | many small objects; a loud voice |

Visual overview: `preview.jpg` and `gallery.html`. Each style folder holds `style.md`, `cover.jpg` (thumbnail) and `refs/` (the mood board: open every ref image before designing). `manifest.json` lists every style and file for apps that load this skill.

## Workflow

1. **Pick the style.**
   - The user named one: use it.
   - They asked for options or a menu: list 2–3 that fit (one line each) and stop.
   - They gave content and asked for a build: name the 2–3 you considered in
     one line each, pick one using **Good for / Needs**, and build in the same turn.
   - "Surprise me": you pick (still name the 2–3 you considered), and may
     blend two (e.g. 70% swiss + 30% y2k).
   - If the user named a style whose **Needs** they don't meet (e.g. editorial
     with no images), build it anyway and compensate (see "No images?").
2. **Read only that style's files**: `styles/<slug>/style.md`, then look at
   every image in `styles/<slug>/refs/`.
3. **Mood board, not blueprint.** Write down for yourself 3–5 principles
   from the images and the Fixed list. Design from those principles.
4. **Plan before code.** Write these lines first:
   - *Differentiation:* "ref-1 does ___, ref-2 does ___, ref-3 does ___; mine does ___."
     Name a different layout skeleton, palette and font family than all three.
     For long pages, compare the hero and the dominant motif (the refs are
     single screens, so the overall skeleton will differ anyway).
   - *Palette:* new hex values. Don't reuse the palettes listed in style.md;
     they are the refs' palettes.
   - *Fonts:* match the character style.md describes, but don't use the refs' families.
   - *Signature moves:* **feature at most 3** from style.md's list. Things the
     Fixed list already requires, basic habits of the style (captions, rules,
     labels), human marks and the twist's own artifact don't count toward the 3.
   - *The twist:* one idea that comes **from the user's subject**, not from the
     style's move list. Write down **three** candidate twists, discard the most
     obvious one (the first metaphor anyone would reach for, e.g. "editing
     timeline" for a video editor), and pick the most surprising of the rest
     that still fits. The twist may rename the style's furniture (e.g. "Cut 01"
     instead of "Page 1") but not remove it. Work-tile artifacts may come from
     the twist or be a separate, quieter idea. Write: "This version's twist is ___."
5. **Build** in plain HTML/CSS (JS only for interactions), unless the user
   uses a framework. All colors, fonts, radii and shadows go into CSS custom
   properties at the top.
6. **Check.**
   - Could it be mistaken for a ref? Compare layout, palette **and motifs**
     (stickers, marquees, badges…). If yes, change it.
   - Could it be mistaken for a template? Push the style further.
   - If a browser is available (e.g. Playwright), screenshot at 1440 and 390 px
     wide and look at both. Confirm `document.documentElement.scrollWidth`
     does not exceed the viewport at 360, 390 and 1440. Fix what you see.
   - Run the anti-AI checklist below and the style's "AI tells to avoid".
   - **Fact check the copy:** list every claim on the page that isn't in the
     user's content (numbers, frequencies, dates, motives, habits) and delete it.
     Values computed on the device (a live clock, today's date) are fine:
     they make no claim about the person.
   - Compute contrast ratios for your text/background pairs (paper/ink/each
     accent) instead of judging by eye.

7. **Release** (when the site goes to a client, or the user says "publish",
   "launch", "deploy" or "make it secure"). Follow `release/RELEASE.md` in this
   skill folder:
   - Pick the site type first: A static / B static + checkout / C platform
     store / D custom backend. Tiers B–D also follow `release/ECOMMERCE.md`.
   - Ask the user the decisions in RELEASE.md §0 once (host, fonts, form
     service, analytics). Use the defaults if they don't care.
   - Move inline JS (and ideally CSS) into files, then add the host's headers
     file from `release/headers/` with a CSP that has no 'unsafe-inline' in
     script-src.
   - Add meta + Open Graph tags, favicon, canonical, a 404 page restyled in
     the site's design, robots.txt, sitemap.xml and security.txt (`release/templates/`).
   - Run `node release/check-release.mjs <folder> --overflow` before and after,
     and fix every FAIL. With the CSP applied, the page must show zero console
     errors and look identical to before.
   - Fill in `release/templates/HANDOVER.md` for the client. The client owns
     the domain, hosting and payment accounts.
   - Never take card data on the page: hosted checkout only. Tier D needs a
     professional security review before launch. Say so; this kit isn't a pentest.

## Anti-AI look (the whole point of this skill)

Every page must look like an opinionated human designer made it. Remove these AI tells:

- Inter / Geist / Poppins as the only typeface
- Purple-to-blue or indigo gradients, glowing blur blobs, gradient text
- Centered hero: pill badge ("✨ New") + big headline + two buttons
- A row of three identical icon + title + blurb feature cards
- Everything `rounded-2xl` with soft drop shadows
- Perfect symmetry and identical spacing between every section
- Emoji used as icons; generic icon-library icons everywhere
- Copy like "Elevate your workflow", "Unlock the power of", "Seamless",
  "Revolutionize"; fake testimonial carousels; skill-percentage bars

Instead:

- **Make specific choices.** One bold idea per page, carried all the way through.
- **Use characterful type.** A real pairing with a point of view; type can be the visual.
- **Break the rhythm.** Asymmetry, a section that breaks the grid, varied spacing.
- **Leave human marks.** Hand-drawn SVG strokes, slight rotations, tape,
  stamps, grain, halftone, misregistration. **The style's Fixed rules win:**
  if a style bans gradients or transparency, use the marks it allows. Each
  style.md lists them under "Human marks allowed", and that list is the
  complete set for that style.
- **Write real copy.** Specific, witty, written for this one person or
  business, with a voice. Concrete headlines beat abstract ones. You may
  rephrase and connect the user's facts; you may not add facts.
- **Have a point of view.** If a choice feels like the default, pick something else.

## No images? (common for portfolios)

When the user has no photos or screenshots:
- Build work tiles from type, CSS/SVG shapes and **fake artifacts that fit the
  subject**: a calendar, a timeline, a waveform, a contact sheet, a crop
  frame, a cover sketch.
- If the style expects a lead image, the lead figure becomes one of these subject artifacts.
- Say honestly that tiles are drawn in code. **One note per section** is enough;
  per-figure captions should describe, not disclaim.
- Labels inside fake artifacts must be generic or blank, never plausible-looking
  numbers, names or schedules.
- Never invent metrics, results, dates, logos or testimonials. If the content
  has none, design around their absence. For issue or date furniture, use
  today's date or undated labels ("Portfolio edition").

## Long pages (portfolios, CVs, multi-section sites)

The refs show one screen. For a full page:
- Give each section its own treatment within the style. Don't repeat one card
  pattern down the page.
- Let at least one section break the pattern (different ground, a centred
  moment, a full-bleed band).
- In dense text sections, readability wins over the style's louder rules.
- Rename sections in the style's language (editorial: experience → contents
  list, certificates → notices, contact → letters; brutalist: skills → panel
  of switches…). Keep anchor links working; a sticky nav is optional.
- Mobile: stack in reading order. Size display type with `clamp()`/`vw` and
  check it isn't clipped at 360px.
- Texture overlays: use an absolutely positioned layer on `body`, not
  `position: fixed` (fixed overlays smear into bands in full-page screenshots).

## Always

- Real content for the user's subject. No lorem ipsum unless asked.
- Responsive down to 360px; semantic HTML; WCAG AA contrast for text. For each
  accent, decide whether it carries dark or light text, and check it. Keep long
  text on the paper/ground colour. Decorative elements can break the rules; body text can't.
- Respect `prefers-reduced-motion` for any animation.
- Fonts from Google Fonts (or system fonts); no external images unless the
  user supplies them.
- Leave out private details (phone, home address) unless the user asks for them.
- Release-safe by default: no inline event handlers (`onclick=`), JS in a
  file, no secrets or API keys in client code, `rel="noopener noreferrer"` on
  `target="_blank"`, no `innerHTML` with dynamic data, https-only URLs.
- The placeholder domain is `https://example.com`; say so when you use it.

## Fixed vs. free

Accent "budgets" (e.g. "accent used once or twice") count static elements
only; hover and focus states are free. Each `style.md` lists what is **fixed** (always keep it; this is what makes the
style recognizable) and what is **free** (choose it fresh every build). When
in doubt, keep the fixed rules and take risks on everything else.
