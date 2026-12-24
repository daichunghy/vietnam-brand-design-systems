# MoMo

> Fintech, Digital Payments, E-Wallet. Fun, energetic, convenient, and user-friendly.

## 1. Visual theme and overview

The MoMo logo is a vibrant magenta wordmark with a playful, modern design. Its visual system is fun, energetic, and user-friendly, using magenta as the primary brand color with pink accents. The design language emphasizes convenience, fun, and digital innovation in payments.

**Brand personality:** Fun, energetic, convenient, and user-friendly.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#A50064` | Primary brand color: headers, primary buttons, key surfaces |
| Soft Pink | `#FF6B9D` | Accent |
| Dark Gray | `#333333` | Accent |
| White | `#FFFFFF` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Primary `#A50064` and White are `official`: MoMo Pink appears in the [MoMo Partners brandbook](https://momopartners.m-n.associates/en/colors/momo-color-palette/) and in MoMo's [`@momo-kits/foundation`](https://registry.npmjs.org/@momo-kits/foundation/-/foundation-0.170.14.tgz) package. The app UI uses a lighter pink, `#EB2F96`, as its interface primary. Soft Pink, Dark Gray and the other roles remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** MoMo uses a custom corporate typeface. Closest alternatives: Inter, Montserrat, or Be Vietnam Pro. Modern, friendly sans-serif typography is used for digital interfaces and marketing.

**Primary:** Custom MoMo typeface. Closest alternatives: Inter, Montserrat, or Be Vietnam Pro.

**Secondary:** Inter or Montserrat for digital payment interfaces and marketing materials.

**Weights:** Regular (400), Medium (500), Semibold (600), Bold (700).

**Headline treatment:** Bold, playful headlines with clean sans-serif typography. Use large, friendly letterforms for payment campaigns.

**Body treatment:** Regular weight, clean sans-serif with good readability for payment information and service details.

**Type scale:** Clear hierarchy between payment headlines, service descriptions, and transaction details. Use moderate contrast between headline and body sizes.

## 4. Imagery

**Photography style:** Fun, energetic, and user-friendly. Use bright, colorful images of people using digital payments, shopping, and everyday life. Favor playful, approachable compositions.

**Illustration style:** Playful, colorful, and modern. Use fun illustrations, bright colors, and magenta-dominated graphic elements. Illustrations should feel fun and user-friendly.

**Iconography:** Clean, friendly icons for payment services, shopping, and digital wallets. Use consistent, rounded iconography.

**Recurring motifs:** Magenta color blocks, pink accents, playful imagery, and digital payment elements.

**Visual treatment:** Fun, energetic, and approachable. Images should feel convenient, modern, and user-friendly.

## 5. Components, layout and design approach

**Layout:** Fun, modern layouts with clear information hierarchy. Use grid-based compositions for payment services and promotions.

**Spacing:** Generous whitespace; clear separation between payment services and promotional information.

**Corner radius:** Moderate to large rounding for cards and buttons. Use friendly, approachable shapes.

**Buttons:** Magenta primary CTA with white text; secondary buttons with white background and magenta border.

**Cards:** White cards with payment imagery, clear service descriptions, and call-to-action buttons.

**Motion:** Fast, playful transitions. Use animations that convey fun and convenience.

## 6. Do's and don'ts

**Do**

Use fun, energetic photography.

Maintain magenta as the dominant brand color.

Prioritize convenient, user-friendly communication.

**Don't**

Don't use formal or corporate visual treatments.

Don't overuse decorative elements that distract from payment information.

Don't sacrifice usability for playful effects.

## 7. Agent prompt guide

When generating a design in the style of MoMo: lead with the primary color `#A50064` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (fun, energetic, convenient, and user-friendly.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --momo-primary: #A50064;
  --momo-accent-1: #FF6B9D;
  --momo-accent-2: #333333;
  --momo-accent-3: #FFFFFF;
}
```


## 9. Official sources and evidence limits

- [MoMo Developers: Brand Usage & Guidelines](https://developers.momo.vn/v3/docs/payment/branding/brand-usage-agreement/) documents the primary logo, signature pink background, approved variants and misuse rules.
- [MoMo Developers: Branding Guidelines](https://developers.momo.vn/v3/docs/app-center/design-guideline/branding-guideline/) documents white logo treatment, pink-white and black-white icon variants, clear space and minimum sizes.

These sources establish logo-use rules, not the numeric HEX values in this repository. The primary magenta and accent colors remain working references; do not describe them as official brand color codes.
