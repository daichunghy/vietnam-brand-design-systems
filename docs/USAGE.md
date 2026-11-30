# Using the token layer (v1.1.0)

The per-brand token layer exists so a design can be built from files, not
by reading prose and retyping values. This page is the contract.

## Files

| Need | File |
|---|---|
| Discover brands and their files | `tokens/index.json` |
| Design tokens (W3C DTCG) | `tokens/brands/<slug>.json` |
| CSS variables, ready to link | `tokens/brands/<slug>.css` |
| Tailwind theme | `tokens/brands/<slug>.tailwind.js` |
| Voice, imagery, do's and don'ts | `brands/<slug>.md` |
| A page built only from the tokens | `examples/<slug>.html` |
| Palette card image | `assets/palettes/<slug>.png` |

The legacy all-brands files `tokens/tokens.json` and `tokens/tokens.css`
are kept for compatibility. New work should use the per-brand files: one
brand's CSS no longer drags the other 25 brands' variables into a project.

## Token anatomy

Per-brand JSON follows the W3C Design Tokens Community Group format:
every token is an object with `$value`, `$type` and `$description`, so the
files can be fed to Style Dictionary or any DTCG-aware tool directly.

Groups per brand:

- `color.primary`, `color.accent.<name>`: documented brand colors, values
  identical to `brands/<slug>.md` section 2 and to the legacy token files.
- `color.on-primary`, `color.primary-hover`, `color.primary-active`:
  derived by this repo (contrast computation and darkening). They carry
  `$extensions.vn.source: "derived"` and a description showing the math.
- `color.surface`, `color.text` (and `color.surface-warm` where a brand
  documents a cream): role assignments for the documented White, Dark Gray
  and Cream values.
- `font.family`: the open font alternatives named in the brand file,
  section 3, in that file's order. `font.scale`: a type scale with sizes,
  line heights and weights. For 25 brands this is the repo default scale;
  for be it is the scale observed on the brand's public website. The
  source is stated in each file.
- `spacing`, `radius`, `shadow`: repo defaults that complete the system.
  Radius uses a sharp, default or rounded profile per brand, following
  the corner character described in the brand file's section 5 where
  documented (Techcombank sharp, MoMo rounded).

## The labeling rule

`$extensions.vn.source` is `documented` or `derived` on every color and
font token. Documented means the value appears in the brand's prose file.
Derived means this repo computed it so the system is usable end to end.
Derived values are safe design defaults; they must never be quoted to a
client or user as official brand values.

## Examples

Every brand has `examples/<slug>.html`, a showcase generated from that
brand's CSS file: header in primary with on-primary text, the full accent
set as chips, the type scale, and a card with button states (hover and
active use the derived shades). The validation script fails if an example
contains a hex value that is not in its brand's token set.

## Validating

```
python3 scripts/validate_tokens.py
```

Checks the whole token layer: every per-brand JSON parses and follows
the DTCG shape, CSS and Tailwind files agree with the JSON primary,
examples reference their brand CSS and stay inside the brand's values,
and the manifest matches the brand guides on disk. The older
`scripts/validate.py` still covers the prose layer (hex agreement
between Markdown tables, legacy tokens and palette cards).
