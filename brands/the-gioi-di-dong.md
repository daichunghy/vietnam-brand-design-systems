# Thế Giới Di Động

> Consumer Electronics Retail, Technology, Mobile Devices.. Accessible, dependable, practical, energetic, and customer-oriented.

## 1. Visual theme and overview

The recognizable identity combines a yellow circular symbol and yellow wordmark, commonly presented against a black background. Its visual language relies on strong yellow-black contrast, highly visible storefront branding, straightforward promotional layouts, large pricing typography, and product-focused photography. The brand's identity is deliberately practical and optimized for visibility across physical retail and digital commerce.

**Brand personality:** Accessible, dependable, practical, energetic, and customer-oriented.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#FFD400` | Primary brand color: headers, primary buttons, key surfaces |
| TGDD Black | `#111111` | Accent |
| White | `#FFFFFF` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Palette entries in this guide are working references. Their matching tokens remain marked `unverified` until item-level source URLs are added. See [docs/PROVENANCE.md](../docs/PROVENANCE.md).

## 3. Typography

**Direction:** Custom wordmark. Closest alternatives: Be Vietnam Pro, Roboto, or Montserrat. Use bold sans-serif typography with straightforward, highly readable letterforms.

**Primary:** Custom Thế Giới Di Động wordmark.

**Secondary:** No verified publicly accessible corporate typeface specification. Recommended fallback: Roboto or Inter.

**Weights:** Regular (400) for body, Medium (500) for labels, Bold (700) for headings, and ExtraBold (800) for pricing and promotions.

**Headline treatment:** Bold, straightforward, high-impact headlines.

**Body treatment:** Neutral sans-serif with high readability.

Price typography: Large bold numerals, with smaller supporting text for installment information, discounts, and conditions.

**Type scale:** Clear hierarchy between promotional headlines, product names, prices, and technical specifications.

## 4. Imagery

**Photography style:** Sharp, high-quality electronics product photography. Smartphones, laptops, appliances, and accessories should be clearly visible with accurate colors and details.

Lifestyle photography: Use real customers interacting with devices and products in everyday environments.

**Illustration style:** Minimal and functional. Use illustrations mainly for service explanations, product features, and promotional campaigns.

**Iconography:** Simple, high-contrast icons for warranties, technical specifications, delivery, installment payments, and customer support.

**Recurring motifs:** Yellow and black blocks, product images, price labels, rectangular panels, and promotional typography.

**Visual treatment:** Strong contrast, direct messaging, and high product visibility.

## 5. Components, layout and design approach

**Layout:** Structured rectangular grids, clear alignment, and strong black-yellow contrast.

**Spacing:** Medium spacing. Product listing pages can be compact, while promotional landing pages should have larger visual sections.

**Corner radius:** Small-to-medium. Avoid extremely rounded cards.

**Buttons:** Yellow primary CTA with dark text; dark secondary actions where appropriate.

**Cards:** White product cards with subtle borders or shadows. Product images should receive the largest visual area.

Components: Price blocks, installment badges, warranty indicators, product comparison sections, and technical specification tables.

**Motion:** Fast, functional interactions. Avoid unnecessary animation around pricing and technical information.

## 6. Do's and don'ts

**Do**

Use yellow and black as the dominant identity combination.

Make product pricing and key specifications immediately visible.

Maintain a clear rectangular grid and consistent alignment.

**Don't**

Don't introduce pastel colors as dominant brand colors.

Don't use excessive shadows and decorative gradients.

Don't bury prices and purchase actions beneath product descriptions.

Evidence: The brand's own 2023 website redesign description specifically identifies black and yellow as its core colors and describes the refreshed interface as simpler, with rectangular structures and rounded edges.

## 7. Agent prompt guide

When generating a design in the style of Thế Giới Di Động: lead with the primary color `#FFD400` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (accessible, dependable, practical, energetic, and customer-oriented.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --the-gioi-di-dong-primary: #FFD400;
  --the-gioi-di-dong-accent-1: #111111;
  --the-gioi-di-dong-accent-2: #FFFFFF;
}
```
