"""Generate PWA icons for Anime Tracker from NoFace.png."""
import os
from PIL import Image

SIZES = [72, 96, 128, 144, 152, 192, 384, 512]
SOURCE = os.path.join(os.path.dirname(__file__), "..", "src", "assets", "images", "NoFace.png")
OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "src", "assets", "icons")

def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    
    # Open the source image
    img = Image.open(SOURCE)
    print(f'Source image: {img.size[0]}x{img.size[1]}')
    
    # Generate each icon size
    for size in SIZES:
        resized = img.resize((size, size), Image.LANCZOS)
        output_path = os.path.join(OUT_DIR, f"icon-{size}x{size}.png")
        resized.save(output_path, "PNG")
        file_size = os.path.getsize(output_path)
        print(f'Generated: icon-{size}x{size}.png ({file_size} bytes)')
    
    print("Done.")

if __name__ == "__main__":
    main()