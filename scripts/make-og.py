"""Render public/og.png, the link preview image, in the same dot style as the hero.

Run with any Python that has Pillow:  python scripts/make-og.py
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
INK = (10, 12, 16)
SKY = (133, 183, 235)
SIGNAL = (93, 202, 165)
MUTED = (138, 147, 166)
SPACING = 5
DOT = 4

BOLD = ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", 138, index=1)
MONO = ImageFont.truetype("/System/Library/Fonts/Menlo.ttc", 26)

# Draw the name into a mask, then place a dot wherever the mask is filled.
mask = Image.new("L", (W, H), 0)
ImageDraw.Draw(mask).text((W / 2, 270), "TAJ CLACHAR", font=BOLD, fill=255, anchor="mm")

img = Image.new("RGB", (W, H), INK)
draw = ImageDraw.Draw(img)
for y in range(0, H, SPACING):
    for x in range(0, W, SPACING):
        if mask.getpixel((x, y)) > 140:
            t = min(1, x / W * 0.9)
            color = tuple(round(a + (b - a) * t) for a, b in zip(SKY, SIGNAL))
            draw.rectangle([x, y, x + DOT - 1, y + DOT - 1], fill=color)

draw.text((W / 2, 420), "Data Engineer · Python + SQL pipelines", font=MONO, fill=MUTED, anchor="mm")
draw.text((W / 2, 470), "tajclachar.com", font=MONO, fill=SIGNAL, anchor="mm")

out = Path(__file__).resolve().parent.parent / "public" / "og.png"
img.save(out, optimize=True)
print(f"wrote {out}")
