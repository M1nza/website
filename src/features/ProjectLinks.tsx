import { ArrowRight, ArrowUpRight, BookOpen, GitFork, LockKeyhole } from 'lucide-react';
import type { Project } from '../content/projects';
import { repositoryFile, repositoryUrl } from '../content/repositories';
import { caseLink } from './navigation';

export function RepositoryStatus({ project }: { project: Project }) {
  if (project.source.kind === 'public') return null;
  return (
    <span className="private-source">
      <LockKeyhole size={14} aria-hidden="true" /> Private repository
    </span>
  );
}

export function ProjectLinks({
  project,
  detail = false,
  origin,
}: {
  project: Project;
  detail?: boolean;
  origin?: string;
}) {
  const repository = project.source.kind === 'public' ? project.source.repository : undefined;
  const kind = detail ? 'button secondary' : 'project-link';
  return (
    <div className={`project-links${detail ? ' detail-links' : ''}`}>
      {!detail && (
        <a
          className="project-link case-link"
          {...caseLink(project.id)}
          id={origin ? `${origin}-${project.id}` : undefined}
          aria-label={`View case study: ${project.short}`}
        >
          View case study <ArrowRight size={16} aria-hidden="true" />
        </a>
      )}
      {repository ? (
        <a
          className={kind}
          href={repositoryUrl(repository)}
          target="_blank"
          rel="noreferrer"
          aria-label={`GitHub repository: ${project.short}`}
        >
          <GitFork size={16} aria-hidden="true" /> GitHub repository
        </a>
      ) : (
        <RepositoryStatus project={project} />
      )}
      {repository && detail && (
        <a
          className={kind}
          href={repositoryFile(repository, 'README.md')}
          target="_blank"
          rel="noreferrer"
        >
          <BookOpen size={16} aria-hidden="true" /> README
        </a>
      )}
      {project.demo && (
        <a className={kind} href={project.demo.href} target="_blank" rel="noreferrer">
          {project.demo.label} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
