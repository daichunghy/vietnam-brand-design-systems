# Phúc Long

> Tea, Coffee, Café Chain, Food & Beverage, Retail.. Heritage-rich, passionate, welcoming, authentic, and quality-focused.

## 1. Visual theme and overview

The logo combines a distinctive symbol with a rounded, customized Space Grotesk-inspired wordmark. The design system uses two primary greens, supplemented by warm orange, red, brown, and pastel tones. Its graphic language incorporates flowing motifs inspired by water, chat-box-inspired frames, tea and coffee references, and friendly product illustrations.

**Brand personality:** Heritage-rich, passionate, welcoming, authentic, and quality-focused.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#035F1D` | Primary brand color: headers, primary buttons, key surfaces |
| Tea Gold | `#C9A227` | Accent |
| Cream | `#F5EFE6` | Accent |
| White | `#FFFFFF` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Primary `#035F1D` is `observed` on the [official website](https://phuclong.com.vn/vi) (2026-12-25), captured from the --primary CSS custom property in the computed style of :root. The site favicon uses #025F1F. The other palette tokens remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** 

The publicly circulated Phúc Long brand guideline provides a relatively detailed typography system. Its provenance should be verified against an original corporate brand book before treating it as authoritative.

Primary display: Space Grotesk.

Secondary/body: Montserrat.

Packaging and poster accent: SVN-Freude.

Space Grotesk weights:

Light (300)

Regular (400)

Medium (500)

Semibold (600)

Bold (700)

Montserrat weights: Light (300), Regular (400), Semibold (600), and Bold (700).

SVN-Freude: Decorative display typography for selected packaging and poster applications.

**Headline treatment:** Space Grotesk Bold for primary headlines and Medium for subtitles.

**Body treatment:** Montserrat Regular for long-form content and supporting descriptions.

Note treatment: Montserrat Light Italic.

Documented type scale: The guideline's A4 example uses a 50pt headline, 30pt and 20pt subtitles, 10pt body, and 9pt notes.

Typography behavior: Strong distinction between geometric sans-serif headlines and more decorative packaging typography.

## 4. Imagery

**Photography style:** Tea leaves, tea gardens, brewed tea, coffee preparation, beverages, and product photography.

Lifestyle photography: Friends sharing drinks, café experiences, and everyday social interactions.

Lighting: Natural, bright, and fresh. Use close-up shots to communicate beverage texture and ingredient quality.

**Illustration style:** Botanical illustrations, leaves, tea-related objects, and friendly communication graphics.

**Iconography:** Tea preparation icons, brewing instructions, product categories, and in-store service pictograms.

**Recurring motifs:** 

Flowing graphic elements inspired by water and movement.

Leaf and leaf-vein patterns.

Hand-shaped elements integrated into the cup symbol.

Chat-box shapes and three-dot conversational motifs.

**Visual treatment:** Fresh, natural, friendly, and heritage-oriented.

## 5. Components, layout and design approach

**Layout:** Natural, flowing compositions combining green surfaces, product photography, and graphic motifs.

**Spacing:** Medium-to-generous spacing, especially around logos and graphic elements.

**Corner radius:** Moderate rounding for cards and promotional components.

**Buttons:** Green primary buttons with white text; orange and other approved palette colors for promotional accents.

**Cards:** Clean product cards with beverage photography and short descriptions.

Components: Tea categories, coffee categories, brewing instructions, packaging information, and social-media promotional elements.

**Motion:** Smooth flowing transitions inspired by water movement. Use subtle movement in graphic patterns.

## 6. Do's and don'ts

**Do**

Preserve the distinctive green palette.

Use botanical and beverage-related imagery.

Apply Space Grotesk and Montserrat according to their intended hierarchy.

**Don't**

Don't use unrelated botanical illustrations.

Don't use SVN-Freude for long paragraphs or technical information.

Don't distort the flowing graphic motif or apply arbitrary gradients.

Evidence: The publicly accessible Phúc Long guidelines document specifies the typography system, six-color palette, flowing graphic motif, and icon applications. The source is a third-party-hosted guideline rather than a verified corporate download.

## 7. Agent prompt guide

When generating a design in the style of Phúc Long: lead with the primary color `#035F1D` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (heritage-rich, passionate, welcoming, authentic, and quality-focused.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --phuc-long-primary: #035F1D;
  --phuc-long-accent-1: #C9A227;
  --phuc-long-accent-2: #F5EFE6;
  --phuc-long-accent-3: #FFFFFF;
}
```
