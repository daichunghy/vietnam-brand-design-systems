# Interactive brand gallery

A static, dependency-free browser interface over the repository's existing
DTCG token files, brand guides, palette cards and worked examples.

## Preview locally

From the repository root:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/gallery/>.

The gallery reads `tokens/index.json` and the per-brand token files at
runtime. It does not duplicate or rewrite token values.

## GitHub Pages

The `.github/workflows/deploy-pages.yml` workflow assembles a clean static
site from this folder and the required repository assets. After this change
is merged into `main`, set **Settings → Pages → Build and deployment →
Source → GitHub Actions** once. Subsequent pushes to `main` deploy the
gallery automatically.

The gallery can also be served directly from the repository at
`/gallery/`; its asset paths adapt to either route.
