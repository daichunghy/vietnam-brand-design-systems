# VNPay

> Fintech, Digital Payments, E-Wallet. Secure, convenient, trustworthy, and innovative.

## 1. Visual theme and overview

The VNPay logo is a bold red wordmark with a modern, digital design. Its visual system is corporate, trustworthy, and digital-first, using red as the primary brand color with gold accents. The design language emphasizes security, convenience, and Vietnamese innovation in payments.

**Brand personality:** Secure, convenient, trustworthy, and innovative.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#005BAA` | Primary brand color: headers, primary buttons, key surfaces |
| VNPay Red | `#ED1C24` | Accent |
| Gold Accent | `#FFD700` | Accent |
| White | `#FFFFFF` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Primary `#005BAA` and VNPay red `#ED1C24` are `observed` on the [official website](https://vnpay.vn/) (2026-12-25), captured from the exact opaque pixel colours of favicon-32x32.png. The site favicon.svg uses the near-identical #005AA9 and #EC1C24. The other palette tokens remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** VNPay uses a custom corporate typeface. Closest alternatives: Inter, Montserrat, or Be Vietnam Pro. Modern, clean sans-serif typography is used for payment interfaces and marketing.

**Primary:** Custom VNPay typeface. Closest alternatives: Inter, Montserrat, or Be Vietnam Pro.

**Secondary:** Inter or Montserrat for payment interfaces and marketing materials.

**Weights:** Regular (400), Medium (500), Semibold (600), Bold (700).

**Headline treatment:** Bold, corporate headlines with clean sans-serif typography. Use large, trustworthy letterforms for payment campaigns.

**Body treatment:** Regular weight, clean sans-serif with good readability for payment information and service details.

**Type scale:** Clear hierarchy between payment headlines, service descriptions, and transaction details. Use moderate contrast between headline and body sizes.

## 4. Imagery

**Photography style:** Corporate, trustworthy, and digital. Use high-quality images of people using digital payments, shopping, and financial services. Favor professional, reliable compositions.

**Illustration style:** Minimal, corporate, and modern. Use abstract shapes, clean lines, and red-dominated graphic elements. Illustrations should feel secure and trustworthy.

**Iconography:** Clean, professional icons for payment services, financial products, and digital wallets. Use consistent, geometric iconography.

**Recurring motifs:** Red color blocks, gold accents, secure imagery, and digital payment elements.

**Visual treatment:** Corporate, trustworthy, and modern. Images should feel secure, convenient, and innovative.

## 5. Components, layout and design approach

**Layout:** Corporate, structured layouts with clear information hierarchy. Use grid-based compositions for payment services and financial products.

**Spacing:** Generous whitespace; clear separation between payment services and financial information.

**Corner radius:** Minimal to moderate. Use sharp or slightly rounded corners for buttons and cards.

**Buttons:** Red primary CTA with white text; secondary buttons with white background and red border.

**Cards:** White cards with payment imagery, clear service descriptions, and call-to-action buttons.

**Motion:** Smooth, professional transitions. Use subtle animations that convey trust and security.

## 6. Do's and don'ts

**Do**

Use corporate, trustworthy photography.

Maintain red as the dominant brand color.

Prioritize secure, convenient communication.

**Don't**

Don't use playful or casual visual treatments.

Don't overuse decorative elements that distract from payment information.

Don't sacrifice security for creative effects.

## 7. Agent prompt guide

When generating a design in the style of VNPay: lead with the primary color `#005BAA` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (secure, convenient, trustworthy, and innovative.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --vnpay-primary: #005BAA;
  --vnpay-accent-1: #ED1C24;
  --vnpay-accent-2: #FFD700;
  --vnpay-accent-3: #FFFFFF;
}
```
