# be

> Technology, Super App, Mobility, Delivery, Digital Services.. Friendly, optimistic, connected, accessible, helpful, and community-oriented.

## 1. Visual theme and overview

The 2022 brand refresh retained the recognizable yellow-and-blue combination while introducing a more interconnected logo built from closed circular forms and an infinity-inspired structure. The design communicates continuous journeys, everyday convenience, collaboration, and an integrated consumer-services ecosystem. Its application favors bright backgrounds, rounded graphic shapes, approachable illustrations, and friendly digital interfaces.

**Brand personality:** Friendly, optimistic, connected, accessible, helpful, and community-oriented.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#FFC700` | Primary brand color: headers, primary buttons, key surfaces |
| be Black | `#111111` | Accent |
| White | `#FFFFFF` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Palette entries in this guide are working references. Their matching tokens remain marked `unverified` until item-level source URLs are added. See [docs/PROVENANCE.md](../docs/PROVENANCE.md).

## 3. Typography

**Direction:** Custom geometric lowercase wordmark. Closest alternatives: Poppins, Nunito Sans, or Montserrat. Prefer rounded geometric sans-serif typography with friendly proportions.

**Primary:** be Vietnam Display, a proprietary typeface observed on the current public website.

**Secondary:** The same typeface is used across the observed website applications.

Open-source fallback: Red Hat Display or Manrope.

**Weights:** Regular (400) for body text; Bold (700) for headlines, navigation, and buttons.

**Headline treatment:** Tight, bold, high-contrast headlines.

**Body treatment:** Regular-weight text with comfortable line height.

Observed desktop typography:

Headline: 40px / 50px, weight 700.

Navigation: 17px / 25.5px, weight 700.

Body: 14px / 21px, weight 400.

Button: 12px / 18px, weight 700.

**Type scale:** Compact navigation and body typography, with a comparatively prominent headline hierarchy.

## 4. Imagery

**Photography style:** Everyday Vietnamese lifestyle photography. Feature riders, drivers, commuters, delivery personnel, merchants, and customers in familiar urban environments.

Lighting: Bright, natural, approachable, and relatively neutral.

**Illustration style:** Friendly, simple, modern illustrations. Prefer rounded geometric forms and uncomplicated service-related visual metaphors.

**Iconography:** Clear pictograms for transport, food delivery, parcel delivery, payments, and other services. Maintain consistent proportions.

**Recurring motifs:** Yellow backgrounds, navy typography, connected service symbols, friendly rounded forms, and everyday-life scenarios.

**Visual treatment:** Approachable and practical rather than premium or luxurious.

## 5. Components, layout and design approach

**Layout:** Simple, functional, service-oriented compositions. Use white and cream backgrounds with strong navy text and yellow highlights.

**Spacing:** Observed spacing includes 8px and 16px increments.

**Corner radius:** Observed 5px primary radius, with 6px and 10px alternatives.

**Buttons:** Yellow buttons with navy or dark text, often using uppercase labels.

**Cards:** White or cream cards with subtle borders and small corner radii.

Navigation: Clear service categories and concise labels.

**Motion:** Subtle transitions, short feedback animations, and simple carousel movement.

Interface philosophy: The product and its service should remain the focus; avoid unnecessary decoration.

## 6. Do's and don'ts

**Do**

Use deep navy and yellow as the primary visual contrast.

Keep service information concise and easy to scan.

Use small, consistent radii and restrained decoration.

**Don't**

Don't replace navy with pure black indiscriminately.

Don't use oversized decorative illustrations in functional interfaces.

Don't use excessive rounded, pill-shaped elements everywhere.

Evidence: Be's 2022 identity refresh retained yellow and blue as its core colors. A November 2026 public website analysis records the proprietary be Vietnam Display typeface, spacing, and corner-radius measurements; these measurements describe the website, not a complete official app specification.

## 7. Agent prompt guide

When generating a design in the style of be: lead with the primary color `#FFC700` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (friendly, optimistic, connected, accessible, helpful, and community-oriented.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --be-primary: #FFC700;
  --be-accent-1: #111111;
  --be-accent-2: #FFFFFF;
}
```
