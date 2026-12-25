# Biti's

> Footwear, Fashion, Sportswear, Consumer Goods.. Energetic, optimistic, resilient, approachable, and proudly Vietnamese.

## 1. Visual theme and overview

The identity uses a distinctive lowercase wordmark and a compact blue-and-red graphic symbol. Its visual language combines energetic movement, footwear-focused product photography, lifestyle campaigns, youthful compositions, and Vietnamese cultural references. The broader communication system balances everyday footwear accessibility with aspirational campaigns such as Biti's Hunter.

**Brand personality:** Energetic, optimistic, resilient, approachable, and proudly Vietnamese.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#EC1B24` | Primary brand color: headers, primary buttons, key surfaces |
| Hunter Orange | `#FF4F00` | Accent |
| White | `#FFFFFF` | Accent |
| Dark Gray | `#333333` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Primary `#EC1B24` is `observed` on the [official website](https://bitis.com.vn/) (2026-12-25), captured from the fill attributes of the inline logo SVG on the home page. The same logo also uses blue #034EA0, which this palette does not list. The other palette tokens remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** Custom Biti's wordmark. Closest alternatives: Maison Neue, Manrope, or Montserrat. A publicly circulated identity-guide document also references Truong Thanh Display and Maison Neue, but its provenance is not verified as an official corporate guideline.

A publicly accessible 2024 Biti's identity guideline contains a detailed type system. However, the document identifies itself as a Van Lang University student project, not a verified Biti's corporate publication. Its specifications should therefore be treated as a design reference rather than official corporate requirements.

Primary display: Truong Thanh Display, as specified in that reference document.

Secondary/web: Maison Neue.

Fallback: Arial for documents and applications requiring broadly available fonts.

**Weights:** Regular (400) through Bold (700) for the website typeface.

**Headline treatment:** Large, bold display typography. The reference uses a 60pt headline with an 18pt subheading in an example.

**Body treatment:** Maison Neue Regular or Medium.

**Type scale:** The guideline recommends limiting an individual publication to three distinct font sizes where possible.

Character style: Bold, clear, and expressive without sacrificing readability.

## 4. Imagery

**Photography style:** Warm, natural, lifestyle-oriented photography. Feature people wearing footwear in everyday environments, outdoor activities, family interactions, and urban settings.

Lighting: Natural light, soft shadows, and balanced colors.

Lifestyle photography: Running, walking, exploring, traveling, playing, and family activities.

Product photography: Detailed material shots highlighting shoe construction, texture, comfort, durability, and lightweight materials.

**Illustration style:** Friendly, energetic characters and mascots. Use geometric forms and recognizable brand elements.

**Iconography:** Geometric icons inspired by the logo and brand graphic elements. Keep a consistent construction grid.

**Recurring motifs:** Blue graphic elements, energetic movement, footwear silhouettes, journey-related imagery, and family connections.

**Visual treatment:** Modern, youthful, approachable, and emotionally engaging.

## 5. Components, layout and design approach

**Layout:** Dynamic lifestyle compositions, flexible grids, prominent footwear photography, and strong blue graphic areas.

**Spacing:** Medium-to-generous spacing, depending on whether the design is product-oriented or campaign-oriented.

**Corner radius:** Moderate rounding for cards and image containers. Product photography should remain visually dominant.

**Buttons:** Strong blue primary CTA; white and dark alternatives for secondary actions.

**Cards:** Product cards with large shoe imagery, product names, and clear purchase actions.

Components: Product categories, footwear collections, campaign banners, lifestyle galleries, and feature comparisons.

**Motion:** Energetic transitions, directional movement, animated product reveals, and short campaign animations.

## 6. Do's and don'ts

**Do**

Use real people and natural lifestyle photography.

Show the product's comfort, construction, and practical benefits.

Use the logo-derived icon system consistently.

**Don't**

Don't use generic fashion photography without showing footwear.

Don't mix unrelated illustration and icon styles.

Don't sacrifice product visibility for oversized campaign graphics.

Evidence: The publicly accessible identity reference includes separate sections for typography, imagery, illustration, mascot design, iconography, and layout. It specifies Truong Thanh Display and Maison Neue, but its student-project provenance means those specifications require corporate verification before production use.

## 7. Agent prompt guide

When generating a design in the style of Biti's: lead with the primary color `#EC1B24` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (energetic, optimistic, resilient, approachable, and proudly vietnamese.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --bitis-primary: #EC1B24;
  --bitis-accent-1: #FF4F00;
  --bitis-accent-2: #FFFFFF;
  --bitis-accent-3: #333333;
}
```
