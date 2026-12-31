# AIpprentice

Marketing site and research hub for AIpprentice Academy: 1-1 AI apprenticeship mentoring for professionals who intend to stay valuable as AI reshapes their work.

Production: https://aipprentice.work (static site on Vercel, no framework).

## Structure

| Path | Purpose |
|---|---|
| `index.html` | Landing page: offer, answer capsule, FAQ (FAQPage schema) |
| `about.html` | Entity page: who runs it, how it works, editorial standards |
| `guides/index.html` | Guides hub (CollectionPage + ItemList) |
| `guides/ai-job-displacement-2026.html` | Data page with cited statistics (WEF, Stanford HAI) |
| `guides/future-proof-your-career-ai.html` | 90-day plan (HowTo schema) |
| `guides/what-is-an-ai-apprenticeship.html` | Definitional page (Article + FAQPage) |
| `privacy.html`, `terms.html` | Policies (draft, pending counsel review) |
| `llms.txt`, `llms-full.txt` | Machine-readable summaries for AI answer engines |
| `sitemap.xml`, `robots.txt` | Crawl directives, AI crawlers explicitly allowed |
| `assets/site.css` | Compiled Tailwind output (committed; do not hand-edit) |
| `assets/og-aipprentice.png` | 1200x630 social card |
| `src/input.css` | Tailwind source + custom components |

## Build the CSS

Static site, one build step for styles only:

```bash
npm install
npx tailwindcss -i src/input.css -o assets/site.css --minify
```

Commit the regenerated `assets/site.css` with any markup change that adds new utility classes.

## Conventions

- Every page: canonical, OG/Twitter tags, JSON-LD, dated byline where it is content.
- `vercel.json` enables `cleanUrls`, so `about.html` serves at `/about`. Link to the clean URL.
- No em dashes in copy (house style).
- Research pages cite primary sources with the report year, and update `dateModified` when figures change.
