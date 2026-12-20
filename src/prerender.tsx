import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { renderToString } from 'react-dom/server';
import { App } from './app';
import { contactLinks, profile } from './content/profile';
import { projects, type Project } from './content/projects';
import { education } from './content/journey';
import { repositoryUrl } from './content/repositories';
import { studies } from './content/studies';
import { validateContent } from './content/validate';
import { ProjectDetail } from './features/ProjectDetail';

const issues = validateContent();
if (issues.length) throw new Error(issues.join('\n'));
const output = resolve('dist');
const htmlPath = resolve(output, 'index.html');
const template = await readFile(htmlPath, 'utf8');
const fonts = (await readdir(resolve(output, 'assets'))).filter((name) =>
  /^(?:manrope-latin-wght-normal|instrument-serif-latin-400-normal)-.+\.woff2$/.test(name),
);
const files = [
  profile.resume,
  profile.resume ? profile.resumePreview?.path : undefined,
  'images/social-preview.png',
  ...Object.values(studies).map((study) => study.figure?.path),
].filter((path): path is string => Boolean(path));
for (const path of files) {
  if (!(await stat(resolve(output, path))).isFile()) throw new Error(`Missing public file: ${path}`);
}

const configuredUrl = process.env.PORTFOLIO_SITE_URL || profile.siteUrl;
const site = configuredUrl
  ? new URL(configuredUrl.endsWith('/') ? configuredUrl : `${configuredUrl}/`)
  : undefined;
if (
  site &&
  (site.protocol !== 'https:' || site.search || site.hash || site.username || site.password)
)
  throw new Error('Use an HTTPS site URL without a query or hash.');

const escape = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const asset = (path: string) =>
  site ? new URL(path, site).href : `${import.meta.env.BASE_URL}${path}`;
const projectPath = (project: Project) => `projects/${project.id}/`;
const siteTitle = `${profile.name} — ${profile.discipline}`;
const siteDescription =
  'Minza Sadiq is an MSc Data Science graduate in Dubai. Explore AI engineering, explainable machine learning, NLP and software case studies with source code and research evidence.';
const caseSchema = (project: Project) => ({
  '@type': 'CreativeWork',
  name: project.title,
  description: project.summary,
  url: asset(projectPath(project)),
  keywords: project.stack.join(', '),
  ...(project.source.kind === 'public' ? { citation: repositoryUrl(project.source.repository) } : {}),
});

function metadata(project?: Project) {
  const title = project ? `${project.short} — ${profile.name}` : siteTitle;
  const description = project?.summary ?? siteDescription;
  const url = site ? asset(project ? projectPath(project) : '') : undefined;
  const schema = project
    ? { '@context': 'https://schema.org', ...caseSchema(project) }
    : {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profile.name,
        description,
        ...(url ? { url } : {}),
        alumniOf: education.map(({ institution }) => ({
          '@type': 'CollegeOrUniversity',
          name: institution,
        })),
        homeLocation: { '@type': 'Place', name: profile.location },
        sameAs: contactLinks()
          .filter(({ href }) => href.startsWith('https://'))
          .map(({ href }) => href),
        subjectOf: projects.map(caseSchema),
      };
  return [
    ...fonts.map(
      (font) =>
        `<link rel="preload" href="${escape(import.meta.env.BASE_URL + 'assets/' + font)}" as="font" type="font/woff2" crossorigin>`,
    ),
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    `<meta property="og:type" content="${project ? 'article' : 'website'}">`,
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:image" content="${escape(asset('images/social-preview.png'))}">`,
    '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="Minza Sadiq · Artificial Intelligence &amp; Data Science · Dubai, UAE">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${escape(title)}">`,
    `<meta name="twitter:description" content="${escape(description)}">`,
    `<meta name="twitter:image" content="${escape(asset('images/social-preview.png'))}">`,
    ...(url
      ? [
          `<link rel="canonical" href="${escape(url)}"><meta property="og:url" content="${escape(url)}">`,
        ]
      : []),
    `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n');
}

function document(project?: Project) {
  const markup = project ? (
    <App staticProject={project} staticDetail={<ProjectDetail project={project} standalone />} />
  ) : (
    <App />
  );
  return template
    .replace(/<!-- portfolio-meta-start -->[\s\S]*?<!-- portfolio-meta-end -->/, () =>
      metadata(project),
    )
    .replace(
      '<div id="root">',
      project ? `<div id="root" data-project-id="${escape(project.id)}">` : '<div id="root">',
    )
    .replace('<!-- portfolio-ssg -->', () => renderToString(markup));
}

await writeFile(htmlPath, document());
for (const project of projects) {
  const directory = resolve(output, projectPath(project));
  await mkdir(directory, { recursive: true });
  await writeFile(resolve(directory, 'index.html'), document(project));
}
if (site) {
  const urls = ['', ...projects.map(projectPath)]
    .map((path) => `<url><loc>${escape(asset(path))}</loc></url>`)
    .join('\n');
  await writeFile(
    resolve(output, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  await writeFile(
    resolve(output, 'robots.txt'),
    `User-agent: *\nAllow: /\nSitemap: ${asset('sitemap.xml')}\n`,
  );
}
console.log(`Prerendered a searchable homepage and ${projects.length} case study pages.`);
