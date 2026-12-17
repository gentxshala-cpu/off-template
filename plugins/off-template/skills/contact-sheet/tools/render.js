// Render a design HTML at exact canvas size and export it.
// Usage: node render.js design.html out.png [width height [scale]]
// Width/height default to the <body> size. Scale 1 for social, 2 for print.
// Also writes out.check.json (text boxes + colours + loaded fonts) and
// out.notext.png (same render with text hidden) for check.py.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const [src, out, w, h, s] = process.argv.slice(2);
  if (!src || !out) { console.error('usage: node render.js design.html out.png [w h [scale]]'); process.exit(1); }
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +(w || 1080), height: +(h || 1350) }, deviceScaleFactor: +(s || 1) });
  await p.goto('file://' + path.resolve(src));
  if (!w) {
    const size = await p.evaluate(() => { const r = document.body.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; });
    await p.setViewportSize({ width: size[0], height: size[1] });
  }
  await p.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
  });
  await p.waitForLoadState('networkidle');
  const info = await p.evaluate(() => {
    const fonts = [...document.fonts].map(f => `${f.family} ${f.weight} ${f.style}: ${f.status}`);
    const used = new Set();
    const texts = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const n = walker.currentNode; if (!n.textContent.trim()) continue;
      const el = n.parentElement; const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) continue;
      const range = document.createRange(); range.selectNodeContents(n);
      const r = range.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue;
      used.add(cs.fontFamily.split(',')[0].replace(/["']/g, '').trim());
      texts.push({ text: n.textContent.trim().slice(0, 40), color: cs.color, size: parseFloat(cs.fontSize),
        box: [r.left, r.top, r.right, r.bottom].map(Math.round) });
    }
    return { canvas: [innerWidth, innerHeight], fonts, fontsUsed: [...used], texts };
  });
  const scale = +(s || 1);
  await p.screenshot({ path: out, type: out.endsWith('.jpg') ? 'jpeg' : 'png', ...(out.endsWith('.jpg') ? { quality: 90 } : {}) });
  await p.addStyleTag({ content: '*{color:transparent!important;text-shadow:none!important;-webkit-text-stroke:0!important}' });
  const base = out.replace(/\.(png|jpg)$/, '');
  await p.screenshot({ path: base + '.notext.png' });
  info.scale = scale;
  fs.writeFileSync(base + '.check.json', JSON.stringify(info, null, 1));
  const failed = info.fonts.filter(f => !/loaded/.test(f));
  console.log(`rendered ${out} ${info.canvas[0]}x${info.canvas[1]} @${scale}x`);
  console.log('fonts used:', info.fontsUsed.join(', '));
  if (failed.length) console.log('FONTS NOT LOADED (check for silent fallback):', failed.join(' | '));
  await b.close();
})();
