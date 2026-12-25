# Vietcombank

> Banking, Financial Services. Stable, trustworthy, traditional, and reliable.

## 1. Visual theme and overview

The Vietcombank logo is a green stylized "V" that symbolizes growth, stability, and Vietnamese identity. Its visual system is corporate, trustworthy, and traditional, using green as the primary brand color with gold accents. The design language emphasizes stability, reliability, and national pride.

**Brand personality:** Stable, trustworthy, traditional, and reliable.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#00512F` | Primary brand color: headers, primary buttons, key surfaces |
| Gold Accent | `#FFD700` | Accent |
| Dark Gray | `#333333` | Accent |
| White | `#FFFFFF` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Primary `#00512F` is `observed` on the [official website](https://www.vietcombank.com.vn/) (2026-12-25), captured from the dominant opaque pixel colour (65%) of the header logo PNG, the wordmark colour. The site stylesheet uses #074C31 for primary buttons (--vcb-btn-primary-bg). The other palette tokens remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** Vietcombank uses a custom corporate typeface. Closest alternatives: Inter, Montserrat, or Be Vietnam Pro. Clean, professional sans-serif typography is used for banking interfaces and marketing.

**Primary:** Custom Vietcombank typeface. Closest alternatives: Inter, Montserrat, or Be Vietnam Pro.

**Secondary:** Inter or Montserrat for digital banking interfaces and marketing materials.

**Weights:** Regular (400), Medium (500), Semibold (600), Bold (700).

**Headline treatment:** Bold, professional headlines with clean sans-serif typography. Use large, stable letterforms for banking campaigns.

**Body treatment:** Regular weight, clean sans-serif with good readability for financial information and service details.

**Type scale:** Clear hierarchy between banking headlines, service descriptions, and financial details. Use moderate contrast between headline and body sizes.

## 4. Imagery

**Photography style:** Traditional, trustworthy, and professional. Use high-quality images of people, financial services, and Vietnamese landscapes. Favor stable, reliable compositions.

**Illustration style:** Minimal, elegant, and corporate. Use abstract shapes, clean lines, and green-dominated graphic elements. Illustrations should feel stable and trustworthy.

**Iconography:** Clean, professional icons for banking services, financial products, and international trade. Use consistent, geometric iconography.

**Recurring motifs:** Green color blocks, gold accents, traditional imagery, and stable financial elements.

**Visual treatment:** Stable, trustworthy, and professional. Images should feel reliable, traditional, and nationally proud.

## 5. Components, layout and design approach

**Layout:** Traditional, structured layouts with clear information hierarchy. Use grid-based compositions for banking services and financial products.

**Spacing:** Generous whitespace; clear separation between banking services and financial information.

**Corner radius:** Minimal to moderate. Use sharp or slightly rounded corners for buttons and cards.

**Buttons:** Green primary CTA with white text; secondary buttons with white background and green border.

**Cards:** White cards with banking imagery, clear service descriptions, and call-to-action buttons.

**Motion:** Smooth, stable transitions. Use subtle animations that convey trust and reliability.

## 6. Do's and don'ts

**Do**

Use traditional, trustworthy photography.

Maintain green as the dominant brand color.

Prioritize stable, reliable communication.

**Don't**

Don't use playful or modern visual treatments that undermine trust.

Don't overuse decorative elements that distract from financial information.

Don't sacrifice stability for creative effects.

## 7. Agent prompt guide

When generating a design in the style of Vietcombank: lead with the primary color `#00512F` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (stable, trustworthy, traditional, and reliable.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --vietcombank-primary: #00512F;
  --vietcombank-accent-1: #FFD700;
  --vietcombank-accent-2: #333333;
  --vietcombank-accent-3: #FFFFFF;
}
```
