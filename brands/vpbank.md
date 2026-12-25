# VPBank

> Banking, Financial Services. Vibrant, prosperous, modern, and customer-focused.

## 1. Visual theme and overview

The VPBank logo is a green stylized "V" that symbolizes growth, prosperity, and Vietnamese identity. Its visual system is vibrant, modern, and customer-focused, using green as the primary brand color with gold accents. The design language emphasizes prosperity, growth, and customer-centric banking.

**Brand personality:** Vibrant, prosperous, modern, and customer-focused.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#00B74F` | Primary brand color: headers, primary buttons, key surfaces |
| Gold Accent | `#FFD700` | Accent |
| Dark Gray | `#333333` | Accent |
| White | `#FFFFFF` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Primary `#00B74F` is `observed` on the [official website](https://www.vpbank.com.vn/) (2026-12-25), captured from the --color-vpbank CSS custom property in the home page stylesheet. The site favicon is red (#EB2227), which this palette does not list. The other palette tokens remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** VPBank uses a custom corporate typeface. Closest alternatives: Inter, Montserrat, or Be Vietnam Pro. Modern, clean sans-serif typography is used for digital banking interfaces.

**Primary:** Custom VPBank typeface. Closest alternatives: Inter, Montserrat, or Be Vietnam Pro.

**Secondary:** Inter or Montserrat for digital banking interfaces and marketing materials.

**Weights:** Regular (400), Medium (500), Semibold (600), Bold (700).

**Headline treatment:** Bold, vibrant headlines with clean sans-serif typography. Use large, energetic letterforms for banking campaigns.

**Body treatment:** Regular weight, clean sans-serif with good readability for financial information and service details.

**Type scale:** Clear hierarchy between banking headlines, service descriptions, and financial details. Use moderate contrast between headline and body sizes.

## 4. Imagery

**Photography style:** Vibrant, modern, and customer-focused. Use bright, high-quality images of people, financial services, and lifestyle. Favor energetic, approachable compositions.

**Illustration style:** Bright, modern, and friendly. Use geometric shapes, abstract graphics, and green-dominated elements. Illustrations should feel vibrant and prosperous.

**Iconography:** Clean, modern icons for banking services, financial products, and digital banking. Use consistent, geometric iconography.

**Recurring motifs:** Green color blocks, gold accents, vibrant imagery, and prosperity elements.

**Visual treatment:** Vibrant, modern, and approachable. Images should feel prosperous, energetic, and customer-focused.

## 5. Components, layout and design approach

**Layout:** Vibrant, modern layouts with clear information hierarchy. Use grid-based compositions for banking services and financial products.

**Spacing:** Generous whitespace; clear separation between banking services and financial information.

**Corner radius:** Moderate rounding for cards and buttons. Use friendly, approachable shapes.

**Buttons:** Green primary CTA with white text; secondary buttons with white background and green border.

**Cards:** White cards with banking imagery, clear service descriptions, and call-to-action buttons.

**Motion:** Smooth, energetic transitions. Use animations that convey prosperity and modernity.

## 6. Do's and don'ts

**Do**

Use vibrant, customer-focused photography.

Maintain green as the dominant brand color.

Prioritize prosperous, modern communication.

**Don't**

Don't use muted or traditional visual treatments.

Don't overuse decorative elements that distract from financial information.

Don't sacrifice clarity for artistic effects.

## 7. Agent prompt guide

When generating a design in the style of VPBank: lead with the primary color `#00B74F` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (vibrant, prosperous, modern, and customer-focused.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --vpbank-primary: #00B74F;
  --vpbank-accent-1: #FFD700;
  --vpbank-accent-2: #333333;
  --vpbank-accent-3: #FFFFFF;
}
```
