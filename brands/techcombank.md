# Techcombank

> Banking, Financial Services. Trustworthy, modern, premium, and customer-focused.

## 1. Visual theme and overview

The Techcombank logo is a bold red square with a white stylized "T" that conveys strength and modernity. Its visual system is premium, corporate, and digital-first, using red as the primary brand color with gold accents. The design language emphasizes trust, innovation, and customer-centric banking.

**Brand personality:** Trustworthy, modern, premium, and customer-focused.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#ED1C24` | Primary brand color: headers, primary buttons, key surfaces |
| Gold Accent | `#D6B973` | Accent |
| Dark Gray | `#333333` | Accent |
| White | `#FFFFFF` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Primary `#ED1C24` and primary gold `#D6B973` are `observed` on the [official website](https://techcombank.com/) (2026-12-25), captured from the --accent CSS custom property in the computed style of :root. The site also declares --primary-red #ED1B24, and its logo SVG fills #EC1C24. The other palette tokens remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** Techcombank uses a custom corporate typeface. Closest alternatives: Inter, Montserrat, or Be Vietnam Pro. Modern, clean sans-serif typography is used for digital banking interfaces.

**Primary:** Custom Techcombank typeface. Closest alternatives: Inter, Montserrat, or Be Vietnam Pro.

**Secondary:** Inter or Montserrat for digital banking interfaces and marketing materials.

**Weights:** Regular (400), Medium (500), Semibold (600), Bold (700).

**Headline treatment:** Bold, premium headlines with clean sans-serif typography. Use large, elegant letterforms for banking campaigns.

**Body treatment:** Regular weight, clean sans-serif with good readability for financial information and service details.

**Type scale:** Clear hierarchy between banking headlines, service descriptions, and financial details. Use moderate contrast between headline and body sizes.

## 4. Imagery

**Photography style:** Premium, modern, and trustworthy. Use high-quality images of people, financial services, and modern banking. Favor elegant, professional compositions.

**Illustration style:** Minimal, elegant, and corporate. Use abstract shapes, clean lines, and red-dominated graphic elements. Illustrations should feel premium and trustworthy.

**Iconography:** Clean, professional icons for banking services, financial products, and digital banking. Use consistent, geometric iconography.

**Recurring motifs:** Red color blocks, gold accents, premium imagery, and modern banking elements.

**Visual treatment:** Premium, sophisticated, and trustworthy. Images should feel modern, reliable, and customer-focused.

## 5. Components, layout and design approach

**Layout:** Premium, structured layouts with clear information hierarchy. Use grid-based compositions for banking services and financial products.

**Spacing:** Generous whitespace; clear separation between banking services and financial information.

**Corner radius:** Minimal to moderate. Use sharp or slightly rounded corners for buttons and cards.

**Buttons:** Red primary CTA with white text; secondary buttons with white background and red border.

**Cards:** White cards with banking imagery, clear service descriptions, and call-to-action buttons.

**Motion:** Smooth, professional transitions. Use subtle animations that convey trust and premium quality.

## 6. Do's and don'ts

**Do**

Use premium, trustworthy photography.

Maintain red as the dominant brand color.

Prioritize customer-focused, reliable communication.

**Don't**

Don't use playful or casual visual treatments.

Don't overuse decorative elements that distract from financial information.

Don't sacrifice clarity for artistic effects.

## 7. Agent prompt guide

When generating a design in the style of Techcombank: lead with the primary color `#ED1C24` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (trustworthy, modern, premium, and customer-focused.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --techcombank-primary: #ED1C24;
  --techcombank-accent-1: #D6B973;
  --techcombank-accent-2: #333333;
  --techcombank-accent-3: #FFFFFF;
}
```


## 9. Official sources and evidence limits

- [Techcombank: 2019 Strategy and Business Results](https://techcombank.com/content/dam/techcombank/public-site/imported-assets/Cong_bo_KQKD_nam_2019_8d5a136695_4aa1e9b5d4.pdf#page=20) shows the red/black wordmark and red interlocking double-diamond mark.
- [Techcombank: 2025 Charter](https://techcombank.com/content/dam/techcombank/public-site/documents/charter-tcb-3nd-amendment-2025.pdf#page=2) confirms the logo lockup in an official 2025 document.
- [Techcombank: 2025 Annual Report](https://techcombank.com/content/dam/techcombank/public-site/documents/techcombank-2025-annual-report-eng.pdf#page=17) documents the current “Be Greater” brand story, “Change banking, Change lives” vision and diamond-based visual language.

These sources support the qualitative brand description and logo construction. They do not specify the exact HEX values, font files or complete UI system in this repository. Treat the palette and open-font alternatives as working references until directly verified.
