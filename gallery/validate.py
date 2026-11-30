#!/usr/bin/env python3
"""Static checks for the brand atlas and its deployable detail pages."""
from html.parser import HTMLParser
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[1]
GALLERY = ROOT / "gallery"
errors = []

class Assets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        key = "src" if tag in {"script", "img"} else "href"
        value = attrs.get(key, "") if tag in {"script", "img", "link"} else ""
        if value and not value.startswith(("http:", "https:", "data:", "#", "mailto:")):
            self.refs.append(value)

def main():
    required = ("index.html", "styles.css", "app.js", "brand.html", "brand.css", "brand.js", "compare.html", "compare.css", "compare.js")
    for name in required:
        if not (GALLERY / name).exists():
            errors.append(f"missing gallery/{name}")
    for name in ("index.html", "brand.html", "compare.html"):
        path = GALLERY / name
        if path.exists():
            parser = Assets()
            parser.feed(path.read_text(encoding="utf-8"))
            for ref in parser.refs:
                if not (GALLERY / ref).exists():
                    errors.append(f"gallery/{name} references missing asset: {ref}")
    manifest_path = ROOT / "tokens/index.json"
    if manifest_path.exists():
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        for brand in manifest.get("brands", []):
            for key in ("tokens_json", "tokens_css", "tailwind", "guide", "example", "palette_card"):
                path = ROOT / brand["files"][key]
                if not path.exists():
                    errors.append(f"{brand['slug']} missing {brand['files'][key]}")
    if not (ROOT / "research/sources.json").exists():
        errors.append("missing research/sources.json")
    js = (GALLERY / "brand.js").read_text(encoding="utf-8") if (GALLERY / "brand.js").exists() else ""
    for feature in ("contrast", "source_urls", "Agent prompt guide", "tokens/index.json", "brand.files.tailwind", "vn.brand_evidence", "research/sources.json"):
        if feature not in js:
            errors.append(f"brand.js missing expected feature: {feature}")
    compare = (GALLERY / "compare.js").read_text(encoding="utf-8") if (GALLERY / "compare.js").exists() else ""
    if "brands" not in compare or "Evidence distribution" not in compare:
        errors.append("compare.js is missing comparison fields")
    if errors:
        print("GALLERY CHECK FAILED")
        for error in errors:
            print(" -", error)
        raise SystemExit(1)
    print("GALLERY CHECK PASSED")

if __name__ == "__main__":
    main()
