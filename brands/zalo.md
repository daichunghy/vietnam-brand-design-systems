# Zalo

> Technology, Social Media, Messaging, Digital Services. Connected, modern, friendly, and innovative.

## 1. Visual theme and overview

The Zalo logo is a blue wordmark with a distinctive "Z" that conveys speed and connectivity. Its visual system is clean, modern, and digital-first, using blue as the primary brand color with light blue accents. The design language emphasizes communication, connectivity, and Vietnamese innovation.

**Brand personality:** Connected, modern, friendly, and innovative.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#0068FF` | Primary brand color: headers, primary buttons, key surfaces |
| Light Blue | `#00A0E3` | Accent |
| Dark Gray | `#333333` | Accent |
| White | `#FFFFFF` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Primary `#0068FF` is `official`, from the [VNG brand guidelines](https://vng.com.vn/guidelines/brand/colour-palettes.html). The other palette tokens remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** Zalo uses a custom corporate typeface. Closest alternatives: Inter, Montserrat, or Be Vietnam Pro. Clean, modern sans-serif typography is used for messaging interfaces and marketing.

**Primary:** Custom Zalo typeface. Closest alternatives: Inter, Montserrat, or Be Vietnam Pro.

**Secondary:** Inter or Montserrat for messaging interfaces and marketing materials.

**Weights:** Regular (400), Medium (500), Semibold (600), Bold (700).

**Headline treatment:** Bold, modern headlines with clean sans-serif typography. Use large, friendly letterforms for communication campaigns.

**Body treatment:** Regular weight, clean sans-serif with good readability for messaging information and service details.

**Type scale:** Clear hierarchy between communication headlines, service descriptions, and interface details. Use moderate contrast between headline and body sizes.

## 4. Imagery

**Photography style:** Clean, modern, and connected. Use bright, high-quality images of people communicating, connecting, and using technology. Favor friendly, approachable compositions.

**Illustration style:** Minimal, modern, and friendly. Use simple illustrations, clean lines, and blue-dominated graphic elements. Illustrations should feel connected and innovative.

**Iconography:** Clean, modern icons for messaging, social media, and digital services. Use consistent, geometric iconography.

**Recurring motifs:** Blue color blocks, light blue accents, communication imagery, and connectivity elements.

**Visual treatment:** Clean, modern, and friendly. Images should feel connected, innovative, and Vietnamese.

## 5. Components, layout and design approach

**Layout:** Clean, modern layouts with clear information hierarchy. Use grid-based compositions for messaging services and digital products.

**Spacing:** Generous whitespace; clear separation between messaging services and digital information.

**Corner radius:** Moderate rounding for cards and buttons. Use friendly, approachable shapes.

**Buttons:** Blue primary CTA with white text; secondary buttons with white background and blue border.

**Cards:** White cards with communication imagery, clear service descriptions, and call-to-action buttons.

**Motion:** Smooth, friendly transitions. Use animations that convey connectivity and innovation.

## 6. Do's and don'ts

**Do**

Use clean, modern photography.

Maintain blue as the dominant brand color.

Prioritize connected, friendly communication.

**Don't**

Don't use formal or corporate visual treatments.

Don't overuse decorative elements that distract from communication information.

Don't sacrifice usability for decorative effects.

## 7. Agent prompt guide

When generating a design in the style of Zalo: lead with the primary color `#0068FF` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (connected, modern, friendly, and innovative.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --zalo-primary: #0068FF;
  --zalo-accent-1: #00A0E3;
  --zalo-accent-2: #333333;
  --zalo-accent-3: #FFFFFF;
}
```
