# Using the token layer (DTCG 2025.10)

The per-brand files are the machine-readable source for design tools and
front-end projects. They use the Design Tokens Community Group (DTCG)
Format Module 2025.10 value shapes.

## Files

| Need | File |
|---|---|
| Discover brands and their files | `tokens/index.json` |
| DTCG 2025.10 tokens | `tokens/brands/<slug>.json` |
| CSS variables, ready to link | `tokens/brands/<slug>.css` |
| Tailwind theme | `tokens/brands/<slug>.tailwind.js` |
| Research notes and design guidance | `brands/<slug>.md` |
| Token-only showcase | `examples/<slug>.html` |

The legacy all-brand files `tokens/tokens.json` and
`tokens/tokens.css` remain for compatibility. The legacy JSON is a
simple palette map, not a DTCG token file. New integrations should use
the per-brand JSON or CSS files.

## Value shapes

Color values use an sRGB object. Components are normalized to the
0 to 1 range; the six-digit hex is a fallback for tools that need it.

```json
{
  "$schema": "https://www.designtokens.org/schemas/2025.10/format.json",
  "color": {
    "primary": {
      "$type": "color",
      "$value": {
        "colorSpace": "srgb",
        "components": [0.9294117647, 0.1098039216, 0.1411764706],
        "hex": "#ED1C24"
      }
    }
  }
}
```

Dimensions use a numeric value and an explicit `px` or `rem` unit.
Shadows use the DTCG composite shape: color, offsetX, offsetY, blur,
spread, and optional inset. Font-family and font-weight tokens use
their DTCG primitive value forms.

## Provenance labels

Each token carries `$extensions.vn.source` and
`$extensions.vn.source_urls`.

| Status | Meaning |
|---|---|
| `official` | Taken directly from a current official guideline or asset |
| `observed` | Observed on an official public website or product |
| `approximate` | Sampled or reconstructed from a cited source; not an exact official value |
| `unverified` | No direct source URL is recorded yet; treat as a working reference |
| `derived` | Computed by this repository; not an official brand value |
| `repo-default` | A repository default used to make examples buildable |

At this revision, existing palette and font entries without item-level
citations are deliberately marked `unverified`. Do not describe them
as official brand values. Derived values and repository defaults are
also identified separately. Add direct source URLs before changing an
entry to `official`, `observed`, or `approximate`.

## Validation

```bash
python3 scripts/validate.py
python3 scripts/validate_tokens.py
node --test scripts/color-exports.test.cjs
```

The token validator checks the DTCG value shapes used here, source
metadata, manifest parity, CSS and Tailwind primary values, and
examples that use colors outside their own brand token set. It is a
focused repository validator, not a full DTCG implementation.
The Node test checks that every DTCG color key and value is present
in both the CSS and actual Tailwind exports, with no extra color keys.
