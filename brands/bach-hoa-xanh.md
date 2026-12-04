# Bách Hóa Xanh

> Grocery Retail, Supermarkets, Fresh Food, E-commerce.. Fresh, affordable, approachable, practical, energetic, and community-focused.

## 1. Visual theme and overview

The identity combines a green background, yellow circular symbol, and prominent yellow lettering. Its visual language emphasizes freshness, accessibility, and convenience through green storefronts, bright produce photography, simple category illustrations, and highly visible yellow promotional elements. Green is the dominant recognition color, while yellow creates contrast and supports promotional communication.

**Brand personality:** Fresh, affordable, approachable, practical, energetic, and community-focused.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#008848` | Primary brand color: headers, primary buttons, key surfaces |
| Fresh Yellow | `#FFD400` | Accent |
| White | `#FFFFFF` | Accent |
| Dark Gray | `#333333` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Palette entries in this guide are working references. Their matching tokens remain marked `unverified` until item-level source URLs are added. See [docs/PROVENANCE.md](../docs/PROVENANCE.md).

## 3. Typography

**Direction:** Custom rounded sans-serif wordmark. Closest alternatives: Nunito Sans, Be Vietnam Pro, or Montserrat.

**Primary:** Custom Bách Hóa Xanh wordmark.

**Secondary:** No verified public corporate font specification. Recommended fallback: Be Vietnam Pro or Nunito Sans.

**Weights:** Regular (400), Medium (500), Semibold (600), and Bold (700).

**Headline treatment:** Bold, straightforward headlines with strong green and yellow contrast.

**Body treatment:** Regular-weight sans-serif for descriptions and product information.

Price typography: Bold, prominent numerals. Discounts should be visually distinct.

**Type scale:** Compact retail hierarchy with large product names, prominent prices, and smaller product descriptions.

Character style: Friendly, rounded, and easy to read.

## 4. Imagery

**Photography style:** Fresh grocery and food photography. Feature vegetables, fruits, meat, seafood, packaged food, and everyday grocery shopping.

Lighting: Bright, natural lighting. Fresh produce should look clean, colorful, and appetizing.

Lifestyle photography: Employees arranging products, customers shopping, families, and real store environments.

**Illustration style:** Simple, friendly food illustrations. Use recognizable produce silhouettes and uncomplicated category illustrations.

**Iconography:** Grocery-category icons, food safety symbols, delivery, shopping baskets, and product information indicators.

**Recurring motifs:** Green display trays, green storefront backgrounds, yellow logo elements, produce photography, and freshness-related graphics.

**Visual treatment:** Practical, bright, and accessible. Product freshness is more important than artistic experimentation.

## 5. Components, layout and design approach

**Layout:** Grocery-category grids, product listing cards, promotional banners, and clear navigation.

**Spacing:** Compact spacing for product listings; larger spacing for category headers and promotional campaigns.

**Corner radius:** Moderate rounding, approximately 8-12px as a recommended digital implementation.

**Buttons:** Green primary buttons; yellow can highlight promotions and important offers.

**Cards:** White product cards with clear images, prices, discounts, and purchase actions.

Components: Category tabs, freshness labels, discount badges, product quantities, and shopping cart indicators.

**Motion:** Minimal and functional. Use short transitions for adding products to cart, changing categories, and applying promotions.

## 6. Do's and don'ts

**Do**

Use fresh, realistic food photography.

Maintain green as the dominant visual identity.

Make prices, product names, and promotions easy to scan.

**Don't**

Don't use dark, dramatic food photography that makes products look less fresh.

Don't use excessive decorative illustrations.

Don't make product cards visually complicated.

Evidence: MWG's annual report provides visual examples of Bách Hóa Xanh's green storefront, yellow logo, produce displays, and staff photography. The detailed UI recommendations are reconstructed rather than taken from a published digital design system.

## 7. Agent prompt guide

When generating a design in the style of Bách Hóa Xanh: lead with the primary color `#008848` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (fresh, affordable, approachable, practical, energetic, and community-focused.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --bach-hoa-xanh-primary: #008848;
  --bach-hoa-xanh-accent-1: #FFD400;
  --bach-hoa-xanh-accent-2: #FFFFFF;
  --bach-hoa-xanh-accent-3: #333333;
}
```
