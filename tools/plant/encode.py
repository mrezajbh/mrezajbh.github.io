"""Downsample the ten rendered RGBA masters and encode the delivery formats.

No background, colour, contrast, compositing or content changes are applied.
Outputs stay in .git/studio/plant-plates/export for review.
"""
import argparse
from pathlib import Path

from PIL import Image, features

HERE = Path(__file__).resolve().parents[2] / '.git' / 'studio' / 'plant-plates'
OUT = HERE / 'export'
VIEWS = ('wind', 'solar', 'hydrogen', 'fuel')
LIGHTS = ('day', 'night')
MASTER = (4000, 2800)


def plan(tour_only=False, overview_only=False):
    for light in LIGHTS:
        if not tour_only:
            yield light + '.png', [
                *((f'{light}-{width}.avif', width) for width in (800, 1200, 1600, 2000)),
                (light + '-800.webp', 800),
                (light + '.webp', 1600),
            ]
        if not overview_only:
            for view in VIEWS:
                yield f'{light}-{view}.png', [(f'tour-{view}-{light}.webp', 1600)]


def check(source, size):
    if source.mode != 'RGBA' or source.size != size:
        raise ValueError(f'Expected an RGBA image at {size[0]} × {size[1]}, got {source.mode} {source.size}.')


def encode(master, outputs, avif_quality, webp_quality, dimensions=MASTER):
    with Image.open(HERE / master, formats=['PNG']) as source:
        check(source, dimensions)
        # Pillow's RGBA Lanczos resize premultiplies alpha while resampling.
        for width in sorted({width for _, width in outputs}):
            size = width, width * 7 // 10
            image = source.resize(size, Image.Resampling.LANCZOS)
            for name, target in outputs:
                if width != target:
                    continue
                path = OUT / name
                if path.suffix == '.avif':
                    image.save(path, quality=avif_quality, speed=6, subsampling='4:4:4',
                               max_threads=8, alpha_premultiplied=False)
                else:
                    image.save(path, quality=webp_quality, method=6, alpha_quality=100)
                with Image.open(path) as result:
                    result.load()
                    if result.size != size:
                        raise ValueError(f'Unexpected dimensions in {name}.')
                    if image.getchannel('A').getextrema()[0] < 255:
                        if result.mode != 'RGBA' or result.getchannel('A').getextrema()[0] == 255:
                            raise ValueError(f'Lost transparency in {name}.')
                print(f'{name:32} {size[0]}x{size[1]:<4} {path.stat().st_size:>9,} bytes', flush=True)


def quality(value):
    value = int(value)
    if not 1 <= value <= 100:
        raise argparse.ArgumentTypeError('Quality must be 1–100.')
    return value


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group()
    group.add_argument('--overview-only', action='store_true')
    group.add_argument('--tour-only', action='store_true')
    group.add_argument('--campus', action='store_true')
    parser.add_argument('--avif-quality', type=quality, default=81)
    parser.add_argument('--webp-quality', type=quality, default=90)
    args = parser.parse_args()
    required = ['webp'] if args.tour_only or args.campus else ['webp', 'avif']
    if not all(features.check(codec) for codec in required):
        parser.error('This Pillow build lacks a required encoder.')
    if args.campus:
        OUT.mkdir(exist_ok=True)
        encode('campus-day.png', [('campus-day-800.webp', 800)], args.avif_quality,
               args.webp_quality, (2000, 1400))
        return
    jobs = list(plan(args.tour_only, args.overview_only))
    missing = [file for file, _ in jobs if not (HERE / file).is_file()]
    if missing:
        parser.error('Missing full-resolution renders: ' + ', '.join(missing))
    for file, _ in jobs:
        with Image.open(HERE / file, formats=['PNG']) as source:
            check(source, MASTER)
            source.verify()
    OUT.mkdir(exist_ok=True)
    for file, outputs in jobs:
        encode(file, outputs, args.avif_quality, args.webp_quality)
    print('Encoded', sum(len(outputs) for _, outputs in jobs), 'files in', OUT, flush=True)


if __name__ == '__main__':
    main()
