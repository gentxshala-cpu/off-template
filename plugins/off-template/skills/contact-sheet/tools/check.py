"""Check a rendered design: text contrast against the real pixels under it (5th-percentile pixel),
safe zones for the format, minimum type size, and a 25% phone-feed preview.

Usage: python3 check.py out.png [format]
  format: feed45 | square | story | storyad | banner | poster   (guessed from size if omitted)
Needs out.check.json and out.notext.png from render.js.
"""
import json, re, sys
from PIL import Image

ZONES = {  # (left, top, right, bottom) margins in canvas px, for a 1080-wide canvas
    'feed45': (60, 60, 60, 60), 'square': (135, 60, 135, 60),  # square: central 810 px survives the grid crop
    'story': (65, 270, 65, 380), 'storyad': (65, 270, 65, 670),
    'banner': (40, 40, 40, 40), 'poster': (30, 30, 30, 30),
}

def lum(c):
    f = lambda v: v / 12.92 if v <= .03928 else ((v + .055) / 1.055) ** 2.4
    return .2126 * f(c[0] / 255) + .7152 * f(c[1] / 255) + .0722 * f(c[2] / 255)

def ratio(a, b):
    x, y = sorted([lum(a), lum(b)], reverse=True)
    return (x + .05) / (y + .05)

def rgb(s):
    n = [float(v) for v in re.findall(r'[\d.]+', s)]
    return tuple(int(v) for v in n[:3]), (n[3] if len(n) > 3 else 1)

def guess(w, h):
    r = h / w
    return 'story' if r > 1.7 else 'feed45' if r > 1.2 else 'square' if r > .95 else 'banner' if r < .6 else 'poster'

def main():
    out = sys.argv[1]
    base = re.sub(r'\.(png|jpg)$', '', out)
    info = json.load(open(base + '.check.json'))
    W, H = info['canvas']
    fmt = sys.argv[2] if len(sys.argv) > 2 else guess(W, H)
    if 1.35 < H / W < 1.45 and len(sys.argv) < 3: fmt = 'poster'
    k = W / 1080
    m = [v * k for v in ZONES[fmt]]
    bg = Image.open(base + '.notext.png').convert('RGB')
    sc = bg.size[0] / W
    fails = 0
    print(f'{out}: {W}x{H} as {fmt}; safe box x {m[0]:.0f}-{W-m[2]:.0f}, y {m[1]:.0f}-{H-m[3]:.0f}')
    for t in info['texts']:
        l, tp, r, b = t['box']
        col, a = rgb(t['color'])
        crop = bg.crop((max(0, int(l*sc)), max(0, int(tp*sc)), min(bg.size[0], int(r*sc)), min(bg.size[1], int(b*sc))))
        crop.thumbnail((160, 160))  # speed; contrast is about area, not single pixels
        px = list(crop.getdata() if not hasattr(crop, 'get_flattened_data') else crop.get_flattened_data()) or [(0, 0, 0)]
        rs = sorted(ratio(col, p) for p in px)
        cr = rs[int(len(rs) * .05)]  # 5th percentile: ignores stray highlights and strokes, catches busy areas
        need = 3.0 if t['size'] * (1080 / W) >= 48 else 4.5
        safe = l >= m[0] and tp >= m[1] and r <= W - m[2] and b <= H - m[3]
        small = t['size'] * (1080 / W) < 16
        flags = []
        if cr < need: flags.append(f'CONTRAST {cr:.1f}<{need}')
        if not safe: flags.append('OUTSIDE SAFE ZONE')
        if small: flags.append('TYPE < 16px')
        if a < 1: flags.append(f'alpha {a} (check by eye)')
        fails += bool([f for f in flags if not f.startswith('alpha')])
        print(f"  {'FAIL' if flags and not flags[0].startswith('alpha') else 'ok  '} {cr:5.1f}:1  {t['size']:.0f}px  \"{t['text']}\"  {' · '.join(flags)}")
    Image.open(out).convert('RGB').resize((W // 4, H // 4)).save(base + '.25pct.jpg', quality=85)
    print(f'25% preview: {base}.25pct.jpg (look at it: message + brand readable in 2 s?)')
    print(f'{fails} text item(s) need fixing' if fails else 'all text checks pass')
    sys.exit(1 if fails else 0)

main()
