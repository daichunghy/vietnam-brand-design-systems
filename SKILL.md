---
name: vietnam-brand-design-systems
description: Design systems of 26 major Vietnamese brands (colors, typography, visual language, design tokens). Use when designing a UI, landing page, slide deck, poster or mockup "in the style of" a Vietnamese brand such as Viettel, Vinamilk, VinFast, FPT, Techcombank, Vietcombank, MoMo, Zalo, Vietnam Airlines, Vietjet, Tiki or Highlands Coffee, or when a design must match one of these brands' identity.
---

# Vietnam Brand Design Systems

You have access to documented brand identity data for 26 major Vietnamese
brands, in two layers:

- **Prose layer**: `brands/<slug>.md`, one file per brand with palette,
  typography direction, imagery, components, do's and don'ts, and an agent
  prompt guide. This is the source of truth for voice and judgement calls.
- **Token layer** (v1.1.0): `tokens/brands/<slug>.json` (W3C DTCG design
  tokens), `tokens/brands/<slug>.css` (ready-to-link CSS variables) and
  `tokens/brands/<slug>.tailwind.js` (Tailwind theme) per brand, plus
  `tokens/index.json`, the manifest listing every brand and its files.
  The older `tokens/tokens.json` and `tokens/tokens.css` (all brands in one
  file) remain for compatibility; prefer the per-brand files.

## Workflow (follow in order)

1. **Find the brand slug.** Read `tokens/index.json` and match the user's
   brand to a slug. If the brand is not in the manifest, say so; do not
   approximate it with another brand.
2. **Load the tokens.** For code, link or copy
   `tokens/brands/<slug>.css` (or import the JSON / Tailwind config).
   Use only that brand's variables. Never load the all-brands
   `tokens/tokens.css` into a single-brand design.
3. **Read the prose guide.** Open `brands/<slug>.md` for personality,
   imagery direction, component behaviour and the do's and don'ts. Tokens
   give values; the guide gives judgement.
4. **Respect the value labels.** Every token in the JSON carries
   `$extensions.vn.source`:
   - `documented`: taken from the brand's documented palette or direction
     in `brands/<slug>.md`.
   - `derived`: computed by this repo (on-primary text color by WCAG
     contrast, hover/active shades). Safe to use, but never present it to
     the user as an official brand value.
   - Spacing, type scale, radius and shadow are repo defaults unless the
     JSON says otherwise (be's scale is observed; see its file). They make
     the system complete enough to build with; they are not brand facts.
5. **Build with roles, not raw accents.** Use `color.primary` for key
   actions and brand moments, `color.on-primary` for text on top of it,
   `color.surface` and `color.text` for large areas, accents sparingly.
6. **Check an example.** `examples/<slug>.html` is a token showcase for
   every brand, generated from that brand's CSS file only. Mirror its
   structure when in doubt.
7. **Vietnamese text.** Keep full diacritics. The token font stacks all
   support Vietnamese; do not substitute a Latin-only font.

## Rules

- Never invent a brand color when a documented one exists in this repo.
- Do not redraw, trace or approximate an official logo. Where a logo
  belongs, leave a clearly labeled placeholder.
- Do not mix two brands' palettes in one design unless the user explicitly
  asks for a co-branded piece.
- Values here are a close public reference, not official assets. If the
  user is producing final commercial material, remind them once to verify
  against the brand's current official guideline.

## Brand files

viettel, vinamilk, vinfast, vingroup, fpt, techcombank, vietcombank, mbbank,
vpbank, momo, zalo, vnpay, vietnam-airlines, vietjet, xanh-sm, be, tiki,
the-gioi-di-dong, bach-hoa-xanh, pnj, hoa-phat, highlands-coffee, phuc-long,
th-true-milk, bitis, winmart. For each slug: guide at `brands/<slug>.md`,
tokens at `tokens/brands/<slug>.{json,css,tailwind.js}`, showcase at
`examples/<slug>.html`, palette card at `assets/palettes/<slug>.png`.
