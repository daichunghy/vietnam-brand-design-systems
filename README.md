# Vietnam Brand Design Systems

![Vietnam Brand Design Systems](assets/hero.png)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE) ![Brands](https://img.shields.io/badge/brands-26-blue) ![Format](https://img.shields.io/badge/format-Markdown%20%2B%20JSON%20%2B%20CSS-green) ![For](https://img.shields.io/badge/for-AI%20design%20agents-purple)
[![Validate](https://github.com/daichunghy/vietnam-brand-design-systems/actions/workflows/validate.yml/badge.svg)](https://github.com/daichunghy/vietnam-brand-design-systems/actions/workflows/validate.yml)

An independent design reference for 26 Vietnamese brands. Browse brand guides,
compare palettes and typography, or use per-brand CSS and design tokens in a
prototype. The values are working references, not official brand guidelines.

> Tra cứu màu sắc, kiểu chữ và ngôn ngữ hình ảnh của 26 thương hiệu Việt Nam.
> Kiểm tra mức độ xác thực trước khi dùng cho sản phẩm thật.

**[Open the live demo](https://daichunghy.github.io/vietnam-brand-design-systems/)** - no install needed.

## Start here

| If you want to... | Start with |
| --- | --- |
| Find a brand and its palette | The [brand index](#brand-index) below |
| Compare colors, type and source confidence | [Open the live comparison](https://daichunghy.github.io/vietnam-brand-design-systems/compare.html) or [preview locally](gallery/README.md#preview-locally) |
| Give an AI agent usable design references | [Agent instructions](SKILL.md) and the selected brand guide |
| Check what a source actually supports | [Provenance guide](docs/PROVENANCE.md) |

## Try one brand

Open [Techcombank's guide](brands/techcombank.md), then inspect its
[per-brand tokens](tokens/brands/techcombank.json). Official sources support the
qualitative use of red, and the primary HEX `#ED1C24` is marked `observed` on the
official website. For a prototype, use the
[Techcombank CSS](tokens/brands/techcombank.css) and see the
[example HTML source](examples/techcombank.html).

## Brand index

| # | Brand | Industry | Primary | File |
|---|---|---|---|---|
| 1 | Viettel | Telecom & digital services | `#EE0033` | [viettel](brands/viettel.md) |
| 2 | Vinamilk | Dairy & FMCG | `#0057A8` | [vinamilk](brands/vinamilk.md) |
| 3 | VinFast | Electric vehicles | `#001E50` | [vinfast](brands/vinfast.md) |
| 4 | Vingroup | Conglomerate & real estate | `#ED1C24` | [vingroup](brands/vingroup.md) |
| 5 | FPT | Technology & IT services | `#F37021` | [fpt](brands/fpt.md) |
| 6 | Techcombank | Banking | `#ED1C24` | [techcombank](brands/techcombank.md) |
| 7 | Vietcombank | Banking | `#00512F` | [vietcombank](brands/vietcombank.md) |
| 8 | MB Bank | Banking | `#0033A0` | [mbbank](brands/mbbank.md) |
| 9 | VPBank | Banking | `#00B74F` | [vpbank](brands/vpbank.md) |
| 10 | MoMo | Fintech & e-wallet | `#A50064` | [momo](brands/momo.md) |
| 11 | Zalo (VNG) | Messaging & social platform | `#0068FF` | [zalo](brands/zalo.md) |
| 12 | VNPay | Payments & QR | `#005BAA` | [vnpay](brands/vnpay.md) |
| 13 | Vietnam Airlines | Aviation | `#0066B3` | [vietnam-airlines](brands/vietnam-airlines.md) |
| 14 | Vietjet Air | Aviation (low-cost) | `#EC2029` | [vietjet](brands/vietjet.md) |
| 15 | Xanh SM | Electric taxi & mobility | `#28BDBF` | [xanh-sm](brands/xanh-sm.md) |
| 16 | be (Be Group) | Ride-hailing & delivery | `#FFC700` | [be](brands/be.md) |
| 17 | Tiki | E-commerce | `#1A94FF` | [tiki](brands/tiki.md) |
| 18 | Thế Giới Di Động | Electronics retail (MWG) | `#FFD400` | [the-gioi-di-dong](brands/the-gioi-di-dong.md) |
| 19 | Bách Hóa Xanh | Grocery retail (MWG) | `#008848` | [bach-hoa-xanh](brands/bach-hoa-xanh.md) |
| 20 | PNJ | Jewelry retail | `#A6093D` | [pnj](brands/pnj.md) |
| 21 | Hòa Phát | Steel & industry | `#00529B` | [hoa-phat](brands/hoa-phat.md) |
| 22 | Highlands Coffee | Coffee chain | `#A6192E` | [highlands-coffee](brands/highlands-coffee.md) |
| 23 | Phúc Long | Tea & coffee chain | `#035F1D` | [phuc-long](brands/phuc-long.md) |
| 24 | TH True Milk | Dairy & FMCG | `#005EB8` | [th-true-milk](brands/th-true-milk.md) |
| 25 | Biti's | Footwear | `#EC1B24` | [bitis](brands/bitis.md) |
| 26 | WinMart (Masan) | Retail & FMCG | `#ED1C24` | [winmart](brands/winmart.md) |

Each brand file includes a palette card image, the color table, typography
direction, ready-to-paste CSS variables, and usage notes for agents.

## Interactive gallery

Explore the token layer in a searchable design atlas: **[Browse the gallery source](gallery/)**. Open a dedicated study for each brand, inspect palette and typography tokens, test WCAG contrast, view a sector-specific UI specimen, inspect source-backed brand claims with explicit limitations, export CSS/JSON/Tailwind, and compare up to three systems. Preview locally with [`gallery/README.md`](gallery/README.md); GitHub Pages deployment instructions are included there.

## Research evidence

[`research/sources.json`](research/sources.json) records official and institutional sources with claim scope and limitations. Brand-level evidence (logo construction, positioning, color direction and usage rules) is kept separate from numeric token confidence. A qualitative source does not verify an exact HEX value; unverified values remain labeled as working references.

## Palette gallery

<table>
<tr><td><a href="brands/viettel.md"><img src="assets/palettes/viettel.png" width="260" alt="Viettel palette"></a></td><td><a href="brands/vinamilk.md"><img src="assets/palettes/vinamilk.png" width="260" alt="Vinamilk palette"></a></td><td><a href="brands/vinfast.md"><img src="assets/palettes/vinfast.png" width="260" alt="VinFast palette"></a></td></tr>
<tr><td><a href="brands/vingroup.md"><img src="assets/palettes/vingroup.png" width="260" alt="Vingroup palette"></a></td><td><a href="brands/fpt.md"><img src="assets/palettes/fpt.png" width="260" alt="FPT palette"></a></td><td><a href="brands/techcombank.md"><img src="assets/palettes/techcombank.png" width="260" alt="Techcombank palette"></a></td></tr>
<tr><td><a href="brands/vietcombank.md"><img src="assets/palettes/vietcombank.png" width="260" alt="Vietcombank palette"></a></td><td><a href="brands/mbbank.md"><img src="assets/palettes/mbbank.png" width="260" alt="MB Bank palette"></a></td><td><a href="brands/vpbank.md"><img src="assets/palettes/vpbank.png" width="260" alt="VPBank palette"></a></td></tr>
<tr><td><a href="brands/momo.md"><img src="assets/palettes/momo.png" width="260" alt="MoMo palette"></a></td><td><a href="brands/zalo.md"><img src="assets/palettes/zalo.png" width="260" alt="Zalo palette"></a></td><td><a href="brands/vnpay.md"><img src="assets/palettes/vnpay.png" width="260" alt="VNPay palette"></a></td></tr>
<tr><td><a href="brands/vietnam-airlines.md"><img src="assets/palettes/vietnam-airlines.png" width="260" alt="Vietnam Airlines palette"></a></td><td><a href="brands/vietjet.md"><img src="assets/palettes/vietjet.png" width="260" alt="Vietjet palette"></a></td><td><a href="brands/xanh-sm.md"><img src="assets/palettes/xanh-sm.png" width="260" alt="Xanh SM palette"></a></td></tr>
<tr><td><a href="brands/be.md"><img src="assets/palettes/be.png" width="260" alt="be palette"></a></td><td><a href="brands/tiki.md"><img src="assets/palettes/tiki.png" width="260" alt="Tiki palette"></a></td><td><a href="brands/the-gioi-di-dong.md"><img src="assets/palettes/the-gioi-di-dong.png" width="260" alt="Thế Giới Di Động palette"></a></td></tr>
<tr><td><a href="brands/bach-hoa-xanh.md"><img src="assets/palettes/bach-hoa-xanh.png" width="260" alt="Bách Hóa Xanh palette"></a></td><td><a href="brands/pnj.md"><img src="assets/palettes/pnj.png" width="260" alt="PNJ palette"></a></td><td><a href="brands/hoa-phat.md"><img src="assets/palettes/hoa-phat.png" width="260" alt="Hòa Phát palette"></a></td></tr>
<tr><td><a href="brands/highlands-coffee.md"><img src="assets/palettes/highlands-coffee.png" width="260" alt="Highlands Coffee palette"></a></td><td><a href="brands/phuc-long.md"><img src="assets/palettes/phuc-long.png" width="260" alt="Phúc Long palette"></a></td><td><a href="brands/th-true-milk.md"><img src="assets/palettes/th-true-milk.png" width="260" alt="TH True Milk palette"></a></td></tr>
<tr><td><a href="brands/bitis.md"><img src="assets/palettes/bitis.png" width="260" alt="Biti's palette"></a></td><td><a href="brands/winmart.md"><img src="assets/palettes/winmart.png" width="260" alt="WinMart palette"></a></td></tr>
</table>

## Use it as an AI agent skill

This repo ships a [`SKILL.md`](SKILL.md). Point your agent at it:

Install directly from GitHub with the Skills CLI:

```bash
npx skills add daichunghy/vietnam-brand-design-systems
```


- **Muse / Muse skills**: copy this folder into your skills directory,
  the agent will load `SKILL.md` and pull the per-brand files on demand.
- **Any LLM agent**: give the agent the repo URL and the brand file for the
  brand you are designing for, plus its per-brand token JSON for values and
  provenance.
- **Design tools & code**: use the per-brand CSS or DTCG 2025.10 JSON in
  [the token index](tokens/index.json). The per-brand CommonJS Tailwind
  theme exports colors, spacing, radii and recommended font stacks
  (`font-sans`, plus `font-display` where a distinct display stack is
  recorded). Load the actual fonts separately; JSON/CSS provide the full
  type scale. The top-level `tokens/tokens.json` is a legacy palette
  export, not DTCG.

## Repository structure

```
.
├── SKILL.md            # Agent skill definition and workflow
├── README.md           # This file
├── brands/             # One Markdown file per brand (26)
├── tokens/
│   ├── index.json      # Per-brand export paths
│   ├── brands/         # DTCG JSON, CSS and Tailwind exports
│   ├── tokens.json     # All brands, legacy palette JSON (not DTCG)
│   └── tokens.css      # All brands as CSS custom properties
└── assets/
    ├── hero.png        # Repo banner
    └── palettes/       # One palette card PNG per brand
```

## Accuracy and disclaimer

This is an independent research collection, not an official brand-guideline
archive. The current guides do not yet attach an item-level source URL to every
color, font or design statement. Entries without direct evidence are marked
**unverified working references**; derived values and repository defaults are
labeled separately. Do not present unverified values as official brand assets.
Trademarks and logos belong to their owners; this project is not affiliated
with or endorsed by any brand listed. Verify important values against the
brand's current official guideline before production or commercial use.

## Data provenance

See [docs/PROVENANCE.md](docs/PROVENANCE.md) for evidence-status rules. Palette and font entries without direct source URLs remain marked unverified.

## Validation

Every push and pull request runs both validators in GitHub Actions
(see `.github/workflows/validate.yml`):

- `python3 scripts/validate.py` checks the guides against the shared
  token files: palette tables, per-brand token blocks, `tokens.json`
  and `tokens.css` must agree, every referenced image and link must
  exist, and no Markdown file may contain em dash or en dash
  characters.
- `python3 scripts/validate_tokens.py` checks the per-brand token
  layer in `tokens/brands/`, including that examples only use hex
  values from their own brand's token set.

Run both locally before opening a pull request.

## Contributing

Corrections are welcome, especially hex values with a source. Open an issue or
a pull request that cites the official guideline or brand page the value came
from. New brands: follow the structure of an existing file in `brands/` and
regenerate tokens.

## License

Documentation and code in this repo are released under the MIT License.
Brand names, logos and trademarks remain the property of their owners.
