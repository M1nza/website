# Minza Sadiq · AI Engineering Portfolio

A React and TypeScript portfolio that connects project case studies, professional experience and technical skills. The site includes a searchable project catalogue, direct links to case studies, a résumé preview and a browser-based portfolio Q&A assistant.

[Visit the live portfolio](https://m1nza.github.io/website/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/portfolio-dark.webp">
  <img src="docs/assets/portfolio-light.webp" alt="Portfolio homepage with project navigation, introductory text and the interactive contour atlas">
</picture>

## Architecture

```mermaid
flowchart LR
    A["Typed project and career content"] --> B["React views and portfolio Q&A"]
    A --> C["Build-time HTML and asset validation"]
    B --> C
    C --> D["Vite output in dist"]
    D --> E["GitHub Pages"]
    E --> F["Hydrated catalogue and lazy-loaded dialogs"]
```

| Path | Responsibility |
| --- | --- |
| [src/content/](src/content/) | Profile, case studies, timeline and skill evidence |
| [src/features/](src/features/) | Catalogue search, hash navigation, Q&A, theme and dialogs |
| [src/prerender.tsx](src/prerender.tsx) | Build-time HTML, metadata and local asset checks |
| [public/](public/) | Static visual assets and published résumé |
| [tests/](tests/) | Vitest, Testing Library, Playwright and axe checks |

Vite builds the client and pre-render entry point. The pre-render pass writes searchable HTML and metadata. React hydrates the page in the browser and loads case studies, the résumé and the assistant on demand. The assistant uses rules and matches against the local portfolio content, attaching links to its sources. The site has no inference endpoint and stores recent questions in session storage when available.

## Run and validate

Use Node.js 24, matching the Pages workflow.

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

Playwright starts the production preview and exercises project routes, keyboard interactions and accessibility in both themes. Set `PORTFOLIO_BROWSER` to use an existing Chromium binary. Use `npm run preview` to open the production build yourself.

## GitHub Pages

The [Pages workflow](.github/workflows/pages.yml) builds on the default branch, runs lint, type checking and tests, and uploads only `dist/`. It obtains the repository base path and canonical URL from GitHub Pages. For a manual subpath build, set `PORTFOLIO_BASE=/website/` in the shell before building. Optionally set `PORTFOLIO_SITE_URL` to the deployed HTTPS URL to generate canonical metadata and a sitemap. A hash route such as `#project/cardiovascular-risk` opens a case study directly without a server rewrite.

## Maintain the content

Edit [projects.ts](src/content/projects.ts) for case studies and [profile.ts](src/content/profile.ts) for verified links and résumé settings. Keep existing project slugs stable to preserve shared links. Add approved images under `public/images/` and configure the image path and alternative text in the project entry.
