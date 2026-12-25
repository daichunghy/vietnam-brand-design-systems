# Xanh SM

> Electric Mobility, Transportation, Ride-hailing, Logistics.. Modern, sustainable, intelligent, reliable, innovative, and environmentally conscious.

**Name change:** on 13 April 2026 Xanh SM [was renamed Green SM](https://www.greensm.com/vn-vi/news/xanh-sm-doi-ten-thanh-green-sm-dong-bo-nhan-dien-thuong-hieu-tren-toan-cau). The `xanh-sm` slug is kept so existing imports do not break.

## 1. Visual theme and overview

The identity uses a modular, contemporary symbol and custom typography, supported by a distinctive cyan palette. Its visual language emphasizes electric vehicles, clean transportation, aerodynamic shapes, technology-oriented layouts, and environmental sustainability. The 2024 rebranding introduced a refreshed cyan palette and custom typeface. Important naming update: Xanh SM officially transitioned to Green SM on April 13, 2026, to unify its international identity.

**Brand personality:** Modern, sustainable, intelligent, reliable, innovative, and environmentally conscious.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#28BDBF` | Primary brand color: headers, primary buttons, key surfaces |
| Deep Teal | `#00897B` | Accent |
| White | `#FFFFFF` | Accent |
| Dark Gray | `#333333` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Primary `#28BDBF` is `observed` on the [official website](https://www.greensm.com/vn-vi) (2026-12-25), captured from the --primary CSS custom property in the computed style of :root. The site favicon uses the brighter #2DCCD3. The other palette tokens remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** Custom typeface developed as part of the 2024 rebranding by InSpace Creative. Closest alternatives: Manrope, Inter, or Avenir Next.

**Primary:** Proprietary custom typeface created for the 2024 rebranding.

**Secondary:** No separately verified public secondary font. Recommended fallback: Manrope or Be Vietnam Pro.

**Weights:** Regular (400), Medium (500), Semibold (600), and Bold (700).

**Headline treatment:** Bold, clean, geometric typography. Use short headlines and clear hierarchy.

**Body treatment:** Regular or Medium, optimized for service descriptions, booking details, and transportation information.

**Type scale:** Medium-to-large headlines, compact supporting labels, and readable service descriptions.

Vietnamese support: Preserve the custom typeface's native Vietnamese character design where available. Do not substitute a Latin-only font.

## 4. Imagery

**Photography style:** Modern electric mobility photography. Feature EV cars, electric motorbikes, professional drivers, passengers, and contemporary Vietnamese urban environments.

Lighting: Clean daylight, bright environments, controlled reflections, and cool-toned highlights.

**Illustration style:** Geometric and modular illustrations representing mobility, sustainability, connectivity, and transportation infrastructure.

**Iconography:** Minimalist transportation pictograms, charging symbols, vehicle categories, location pins, route indicators, and service icons. Maintain a consistent geometric construction.

**Recurring motifs:** Cyan surfaces, modular geometric shapes, vehicle silhouettes, directional movement, routes, and interconnected service modules.

**Visual treatment:** Clean, modern, spacious, and technology-oriented. Sustainability should be communicated through real products and services rather than excessive environmental stock imagery.

## 5. Components, layout and design approach

**Layout:** Modular grid system. Different transportation services should feel like components of one connected ecosystem.

**Spacing:** Generous whitespace around hero sections; consistent spacing within service cards.

**Corner radius:** Moderate to large rounded corners for service cards and interactive elements.

**Buttons:** Cyan primary buttons with high-contrast text. Secondary buttons can use white or outlined surfaces.

**Cards:** Modular service cards with strong iconography and concise descriptions.

**Motion:** Smooth transitions, route-line animations, subtle directional movement, and vehicle-related transitions.

Responsive behavior: Components should reorganize naturally between mobile and desktop without losing their modular structure.

## 6. Do's and don'ts

**Do**

Use cyan as a recognizable identity anchor.

Build layouts around modular components and logical service categories.

Prioritize real electric vehicles and authentic urban mobility photography.

**Don't**

Don't use generic environmental imagery as a substitute for mobility-related content.

Don't mix unrelated icon styles or illustration systems.

Don't make the interface visually aggressive or excessively futuristic.

Evidence: InSpace Creative documents the 2024 rebranding, including its refreshed cyan palette, custom typeface, modular structure, and cross-platform applications. The brand subsequently adopted the Green SM name for international consistency.

## 7. Agent prompt guide

When generating a design in the style of Xanh SM: lead with the primary color `#28BDBF` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (modern, sustainable, intelligent, reliable, innovative, and environmentally conscious.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --xanh-sm-primary: #28BDBF;
  --xanh-sm-accent-1: #00897B;
  --xanh-sm-accent-2: #FFFFFF;
  --xanh-sm-accent-3: #333333;
}
```
