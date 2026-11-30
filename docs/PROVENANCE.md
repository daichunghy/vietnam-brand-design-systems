# Data provenance and confidence

This repository is an independent reference, not an official archive of
the brands' identity guidelines.

## Status values

Every token records `$extensions.vn.source` and
`$extensions.vn.source_urls`.

| Status | Required evidence | How to present it |
|---|---|---|
| `official` | Current official guideline or official brand asset | A documented official value |
| `observed` | Official public website, app or product page | A value observed in a specific interface |
| `approximate` | A cited source plus a documented sampling/reconstruction method | An estimate, not an official specification |
| `unverified` | No direct source URL yet | A working reference only |
| `derived` | A documented calculation from another value | A repository-computed value |
| `repo-default` | A repository design decision | A generic implementation default |

Statuses `official`, `observed`, and `approximate` require at least
one HTTP(S) source URL. `unverified`, `derived`, and `repo-default`
must not be represented as brand-published facts.

## Current limitation

The current brand guides and token files do not yet contain item-level
source URLs for every palette and font statement. Those entries have
therefore been marked `unverified` rather than being described as
officially documented. Hover/active colors and contrast choices are
marked `derived`; spacing, radius, type scales and shadows are marked
`repo-default`.

Contributors should replace an unverified status only after adding a
direct source URL and checking that it supports the exact value or claim.
A source URL for a brand's home page alone is not sufficient evidence
for a specific hex code or font.
