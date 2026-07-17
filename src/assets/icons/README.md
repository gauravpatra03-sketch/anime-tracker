# PWA Icons

These PNG icons are generated for PWA support and referenced by `manifest.webmanifest`:

- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-384x384.png
- icon-512x512.png

The icons are based on `NoFace.png` from the images folder, resized to various dimensions
for optimal display across different devices and platforms.

To regenerate icons from NoFace.png:

```bash
python -c "
from PIL import Image
import os

source = 'src/assets/images/NoFace.png'
output_dir = 'src/assets/icons'
sizes = [72, 96, 128, 144, 152, 192, 384, 512]

img = Image.open(source)
for size in sizes:
    resized = img.resize((size, size), Image.LANCZOS)
    resized.save(os.path.join(output_dir, f'icon-{size}x{size}.png'), 'PNG')
"
```

All icons use `purpose: "maskable any"` so they work with and without masking on
Android/Chrome.
