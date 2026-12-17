# Getting full-size AI photos into this sandbox (tested, works)

The Canva connector's generate-image only returns a ~160px preview to the
tool result. The full-size file must be routed through a Canva design export.
The sandbox must allow the hosts media.canva.com and export-download.canva.com
(network allowlist) for the download step.

## Steps
1. **Generate:** `mcp__Canva__generate-image` with a precise photographic
   prompt ("no text, no logos") and an aspectRatio enum (e.g. PORTRAIT_4_5,
   SQUARE_1_1, PORTRAIT_9_16, LANDSCAPE_16_9). It returns a jobId.
2. **Poll:** `mcp__Canva__get-generate-image-job` every ~15–20 s (sleep in Bash
   between polls) until SUCCESS. The result has a MEDIA id like `MAxxxxxxxxx`.
3. **Size:** `mcp__Canva__get-assets` with that id. `metadata.width/height` is
   the original size (e.g. 1824×2272).
4. **Scratch design (once per agent):** create your OWN scratch design. Don't
   share one between agents; parallel transactions conflict. Use
   `mcp__Canva__create-design` with brief "Blank page, plain white background,
   no text, no elements" and poll `get-create-design-async-job` for the design id.
   Ignore whatever it puts on page 1.
5. **Place:** `mcp__Canva__read-design` with `open_transaction: true` gives a
   transaction_id. Then `mcp__Canva__edit-design-v2` (keep_open):
   ```js
   const ops = [];
   ops.push(add_page({ title: "<media id>", width: W, height: H }));
   return ops;
   ```
   Then again with `page_index: <new page number>`:
   ```js
   const ops = [];
   const d = describe_page();
   if (d) ops.push(set_background({ page_id: d.page_id, media_id: "<media id>" }));
   return ops;
   ```
   You can add several pages (one per image) in one transaction. Then call
   `edit-design-v2` with `finalize: "commit"` and `commit_despite_warnings: true`.
   The scratch design is a disposable working file, so committing to it is
   expected and needs no separate approval. Warnings on page 1 come from the
   generator's own layout and don't matter.
6. **Export:** `mcp__Canva__export-design` with
   `{"type":"png","pages":[2,3,...]}` (one URL per page; png is lossless) or
   jpg with quality 92 for photos.
7. **Download:** `curl -s -o <file> '<url>'` (single quotes; the URL is signed
   and expires in hours). Check the size with Python PIL.

## Cut-outs (product without background)
`mcp__Canva__remove-background` exists in the connector. Alternatively, ask the
generator for the product on a plain flat contrasting background and use a
CSS `mix-blend-mode: multiply` (white bg) or mask it. Prefer remove-background
for real cut-outs, then export as PNG with `transparent_background: true`.

## Rules
- Prompts are photographic and specific: subject, angle, lens feel, light,
  background, mood, "no text, no logos, no watermark".
- Avoid AI weak spots: hands holding things, faces in close-up, readable text
  on products/labels, many fingers. Prefer back-of-head, hands-only at a
  distance, objects, places and food.
- Save images next to the design (e.g. `<project>/images/`) with
  descriptive names. Record each prompt + media id in an images.md beside them (the handover needs it).
