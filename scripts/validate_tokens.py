#!/usr/bin/env python3
"""Validate the DTCG 2025.10 brand-token layer.

Run from the repository root: python3 scripts/validate_tokens.py

Checks token types and value shapes, provenance metadata, CSS/Tailwind
parity, examples, and the manifest. This is a focused validator for the
types used by this repository, not a replacement for a full DTCG processor.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCHEMA = "https://www.designtokens.org/schemas/2025.10/format.json"
HEX = re.compile(r"^#[0-9A-Fa-f]{6}$")
VALID_TYPES = {"color", "dimension", "fontFamily", "fontWeight", "shadow"}
VALID_SOURCES = {"official", "observed", "approximate", "unverified", "derived", "repo-default"}
SOURCE_IDS = set()
errors = []

def walk_tokens(node, path, out):
    if isinstance(node, dict):
        if "$value" in node:
            out.append((path, node))
            return
        for key, value in node.items():
            if not key.startswith("$"):
                walk_tokens(value, f"{path}.{key}" if path else key, out)

def color_hex(value, where):
    if not isinstance(value, dict) or value.get("colorSpace") != "srgb":
        errors.append(f"{where}: color must use an sRGB object value")
        return None
    components = value.get("components")
    if not isinstance(components, list) or len(components) != 3:
        errors.append(f"{where}: sRGB color must have three components")
        return None
    if any(not isinstance(c, (int, float)) or isinstance(c, bool) or not 0 <= c <= 1 for c in components):
        errors.append(f"{where}: sRGB components must be numbers from 0 to 1")
        return None
    alpha = value.get("alpha", 1)
    if not isinstance(alpha, (int, float)) or isinstance(alpha, bool) or not 0 <= alpha <= 1:
        errors.append(f"{where}: alpha must be a number from 0 to 1")
    hx = value.get("hex")
    if hx is not None:
        if not isinstance(hx, str) or not HEX.fullmatch(hx):
            errors.append(f"{where}: hex fallback must be #RRGGBB")
            return None
        expected = [int(hx[i:i+2], 16) for i in (1, 3, 5)]
        actual = [round(c * 255) for c in components]
        if expected != actual:
            errors.append(f"{where}: hex fallback does not match sRGB components")
        return hx.upper()
    return "#" + "".join(f"{round(c * 255):02X}" for c in components)

def valid_dimension(value):
    return (
        isinstance(value, dict)
        and isinstance(value.get("value"), (int, float))
        and not isinstance(value.get("value"), bool)
        and value.get("unit") in {"px", "rem"}
    )

def validate_shadow(value, where):
    if isinstance(value, list):
        for index, item in enumerate(value):
            validate_shadow(item, f"{where}[{index}]")
        return
    if not isinstance(value, dict):
        errors.append(f"{where}: shadow must be an object or array")
        return
    required = {"color", "offsetX", "offsetY", "blur", "spread"}
    missing = required - set(value)
    if missing:
        errors.append(f"{where}: shadow is missing {', '.join(sorted(missing))}")
    if "color" in value:
        color_hex(value["color"], f"{where}.color")
    for key in ("offsetX", "offsetY", "blur", "spread"):
        if key in value and not valid_dimension(value[key]):
            errors.append(f"{where}.{key}: expected a DTCG dimension value")
    if "inset" in value and not isinstance(value["inset"], bool):
        errors.append(f"{where}.inset: expected a boolean")

def validate_token(token, path):
    token_type = token.get("$type")
    value = token.get("$value")
    if token_type not in VALID_TYPES:
        errors.append(f"{path}: unsupported or missing DTCG type {token_type!r}")
        return None
    result = None
    if token_type == "color":
        result = color_hex(value, path)
    elif token_type == "dimension":
        if not valid_dimension(value):
            errors.append(f"{path}: expected a DTCG dimension object with value and px/rem unit")
    elif token_type == "fontFamily":
        valid = isinstance(value, str) and bool(value.strip())
        valid = valid or (
            isinstance(value, list) and bool(value)
            and all(isinstance(item, str) and item.strip() for item in value)
        )
        if not valid:
            errors.append(f"{path}: fontFamily must be a non-empty string or array of strings")
    elif token_type == "fontWeight":
        if not (isinstance(value, (int, float, str)) and not isinstance(value, bool)):
            errors.append(f"{path}: fontWeight must be a number or string")
    elif token_type == "shadow":
        validate_shadow(value, path)
    ext = token.get("$extensions", {})
    source = ext.get("vn.source") if isinstance(ext, dict) else None
    urls = ext.get("vn.source_urls") if isinstance(ext, dict) else None
    if source not in VALID_SOURCES:
        errors.append(f"{path}: missing or invalid vn.source status")
    if not isinstance(urls, list) or any(not isinstance(url, str) or not url.startswith(("https://", "http://")) for url in urls):
        errors.append(f"{path}: vn.source_urls must be an array of HTTP(S) URLs")
    elif source in {"official", "observed", "approximate"} and not urls:
        errors.append(f"{path}: {source} status requires at least one source URL")
    return result

def main():
    global SOURCE_IDS
    source_path = os.path.join(ROOT, "research", "sources.json")
    if not os.path.exists(source_path):
        errors.append("missing research/sources.json")
        sources = []
    else:
        try:
            registry = json.load(open(source_path, encoding="utf-8"))
            sources = registry.get("sources", [])
        except Exception as exc:
            errors.append(f"research/sources.json does not parse: {exc}")
            sources = []
    for source in sources:
        source_id = source.get("id")
        if not isinstance(source_id, str) or not source_id:
            errors.append("research/sources.json contains a source without an ID")
            continue
        if source_id in SOURCE_IDS:
            errors.append(f"duplicate source ID {source_id}")
        SOURCE_IDS.add(source_id)
        if not source.get("title") or not source.get("publisher"):
            errors.append(f"{source_id}: source title and publisher are required")
        if not isinstance(source.get("url"), str) or not source["url"].startswith("https://"):
            errors.append(f"{source_id}: source URL must be HTTPS")
        if not isinstance(source.get("supports"), list) or not source["supports"]:
            errors.append(f"{source_id}: supports must be a non-empty array")
        if not isinstance(source.get("limitations"), list) or not source["limitations"]:
            errors.append(f"{source_id}: limitations must be a non-empty array")
    index_path = os.path.join(ROOT, "tokens", "index.json")
    idx = json.load(open(index_path, encoding="utf-8"))
    total_tokens = 0
    total_colors = 0
    for brand in idx["brands"]:
        slug = brand["slug"]
        path = os.path.join(ROOT, "tokens", "brands", slug + ".json")
        if not os.path.exists(path):
            errors.append(f"{slug}: missing tokens/brands/{slug}.json")
            continue
        try:
            data = json.load(open(path, encoding="utf-8"))
        except Exception as exc:
            errors.append(f"{slug}: JSON does not parse: {exc}")
            continue
        if data.get("$schema") != SCHEMA:
            errors.append(f"{slug}: missing DTCG 2025.10 $schema")
        metadata = data.get("$extensions", {})
        if metadata.get("vn.brand") != brand.get("name"):
            errors.append(f"{slug}: root vn.brand metadata differs from tokens/index.json")
        evidence = metadata.get("vn.brand_evidence", [])
        if not isinstance(evidence, list):
            errors.append(f"{slug}: vn.brand_evidence must be an array")
        else:
            for item in evidence:
                if not isinstance(item, dict) or not item.get("claim"):
                    errors.append(f"{slug}: each brand evidence item needs a claim")
                    continue
                ids = item.get("source_ids", [])
                if not isinstance(ids, list) or not ids:
                    errors.append(f"{slug}: brand evidence claim needs source_ids")
                else:
                    for source_id in ids:
                        if source_id not in SOURCE_IDS:
                            errors.append(f"{slug}: unknown brand evidence source ID {source_id!r}")
                if not item.get("limitations"):
                    errors.append(f"{slug}: brand evidence claim needs limitations")
        tokens = []
        walk_tokens(data, slug, tokens)
        total_tokens += len(tokens)
        hexset = set()
        primary = None
        for token_path, token in tokens:
            result = validate_token(token, token_path)
            if token.get("$type") == "color":
                total_colors += 1
                if result:
                    hexset.add(result)
                    if token_path.endswith(".color.primary"):
                        primary = result
        if primary is None:
            errors.append(f"{slug}: no valid color.primary token")
            continue
        if primary != brand["primary"].upper():
            errors.append(f"{slug}: manifest primary {brand['primary']} != JSON primary {primary}")
        css_path = os.path.join(ROOT, "tokens", "brands", slug + ".css")
        if not os.path.exists(css_path):
            errors.append(f"{slug}: missing tokens/brands/{slug}.css")
        else:
            css = open(css_path, encoding="utf-8").read()
            match = re.search(r"--" + re.escape(slug) + r"-color-primary:\s*(#[0-9A-Fa-f]{6});", css)
            if not match or match.group(1).upper() != primary:
                errors.append(f"{slug}: CSS primary missing or differs from JSON")
        tailwind_path = os.path.join(ROOT, "tokens", "brands", slug + ".tailwind.js")
        if not os.path.exists(tailwind_path):
            errors.append(f"{slug}: missing tokens/brands/{slug}.tailwind.js")
        elif primary not in open(tailwind_path, encoding="utf-8").read().upper():
            errors.append(f"{slug}: Tailwind config does not contain the primary hex")
        example_path = os.path.join(ROOT, "examples", slug + ".html")
        if not os.path.exists(example_path):
            errors.append(f"{slug}: missing examples/{slug}.html")
        else:
            html = open(example_path, encoding="utf-8").read()
            if f"../tokens/brands/{slug}.css" not in html:
                errors.append(f"{slug}: example does not link its brand CSS")
            for hx in set(x.upper() for x in re.findall(r"#[0-9A-Fa-f]{6}\b", html)):
                if hx not in hexset:
                    errors.append(f"{slug}: example uses hex {hx} outside its brand token set")
        if not os.path.exists(os.path.join(ROOT, "brands", slug + ".md")):
            errors.append(f"{slug}: missing brands/{slug}.md")
        if not os.path.exists(os.path.join(ROOT, "assets", "palettes", slug + ".png")):
            errors.append(f"{slug}: missing assets/palettes/{slug}.png")
    print(f"brands checked: {len(idx['brands'])}; tokens checked: {total_tokens}; colors checked: {total_colors}")
    if errors:
        print("ERRORS:")
        for error in errors:
            print(" -", error)
        sys.exit(1)
    print("DTCG TOKEN LAYER OK")

if __name__ == "__main__":
    main()
