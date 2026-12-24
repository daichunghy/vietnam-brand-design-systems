# Tiki

> E-commerce, Online Marketplace, Retail, Logistics.. Convenient, friendly, fast, trustworthy, youthful, and customer-focused.

## 1. Visual theme and overview

Tiki uses a compact, friendly blue wordmark with a distinctive orange accent. Its digital identity is built around bright blue navigation elements, white backgrounds, orange promotional highlights, rounded components, and dense product-card layouts. Product photography and discount-focused graphics are important elements of its e-commerce visual language.

**Brand personality:** Convenient, friendly, fast, trustworthy, youthful, and customer-focused.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#1A94FF` | Primary brand color: headers, primary buttons, key surfaces |
| Tiki Orange | `#FF6A00` | Accent |
| White | `#FFFFFF` | Accent |
| Dark Gray | `#333333` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Primary `#1A94FF` is `observed` in Tiki's [`@tiki.vn/tini-ui`](https://registry.npmjs.org/@tiki.vn/tini-ui/-/tini-ui-0.17.0.tgz) package from December 2022. Tiki changed its identity in August 2023, so confirm the value before presenting it as current. The other palette tokens remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** Roboto (publicly indexed brand font). Closest alternatives: Roboto, Inter, or Nunito Sans.

**Primary:** Custom Tiki wordmark.

**Secondary:** No verified public corporate font family. Recommended fallback: Inter, Roboto, or Nunito Sans.

**Weights:** Regular (400) for body; Medium (500) for navigation; Semibold (600) and Bold (700) for headings; ExtraBold (800) for prices and promotional highlights.

**Headline treatment:** Bold and relatively compact. Prioritize product names, discounts, and promotional messages.

**Body treatment:** Neutral, highly legible sans-serif.

**Type scale:** Dense but clear e-commerce hierarchy, with prices and discounts visually stronger than descriptions.

Numerals: Use tabular numerals for prices, quantities, and product specifications where available.

## 4. Imagery

**Photography style:** Product-first e-commerce photography. Use isolated products, clean backgrounds, accurate product colors, and consistent image proportions.

Lifestyle photography: Use customers, families, and everyday shopping scenarios in promotional campaigns.

**Illustration style:** Simple, friendly illustrations for service explanations and campaign communications.

**Iconography:** Functional e-commerce icons for search, cart, delivery, payment, returns, customer service, and product categories.

**Recurring motifs:** Blue backgrounds, orange accents, product grids, delivery symbols, checkmarks, and shopping-related visual elements.

**Visual treatment:** Product clarity and trust should take precedence over decorative visual effects.

## 5. Components, layout and design approach

**Layout:** Structured product grids, prominent search, horizontal category navigation, and clear promotional sections.

**Spacing:** Compact and efficient, especially on product listings. Use more whitespace on campaign landing pages.

**Corner radius:** Small-to-medium rounded corners, approximately 6-12px as an implementation recommendation.

**Buttons:** Blue primary actions, orange promotional accents, and clearly differentiated disabled states.

**Cards:** White product cards with consistent image ratios, product title, rating, price, and promotional labels.

Badges: Use compact discount, authenticity, delivery, and promotional badges.

**Motion:** Fast interactions, responsive button feedback, smooth carousels, and clear cart-update animations.

## 6. Do's and don'ts

**Do**

Keep product images consistent in scale and presentation.

Give prices and purchase actions strong visual hierarchy.

Use blue for trust and orange for important promotional emphasis.

**Don't**

Don't mix the old light-blue identity with the refreshed darker-blue identity indiscriminately.

Don't overload product cards with too many promotional badges.

Don't use decorative typography that reduces product readability.

Evidence: Tiki's August 2023 refresh introduced a darker blue, a thicker wordmark, and an orange stylized K. The design direction shifted toward the promise of better and faster shopping.

## 7. Agent prompt guide

When generating a design in the style of Tiki: lead with the primary color `#1A94FF` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (convenient, friendly, fast, trustworthy, youthful, and customer-focused.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --tiki-primary: #1A94FF;
  --tiki-accent-1: #FF6A00;
  --tiki-accent-2: #FFFFFF;
  --tiki-accent-3: #333333;
}
```
