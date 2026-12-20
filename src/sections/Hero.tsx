import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  GitFork,
  MapPin,
  ScanLine,
  TextSearch,
} from 'lucide-react';
import { formatMetric, resultsFor } from '../content/evaluation';
import { education, experience } from '../content/journey';
import { contactLinks, profile } from '../content/profile';
import { featuredProjects, projects } from '../content/projects';
import { repositoryNames } from '../content/repositories';
import { caseLink } from '../features/navigation';

const spotlight = [
  { id: 'healthcare-agentic-intelligence', label: 'Agentic AI', Icon: GitFork },
  { id: 'cardiovascular-risk', label: 'Explainable ML', Icon: ScanLine },
  { id: 'review-rating-classification', label: 'Applied NLP', Icon: TextSearch },
] as const;

export function Hero() {
  return (
    <section className="hero wrap" id="top" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="eyebrow hero-location">
          <MapPin size={15} aria-hidden="true" />
          {profile.location}
        </p>
        <h1 id="hero-heading">{profile.name}</h1>
        <p className="hero-discipline">{profile.discipline}</p>
        <p className="hero-description">{profile.intro}</p>
        <div className="hero-credentials">
          <a href="#journey">
            <strong>{education[0].title}</strong>
            <span>{education[0].institution}</span>
          </a>
          <a href="#moro-hub">
            <strong>{experience[0].title}</strong>
            <span>
              {experience[0].company} · {experience[0].period}
            </span>
          </a>
        </div>
        <div className="hero-actions">
          <a className="button primary" href="#work">
            Explore my work <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a className="button secondary" href="#resume" id="hero-resume">
            <FileText size={17} aria-hidden="true" />
            {profile.resume ? 'View résumé' : 'Career summary'}
          </a>
        </div>
        <div className="hero-socials" aria-label="Professional profiles">
          {contactLinks()
            .filter(({ label }) => label !== 'Email')
            .map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer">
                {label} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
        </div>
      </div>
      <aside className="hero-evidence" aria-labelledby="hero-evidence-title">
        <div className="hero-evidence-head">
          <h2 id="hero-evidence-title">Project spotlight</h2>
          <span className="eyebrow">{repositoryNames.length} public repos</span>
        </div>
        <ol className="hero-spotlights">
          {spotlight.map(({ id, label, Icon }) => {
            const project = featuredProjects.find((item) => item.id === id);
            if (!project) return null;
            const metric = resultsFor(id)
              .flatMap((group) => group.metrics)
              .find(({ id }) => id === project.highlight);
            return (
              <li key={id}>
                <a {...caseLink(id)} id={`spotlight-${id}`}>
                  <span className="spotlight-icon">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className="spotlight-copy">
                    <span className="eyebrow">{label}</span>
                    <strong>{project.short}</strong>
                    <span className="spotlight-result">
                      {metric
                        ? `${formatMetric(metric)} · ${metric.label} (historical)`
                        : 'On-premises retrieval and verification'}
                    </span>
                  </span>
                  <ArrowUpRight size={20} className="spotlight-arrow" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ol>
        <a className="hero-index text-link" href="#catalogue">
          Browse all {projects.length} projects <ArrowDown size={16} aria-hidden="true" />
        </a>
      </aside>
    </section>
  );
}
