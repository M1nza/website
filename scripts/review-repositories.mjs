import { readFile } from 'node:fs/promises';

const owner = 'M1nza';
const expected = JSON.parse(
  await readFile(new URL('../src/content/repositories.json', import.meta.url), 'utf8'),
);
const api = 'https://api.github.com';
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'M1nza-portfolio-review' };

async function github(path) {
  const response = await fetch(api + path, { headers, signal: AbortSignal.timeout(15_000) });
  if (!response.ok) {
    const reset = response.headers.get('x-ratelimit-reset');
    const detail =
      response.headers.get('x-ratelimit-remaining') === '0'
        ? `rate limit resets at ${new Date(Number(reset) * 1000).toISOString()}`
        : 'check availability and permissions';
    throw new Error(`HTTP ${response.status}: ${detail}`);
  }
  return response.json();
}

try {
  const owned = [];
  for (let page = 1; ; page += 1) {
    const batch = await github(`/users/${owner}/repos?type=owner&per_page=100&page=${page}`);
    owned.push(...batch);
    if (batch.length < 100) break;
  }
  const publicProjects = owned.filter(
    (repo) =>
      repo.owner.login === owner &&
      repo.visibility === 'public' &&
      repo.name.toLowerCase() !== owner.toLowerCase(),
  );
  const changes = [];
  const unavailable = [];
  for (const repo of publicProjects) {
    if (!Object.hasOwn(expected, repo.name)) changes.push(`New public repository: ${repo.name}`);
  }
  for (const [name, reviewed] of Object.entries(expected)) {
    const repo = publicProjects.find((item) => item.name === name);
    if (!repo) {
      changes.push(`Missing from the public owner inventory: ${name}`);
      continue;
    }
    if (repo.default_branch !== reviewed.branch)
      changes.push(`Default branch changed: ${name} → ${repo.default_branch}`);
    if ((repo.description ?? '') !== reviewed.description)
      changes.push(`Description changed: ${name}`);
    if (repo.archived || repo.fork) changes.push(`Repository status requires review: ${name}`);
    const base = `/repos/${owner}/${encodeURIComponent(name)}`;
    const ref = encodeURIComponent(repo.default_branch);
    try {
      const readme = await github(`${base}/readme?ref=${ref}`);
      if (readme.sha !== reviewed.readmeSha) changes.push(`README changed: ${name} → ${readme.sha}`);
      if (readme.path !== 'README.md') changes.push(`README path changed: ${name} → ${readme.path}`);
      const tree = await github(`${base}/git/trees/${ref}?recursive=1`);
      if (tree.truncated) throw new Error('Git tree truncated');
      const files = new Set(tree.tree.filter(({ type }) => type === 'blob').map(({ path }) => path));
      for (const path of reviewed.paths)
        if (!files.has(path)) changes.push(`Evidence path moved or missing: ${name}/${path}`);
    } catch (error) {
      unavailable.push(`${name}: ${error.message}`);
      if (error.message.includes('rate limit')) break;
    }
  }
  console.log(
    `Reviewed ${Object.keys(expected).length} mapped entries against ${publicProjects.length} public projects.`,
  );
  for (const message of changes) console.log(`Review: ${message}`);
  for (const message of unavailable) console.log(`Unverified: ${message}`);
  if (changes.length || unavailable.length) {
    console.log(
      'The checked-in snapshot was preserved. Review any changes alongside the published evidence before editing it.',
    );
    process.exitCode = unavailable.length ? 2 : 1;
  } else {
    console.log('All reviewed repository metadata and evidence paths match GitHub.');
  }
} catch (error) {
  console.error(
    `Repository inventory unavailable: ${error.message}. The checked-in snapshot was preserved.`,
  );
  process.exitCode = 2;
}
