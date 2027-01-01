# AGENTS.md

Instructions for coding agents working in `daichunghy/vietnam-brand-design-systems`.

## Scope

Independent design reference for 26 Vietnamese brands with Markdown guides, JSON/CSS design tokens, provenance notes, and a static gallery.

## Provenance & Honesty Boundaries

- Values are working references, not official brand guidelines.
- Keep `docs/PROVENANCE.md` confidence labels accurate (`observed` vs. official sources); never invent citations or HEX claims.

## Setup, build and tests (Python 3.12 + Node 20)

```bash
python3 scripts/validate.py
python3 scripts/validate_tokens.py
node --test scripts/color-exports.test.cjs
python3 gallery/validate.py
node --test gallery/brand-detail.test.cjs gallery/search.test.cjs
node --check gallery/app.js && node --check gallery/brand.js && node --check gallery/compare.js
python3 scripts/build_pages.py _site
node gallery/asset-root.test.cjs _site
```

## Conventions

See `.github/workflows/validate.yml` for the full CI validation and Pages smoke checks.
