"""Preview the static site at its GitHub Pages path. Python 3.9+."""
import re
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
PREFIX = "/AdrianMartinsPortfolio/"


class Preview(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".webp": "image/webp",
        ".glb": "model/gltf-binary",
        ".woff2": "font/woff2",
        ".vtt": "text/vtt",
    }

    def translate_path(self, path):
        path = unquote(urlsplit(path).path)
        if path.startswith(PREFIX):
            target = (ROOT / path[len(PREFIX):]).resolve()
            if target.is_relative_to(ROOT):
                rel = target.relative_to(ROOT)
                if (target == ROOT or (target.parent == ROOT and target.suffix == ".html")
                        or rel.parts[0] in {"css", "js", "fonts"}
                        or rel.parts[:2] in {("images", "work"), ("images", "3D")}
                        or (target.parent == ROOT / "images" and target.suffix == ".mp4")):
                    return str(target)
        return str(ROOT / ".missing")

    def send_head(self):
        if self.path in ("/", PREFIX.rstrip("/")):
            self.send_response(302)
            self.send_header("Location", PREFIX)
            self.end_headers()
            return

        # Headless Chrome and Safari request byte ranges when seeking in video.
        path = Path(self.translate_path(self.path))
        match = re.fullmatch(r"bytes=(\d+)-(\d*)", self.headers.get("Range", ""))
        if not match or not path.is_file():
            return super().send_head()

        size = path.stat().st_size
        start = int(match[1])
        end = min(int(match[2] or size - 1), size - 1)
        if start > end:
            self.send_error(416)
            return
        self.remaining = end - start + 1
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(str(path)))
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(self.remaining))
        self.send_header("Accept-Ranges", "bytes")
        self.end_headers()
        stream = path.open("rb")
        stream.seek(start)
        return stream

    def copyfile(self, source, outputfile):
        try:
            if not hasattr(self, "remaining"):
                return super().copyfile(source, outputfile)
            while self.remaining:
                data = source.read(min(self.remaining, 65536))
                if not data:
                    return
                outputfile.write(data)
                self.remaining -= len(data)
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass

    def list_directory(self, path):
        self.send_error(404)


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 8765), Preview) as server:
        print(f"http://127.0.0.1:8765{PREFIX}")
        server.serve_forever()
