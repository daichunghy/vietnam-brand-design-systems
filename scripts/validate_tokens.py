#!/usr/bin/env python3
"""Validate the per-brand token layer (v1.1.0) of this repository.

Run from the repository root:  python3 scripts/validate_tokens.py

Checks, for every brand in tokens/index.json:
  1. tokens/brands/<slug>.json parses; every token object has $value and
     $type; every color token value is a #RRGGBB hex.
  2. tokens/brands/<slug>.css exists and its --<slug>-color-primary equals
     the JSON primary; same for the Tailwind config.
  3. examples/<slug>.html exists, links ../tokens/brands/<slug>.css, and
     contains no hex value outside the brand's token set (documented plus
     derived), so examples cannot silently invent colors.
  4. The brand guide brands/<slug>.md and palette card exist.
Exits 1 and prints every problem; exits 0 when clean.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEX = re.compile(r"^#[0-9A-Fa-f]{6}$")
errors = []

def walk_tokens(node, path, out):
    if isinstance(node, dict):
        if "$value" in node:
            out.append((path, node))
        for k, v in node.items():
            if not k.startswith("$"):
                walk_tokens(v, path + "." + k, out)

def main():
    idx_path = os.path.join(ROOT, "tokens", "index.json")
    idx = json.load(open(idx_path, encoding="utf-8"))
    brands = idx["brands"]
    total_tokens = 0
    for b in brands:
        slug = b["slug"]
        jp = os.path.join(ROOT, "tokens", "brands", slug + ".json")
        if not os.path.exists(jp):
            errors.append(f"{slug}: missing tokens/brands/{slug}.json"); continue
        try:
            data = json.load(open(jp, encoding="utf-8"))
        except Exception as e:
            errors.append(f"{slug}: JSON does not parse: {e}"); continue
        toks = []
        walk_tokens(data, slug, toks)
        total_tokens += len(toks)
        hexset = set()
        primary = None
        for path, tok in toks:
            if "$type" not in tok:
                errors.append(f"{slug}: token {path} has no $type")
            if tok.get("$type") == "color":
                v = tok.get("$value")
                if not isinstance(v, str) or not HEX.match(v):
                    errors.append(f"{slug}: color token {path} is not #RRGGBB: {v!r}")
                else:
                    hexset.add(v.upper())
                    if path.endswith(".color.primary"):
                        primary = v.upper()
        if primary is None:
            errors.append(f"{slug}: no color.primary token"); continue
        if primary != b["primary"].upper():
            errors.append(f"{slug}: manifest primary {b['primary']} != JSON primary {primary}")
        cp = os.path.join(ROOT, "tokens", "brands", slug + ".css")
        if not os.path.exists(cp):
            errors.append(f"{slug}: missing tokens/brands/{slug}.css")
        else:
            css = open(cp, encoding="utf-8").read()
            m = re.search(r"--" + re.escape(slug) + r"-color-primary:\s*(#[0-9A-Fa-f]{6});", css)
            if not m or m.group(1).upper() != primary:
                errors.append(f"{slug}: CSS primary missing or differs from JSON")
        tp = os.path.join(ROOT, "tokens", "brands", slug + ".tailwind.js")
        if not os.path.exists(tp):
            errors.append(f"{slug}: missing tokens/brands/{slug}.tailwind.js")
        elif primary not in open(tp, encoding="utf-8").read().upper():
            errors.append(f"{slug}: Tailwind config does not contain the primary hex")
        ep = os.path.join(ROOT, "examples", slug + ".html")
        if not os.path.exists(ep):
            errors.append(f"{slug}: missing examples/{slug}.html")
        else:
            html = open(ep, encoding="utf-8").read()
            if f"../tokens/brands/{slug}.css" not in html:
                errors.append(f"{slug}: example does not link its brand CSS")
            for h in set(x.upper() for x in re.findall(r"#[0-9A-Fa-f]{6}\b", html)):
                if h not in hexset:
                    errors.append(f"{slug}: example uses hex {h} outside the brand token set")
        if not os.path.exists(os.path.join(ROOT, "brands", slug + ".md")):
            errors.append(f"{slug}: missing brands/{slug}.md")
        if not os.path.exists(os.path.join(ROOT, "assets", "palettes", slug + ".png")):
            errors.append(f"{slug}: missing assets/palettes/{slug}.png")
    print(f"brands checked: {len(brands)}; tokens checked: {total_tokens}")
    if errors:
        print("ERRORS:")
        for e in errors: print(" -", e)
        sys.exit(1)
    print("TOKEN LAYER OK")

if __name__ == "__main__":
    main()
