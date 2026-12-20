import { resultsFor } from './evaluation';
import { certifications, education, experience } from './journey';
import { profile, type Profile } from './profile';
import { categories, projects, projectTiers, type Project } from './projects';
import { repositories, repositoryNames, type RepositoryName } from './repositories';
import { capabilities, evidenceFor } from './skills';
import { studies, type CaseStudy } from './studies';
import { canonicalSkill } from '../features/catalogue';

const validId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const imagePath = /^images\/[a-z0-9_-]+\.(?:webp|png|jpe?g|avif)$/i;

function isHttps(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function validateContent(
  person: Profile = profile,
  entries: readonly Project[] = projects,
  caseStudies: Record<string, CaseStudy> = studies,
) {
  const errors: string[] = [];
  const ids = new Set(entries.map(({ id }) => id));
  const mapped = new Map<RepositoryName, number>();
  if (ids.size !== entries.length) errors.push('Project IDs must be unique.');
  if (!person.name.trim() || !person.location.trim()) errors.push('Name and location are required.');
  for (const [field, url] of Object.entries({
    linkedIn: person.linkedIn,
    github: person.github,
    siteUrl: person.siteUrl,
  })) {
    if (url !== undefined && !isHttps(url)) errors.push(`Invalid URL for ${field}.`);
  }
  if (person.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(person.email))
    errors.push('Invalid email address.');
  if (person.resume && !/^documents\/[a-z0-9][a-z0-9_.-]*\.pdf$/i.test(person.resume))
    errors.push('Resume must be a public documents PDF.');
  if (person.resume && person.resumePreview) {
    const { path, width, height } = person.resumePreview;
    if (
      !imagePath.test(path) ||
      !Number.isSafeInteger(width) ||
      !Number.isSafeInteger(height) ||
      width < 1 ||
      height < 1
    )
      errors.push('Resume preview must have a public image path and positive pixel dimensions.');
  }
  for (const project of entries) {
    const { id, source } = project;
    const study = caseStudies[id];
    if (
      !validId.test(id) ||
      !project.title.trim() ||
      !project.summary.trim() ||
      !project.kind.trim() ||
      !projectTiers.includes(project.tier) ||
      !project.categories.length ||
      project.categories.some((category) => !categories.includes(category)) ||
      !project.stack.length ||
      new Set(project.stack.map(canonicalSkill)).size !== project.stack.length ||
      (project.period !== undefined &&
        !/^(?:[A-Za-z]{3,9}(?:\s*–\s*[A-Za-z]{3,9})? )?\d{4}$/.test(project.period))
    ) {
      errors.push(`Invalid project record: ${id}.`);
    }
    if (
      !study ||
      [study.problem, study.contribution, study.outcome, study.limits, study.reproduce].some(
        (item) => !item?.trim(),
      ) ||
      !study.methods.length ||
      !study.flow.tracks.length ||
      study.flow.tracks.some(({ steps }) => steps.length < 2)
    ) {
      errors.push(`Missing case study evidence or structure for ${id}.`);
    }
    if (source.kind === 'public') {
      const name = source.repository;
      if (!Object.hasOwn(repositories, name)) {
        errors.push(`Unreviewed GitHub repository for ${id}.`);
      } else {
        mapped.set(name, (mapped.get(name) ?? 0) + 1);
        if (!study?.evidence?.length) errors.push(`No public evidence files for ${id}.`);
        for (const link of study?.evidence ?? []) {
          if ('path' in link && !repositories[name].paths.includes(link.path))
            errors.push(`Unverified GitHub file for ${id}: ${link.path}.`);
          if ('href' in link && !isHttps(link.href))
            errors.push(`Invalid external evidence URL for ${id}.`);
        }
      }
    } else if (
      Object.keys(source).length !== 1 ||
      project.demo ||
      study?.evidence?.length ||
      study?.figure
    ) {
      errors.push(`Private project may not expose source, demos or assets: ${id}.`);
    }
    if (project.demo && (!project.demo.label.trim() || !isHttps(project.demo.href)))
      errors.push(`Invalid demo for ${id}.`);
    if (
      study?.figure &&
      (!imagePath.test(study.figure.path) ||
        !study.figure.alt.trim() ||
        study.figure.width < 1 ||
        study.figure.height < 1)
    )
      errors.push(`Invalid case study figure for ${id}.`);
    const metrics = new Set<string>();
    for (const group of resultsFor(id)) {
      if (!group.note.trim() || !group.metrics.length)
        errors.push(`Missing result context for ${id}.`);
      for (const metric of group.metrics) {
        if (
          metrics.has(metric.id) ||
          !validId.test(metric.id) ||
          !metric.label.trim() ||
          !metric.context.trim() ||
          !Number.isFinite(metric.value) ||
          metric.value < 0 ||
          (metric.unit === '%' && metric.value > 100) ||
          (group.scale && metric.value > group.scale)
        )
          errors.push(`Invalid result: ${id}/${metric.id}.`);
        metrics.add(metric.id);
      }
    }
    if (project.highlight && !metrics.has(project.highlight))
      errors.push(`Unknown highlight for ${id}.`);
  }
  for (const name of repositoryNames) {
    const entry = repositories[name];
    if (
      !/^[A-Za-z0-9][A-Za-z0-9-]*$/.test(name) ||
      !/^[\w.-]+(?:\/[\w.-]+)*$/.test(entry.branch) ||
      !/^[a-f0-9]{40}$/.test(entry.readmeSha) ||
      (mapped.get(name) ?? 0) !== 1
    ) {
      errors.push(`Public repository must be mapped exactly once: ${name}.`);
    }
  }
  for (const id of Object.keys(caseStudies))
    if (!ids.has(id)) errors.push(`Unused case study: ${id}.`);
  for (const entry of [...education, ...experience]) {
    if (entry.project && !ids.has(entry.project))
      errors.push(`Unknown project referenced by ${entry.id}.`);
  }
  for (const { id, href } of certifications)
    if (href && !isHttps(href)) errors.push(`Invalid credential URL for ${id}.`);
  for (const skill of Object.values(capabilities).flat()) {
    const evidence = evidenceFor(skill);
    if (!evidence.projects.length && !evidence.roles.length) errors.push(`No evidence for ${skill}.`);
  }
  return errors;
}
