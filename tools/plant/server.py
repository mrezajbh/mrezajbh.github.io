"""Loopback-only poster studio. Run from the repository root."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
from urllib.parse import urlsplit

from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
MASTERS = ROOT / '.git' / 'studio' / 'plant-plates'
HOST, PORT = '127.0.0.1', 8248
ADDRESS = f'{HOST}:{PORT}'
MAX_BODY = 48 * 1024 * 1024
SAVE = re.compile(r'/save/((?:day|night)(?:-(wind|solar|hydrogen|fuel))?(?:-preview-([1-9][0-9]{2,3}))?\.png)')


def public_assets():
    # No filesystem router. Serve only the dedicated page, an in-memory build,
    # the model and its four maps. Never expose a checkout or output directory.
    bundle = subprocess.run(
        ['node', str(HERE / 'bundle.mjs')], cwd=ROOT, check=True, stdout=subprocess.PIPE
    ).stdout
    page = ('text/html; charset=utf-8', (HERE / 'render.html.in').read_bytes())
    model = 'assets/models/plant-2.bin'
    assets = {
        '/': page, '/render.html': page,
        '/assets/js/plate.js': ('text/javascript; charset=utf-8', bundle),
        '/' + model: ('application/octet-stream', (ROOT / model).read_bytes()),
    }
    for key in ('ground-day', 'ground-night', 'shore', 'shade'):
        path = f'assets/img/plant/{key}.webp'
        assets['/' + path] = ('image/webp', (ROOT / path).read_bytes())
    return assets


def spec(path):
    if path in ('/save/campus-day.png', '/save/campus-night.png'):
        return path.split('/')[-1], None, (2000, 1400)
    match = SAVE.fullmatch(path)
    if not match:
        raise ValueError('Unexpected output name.')
    name, view, preview = match.groups()
    width = int(preview) if preview else 4000
    if width % 10 or width < 400 or (preview and width >= 4000):
        raise ValueError('Invalid preview width.')
    return name, view, (width, width * 7 // 10)


def verify_png(data, view, dimensions):
    if not data.endswith(b'\x00\x00\x00\x00IEND\xaeB\x60\x82'):
        raise ValueError('Incomplete PNG.')
    with Image.open(BytesIO(data), formats=['PNG']) as image:
        if image.size != dimensions or image.mode != 'RGBA' or image.n_frames != 1:
            raise ValueError(f'Expected one {dimensions[0]} × {dimensions[1]} RGBA image.')
        image.verify()
    with Image.open(BytesIO(data), formats=['PNG']) as image:
        low, high = image.getchannel('A').getextrema()
        if high != 255 or (view is None and low != 0):
            raise ValueError('Missing opaque geometry or transparent overview background.')


def store(name, data):
    # Replace an existing render only after reading and verifying the entire body.
    with tempfile.NamedTemporaryFile(dir=MASTERS, prefix='saving-', delete=False) as handle:
        temp = Path(handle.name)
    try:
        temp.write_bytes(data)
        os.replace(temp, MASTERS / name)
    finally:
        temp.unlink(missing_ok=True)


class Handler(BaseHTTPRequestHandler):
    def send_data(self, code, mime, body):
        self.send_response(code)
        self.send_header('Content-Type', mime)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Cross-Origin-Resource-Policy', 'same-origin')
        self.send_header('Content-Security-Policy', "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'")
        self.end_headers()
        self.wfile.write(body)

    def result(self, code, **values):
        self.send_data(code, 'application/json; charset=utf-8', json.dumps(values).encode())

    def do_GET(self):
        if self.headers.get('Host') != ADDRESS:
            return self.result(403, error='Use the loopback address.')
        asset = self.server.assets.get(urlsplit(self.path).path)
        if not asset:
            return self.result(404, error='Unknown page.')
        self.send_data(200, *asset)

    def do_POST(self):
        if self.headers.get('Host') != ADDRESS or self.headers.get('Origin') != 'http://' + ADDRESS:
            return self.result(403, error='Same-origin requests only.')
        if self.headers.get('Transfer-Encoding') or self.headers.get_content_type() != 'image/png':
            return self.result(415, error='Expected image/png.')
        try:
            name, view, dimensions = spec(self.path)
            length = int(self.headers.get('Content-Length', '0'))
            if not 64 <= length <= MAX_BODY:
                return self.result(413, error='Unexpected image size.')
            self.connection.settimeout(45)
            data = self.rfile.read(length)
            if len(data) != length:
                raise ValueError('Incomplete image transfer.')
            verify_png(data, view, dimensions)
        except (ValueError, SyntaxError, OSError, Image.DecompressionBombError) as error:
            return self.result(400, error=str(error))
        try:
            store(name, data)
        except OSError:
            return self.result(500, error='Could not write the output file.')
        self.result(200, name=name, bytes=length)


def main():
    MASTERS.mkdir(exist_ok=True,parents=True)
    assets = public_assets()
    with ThreadingHTTPServer((HOST, PORT), Handler) as server:
        server.assets = assets
        print(f'Preview http://{ADDRESS}/render.html?width=1200', flush=True)
        print(f'Full    http://{ADDRESS}/render.html', flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == '__main__':
    main()
