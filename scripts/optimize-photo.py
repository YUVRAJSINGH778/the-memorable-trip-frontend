"""Create web-sized copies of a destination photo.

Usage: python -I scripts/optimize-photo.py <original.jpg> <name> <width> [<width> ...]
Writes public/assets/destinations/<name>-<width>.webp for every width, and
<name>.jpg at the second-largest width for browsers without WebP. Needs Pillow.
"""
import io
import sys
from pathlib import Path

from PIL import Image, ImageCms, ImageOps

source, name, widths = sys.argv[1], sys.argv[2], sorted(map(int, sys.argv[3:]))
target = Path(__file__).resolve().parent.parent / "public" / "assets" / "destinations"

image = Image.open(source)
profile = image.info.get("icc_profile")
image = ImageOps.exif_transpose(image).convert("RGB")
if profile:
    image = ImageCms.profileToProfile(image, ImageCms.ImageCmsProfile(io.BytesIO(profile)), ImageCms.createProfile("sRGB"))


def resized(width):
    if width > image.width:
        raise SystemExit(f"{name}: the original is only {image.width} px wide")
    return image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)


def report(path, size):
    print(f"{path.name}: {size[0]}x{size[1]}, {path.stat().st_size // 1024} KB")


for width in widths:
    copy = resized(width)
    path = target / f"{name}-{width}.webp"
    copy.save(path, quality=72, method=6)
    report(path, copy.size)

fallback = resized(widths[-2] if len(widths) > 1 else widths[-1])
path = target / f"{name}.jpg"
fallback.save(path, quality=80, optimize=True, progressive=True)
report(path, fallback.size)
