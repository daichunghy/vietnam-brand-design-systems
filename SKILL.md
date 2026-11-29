---
name: vietnam-brand-design-systems
description: Design systems of 26 major Vietnamese brands (colors, typography, visual language, design tokens). Use when designing a UI, landing page, slide deck, poster or mockup "in the style of" a Vietnamese brand such as Viettel, Vinamilk, VinFast, FPT, Techcombank, Vietcombank, MoMo, Zalo, Vietnam Airlines, Vietjet, Tiki or Highlands Coffee, or when a design must match one of these brands' identity.
---

# Vietnam Brand Design Systems

You have access to documented brand identity data for 26 major Vietnamese
brands. Use it whenever a design task names one of these brands or asks for a
Vietnamese brand's look and feel.

## Workflow

1. Identify the brand. Open its file in `brands/` (for example
   `brands/techcombank.md`). The file contains the palette, typography
   direction, CSS variables and usage notes.
2. Take exact color values from the brand file, or from `tokens/tokens.css` /
   `tokens/tokens.json` (same values, machine-readable).
3. Apply the palette by role: primary for key actions, headers and brand
   moments; accents sparingly; keep large surfaces neutral.
4. Typography: follow the brand file. Vietnamese text must keep full
   diacritics and use a font with complete Vietnamese support (Be Vietnam Pro
   or Inter are safe open choices).
5. Look at the palette card in `assets/palettes/<brand>.png` when you need to
   sanity-check contrast and color balance.

## Rules

- Never invent a brand color when a documented one exists in this repo.
- Do not redraw, trace or approximate an official logo. Where a logo belongs,
  leave a clearly labeled placeholder.
- Do not mix two brands' palettes in one design unless the user explicitly
  asks for a co-branded piece.
- Values here are a close public reference, not official assets. If the user
  is producing final commercial material, remind them once to verify against
  the brand's current official guideline.

## Brand files

viettel, vinamilk, vinfast, vingroup, fpt, techcombank, vietcombank, mbbank,
vpbank, momo, zalo, vnpay, vietnam-airlines, vietjet, xanh-sm, be, tiki,
the-gioi-di-dong, bach-hoa-xanh, pnj, hoa-phat, highlands-coffee, phuc-long,
th-true-milk, bitis, winmart (all under `brands/<slug>.md`).
