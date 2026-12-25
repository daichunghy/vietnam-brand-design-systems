# Changelog

## Unreleased

- Marked primary colours of 9 more brands as `observed` from their official websites (Techcombank, VNPay, WinMart, Vietjet, Green SM, Phuc Long, VPBank, Biti's, Vietcombank).
- **Changed values:** Techcombank primary `#E31837` to `#ED1C24` and gold `#FFD700` to `#D6B973`; Vietjet `#E30613` to `#EC2029`; Green SM `#00BFA6` to `#28BDBF`; Phuc Long `#00693C` to `#035F1D`; VPBank `#00A651` to `#00B74F`; Biti's `#ED1C24` to `#EC1B24`; Vietcombank `#00703C` to `#00512F`. Derived hover, active and on-primary tokens follow.
- Verified colour tokens for Viettel, FPT, Zalo and MoMo as `official`, and Tiki blue as `observed`, with source URLs and access dates.
- **Changed values:** FPT Blue `#00A0E3` to `#0066B3` and Viettel Light Gray `#F5F5F5` to `#F2F2F2`, to match the brands' published specifications.
- Added qualitative brand evidence for 11 more brands, and noted that Xanh SM is now Green SM.
- Converted all 26 per-brand JSON files to DTCG Format Module 2025.10 value shapes, including sRGB colors, dimensions and composite shadows.
- Added explicit provenance statuses and source URL fields; values without item-level citations remain unverified.
- Strengthened validation for DTCG value shapes, provenance metadata, manifest parity, CSS/Tailwind exports and examples.
- Corrected the skill, usage, contributor and brand-guide documentation to distinguish unverified references, derived values and repository defaults.


## 1.2.0 - 2026-11-30

- GitHub Actions validation: `.github/workflows/validate.yml` runs
  `scripts/validate.py` and `scripts/validate_tokens.py` on every
  push to main and every pull request, with a status badge in the
  README.
- README documents how validation works and how to run it locally.

## 1.1.0 - 2026-11-30

- Per-brand token layer: `tokens/brands/<slug>.json` in W3C DTCG format
  for all 26 brands, with semantic color roles (primary, on-primary,
  hover and active shades, surface, text, named accents), font stacks
  from each brand file, a type scale, and spacing, radius and shadow
  defaults. Every token is labeled documented or derived; derived values
  (on-primary by WCAG contrast, hover and active shades) are never
  presented as documented brand facts.
- Per-brand `tokens/brands/<slug>.css` (link one brand, not all 26) and
  `tokens/brands/<slug>.tailwind.js` theme files.
- `tokens/index.json` manifest listing every brand, its primary color and
  the paths of its guide, token files, example and palette card.
- One generated token showcase per brand at `examples/<slug>.html`
  (26 examples, up from 2), each built only from that brand's CSS file.
- `scripts/validate_tokens.py`: validates the token layer end to end,
  including a rule that examples may not use hex values outside their
  brand's token set.
- SKILL.md rewritten as a step-by-step consumption contract, and
  `docs/USAGE.md` documents the formats and the labeling rule.

## 1.0.0 - 2026-11-29

- Initial release: 26 Vietnamese brands with color palettes, typography
  direction, imagery and design approach notes.
- SKILL.md agent skill definition, design tokens in JSON and CSS formats,
  palette card images for every brand.
