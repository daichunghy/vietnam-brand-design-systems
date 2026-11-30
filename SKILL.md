---
name: vietnam-brand-design-systems
description: Independent working reference for design systems of 26 Vietnamese brands. Use when creating brand-inspired interfaces, landing pages, slide decks or mockups; check each token's provenance before presenting a value as official.
---

# Vietnam Brand Design Systems

This repository provides research notes and machine-readable design
references for 26 Vietnamese brands. It is not an official brand-guideline
archive and is not affiliated with the brands listed.

## Layers

- **Research layer**: `brands/<slug>.md` contains working palette references,
  typography suggestions, imagery direction, component guidance and design
  do's and don'ts.
- **Token layer**: `tokens/brands/<slug>.json` uses DTCG Format Module 2025.10.
  The matching CSS and Tailwind files are ready for implementation.
- **Manifest**: `tokens/index.json` lists every brand and its files.
- **Legacy layer**: `tokens/tokens.json` and `tokens/tokens.css` remain for
  compatibility; prefer the per-brand files for new work.

## Workflow

1. Read `tokens/index.json` and identify the exact brand slug. Do not
   substitute a different brand if the requested one is absent.
2. Read `brands/<slug>.md` for design direction and limitations.
3. Load `tokens/brands/<slug>.json` or the matching CSS/Tailwind file.
   Use one brand's tokens at a time unless the user requests co-branding.
4. Inspect `$extensions.vn.source` and `$extensions.vn.source_urls` for
   every value that matters:
   - `official`: supported by a current official guideline or asset.
   - `observed`: observed on an official public website or product.
   - `approximate`: reconstructed from a cited public source.
   - `unverified`: no direct source URL is recorded; treat as a working
     reference and do not call it an official brand value.
   - `derived`: computed by this repository, not an official brand value.
   - `repo-default`: a repository default, not a brand fact.
5. Use semantic roles such as `color.primary`, `color.on-primary`,
   `color.surface` and `color.text`; do not load the all-brand CSS file
   into a single-brand project.
6. Check `examples/<slug>.html` before inventing a new application pattern.
7. Preserve Vietnamese diacritics and use a font stack that supports them.

## Rules

- Never present an `unverified`, `derived`, or `repo-default` value as
  an official brand specification.
- Do not redraw or trace official logos. Use a clearly labeled placeholder
  where a logo is required.
- Do not combine two brand palettes unless the user explicitly requests it.
- For production or commercial work, verify important values against the
  brand's current official guideline.

## Brand files

The 26 slugs are listed in `tokens/index.json`. Each has a guide in
`brands/<slug>.md`, tokens in `tokens/brands/<slug>.json`, CSS and
Tailwind exports, a showcase in `examples/<slug>.html`, and a palette
card in `assets/palettes/<slug>.png`.
