# VinFast

> Automotive, Electric Vehicles, Technology. Ambitious, futuristic, premium, and innovative.

## 1. Visual theme and overview

The VinFast logo features a stylized "V" with a wing-like design, symbolizing speed, progress, and Vietnamese identity. The visual system is sleek, futuristic, and premium, using deep blue tones, silver accents, and dynamic car photography. Its design language emphasizes innovation, sustainability, and global ambition.

**Brand personality:** Ambitious, futuristic, premium, and innovative.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#001E50` | Primary brand color: headers, primary buttons, key surfaces |
| Light Blue | `#00A0E3` | Accent |
| Silver Gray | `#C0C0C0` | Accent |
| White | `#FFFFFF` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Palette entries in this guide are working references. Their matching tokens remain marked `unverified` until item-level source URLs are added. See [docs/PROVENANCE.md](../docs/PROVENANCE.md).

## 3. Typography

**Direction:** VinFast uses a proprietary custom typeface. Closest known alternatives: Inter, Montserrat, or Avenir Next. Bold, modern sans-serif typography is used for headlines and UI.

**Primary:** Custom VinFast typeface. Closest alternatives: Inter, Montserrat, or Avenir Next.

**Secondary:** Inter or Montserrat for digital interfaces and marketing materials.

**Weights:** Regular (400), Medium (500), Semibold (600), Bold (700), ExtraBold (800).

**Headline treatment:** Bold, modern headlines with clean sans-serif typography. Use large, impactful letterforms for automotive campaigns.

**Body treatment:** Regular weight, clean sans-serif with good readability for technical specifications and product information.

**Type scale:** Strong contrast between large headlines, medium subheadings, and small body text. Use generous line spacing for readability.

## 4. Imagery

**Photography style:** Sleek, futuristic, and premium. Use high-quality images of electric vehicles, modern architecture, and dynamic driving scenes. Favor dramatic lighting and clean compositions.

**Illustration style:** Minimal, geometric, and futuristic. Use abstract shapes, clean lines, and blue-dominated graphic elements. Illustrations should feel innovative and premium.

**Iconography:** Clean, modern icons for automotive features, electric vehicle technology, and digital services. Use consistent, geometric iconography.

**Recurring motifs:** Blue color blocks, silver accents, dynamic vehicle imagery, and futuristic design elements.

**Visual treatment:** Premium, sleek, and modern. Images should feel innovative, high-tech, and aspirational.

## 5. Components, layout and design approach

**Layout:** Sleek, modern layouts with large vehicle images and clear information hierarchy. Use asymmetric compositions for dynamic effect.

**Spacing:** Generous whitespace; clear separation between vehicle models and technical specifications.

**Corner radius:** Minimal to moderate. Use sharp or slightly rounded corners for buttons and cards.

**Buttons:** Blue primary CTA with white text; secondary buttons with white background and blue border.

**Cards:** White cards with vehicle images, clear specifications, and pricing information.

**Motion:** Smooth, premium transitions. Use animations that convey speed, innovation, and luxury.

## 6. Do's and don'ts

**Do**

Use sleek, futuristic vehicle photography.

Maintain blue as the dominant brand color.

Prioritize premium, innovative communication.

**Don't**

Don't use playful or cartoonish illustrations.

Don't overuse decorative elements that distract from vehicle design.

Don't sacrifice technical clarity for artistic effects.

## 7. Agent prompt guide

When generating a design in the style of VinFast: lead with the primary color `#001E50` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (ambitious, futuristic, premium, and innovative.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --vinfast-primary: #001E50;
  --vinfast-accent-1: #00A0E3;
  --vinfast-accent-2: #C0C0C0;
  --vinfast-accent-3: #FFFFFF;
}
```
