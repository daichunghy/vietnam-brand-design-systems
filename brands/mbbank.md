# MB Bank

> Banking, Financial Services. Trustworthy, modern, disciplined, and reliable.

## 1. Visual theme and overview

The MB Bank logo is a blue stylized "M" that conveys strength, stability, and modernity. Its visual system is corporate, professional, and digital-first, using blue as the primary brand color with gold accents. The design language emphasizes trust, innovation, and military precision.

**Brand personality:** Trustworthy, modern, disciplined, and reliable.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#0033A0` | Primary brand color: headers, primary buttons, key surfaces |
| Gold Accent | `#FFD700` | Accent |
| Dark Gray | `#333333` | Accent |
| White | `#FFFFFF` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Palette entries in this guide are working references. Their matching tokens remain marked `unverified` until item-level source URLs are added. See [docs/PROVENANCE.md](../docs/PROVENANCE.md).

## 3. Typography

**Direction:** MB Bank uses a custom corporate typeface. Closest alternatives: Inter, Montserrat, or Be Vietnam Pro. Modern, clean sans-serif typography is used for digital banking interfaces.

**Primary:** Custom MB Bank typeface. Closest alternatives: Inter, Montserrat, or Be Vietnam Pro.

**Secondary:** Inter or Montserrat for digital banking interfaces and marketing materials.

**Weights:** Regular (400), Medium (500), Semibold (600), Bold (700).

**Headline treatment:** Bold, modern headlines with clean sans-serif typography. Use large, disciplined letterforms for banking campaigns.

**Body treatment:** Regular weight, clean sans-serif with good readability for financial information and service details.

**Type scale:** Clear hierarchy between banking headlines, service descriptions, and financial details. Use moderate contrast between headline and body sizes.

## 4. Imagery

**Photography style:** Modern, disciplined, and trustworthy. Use high-quality images of people, financial services, and modern technology. Favor professional, reliable compositions.

**Illustration style:** Minimal, modern, and corporate. Use abstract shapes, clean lines, and blue-dominated graphic elements. Illustrations should feel disciplined and innovative.

**Iconography:** Clean, professional icons for banking services, financial products, and digital banking. Use consistent, geometric iconography.

**Recurring motifs:** Blue color blocks, gold accents, modern imagery, and disciplined financial elements.

**Visual treatment:** Modern, trustworthy, and professional. Images should feel reliable, innovative, and disciplined.

## 5. Components, layout and design approach

**Layout:** Modern, structured layouts with clear information hierarchy. Use grid-based compositions for banking services and financial products.

**Spacing:** Generous whitespace; clear separation between banking services and financial information.

**Corner radius:** Minimal to moderate. Use sharp or slightly rounded corners for buttons and cards.

**Buttons:** Blue primary CTA with white text; secondary buttons with white background and blue border.

**Cards:** White cards with banking imagery, clear service descriptions, and call-to-action buttons.

**Motion:** Smooth, professional transitions. Use subtle animations that convey trust and modernity.

## 6. Do's and don'ts

**Do**

Use modern, trustworthy photography.

Maintain blue as the dominant brand color.

Prioritize disciplined, reliable communication.

**Don't**

Don't use playful or casual visual treatments.

Don't overuse decorative elements that distract from financial information.

Don't sacrifice professionalism for creative effects.

## 7. Agent prompt guide

When generating a design in the style of MB Bank: lead with the primary color `#0033A0` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (trustworthy, modern, disciplined, and reliable.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --mbbank-primary: #0033A0;
  --mbbank-accent-1: #FFD700;
  --mbbank-accent-2: #333333;
  --mbbank-accent-3: #FFFFFF;
}
```
