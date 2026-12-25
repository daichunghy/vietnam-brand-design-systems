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

## Research findings

Exact values with a published or observed source (checked 2026-12-24 and 2026-12-25):

| Brand | Tokens | Status | Source |
|---|---|---|---|
| Viettel | primary `#EE0033`, light gray `#F2F2F2`, black `#000000` | `official` | Viettel Group brand page |
| FPT | primary `#F37021`, blue `#0066B3`, white | `official` | FPT brand handbook v3.0 |
| Zalo | primary `#0068FF` | `official` | VNG brand guidelines |
| MoMo | primary `#A50064`, white | `official` | MoMo Partners brandbook, `@momo-kits/foundation` |
| Tiki | primary `#1A94FF` | `observed` (December 2022, pre-rebrand) | `@tiki.vn/tini-ui` |
| Techcombank | primary `#ED1C24`, primary gold `#D6B973` | `observed` | https://techcombank.com/ |
| VNPay | primary `#005BAA`, VNPay red `#ED1C24` | `observed` | https://vnpay.vn/ |
| WinMart | primary `#ED1C24` | `observed` | https://winmart.vn/ |
| Vietjet | primary `#EC2029` | `observed` | https://www.vietjetair.com/ |
| Green SM (Xanh SM) | primary `#28BDBF` | `observed` | https://www.greensm.com/vn-vi |
| Phuc Long | primary `#035F1D` | `observed` | https://phuclong.com.vn/vi |
| VPBank | primary `#00B74F` | `observed` | https://www.vpbank.com.vn/ |
| Biti's | primary `#EC1B24` | `observed` | https://bitis.com.vn/ |
| Vietcombank | primary `#00512F` | `observed` | https://www.vietcombank.com.vn/ |

Two earlier working values disagreed with the official source and were corrected: FPT Blue (`#00A0E3` to `#0066B3`) and Viettel Light Gray (`#F5F5F5` to `#F2F2F2`).

Qualitative sources only:

- Techcombank's official 2019 strategy deck and 2025 charter show the red/black wordmark and red double-diamond mark, without an exact HEX value (the observed web value is in the table).
- Vietnam Airlines' 2015 identity guide describes VNA blue and gold; no numeric value could be read from it.
- Other qualitative findings are recorded per brand under `vn.brand_evidence`.

Brands not listed in the table have no verified colour token. Their values remain `unverified`. On 2026-12-25 their websites could not be sampled for a clear brand colour: some refused automated access, some did not respond, and Be's logo file could not be loaded. No bot protection was bypassed.

## Contributor standard

1. Use official brand guidelines, corporate reports, legal brand-usage documents and actual official assets before secondary summaries.
2. A logo visible on a page supports a qualitative observation; it does not establish the precise HEX unless a documented sampling method is recorded.
3. A source URL for a brand home page alone is not sufficient evidence for a specific color, font or spacing value.
4. Distinguish official typefaces from open-source alternatives and repository defaults.
5. Preserve the source's date and context; brand systems can change.
