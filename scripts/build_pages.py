#!/usr/bin/env python3
"""Assemble the dependency-free atlas with assets relative to its deployment root."""
from pathlib import Path
from shutil import copy2, copytree
import argparse

ROOT = Path(__file__).resolve().parents[1]
PAGES = ("index.html", "brand.html", "compare.html")
STATIC = ("styles.css", "app.js", "brand.css", "brand.js", "compare.css", "compare.js")
DIRECTORIES = ("tokens", "research", "brands", "examples", "assets/palettes")
SOURCE_ASSET_ROOT = 'data-asset-root="../"'
DEPLOY_ASSET_ROOT = 'data-asset-root="./"'


def build(output: Path) -> None:
    output.mkdir(parents=True, exist_ok=True)
    if any(output.iterdir()):
        raise SystemExit(f"Output directory must be empty: {output}")
    for name in PAGES:
        text = (ROOT / "gallery" / name).read_text(encoding="utf-8")
        if text.count(SOURCE_ASSET_ROOT) != 1:
            raise SystemExit(f"Expected one source asset root in gallery/{name}")
        (output / name).write_text(text.replace(SOURCE_ASSET_ROOT, DEPLOY_ASSET_ROOT), encoding="utf-8")
    for name in STATIC:
        copy2(ROOT / "gallery" / name, output / name)
    for name in DIRECTORIES:
        copytree(ROOT / name, output / name)
    # Brand guides link to this reference relative to their own path.
    (output / "docs").mkdir()
    copy2(ROOT / "docs/PROVENANCE.md", output / "docs/PROVENANCE.md")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    build(parser.parse_args().output)
