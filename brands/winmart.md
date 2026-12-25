# WinMart

> Supermarkets, Grocery Retail, Consumer Goods, Food & Beverage.. Accessible, dependable, energetic, convenient, and value-oriented.

## 1. Visual theme and overview

WinMart uses a prominent red wordmark, commonly presented against white or red backgrounds. Its visual language emphasizes large retail signage, high-visibility promotional graphics, organized product categories, fresh-food photography, and clear discount communication. The red identity is particularly important for storefront recognition, while green and gold can support freshness and promotional applications.

**Brand personality:** Accessible, dependable, energetic, convenient, and value-oriented.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#ED1C24` | Primary brand color: headers, primary buttons, key surfaces |
| WinMart Green | `#008848` | Accent |
| White | `#FFFFFF` | Accent |
| Dark Gray | `#333333` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Primary `#ED1C24` is `observed` on the [official website](https://winmart.vn/) (2026-12-25), captured from the computed background colour of the header on the home page. Sampled from the web storefront only. The other palette tokens remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** Custom rounded wordmark. Closest alternatives: Nunito Sans, Montserrat, or Arial Rounded. Use bold, approachable typography with clear pricing and product-category hierarchy.

**Primary:** Custom WinMart wordmark.

**Secondary:** No verified public corporate typeface specification.

Recommended fallback: Be Vietnam Pro, Roboto, or Nunito Sans.

**Weights:** Regular (400), Medium (500), Semibold (600), and Bold (700).

**Headline treatment:** Bold and highly legible retail headlines.

**Body treatment:** Neutral sans-serif for product descriptions and service information.

Price typography: ExtraBold (800) or Bold (700) for prices and promotional figures.

**Type scale:** Strong distinction between promotional headlines, category titles, product names, and prices.

Character style: Friendly, accessible, and practical.

## 4. Imagery

**Photography style:** Grocery and supermarket photography, fresh food, fruits, vegetables, household products, and everyday shopping.

Lifestyle photography: Vietnamese families shopping, store employees, suppliers, and customers.

Lighting: Bright, natural, and realistic. Products should appear fresh and clearly identifiable.

**Illustration style:** Simple grocery illustrations and category-specific graphics.

**Iconography:** Functional icons for grocery categories, fresh food, delivery, shopping, membership, promotions, and payment.

**Recurring motifs:** Red branding, fresh produce, green supporting elements, shopping baskets, grocery shelves, and promotional labels.

**Visual treatment:** Accessible, practical, modern retail. Communicate quality, freshness, convenience, and value.

## 5. Components, layout and design approach

**Layout:** Structured retail grids, category navigation, product cards, and promotional banners.

**Spacing:** Compact product-list spacing with more generous space for campaign banners.

**Corner radius:** Moderate rounding, approximately 8-12px as a recommended digital implementation.

**Buttons:** Red primary buttons with white text; green can be used for freshness-related supporting actions.

**Cards:** White product cards with consistent image proportions, pricing, and promotional labels.

Components: Category tabs, product filters, discount badges, membership indicators, shopping carts, and delivery information.

**Motion:** Quick, practical transitions. Use subtle cart animations, product loading transitions, and promotional carousel movement.

Brand architecture: Keep WinMart, WinMart+, and WiN distinguishable. Do not automatically treat their identities as interchangeable.

## 6. Do's and don'ts

**Do**

Preserve red as the principal WinMart recognition color.

Use authentic grocery and fresh-food photography.

Make product prices and promotional information easy to understand.

**Don't**

Don't confuse WinMart's identity with the separate WiN retail concept.

Don't use excessive luxury-style visual treatments.

Don't overload product cards with promotional graphics.

Evidence: WinCommerce's official website identifies WinMart, WinMart+, and WiN as distinct retail brands. The red identity was retained during the VinMart-to-WinMart transition. The detailed UI recommendations are reconstructed from the public retail presentation rather than an official design-system publication.

Repository-wide recommendations

For an AI design-agent skill library, I recommend separating the data into three levels instead of placing everything into one flat brand specification.

Contains relatively stable brand characteristics:

Logo and logo variants.

Official brand colors.

Typography.

Brand personality.

Photography and illustration direction.

Graphic motifs.

Iconography.

Contains reconstructed or observed interface specifications:

Spacing scale.

Corner radius.

Typography scale.

Buttons.

Cards.

Navigation.

Input fields.

Shadows.

Responsive behavior.

Motion and transitions.

Contains instructions that AI design agents should follow:

Do's and Don'ts.

Preferred visual compositions.

Image-generation prompts.

Typography restrictions.

Logo usage restrictions.

Brand-specific component patterns.

Negative prompts.

One important architectural decision: Do not allow an AI agent to confuse an approximate design recommendation with an official brand specification.

For example, Biti's publicly circulated academic guideline and Phúc Long's third-party-hosted guideline are useful references, but they should not automatically receive the same authority as an official brand manual.

A suggested metadata structure:

YAML

brand:

name: "Phúc Long"

sources:

identity:

status: "third_party_guideline"

confidence: "medium"

typography:

status: "documented_but_unverified"

confidence: "medium"

digital_ui:

status: "inferred"

confidence: "medium"

design_system:

imagery:

photography: []

illustration: []

iconography: []

recurring_motifs: []

typography:

primary: ""

secondary: ""

fallback: ""

weights: {}

hierarchy: {}

layout:

grid: ""

spacing: {}

border_radius: {}

components:

buttons: {}

cards: {}

navigation: {}

motion:

principles: []

generation_rules:

dos: []

donts: []

Recommended next step

Build a separate SKILL.md for each brand, rather than a single large file containing all 13 identities. Each skill should include:

brand-overview.md: Brand identity and positioning.

design-tokens.json, Colors, typography, spacing, and radii.

imagery.md: Photography, illustrations, and image-generation rules.

components.md: Buttons, cards, navigation, and UI patterns.

generation-rules.md: Do's, Don'ts, and agent instructions.

references/, Logo assets, screenshots, and source documents.

This structure will make the repository easier to maintain and allow AI agents to load only the relevant Vietnamese brand system when generating designs.

---

Lưu ý: ChatGPT tự ghi chú rằng nhiều mã hex và phông chữ được đánh dấu approx. / ước tính, không phải thông số chính thức; cần kiểm tra lại với hướng dẫn thương hiệu gốc trước khi dùng cho sản phẩm. Tab t1 đang mở cuộc trò chuyện nhóm 2; cuộc trò chuyện nhóm 1 vẫn có trong lịch sử ChatGPT theo đường dẫn ở trên.

## 7. Agent prompt guide

When generating a design in the style of WinMart: lead with the primary color `#ED1C24` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (accessible, dependable, energetic, convenient, and value-oriented.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --winmart-primary: #ED1C24;
  --winmart-accent-1: #008848;
  --winmart-accent-2: #FFFFFF;
  --winmart-accent-3: #333333;
}
```
