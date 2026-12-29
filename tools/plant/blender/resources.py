"""Prepare the five CC0 Poly Haven maps used by the Blender plant renderer.

Run this script to fetch missing maps. Use --check for offline verification.
Existing files are verified in place. A mismatch never replaces a local file.
"""
import argparse
import hashlib
from http.client import HTTPException
from pathlib import Path
import tempfile
from urllib.request import Request, urlopen


OUT = Path(__file__).resolve().parents[3] / ".git/studio/blender"
BASE = "https://dl.polyhaven.org/file/ph-assets/"
SKIES = "HDRIs/hdr/4k/"
ASPHALT = "Textures/jpg/2k/aerial_asphalt_01/"
# The original render inputs, in bytes, with SHA-256 digests of the files.
MAPS = {
    SKIES + "kloppenheim_06_puresky_4k.hdr": (
        17385661, "1bebd7cbbfb5c48a642f03d93bffbabb2c42d0b109061f37a72259d1cbdb3053"),
    SKIES + "kloofendal_48d_partly_cloudy_puresky_4k.hdr": (
        20674857, "3061c00a16ecae748e84fd6c44c04804f539c118bb66325db858bad87b11bf88"),
    ASPHALT + "aerial_asphalt_01_diff_2k.jpg": (
        2802005, "a85ce28b8e6ed90acb0234832969b27f5b73fe055a0d5b94f34fc2943d319fb5"),
    ASPHALT + "aerial_asphalt_01_nor_gl_2k.jpg": (
        2751902, "cb7e5b75ff47ad672ab820f71b77566419b612e52e7791c5ed90a7fa27b71807"),
    ASPHALT + "aerial_asphalt_01_rough_2k.jpg": (
        1392536, "20fdcdc9fc2a3efef83fd8a3453d2bc0a8543ee3ebb2badf148e4c142704eeff"),
}


def verify(path, size, expected):
    if path.stat().st_size != size:
        raise ValueError(f"Expected {size} bytes, found {path.stat().st_size}")
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(block)
    if digest.hexdigest() != expected:
        raise ValueError(f"SHA-256 mismatch, found {digest.hexdigest()}")


def fetch(resource, path, size, expected):
    # Keep partial transfers out of the renderer's input paths.
    path.parent.mkdir(parents=True, exist_ok=True)
    request = Request(BASE + resource, headers={"User-Agent": "mrezajbh.dk Blender renderer"})
    with tempfile.TemporaryDirectory(dir=path.parent) as folder:
        temp = Path(folder) / path.name
        with urlopen(request, timeout=90) as response, temp.open("xb") as target:
            while block := response.read(1024 * 1024):
                if target.tell() + len(block) > size:
                    raise ValueError("Download exceeds the recorded file size")
                target.write(block)
        verify(temp, size, expected)
        if not path.exists():
            temp.replace(path)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verify only, without network access")
    args = parser.parse_args()
    errors = []
    for resource, (size, expected) in MAPS.items():
        path = OUT / Path(resource).name
        try:
            if not path.exists():
                if args.check:
                    raise FileNotFoundError("Missing from local cache")
                print("Fetching", path.name, flush=True)
                fetch(resource, path, size, expected)
            verify(path, size, expected)
            print("Verified", path.name)
        except (OSError, HTTPException, ValueError) as error:
            errors.append(f"{path.name} — {error}")
    if errors:
        parser.exit(1, "\n".join(errors) + "\n")


if __name__ == "__main__":
    main()
