# Minza Sadiq · Intelligence, engineered.

A static portfolio for Minza Sadiq, an AI engineering intern and MSc Data Science graduate in Dubai. The Intelligence Atlas uses a programmatically drawn contour field, editorial typography, and diagrams tied to the work. The site includes 13 projects, three roles, a searchable project index, evidence-linked skills, a filtered career and education timeline, a résumé preview and a local Q&A assistant.

The stack uses React 19, strict TypeScript 6, Vite 8, a custom CSS token system, Lucide icons and self-hosted fonts. Vitest, Testing Library, Playwright and axe cover the critical interactions.

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open the Vite URL printed in the terminal. For a production build:

```sh
npm run build
npm run preview
```

The build emits `dist/`. Its second pass pre-renders the homepage and catalogue into ordinary HTML, adds structured data, and verifies configured local files. React hydrates the HTML in the browser. Case studies, résumé and assistant are separate JavaScript chunks. There is no runtime build service or server.

## Checks

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

Playwright starts the production preview itself. On a fresh Linux runner, use `npx playwright install --with-deps chromium`. A locally installed Chromium browser can be used by setting `PORTFOLIO_BROWSER` to its executable. The suite tests keyboard and reduced-motion behaviour, routes, contact and résumé visibility, all project entries, capability and timeline interactions, the assistant, and axe checks in both themes. `npm run format` applies Prettier.

To reproduce a project-site preview in PowerShell:

```powershell
$env:PORTFOLIO_BASE = '/minza-portfolio/'
npm run build
npm run test:browser
npm run preview
```

Open `http://localhost:4173/minza-portfolio/`. Remove the environment variable when returning to a root build. On POSIX shells use `export PORTFOLIO_BASE=/minza-portfolio/`. A hash such as `#project/cardiovascular-risk` opens a shareable case study without a server rewrite. Back and Forward navigate between entries.

With the dev server running, `node scripts/visual-review.mjs` captures desktop and mobile screenshots of the page, menus, case studies, résumé and assistant into the ignored `artifacts/visual/` directory. Set `PORTFOLIO_REVIEW_URL` to a production preview URL to repeat against deployment output. Pillow is only needed to regenerate the checked-in atlas and preview via `python scripts/artwork.py`. The preview generator uses local Georgia and Segoe UI fonts on Windows.

## Publish on GitHub Pages

1. Create or choose the GitHub repository you want to publish. Use `USERNAME.github.io` for an account root site or another repository name for a project site.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. Confirm Pages is enabled for the repository and plan.
3. Push the portfolio source, lockfile, `public/` and `.github/workflows/pages.yml` to the default branch. Keep the two original private source PDFs out of Git. They are already ignored.
4. In **Actions → GitHub Pages**, confirm the workflow runs, or use **Run workflow** on the default branch. Approve the `github-pages` environment if the repository requires reviewers.
5. Open the deployment URL shown in the workflow. Test a direct case study hash, résumé download and theme change there.

The workflow takes the base path and canonical URL from `configure-pages`, runs lint, TypeScript, unit/component tests and Playwright, and deploys only `dist/`. The project supports both root and subpath hosts. For a manual build, set `PORTFOLIO_BASE` and optionally `PORTFOLIO_SITE_URL` (an HTTPS site URL with the deployed path). The site URL enables absolute social metadata, the canonical tag, and `sitemap.xml`. For repository subpaths the workflow writes a local robots file, but crawlers normally use the host-root robots file. [GitHub Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Vite static deployment](https://vite.dev/guide/static-deploy.html)

## Update content

| Location                  | Responsibility                                                                          |
| ------------------------- | --------------------------------------------------------------------------------------- |
| `src/content/profile.ts`  | Name, location, positioning, contact links, résumé, optional site URL and project links |
| `src/content/projects.ts` | Stable IDs, categories, summaries, methods, diagrams, results and project limitations   |
| `src/content/journey.ts`  | Roles, education and certifications                                                     |
| `src/content/skills.ts`   | Groups and automatic project/role evidence lookup                                       |
| `src/sections/`           | Responsive page sections                                                                |
| `src/features/`           | Case studies, assistant, routing, dialogs, résumé, theme and validation                 |
| `src/styles/`             | Design variables, layouts, responsive styles and reduced motion                         |
| `src/prerender.tsx`       | Build-time HTML, SEO metadata and asset validation                                      |
| `public/`                 | Branded assets, redacted public PDF and verified images                                 |
| `tests/`                  | Unit, component, browser and accessibility checks                                       |

Configure only owner-confirmed links in `profile.ts`. LinkedIn, GitHub and email come from the supplied materials. To replace the résumé, put a publishing-safe PDF in `public/documents/` and set `resume` to its path relative to `public/`, for example `documents/minza-sadiq-resume.pdf`. Leaving `resume` undefined presents the verified career summary.

Add a project by giving it a unique stable slug and adding the content schema fields. Keep IDs unchanged once shared. Configure its confirmed URLs under `projectLinks[slug]` using `repository` and/or `demo`. For an approved screenshot add an optimised image in `public/images/` and configure `image: { path: 'images/file.webp', alt: 'A description of what the screenshot shows' }`. Add matching technology names to the project or role before adding a skill to a group. The production build validates IDs, evidence coverage, link schemes and configured local assets.

## Behaviour and privacy

The assistant searches the same structured content used by the site. It combines common question patterns with matching against project and technology terms, and attaches portfolio sources. It runs locally and keeps the latest 20 questions in session storage, if available. Clearing a conversation removes those questions. Broader questions outside the portfolio return a fallback. The assistant has no inference endpoint. Initial assets and lazily opened chunks are served by the same static host. The site does not install a service worker, so a feature opened for the first time may still need its local chunk to be fetched.

Theme defaults to the operating system preference, with the visitor’s choice saved locally. The small head script applies it before initial rendering. Reduced motion disables smooth scrolling and nonessential animation. The PDF dialog provides an HTML summary and separate open and download actions for browsers with limited embedded PDF support.

The one-page public PDF is a redacted edition of the supplied résumé. The phone number and detailed Moro Hub materials were removed, then replaced with portfolio-approved scope where appropriate. The site and public PDF use the supplied brief’s current-role positioning. Confirm the internship end date with the owner because the source résumé lists December 2026. The site uses the brief’s August 2025 MSc start date. The supplied PDF lists September 2025. JAiD Solutions is shown with a confirmed start date and no end-date claim. Some project ownership splits are unspecified. The site describes the work without assigning sole credit where the source is unclear.

Optional owner fields still open are the canonical production URL for manual builds, live project URLs and repositories, the company website, approved screenshots and availability. Obtain publishing permission before adding employer materials. Medical projects are research exhibits, and the document demonstration uses fictional records with scripted responses.
