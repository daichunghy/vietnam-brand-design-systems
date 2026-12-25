# Viettel

> Telecom, Technology, Digital Services, Cybersecurity. Bold, innovative, patriotic, trustworthy, and dynamic.

## 1. Visual theme and overview

The Viettel logo is a modern, lowercase wordmark with a red color scheme that signals energy and innovation. Its visual system uses bold red surfaces, geometric patterns, dynamic diagonal lines, and modern photography of technology and people. The system is designed to communicate digital transformation, national pride, and forward-looking technology leadership.

**Brand personality:** Bold, innovative, patriotic, trustworthy, and dynamic.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#EE0033` | Primary brand color: headers, primary buttons, key surfaces |
| Viettel Yellow | `#FFCC00` | Accent |
| Light Gray | `#F2F2F2` | Accent |
| Black | `#000000` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Primary `#EE0033`, Light Gray and Black are `official`: the [Viettel Group brand page](https://viettel.com.vn/en/about-viettel/viettel-group-brand/) publishes their HEX values. That palette has no yellow, so Viettel Yellow and the other neutrals remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** UTm Avo, Be Vietnam Pro, or similar geometric sans-serifs. Bold, uppercase typography is common in advertising and brand campaigns.

**Primary:** Custom Viettel typeface. Closest alternatives: Be Vietnam Pro, Montserrat, or Inter.

**Secondary:** Be Vietnam Pro or Inter for digital interfaces and body text.

**Weights:** Regular (400), Medium (500), Semibold (600), Bold (700), ExtraBold (800).

**Headline treatment:** Bold, uppercase, high-impact headlines. Use large, geometric sans-serif typography for advertising campaigns.

**Body treatment:** Regular or Medium weight, clean sans-serif with good readability for digital interfaces and marketing materials.

**Type scale:** Strong contrast between large headlines, medium subheadings, and small body text. Use generous line spacing for readability.

## 4. Imagery

**Photography style:** Modern, dynamic, and technology-focused. Use bright, high-contrast images of people using technology, digital infrastructure, and Vietnamese landscapes. Favor energetic, forward-looking compositions over static corporate portraits.

**Illustration style:** Geometric, bold, and modern. Use abstract shapes, dynamic lines, and red-dominated graphic elements. Illustrations should feel innovative and tech-driven.

**Iconography:** Clean, geometric icons with consistent stroke weights. Use simple, recognizable symbols for telecom, technology, and digital services.

**Recurring motifs:** Red geometric shapes, diagonal lines, dynamic patterns, and modern technology imagery.

**Visual treatment:** Bold red overlays, high contrast, and energetic compositions. Images should feel modern, innovative, and patriotic.

## 5. Components, layout and design approach

**Layout:** Dynamic, asymmetric compositions with bold red blocks and geometric shapes. Use large hero images and clear visual hierarchy.

**Spacing:** Generous whitespace around key elements; compact spacing for information-dense sections.

**Corner radius:** Minimal to moderate. Use sharp or slightly rounded corners for buttons and cards.

**Buttons:** Red primary CTA with white text; secondary buttons with white background and red border.

**Cards:** White cards with subtle shadows, red accents, and clear information hierarchy.

**Motion:** Fast, energetic transitions. Use dynamic animations that convey innovation and speed.

## 6. Do's and don'ts

**Do**

Use bold red as the dominant brand color.

Incorporate geometric patterns and dynamic lines.

Prioritize modern technology imagery and energetic compositions.

**Don't**

Don't use muted or pastel colors as dominant brand colors.

Don't use overly complex or decorative typography.

Don't sacrifice readability for decorative effects.

## 7. Agent prompt guide

When generating a design in the style of Viettel: lead with the primary color `#EE0033` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (bold, innovative, patriotic, trustworthy, and dynamic.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --viettel-primary: #EE0033;
  --viettel-accent-1: #FFCC00;
  --viettel-accent-2: #F2F2F2;
  --viettel-accent-3: #000000;
}
```


## Official source and evidence limits

- [Viettel Group: Viettel announces rebranding](https://international.viettel.vn/news-detail/viettel-announces-rebranding) documents the 2021 logo and slogan update, states that red is the logo's main color, and explains the intended brand associations.

- [Viettel Group: brand page](https://viettel.com.vn/en/about-viettel/viettel-group-brand/) publishes PANTONE, CMYK, RGB and HEX values for Viettel red, three grays and black.

The announcement supports the qualitative red color family and positioning; the brand page supplies the exact values. Neither publishes a font file or a full digital design system.
