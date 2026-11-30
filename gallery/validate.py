#!/usr/bin/env python3
"""Small static checks for the interactive gallery."""
from html.parser import HTMLParser
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
GALLERY = ROOT / "gallery"
errors = []

class Assets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in {"script", "img", "link"}:
            key = "src" if tag in {"script", "img"} else "href"
            value = attrs.get(key, "")
            if value and not value.startswith(("http:", "https:", "data:", "#")):
                self.refs.append(value)

def main():
    html_path = GALLERY / "index.html"
    css_path = GALLERY / "styles.css"
    js_path = GALLERY / "app.js"
    for path in (html_path, css_path, js_path):
        if not path.exists():
            errors.append(f"missing {path.relative_to(ROOT)}")
    if html_path.exists():
        parser = Assets()
        parser.feed(html_path.read_text(encoding="utf-8"))
        for ref in parser.refs:
            if not (GALLERY / ref).exists():
                errors.append(f"gallery/index.html references missing asset: {ref}")
        html = html_path.read_text(encoding="utf-8")
        for element_id in ("brand-grid", "search", "industry", "source", "detail-dialog", "dialog-content"):
            if f'id="{element_id}"' not in html:
                errors.append(f"gallery/index.html is missing #{element_id}")
    if js_path.exists():
        js = js_path.read_text(encoding="utf-8")
        for required in ("tokens/index.json", "tokensFlat", "colorTokens", "data-copy-css"):
            if required not in js:
                errors.append(f"gallery/app.js is missing expected integration: {required}")
    if css_path.exists() and "@media" not in css_path.read_text(encoding="utf-8"):
        errors.append("gallery/styles.css is missing responsive breakpoints")
    if errors:
        print("GALLERY CHECK FAILED")
        for error in errors:
            print(" -", error)
        raise SystemExit(1)
    print("GALLERY CHECK PASSED")

if __name__ == "__main__":
    main()
