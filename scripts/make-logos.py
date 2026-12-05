"""Generate transparent light/dark logo assets from the supplied logo JPG.

Usage: python3 scripts/make-logos.py
Outputs into public/brand/.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "scripts" / "logo-source.jpg"
OUT = ROOT / "public" / "brand"
OUT.mkdir(parents=True, exist_ok=True)

img = Image.open(SRC).convert("RGB")
w, h = img.size
px = img.load()


def to_rgba(dark: bool) -> Image.Image:
    out = Image.new("RGBA", (w, h))
    o = out.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            a = 255 - min(r, g, b)
            if a < 18:
                o[x, y] = (0, 0, 0, 0)
                continue
            # un-blend from white background
            f = a / 255
            rr = max(0, min(255, round((r - 255 * (1 - f)) / f)))
            gg = max(0, min(255, round((g - 255 * (1 - f)) / f)))
            bb = max(0, min(255, round((b - 255 * (1 - f)) / f)))
            is_ink = max(rr, gg, bb) - min(rr, gg, bb) < 60 and max(rr, gg, bb) < 110
            if is_ink:
                rr, gg, bb = (241, 245, 249) if dark else (10, 14, 20)
            o[x, y] = (rr, gg, bb, a)
    return out


def crop_bbox(im: Image.Image, top: int, bottom: int, pad: int = 6) -> Image.Image:
    region = im.crop((0, top, w, bottom))
    box = region.getbbox()
    l, t, r, b = box
    return region.crop((max(0, l - pad), max(0, t - pad), min(w, r + pad), min(region.height, b + pad)))


# Mark sits above the wordmark (wordmark starts around 46% of the height)
mark_bottom = int(h * 0.47)
for dark in (False, True):
    rgba = to_rgba(dark)
    suffix = "dark" if dark else "light"
    crop_bbox(rgba, 0, mark_bottom).save(OUT / f"mark-{suffix}.png", optimize=True)
    full = rgba.crop(rgba.getbbox())
    full.thumbnail((900, 900), Image.LANCZOS)
    full.save(OUT / f"logo-{suffix}.png", optimize=True)

# Favicon / app icon from the light mark on a square canvas
mark = Image.open(OUT / "mark-light.png")
side = max(mark.size) + 40
icon = Image.new("RGBA", (side, side), (0, 0, 0, 0))
icon.paste(mark, ((side - mark.width) // 2, (side - mark.height) // 2), mark)
icon.resize((512, 512), Image.LANCZOS).save(ROOT / "public" / "icon.png", optimize=True)
print("done", [p.name for p in OUT.iterdir()])
