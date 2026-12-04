# Data provenance and confidence

This repository is an independent design research reference, not an official archive of the brands' identity guidelines.

## Separate brand claims from exact token values

A primary source may document the shape, qualitative color use, brand promise or logo rules without publishing a numeric color specification. The repository records these as `vn.brand_evidence` at the brand root and keeps token-level value status separate:

- `vn.source`: confidence in the exact token value.
- `vn.source_urls`: direct URLs that support that exact value or its documented sampling method.
- Root `vn.brand_evidence`: sourced claims about logo construction, brand story, imagery or usage rules. Each claim lists source IDs and limitations.

Sources live in [`research/sources.json`](../research/sources.json). The registry states both what each source supports and what it does not.

## Token status values

| Status | Required evidence | How to present it |
|---|---|---|
| `official` | Current official guideline or asset publishes the exact value | A documented official value |
| `observed` | A cited official website, app or product surface plus a reproducible capture/sampling method | An observed value tied to a specific surface |
| `approximate` | A cited source plus a documented sampling/reconstruction method | An estimate, not an official specification |
| `unverified` | No direct evidence for the exact value | A working reference only |
| `derived` | A documented calculation from another value | A repository-computed value |
| `repo-default` | A repository design decision | A generic implementation default |

Statuses `official`, `observed` and `approximate` require a direct source URL. `unverified`, `derived` and `repo-default` must not be represented as brand-published facts.

## Research findings added

- Techcombank's official 2019 strategy deck and 2025 charter show the red/black wordmark and red double-diamond mark. The 2025 annual report documents the current “Be Greater” brand story and diamond-based visual language. None of these sources publishes the exact HEX value used in this repository.
- MoMo's official developer guidelines document the signature pink background, logo color variants, spacing and minimum-size rules. They do not publish the exact sRGB/HEX value of the pink.
- Therefore, the repository's Techcombank red and MoMo magenta tokens remain `unverified`. The new sources support qualitative brand claims, not numeric color values.

## Contributor standard

1. Use official brand guidelines, corporate reports, legal brand-usage documents and actual official assets before secondary summaries.
2. A logo visible on a page supports a qualitative observation; it does not establish the precise HEX unless a documented sampling method is recorded.
3. A source URL for a brand home page alone is not sufficient evidence for a specific color, font or spacing value.
4. Distinguish official typefaces from open-source alternatives and repository defaults.
5. Preserve the source's date and context; brand systems can change.
