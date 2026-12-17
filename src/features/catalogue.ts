import { categories, projects, type Category, type Project } from '../content/projects';
import { profile, type Profile } from '../content/profile';
import { capabilities, evidenceFor } from '../content/skills';

export function normalise(value: string) {
  return value
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9+#.]+/g, ' ')
    .trim();
}

export function searchProjects(query: string, category?: Category) {
  const terms = normalise(query).split(/\s+/).filter(Boolean);
  return projects.filter((project) => {
    if (category && !project.categories.includes(category)) return false;
    const text = normalise(
      [
        project.title,
        project.domain,
        project.summary,
        ...project.categories,
        ...project.stack,
        ...project.approach,
      ].join(' '),
    );
    return terms.every((term) => text.includes(term));
  });
}

export function relatedProjects(project: Project) {
  return projects
    .filter((candidate) => candidate.id !== project.id)
    .map((candidate) => ({
      candidate,
      weight:
        candidate.categories.filter((item) => project.categories.includes(item)).length * 2 +
        candidate.stack.filter((item) => item !== 'Python' && project.stack.includes(item)).length,
    }))
    .filter(({ weight }) => weight > 0)
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 3)
    .map(({ candidate }) => candidate);
}

export function validateContent(person: Profile = profile) {
  const errors: string[] = [];
  const ids = new Set(projects.map(({ id }) => id));
  if (ids.size !== projects.length) errors.push('Project IDs must be unique.');
  if (!person.name.trim() || !person.location.trim()) errors.push('Name and location are required.');
  for (const [field, url] of Object.entries({
    linkedIn: person.linkedIn,
    github: person.github,
    siteUrl: person.siteUrl,
    jaidWebsite: person.jaidWebsite,
  })) {
    if (url !== undefined && !isHttps(url)) errors.push(`Invalid URL for ${field}.`);
  }
  if (person.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(person.email))
    errors.push('Invalid email address.');
  if (person.resume && !/^documents\/[a-zA-Z0-9][a-zA-Z0-9_.-]*\.pdf$/i.test(person.resume))
    errors.push('Resume must be a public documents PDF.');
  if (person.resume && person.resumePreview) {
    const { path, width, height } = person.resumePreview;
    if (
      !/^images\/[a-z0-9_-]+\.(?:webp|png|jpe?g|avif)$/i.test(path) ||
      !Number.isInteger(width) ||
      !Number.isInteger(height) ||
      width < 1 ||
      height < 1
    )
      errors.push('Resume preview must have a public image path and positive pixel dimensions.');
  }
  for (const [id, links] of Object.entries(person.projectLinks)) {
    if (!ids.has(id)) errors.push(`Unknown project link ID ${id}.`);
    for (const url of [links?.repository, links?.demo])
      if (url && !isHttps(url)) errors.push(`Invalid project URL for ${id}.`);
    if (
      links?.image &&
      (!/^images\/[a-z0-9_-]+\.(?:webp|png|jpe?g|avif)$/i.test(links.image.path) ||
        !links.image.alt.trim())
    )
      errors.push(`Invalid project image for ${id}.`);
  }
  for (const project of projects) {
    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.id) ||
      !project.pipeline.length ||
      !project.summary ||
      !project.categories.length ||
      project.categories.some((category) => !categories.includes(category))
    ) {
      errors.push(`Invalid project record ${project.id}.`);
    }
  }
  for (const skill of Object.values(capabilities).flat()) {
    const evidence = evidenceFor(skill);
    if (!evidence.projects.length && !evidence.roles.length) errors.push(`No evidence for ${skill}.`);
  }
  return errors;
}

function isHttps(value: string) {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}
