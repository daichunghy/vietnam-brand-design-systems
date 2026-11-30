# Vinamilk

> Dairy, Food & Beverage, Nutrition. Trusted, nurturing, natural, and family-oriented.

## 1. Visual theme and overview

Vinamilk's updated identity uses a bold, modern wordmark with a blue and white color scheme. Its visual language emphasizes freshness, purity, and Vietnamese heritage through clean packaging, natural imagery, and friendly illustrations. The identity balances corporate trust with approachable, family-oriented communication.

**Brand personality:** Trusted, nurturing, natural, and family-oriented.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#0057A8` | Primary brand color: headers, primary buttons, key surfaces |
| Golden Yellow | `#F4B400` | Accent |
| Leaf Green | `#8BC34A` | Accent |
| Teal | `#00918A` | Accent |
| White | `#FFFFFF` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Vinamilk's 2023 identity launch is documented by the Government News portal and Vinamilk's investor presentation. These sources describe the blue/cream direction and design language but do not publish numeric HEX values; palette tokens remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** Custom wordmark; recommended system fonts include Be Vietnam Pro and Montserrat. Clean sans-serif typography is used for product labels and digital interfaces.

**Primary:** Custom Vinamilk wordmark. Closest alternatives: Be Vietnam Pro, Montserrat, or Inter.

**Secondary:** Be Vietnam Pro or Inter for digital interfaces and product labels.

**Weights:** Regular (400), Medium (500), Semibold (600), Bold (700).

**Headline treatment:** Bold, friendly headlines with clean sans-serif typography. Use large, approachable letterforms.

**Body treatment:** Regular weight, clean sans-serif with good readability for product information and nutritional details.

**Type scale:** Clear hierarchy between product names, nutritional information, and marketing messages. Use moderate contrast between headline and body sizes.

## 4. Imagery

**Photography style:** Fresh, natural, and family-oriented. Use bright, clean images of dairy products, farms, families, and Vietnamese landscapes. Favor warm, approachable compositions.

**Illustration style:** Friendly, simple, and natural. Use illustrations of cows, farms, milk bottles, and natural elements. Illustrations should feel wholesome and trustworthy.

**Iconography:** Simple, friendly icons for dairy products, nutrition, and family health. Use consistent, rounded iconography.

**Recurring motifs:** Blue and white color blocks, natural imagery, dairy products, and family moments.

**Visual treatment:** Clean, bright, and natural. Images should feel fresh, pure, and trustworthy.

## 5. Components, layout and design approach

**Layout:** Clean, organized layouts with white space and clear product sections. Use grid-based compositions for product listings.

**Spacing:** Generous whitespace; clear separation between product categories and information sections.

**Corner radius:** Moderate rounding for cards and buttons. Use friendly, approachable shapes.

**Buttons:** Blue primary CTA with white text; secondary buttons with white background and blue border.

**Cards:** White cards with product images, clear pricing, and nutritional information.

**Motion:** Smooth, gentle transitions. Use subtle animations that convey freshness and trust.

## 6. Do's and don'ts

**Do**

Use fresh, natural photography of dairy products and farms.

Maintain blue and white as the dominant color scheme.

Prioritize family-oriented, trustworthy communication.

**Don't**

Don't use dark or dramatic visual treatments.

Don't overuse decorative elements that distract from product information.

Don't sacrifice clarity for artistic effects.

## 7. Agent prompt guide

When generating a design in the style of Vinamilk: lead with the primary color `#0057A8` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (trusted, nurturing, natural, and family-oriented.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --vinamilk-primary: #0057A8;
  --vinamilk-accent-1: #F4B400;
  --vinamilk-accent-2: #8BC34A;
  --vinamilk-accent-3: #00918A;
  --vinamilk-accent-4: #FFFFFF;
}
```


## Official sources and evidence limits

- [Government News: Vinamilk embarks on global brand transformation](https://en.baochinhphu.vn/vinamilk-embarks-on-global-brand-transformation-marking-the-first-complete-rebrand-in-47-years-111230707141326922.htm) documents the 2023 wordmark redesign, brand personality, energized blue and soft cream, tropical secondary palette, custom type system, hand-drawn patterns and illustration library.
- [Vinamilk: 1H2023 Earnings Presentation](https://www.vinamilk.com.vn/static/uploads/documents/bctc/1691482616_VNM_-_Earnings_presentation_1H2023_-_EN-882023.pdf#page=16) provides the company's investor-facing record of the identity refresh.

The sources describe color direction, not numeric color specifications. Do not treat the repository's HEX values or suggested open-font alternatives as official brand values.
