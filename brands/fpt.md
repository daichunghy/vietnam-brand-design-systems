# FPT

> Technology, IT Services, Software, Education, Telecommunications. Innovative, dynamic, global, and tech-driven.

## 1. Visual theme and overview

The FPT logo is a distinctive orange and blue geometric mark, symbolizing innovation and global connectivity. Its visual system is bright, modern, and tech-focused, using orange as the primary brand color with blue and yellow accents. The design language emphasizes digital innovation, education, and global technology leadership.

**Brand personality:** Innovative, dynamic, global, and tech-driven.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#F37021` | Primary brand color: headers, primary buttons, key surfaces |
| FPT Blue | `#0066B3` | Accent |
| FPT Yellow | `#FFDD00` | Accent |
| Dark Gray | `#333333` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Primary (FPT Orange), FPT Blue and White are `official`, from the [FPT brand handbook](https://fpt.com/files/STTH%20FPT_20230929.pdf). The handbook's third logo colour is FPT Green `#0DB14B`; it has no yellow, so FPT Yellow and Dark Gray remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** FPT uses a custom corporate typeface. Closest alternatives: Inter, Roboto, or Be Vietnam Pro. Modern, clean sans-serif typography is used for digital products and marketing.

**Primary:** Custom FPT typeface. Closest alternatives: Inter, Roboto, or Be Vietnam Pro.

**Secondary:** Inter or Roboto for digital interfaces and technical documentation.

**Weights:** Regular (400), Medium (500), Semibold (600), Bold (700).

**Headline treatment:** Bold, modern headlines with clean sans-serif typography. Use large, impactful letterforms for technology campaigns.

**Body treatment:** Regular weight, clean sans-serif with good readability for technical information and service descriptions.

**Type scale:** Clear hierarchy between technology headlines, service descriptions, and technical details. Use moderate contrast between headline and body sizes.

## 4. Imagery

**Photography style:** Modern, tech-focused, and dynamic. Use bright, high-quality images of technology, software development, education, and global teams. Favor energetic, innovative compositions.

**Illustration style:** Bright, modern, and tech-driven. Use geometric shapes, abstract technology graphics, and orange-dominated elements. Illustrations should feel innovative and global.

**Iconography:** Clean, modern icons for technology services, software, education, and digital products. Use consistent, geometric iconography.

**Recurring motifs:** Orange color blocks, blue accents, technology imagery, and global connectivity elements.

**Visual treatment:** Bright, modern, and energetic. Images should feel innovative, tech-driven, and globally connected.

## 5. Components, layout and design approach

**Layout:** Modern, dynamic layouts with clear information hierarchy. Use grid-based compositions for technology services and educational programs.

**Spacing:** Generous whitespace; clear separation between service categories and technical information.

**Corner radius:** Moderate rounding for cards and buttons. Use modern, approachable shapes.

**Buttons:** Orange primary CTA with white text; secondary buttons with white background and orange border.

**Cards:** White cards with technology imagery, clear service descriptions, and call-to-action buttons.

**Motion:** Fast, dynamic transitions. Use animations that convey innovation and technological advancement.

## 6. Do's and don'ts

**Do**

Use bright orange as the dominant brand color.

Incorporate technology imagery and global connectivity elements.

Prioritize modern, innovative communication.

**Don't**

Don't use muted or traditional visual treatments.

Don't overuse decorative elements that distract from technology information.

Don't sacrifice technical clarity for artistic effects.

## 7. Agent prompt guide

When generating a design in the style of FPT: lead with the primary color `#F37021` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (innovative, dynamic, global, and tech-driven.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --fpt-primary: #F37021;
  --fpt-accent-1: #0066B3;
  --fpt-accent-2: #FFDD00;
  --fpt-accent-3: #333333;
}
```
