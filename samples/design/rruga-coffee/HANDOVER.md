# Handover: Rruga Coffee, "Borë" winter blend launch

**Concept: AI placeholder imagery.** Every photo in this set is AI-generated mood imagery, not Rruga's cup, beans, bar or street. Fine for a pitch; replace with real photos before or soon after publishing (shot list below).

## What was made
| File | Format | Use |
|---|---|---|
| `rruga_bore_4x5_01_v1.png` | 1080×1350 | Instagram feed post, the announcement |
| `rruga_bore_9x16_01_v1.png` | 1080×1920 | Organic story, the teaser (text kept out of top 270 / bottom 380 px) |
| `rruga_bore_1x1_01_v1.png` | 1080×1080 | Square post, the retail follow-up (all text inside the central 810 px for the profile-grid crop) |

Sources: one HTML per design (`rruga_bore_<format>_01.html`), shared `base.css`, `fonts/`, `images/`. Re-render with `node render.js`; re-check contrast with `node render.js nt && python3 check.py`.

- **Style:** dark-premium: pine-tinted near-black, one cold light, one object, Bodoni Moda + IBM Plex Mono.
- **Twist:** the two dots on the ë are the only snow in the campaign. They are the single white element. In the story they are still falling from the street lamp ("rruga" = street) towards two hairline rings; in the feed posts they have landed.
- **Suggested order:** story first (teaser), then 4:5, then 1:1.

## AI-generated images (all three)
`images/rruga_bore_img-a-ai.png` (cup), `img-b-ai.png` (window and street lamp), `img-c-ai.png` (scoop of beans). Prompts and Canva media ids are in `images/images.md`. No people, no brands, no packaging shown.

Real photos that would replace them: (a) Rruga's own cup, black coffee, one side light, dark background, cup low right; (b) the café window at night from inside, a cup on the sill, a street lamp outside; (c) Borë beans in a scoop or the real bag, dark surface, subject low left.

## Placeholders and assumptions to confirm
- **Logo:** "RRUGA COFFEE / PRISTINA" is a plain placeholder wordmark, not a logo. Send the real file.
- **Launch date:** `00.00` on all three.
- **Price:** `€00` (4:5 and 1:1). **Bag weight:** `000 g` (1:1).
- "Roasted in Pristina": inferred from "roaster and café in Pristina". Confirm the roasting is done there.
- "At the bar" / "Come in for the first cup": assumes Borë is served in the café from launch day.
- "Take a bag home": assumes retail bags are sold.
- City is spelled "Pristina" (English copy). Say so if the client prefers "Prishtina".
- No tasting notes, origins, roast level or claims were added; none were given.
- Palette and fonts are my choice; the client has no brand assets yet. They are replaced by the client's own when those exist.

## Checks done
- Contrast of every text block against the lightest photo pixel beneath it: lowest is 5.1:1 (dim placeholder row on the 4:5), main text 6.6:1 to 13.2:1, white dots 18:1+.
- Safe zones measured from the rendered element boxes; all inside.
- Fonts confirmed loaded (no fallback); "BORË" set with a real Ë in Plex Mono; the display ë is an e with drawn dots, by design.

## Caption suggestions (edit freely)
- Feed: "Borë. Albanian for snow, and the name of our winter blend. At the bar from [date]."
- Story: no caption needed; add a countdown sticker in the bottom free zone if wanted.
- Square: "Two dots of snow, the rest is coffee. Borë, our winter blend, in bags from [date]."
