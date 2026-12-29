"""Resize the 4K Blender renders to the story's three responsive WebPs.

Run with no arguments for all views or list completed views, e.g.
python -B tools/plant/blender/encode.py coast crew
"""
import argparse
from io import BytesIO
from pathlib import Path

from PIL import Image, features


ROOT = Path(__file__).resolve().parents[3]
MASTERS = ROOT / '.git' / 'studio' / 'blender'
OUT = ROOT / 'assets' / 'img' / 'plant' / 'story'
VIEWS = ('coast', 'wind', 'solar', 'storage', 'datacenter', 'cooling',
         'crew', 'road', 'port', 'bunkering')
WIDTHS = (960, 1600, 2400)
LIMIT = 670_000


def compress(image):
    """Try quality 90 first. If necessary search for a smaller encoding."""
    low, high, quality = 1, 90, 90
    best = None
    while low <= high:
        buf = BytesIO()
        image.save(buf, format='WEBP', quality=quality, method=6)
        if buf.tell() <= LIMIT:
            best = quality, buf.getvalue()
            low = quality + 1
        else:
            high = quality - 1
        quality = (low + high) // 2
    if best is None:
        raise ValueError(f'Cannot fit {image.size} in {LIMIT} bytes')
    return best


def encode(key):
    path = MASTERS / f'{key}-3840.png'
    with Image.open(path, formats=['PNG']) as source:
        if source.mode != 'RGB' or source.size != (3840, 2160):
            raise ValueError(f'Expected an RGB 3840 × 2160 master, got {source.mode} {source.size} in {path}')
        source.load()
        OUT.mkdir(exist_ok=True, parents=True)
        for width in WIDTHS:
            size = width, width * 9 // 16
            image = source.resize(size, Image.Resampling.LANCZOS)
            quality, data = compress(image)
            target = OUT / f'{key}-{width}.webp'
            with Image.open(BytesIO(data), formats=['WEBP']) as check:
                check.load()
                if check.size != size or check.mode != 'RGB' or len(data) > LIMIT:
                    raise ValueError(f'Invalid output for {target.name}')
            target.write_bytes(data)
            print(f'{target.name:18} {width}x{size[1]}  Q{quality}  {len(data):,} bytes', flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('views', nargs='*', metavar='VIEW', help=', '.join(VIEWS))
    args = parser.parse_args()
    if not features.check('webp'):
        parser.error('Pillow needs WebP support')
    for key in args.views:
        if key not in VIEWS:
            parser.error(f'Unknown view {key!r}. Choose from {", ".join(VIEWS)}.')
    for key in args.views or VIEWS:
        encode(key)


if __name__ == '__main__':
    main()
