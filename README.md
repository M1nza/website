# Minza Sadiq · Artificial Intelligence & Data Science

Minza’s portfolio presents AI engineering, data science research and software projects. The catalogue covers 19 public GitHub repositories and a public-safe case study of private professional work. The earlier static portfolio is listed separately from the current React and TypeScript site. [Visit the portfolio](https://m1nza.github.io/website/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/portfolio-dark.webp">
  <img src="docs/assets/portfolio-light.webp" alt="Portfolio homepage with Minza Sadiq’s introduction and project spotlight">
</picture>

## Run and verify

Use Node.js 24, matching the GitHub Pages workflow.

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run typecheck
npm test
npm run validate:content
npm run build
npx playwright install chromium
npm run test:browser
```

Playwright starts the production preview. Set `PORTFOLIO_BROWSER` to use an existing Chromium executable. The tests cover project and evidence links, catalogue state across navigation, static case pages, résumé and assistant behaviour, accessibility and responsive layouts.

With the site running, use `node scripts/visual-review.mjs` to capture the homepage, selected cases and key interactions in both themes and screen sizes. Set `PORTFOLIO_REVIEW_URL` to use the production preview or deployed site. The captures go to `artifacts/visual/`.

## Maintain project content

| Source                                                                      | What to update                                                                                          |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [projects.ts](src/content/projects.ts)                                      | Project IDs, summaries, repository classification, collections, categories and technology associations |
| [studies.ts](src/content/studies.ts)                                        | Implementation, limitations, reproducibility and source paths                                          |
| [evaluation.ts](src/content/evaluation.ts)                                  | Numeric results, evaluation split, units and qualifications                                            |
| [repositories.json](src/content/repositories.json)                          | Reviewed public repository branches, README revisions and evidence paths                               |
| [journey.ts](src/content/journey.ts) and [profile.ts](src/content/profile.ts) | Career, education, credentials, contact links and résumé assets                                        |

Keep project IDs stable. Public entries reference a single reviewed repository record. GitHub links are constructed from its name, branch and verified file paths. Private entries show a source restriction without a GitHub link. Add approved images under `public/images/` and include their dimensions, source caption and alternative text.

Run `npm run review:repositories` for an optional public GitHub check. It reports inventory, metadata, README or evidence path changes for review without writing to project content. Confirm a change against the implementation before updating the snapshot or case study. The site, production build and local content tests use the checked-in snapshot and require no GitHub API access.

The assistant searches the same local catalogue, studies and results. It constructs answers with rules, supplies source links and uses the open case study or the latest project discussed to interpret follow-up questions. It stores up to 20 recent questions and their project context in session storage.

## GitHub Pages

The [Pages workflow](.github/workflows/pages.yml) validates and deploys only `dist/`. Vite builds and hydrates React. The build pre-renders the homepage and a static page for every case study under `projects/<id>/`, with per-page metadata and sitemap entries.

Legacy routes such as `#project/cardiovascular-risk` still open the same cases and support Back and Forward. Because URL fragments are handled in the browser, crawlers and social previews see homepage metadata for legacy links. The case study’s **Copy project link** control uses its canonical static page, where section links have their own shareable fragments. Both route forms work on GitHub Pages without server rewrites.

For a local project-site build, set `PORTFOLIO_BASE=/website/` before running `npm run build`. The workflow provides `PORTFOLIO_BASE` and `PORTFOLIO_SITE_URL` from Pages. Run `npm run preview` and open the printed project-site URL. The portfolio uses the same deployment at [m1nza.github.io/website](https://m1nza.github.io/website/).
