# Vietjet Air

> Aviation, Low-cost Airlines, Travel.. Energetic, youthful, playful, approachable, adventurous, and value-driven.

## 1. Visual theme and overview

The logo is a distinctive, custom-lettered wordmark rather than a conventional icon-and-text combination. Its visual identity combines energetic red with yellow accents, dynamic aircraft liveries, travel photography, playful promotional graphics, and high-contrast advertising compositions. The original identity was designed around a young, imaginative, friendly, and inspiring airline personality.

**Brand personality:** Energetic, youthful, playful, approachable, adventurous, and value-driven.

## 2. Color palette and roles

| Color | Hex | Role |
|---|---|---|
| Primary | `#EC2029` | Primary brand color: headers, primary buttons, key surfaces |
| Vietjet Yellow | `#FFC20E` | Accent |
| White | `#FFFFFF` | Accent |
| Dark Gray | `#333333` | Accent |
| White / neutrals | `#FFFFFF` | Backgrounds, cards, breathing room |

Primary `#EC2029` is `observed` on the [official website](https://www.vietjetair.com/) (2026-12-25), captured from the dominant opaque pixel colour (94%) of the logo192.png app icon. The same site sets meta theme-color to #D91A21. The other palette tokens remain `unverified`. See [docs/PROVENANCE.md](../docs/PROVENANCE.md) and [the source registry](../research/sources.json).

## 3. Typography

**Direction:** Custom-drawn wordmark. Closest alternatives: Source Sans 3, Open Sans, or Arial. Use bold, slightly condensed sans-serif typography for promotional headlines.

**Primary:** Custom-drawn Vietjet logotype. It should never be replaced with a standard font.

**Secondary:** No publicly verified corporate typeface. Recommended fallback: Open Sans or Source Sans 3.

**Weights:** Regular (400) for informational text, Semibold (600) for navigation, Bold (700) and ExtraBold (800) for promotional headlines.

**Headline treatment:** Large, bold, high-impact headlines. Short promotional phrases can use uppercase lettering.

**Body treatment:** Neutral sans-serif, medium line height, clear readability for flight information, conditions, and promotional details.

**Type scale:** Strong contrast between promotional headlines, fare prices, section headings, and supporting information. Avoid too many competing text sizes.

**Spacing:** Slightly tight headline tracking; normal or generous body tracking.

## 4. Imagery

**Photography style:** High-energy commercial aviation photography. Use bright, natural lighting, expressive passengers, flight attendants, aircraft, travel destinations, and candid moments. Favor dynamic compositions over static corporate portraits.

**Illustration style:** Playful, colorful, campaign-driven illustrations. Seasonal promotions can use humorous characters, travel-related visual metaphors, and expressive graphic elements.

**Iconography:** Simple, recognizable airline pictograms for baggage, destinations, check-in, boarding, seating, and onboard services. Favor consistent line weight and minimal detail.

**Recurring motifs:** Aircraft silhouettes, flight paths, diagonal movement, red and yellow color blocks, travel destinations, and energetic human expressions.

**Visual treatment:** Strong red overlays, bright highlights, and high-contrast photography. Images should feel optimistic and accessible rather than exclusive or luxurious.

## 5. Components, layout and design approach

**Layout:** Dynamic compositions, asymmetric image placement, diagonal visual movement, and large red promotional surfaces.

**Spacing:** Medium spacing with compact information blocks when communicating fares and promotions.

**Corner radius:** Minimal to moderate. Use rounded buttons and cards, but avoid making the entire interface excessively soft.

**Buttons:** Red primary CTA with white text; yellow for secondary promotional emphasis.

**Cards:** White surfaces, clear pricing hierarchy, concise travel information, and visible booking actions.

**Motion:** Fast, energetic transitions. Flight-path animations, horizontal movement, and short promotional transitions are suitable.

## 6. Do's and don'ts

**Do**

Preserve the red-and-yellow identity in prominent visual areas.

Use real travel and aviation photography with energetic human subjects.

Make fares, destinations, and booking actions immediately recognizable.

**Don't**

Don't use luxury-airline visual language dominated by dark gold and black.

Don't introduce excessive decorative gradients or unrelated colors.

Don't sacrifice fare readability for promotional effects.

Evidence: The original identity agency describes the brand as joyful, imaginative, and inspiring, with a custom-drawn logotype, bright red, yellow accents, and photography-led campaigns.

## 7. Agent prompt guide

When generating a design in the style of Vietjet Air: lead with the primary color `#EC2029` on key surfaces and primary buttons, use the accent colors sparingly for highlights, follow the typography and imagery direction in this file, keep the personality (energetic, youthful, playful, approachable, adventurous, and value-driven.) in every copy and layout choice, and never substitute another brand's palette. Load `tokens/tokens.css` for exact values.

## 8. Tokens

```css
:root {
  --vietjet-primary: #EC2029;
  --vietjet-accent-1: #FFC20E;
  --vietjet-accent-2: #FFFFFF;
  --vietjet-accent-3: #333333;
}
```
