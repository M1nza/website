import { readFile, stat, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { renderToString } from 'react-dom/server';
import { App } from './app';
import { contactLinks, profile } from './content/profile';
import { projects, projectHref } from './content/projects';
import { education, experience } from './content/journey';
import { validateContent } from './features/catalogue';

const issues = validateContent();
if (issues.length) throw new Error(issues.join('\n'));
const output = resolve('dist');
const htmlPath = resolve(output, 'index.html');
const html = await readFile(htmlPath, 'utf8');
const files = [
  profile.resume,
  profile.resume ? profile.resumePreview?.path : undefined,
  'images/social-preview.png',
  'images/intelligence-atlas.webp',
  ...Object.values(profile.projectLinks).map((link) => link?.image?.path),
].filter((path): path is string => Boolean(path));
for (const path of files) {
  if (!(await stat(resolve(output, path))).isFile()) throw new Error(`Missing public file: ${path}`);
}

const configuredUrl = process.env.PORTFOLIO_SITE_URL || profile.siteUrl;
const site = configuredUrl
  ? new URL(configuredUrl.endsWith('/') ? configuredUrl : `${configuredUrl}/`)
  : undefined;
if (site && (site.protocol !== 'https:' || site.search || site.hash))
  throw new Error('Use an HTTPS site URL without a query or hash.');
const asset = (path: string) =>
  site ? new URL(path, site).href : `${import.meta.env.BASE_URL}${path}`;
const escape = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const schema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  ...(site ? { url: site.href } : {}),
  jobTitle: experience[0].title,
  worksFor: { '@type': 'Organization', name: experience[0].company },
  alumniOf: education.map(({ institution }) => ({
    '@type': 'CollegeOrUniversity',
    name: institution,
  })),
  homeLocation: { '@type': 'Place', name: profile.location },
  sameAs: contactLinks()
    .filter(({ href }) => href.startsWith('https://'))
    .map(({ href }) => href),
  subjectOf: projects.map((project) => ({
    '@type': 'CreativeWork',
    name: project.title,
    description: project.summary,
    ...(site ? { url: new URL(projectHref(project.id), site).href } : {}),
  })),
};
const metadata = [
  `<meta property="og:image" content="${escape(asset('images/social-preview.png'))}">`,
  '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
  `<meta name="twitter:image" content="${escape(asset('images/social-preview.png'))}">`,
  ...(site
    ? [
        `<link rel="canonical" href="${escape(site.href)}"><meta property="og:url" content="${escape(site.href)}">`,
      ]
    : []),
  `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`,
].join('\n');
await writeFile(
  htmlPath,
  html
    .replace('<!-- portfolio-metadata -->', () => metadata)
    .replace('<!-- portfolio-ssg -->', () => renderToString(<App />)),
);
if (site) {
  const sitemap = new URL('sitemap.xml', site).href;
  await writeFile(
    resolve(output, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escape(site.href)}</loc></url></urlset>\n`,
  );
  await writeFile(resolve(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${sitemap}\n`);
}
console.log(`Prerendered the portfolio with ${projects.length} searchable projects.`);
