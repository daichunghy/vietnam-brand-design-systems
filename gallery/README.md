# Interactive brand gallery

A static, dependency-free browser atlas over the repository's existing
DTCG token files, brand guides, palette cards and worked examples.

The directory links to dedicated brand study pages and a side-by-side
comparison view. Study pages include source-aware token inspection, a
separate panel for source-backed brand claims and their limitations, a
contrast calculator, a constructed sector-specific UI specimen, full guide
rendering, AI-agent prompt copying and CSS/JSON/Tailwind exports. The
source registry at `research/sources.json` is loaded at runtime and included
in the GitHub Pages artifact.

## Preview locally

From the repository root:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/gallery/>. For example, open
<http://localhost:8000/gallery/brand.html?brand=techcombank> for a brand
study or select two or three systems in the directory to compare them.

The gallery reads `tokens/index.json` and the per-brand token files at
runtime. It does not duplicate or rewrite token values. The directory accepts
Vietnamese search terms with or without accents (for example, `the gioi di dong`);
results keep their original Vietnamese spelling.

## GitHub Pages

The `.github/workflows/deploy-pages.yml` workflow assembles a clean static
site from this folder and the required repository assets. After this change
is merged into `main`, set **Settings → Pages → Build and deployment →
Source → GitHub Actions** once. Subsequent pushes to `main` deploy the
gallery automatically.

The gallery can also be served directly from the repository at
`/gallery/`. To verify both layouts locally, assemble Pages into an empty
output directory and run the asset routing tests:

```bash
python3 scripts/build_pages.py _site
node gallery/asset-root.test.cjs _site
```
