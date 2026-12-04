# Contributing

Contributions that improve source quality, accuracy and practical
interoperability are welcome.

## Ground rules

1. **Attach evidence to each changed value.** Add a direct URL to an
   official guideline, official brand asset, or official public product
   page. Include the access date when the source can change.
2. **Distinguish evidence from interpretation.** Use `official` for a
   value stated in a current official source, `observed` for a value
   measured from an official public interface, and `approximate` for a
   value sampled or reconstructed from a cited source. Use `unverified`
   only for existing entries that still need research.
3. **Mark computed values.** Use `derived` for values calculated by this
   repository and `repo-default` for generic defaults such as spacing,
   type scales, radius and shadow values.
4. **Update all representations.** Keep the brand guide, per-brand DTCG
   JSON, CSS, Tailwind export, example, palette card and manifest in sync.
5. **Do not commit official logos or traced artwork.** Brand names and
   trademarks remain the property of their owners.
6. Preserve Vietnamese diacritics and keep descriptions concise.

## Adding or correcting a brand

- Use the eight-section structure in an existing file under `brands/`.
- Record the source URL and evidence status in the relevant token's
  `$extensions.vn.source` and `$extensions.vn.source_urls`.
- Regenerate or update the CSS and Tailwind exports and the palette card.
- Update `tokens/index.json` and the README index/gallery if adding a brand.
- Run both validators before opening a pull request.

## Review expectations

A reviewer should be able to open the cited source and independently
confirm the changed value or understand why it is approximate. A claim
without evidence must remain marked `unverified`; do not upgrade its
status based only on another file in this repository.
