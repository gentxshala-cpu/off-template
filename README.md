# Off-Template

I got tired of AI design that all looks the same: purple gradients, three cards with icons, a stock photo with a headline in the middle. So I gave Claude mood boards instead.

Off-Template is two skills for Claude:

- **Wildcard** for websites, landing pages, portfolios and shops (8 styles)
- **Contact Sheet** for Instagram and Facebook posts, stories, ads and posters made with photos (10 styles)

Every style comes with reference images. Claude looks at them the way a designer looks at a mood board: it takes the feel and makes something new for your brief. Ask for the same thing twice and you get two different designs.

![Wildcard styles](docs/images/wildcard-styles.jpg)

Wildcard also comes with a launch checklist for client sites: security headers, SEO and share tags, a 404 page, a privacy outline, checkout safety for online stores and a handover note.

## How it keeps things from looking AI-made

- Every style lists what has to stay (Fixed), what Claude should change every time (Free), and the few handmade touches it may add.
- The fonts and palettes used in the references are off limits, so Claude has to pick its own.
- Before it builds, Claude writes three ideas for a twist drawn from the client's own subject, drops the most obvious one, and says in a line how its design differs from the references.
- A checklist at the end catches the usual tells: gradient blobs, identical cards, filler stats, invented testimonials, emoji bullets, text you can't read on the photo.
- Claude can rephrase the client's facts but never adds new ones.

## The styles

**Wildcard (websites):** neo-brutalism, glassmorphism (with the AI look taken out), Swiss minimal, editorial magazine, Y2K retro-futurism, bento tech, organic handmade, maximalist collage.

**Contact Sheet (posts, ads, posters):** documentary human, editorial luxe, bold retail, flash zine, clinical trust, Swiss poster, chrome nightlife, cut-out collage, handmade local, dark premium.

![Contact Sheet styles, part 1](docs/images/contact-sheet-styles-1.jpg)
![Contact Sheet styles, part 2](docs/images/contact-sheet-styles-2.jpg)

Each skill folder also has a `gallery.html` you can open in a browser to see every style with its references.

## What it made in testing

Claude built the same portfolio three times with Wildcard, one style per run: neo-brutalism, editorial and Swiss. The person in it, Alex Vale, is made up.

| Neo-brutalism | Editorial | Swiss |
|---|---|---|
| ![](docs/images/sample-portfolio-1-neo-brutalism.jpg) | ![](docs/images/sample-portfolio-2-editorial.jpg) | ![](docs/images/sample-portfolio-3-swiss.jpg) |

With Contact Sheet, it made a three-piece launch campaign for Rruga, a fictional coffee shop in Pristina, in the dark premium style. The product photos are AI-generated and labelled `-ai`.

| 4:5 feed | 9:16 story | 1:1 square |
|---|---|---|
| ![](docs/images/sample-rruga_bore_4x5_01_v1.jpg) | ![](docs/images/sample-rruga_bore_9x16_01_v1.jpg) | ![](docs/images/sample-rruga_bore_1x1_01_v1.jpg) |

The full sample files, with HTML sources, screenshots and handover notes, are in `samples/`. The `release-ready-demo` site passes the launch check with no failures. Its one warning is the `example.com` placeholder domain.

## Install

### Claude Code

```
/plugin marketplace add gentxshala-cpu/off-template
/plugin install off-template@off-template
```

Or copy the two folders from `plugins/off-template/skills/` into `~/.claude/skills/`.

### Claude.ai and the Claude apps

Download [`wildcard.zip`](https://github.com/gentxshala-cpu/off-template/raw/main/downloads/wildcard.zip) and [`contact-sheet.zip`](https://github.com/gentxshala-cpu/off-template/raw/main/downloads/contact-sheet.zip) and upload each one in Claude's Skills settings.

### Your own app (Claude API)

`app-integration/` has three short Python scripts:

- `upload_skills.py` uploads both skills with the Skills API and prints their ids.
- `use_skill.py` calls a skill by id, or sends `SKILL.md`, one style guide and its reference images straight in the request when you'd rather not upload anything.
- `make_bundle.py` packs a skill into one JSON file, with images as base64, for apps that can't read folders: `python app-integration/make_bundle.py plugins/off-template/skills/wildcard wildcard.bundle.json`

Every skill folder has a `manifest.json` that lists its styles with name, feel, what each is good for, what it needs, a cover thumbnail and the reference images with their sizes. An app can use it to build a style picker.

## How to use it

Just ask for what you need. "Make a landing page for my pottery studio" or "three Instagram posts for a dental clinic's open day" is enough to bring in the right skill. You can name a style ("do it in flash zine") or say "surprise me", and Claude picks one that suits the subject.

Contact Sheet works best with your own photos. If you don't have any, it can generate images through the Canva connector and labels them as AI. The setup is in `tools/canva-image-pipeline.md`.

## What you need

- Nothing extra for basic use.
- To check designs at real size: Node with Playwright and Chromium (`tools/render.js`), and Python 3 with Pillow (`tools/check.py`, which tests text contrast and the areas Instagram and Facebook cover with buttons).
- For the launch check: Node (`release/check-release.mjs`).

## Known limits

- Seven of the ten Contact Sheet styles have one reference image so far. The other three have three. More references give a wider range.
- A few references have small print under 16 px or text outside the platform safe zones.
- The launch checklist sets sensible defaults. It isn't a security audit, and a live store still needs a proper test.
- Keep the AI label on generated photos when you publish them.

## Contributing

New styles and extra references are welcome. A style needs a `style.md` that follows the same sections as the existing ones and one to three original reference images. Please don't submit screenshots of other people's work.

## License

MIT. See `LICENSE`. The fonts in `samples/` are from Google Fonts under the SIL Open Font License.
