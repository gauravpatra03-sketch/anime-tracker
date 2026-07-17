"""Generate PWA icons for Anime Tracker from an SVG source."""
import os
from PIL import Image, ImageDraw

SIZES = [72, 96, 128, 144, 152, 192, 384, 512]
OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "src", "assets", "icons")
THEME = (124, 92, 255)  # #7c5cff
BG = (26, 26, 46)        # #1a1a2e


def make_icon(size):
    img = Image.new("RGBA", (size, size), BG)
    d = ImageDraw.Draw(img)

    # Rounded-ish inner panel
    pad = int(size * 0.12)
    d.rounded_rectangle(
        [pad, pad, size - pad, size - pad],
        radius=int(size * 0.12),
        fill=THEME,
    )

    # Play-triangle motif (anime "play")
    cx, cy = size / 2, size / 2
    tri = int(size * 0.18)
    d.polygon(
        [
            (cx - tri, cy - tri),
            (cx - tri, cy + tri),
            (cx + tri * 1.2, cy),
        ],
        fill=(255, 255, 255),
    )

    # Mask to circular for maskable safety (keep padding)
    mask = Image.new("L", (size, size), 0)
    md = ImageDraw.Draw(mask)
    md.ellipse([0, 0, size, size], fill=255)
    # Keep full square but ensure key content is within safe zone
    out = img

    path = os.path.join(OUT_DIR, f"icon-{size}x{size}.png")
    out.save(path, "PNG")
    print(f"Generated {path}")


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    for s in SIZES:
        make_icon(s)
    print("Done.")


if __name__ == "__main__":
    main()