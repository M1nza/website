import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
  Plus,
} from 'lucide-react';
import { useState } from 'react';
import { contactLinks, profile } from '../content/profile';
import { education, experience, journey } from '../content/journey';
import { projects, type Project } from '../content/projects';
import { capabilities, evidenceFor, skillApplication } from '../content/skills';
import { caseLink, homeUrl } from '../features/navigation';
import { ProjectLinks } from '../features/ProjectLinks';
import { Mark } from './Header';
import { SectionHeading } from './Work';

export function Experience() {
  return (
    <section id="experience" className="section wrap" aria-label="Professional experience">
      <SectionHeading title="Professional experience" />
      <div className="experience-list">
        {experience.map((role, index) => (
          <details key={role.id} id={role.id} open={index === 0}>
            <summary>
              <span className="role-company">
                <BriefcaseBusiness size={18} aria-hidden="true" />
                <span>{role.company}</span>
              </span>
              <span className="role-title">
                <strong>{role.title}</strong>
                <span>
                  {role.period}
                  {role.type === 'Freelance' && ' · Freelance'}
                </span>
              </span>
              <Plus className="details-plus" size={24} aria-hidden="true" />
            </summary>
            <div className="role-details">
              <p className="role-summary">{role.summary}</p>
              <ul>
                {role.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              {role.project && (
                <a
                  className="text-link"
                  {...caseLink(role.project)}
                  id={`experience-${role.project}`}
                >
                  View case study <ArrowRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="about-band" id="about" aria-label="About Minza">
      <div className="section wrap about-grid">
        <SectionHeading title="About Minza" />
        <div className="about-copy">
          {profile.about.map((item) => (
            <p key={item}>{item}</p>
          ))}
          <div className="about-links">
            <a href="#catalogue">
              <strong>{projects.length}</strong>
              <span>
                Projects in the catalogue <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </a>
            <a href="#journey">
              <GraduationCap size={29} aria-hidden="true" />
              <span>
                {education[0].title} <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

type Group = keyof typeof capabilities;
const groups = Object.keys(capabilities) as Group[];

function SkillProject({ project, skill }: { project: Project; skill: string }) {
  return (
    <li className="skill-project">
      <h4>{project.short}</h4>
      <p>{skillApplication(project, skill)}</p>
      <ProjectLinks project={project} origin="skills" />
    </li>
  );
}

export function Skills() {
  const [group, setGroup] = useState<Group>(groups[0]);
  const [skill, setSkill] = useState<string>(capabilities[groups[0]][0]);
  const evidence = evidenceFor(skill);
  return (
    <section className="section wrap" id="skills" aria-label="Capability explorer">
      <SectionHeading title="Technical skills" note="Select a skill to see where I applied it." />
      <div className="skills-board">
        <div className="skill-controls">
          <div className="skill-groups" aria-label="Capability groups">
            {groups.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={item === group}
                onClick={() => {
                  setGroup(item);
                  setSkill(capabilities[item][0]);
                }}
              >
                {item}
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="skill-tags" aria-label="Technologies">
            {capabilities[group].map((item) => (
              <button
                className="chip"
                key={item}
                type="button"
                aria-pressed={item === skill}
                onClick={() => setSkill(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="evidence-panel">
          <h3>{skill}</h3>
          <p className="sr-only" role="status">
            {evidence.projects.length} projects and {evidence.roles.length} roles for {skill}.
          </p>
          <ul className="skill-evidence-list">
            {evidence.projects.slice(0, 4).map((project) => (
              <SkillProject key={project.id} project={project} skill={skill} />
            ))}
            {evidence.roles.map((role) => (
              <li key={role.id} className="skill-project">
                <h4>
                  {role.title} · {role.company}
                </h4>
                <p>{role.summary}</p>
                <a className="text-link" href={`#${role.id}`}>
                  View experience <ArrowRight size={15} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          {evidence.projects.length > 4 && (
            <details className="more-skills" key={skill}>
              <summary>See {evidence.projects.length - 4} more projects</summary>
              <ul className="skill-evidence-list">
                {evidence.projects.slice(4).map((project) => (
                  <SkillProject key={project.id} project={project} skill={skill} />
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </section>
  );
}

const journeyFilters = ['All', 'Experience', 'Education', 'Certifications'] as const;

export function Journey() {
  const [filter, setFilter] = useState<(typeof journeyFilters)[number]>('Education');
  const entries = journey.filter(({ type }) => filter === 'All' || type === filter);
  return (
    <section className="section wrap" id="journey" aria-label="Career and education journey">
      <SectionHeading title="Education & timeline" />
      <div className="journey-layout">
        <div className="journey-filters" aria-label="Timeline filter">
          {journeyFilters.map((item) => (
            <button
              type="button"
              className="chip"
              key={item}
              aria-pressed={item === filter}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <ol className="timeline" aria-live="polite">
          {entries.map((entry) => (
            <li key={entry.id}>
              <p className="eyebrow">{entry.period}</p>
              <div>
                <h3>{entry.title}</h3>
                <p className="timeline-institution">{entry.institution}</p>
                {entry.detail && <p>{entry.detail}</p>}
                {'project' in entry && entry.project && (
                  <a
                    className="text-link"
                    {...caseLink(entry.project)}
                    id={`timeline-${entry.project}`}
                  >
                    Dissertation case study <ArrowRight size={15} aria-hidden="true" />
                  </a>
                )}
                {entry.href && (
                  <a
                    className="text-link"
                    href={entry.href}
                    target={entry.href.startsWith('https:') ? '_blank' : undefined}
                    rel={entry.href.startsWith('https:') ? 'noreferrer' : undefined}
                  >
                    {entry.type === 'Certifications' ? 'View credential' : 'View role'}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact-band" aria-label="Contact">
      <div className="wrap contact-layout">
        <div>
          <h2>Contact</h2>
          <p className="contact-note">
            For AI engineering roles, research conversations or technical collaboration.
          </p>
          <p className="contact-location">
            <MapPin size={15} aria-hidden="true" />
            {profile.location}
          </p>
        </div>
        <div className="contact-links">
          {contactLinks().map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('https:') ? '_blank' : undefined}
              rel={href.startsWith('https:') ? 'noreferrer' : undefined}
            >
              {label}
              <ArrowUpRight size={21} aria-hidden="true" />
            </a>
          ))}
          <a href="#resume" id="contact-resume">
            View résumé <ArrowUpRight size={21} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer({ staticPage = false }: { staticPage?: boolean }) {
  const href = `${staticPage ? homeUrl : ''}#top`;
  return (
    <footer className="footer wrap">
      <a className="brand" href={href}>
        <Mark />
        {profile.name}
      </a>
      <p>Artificial Intelligence & Data Science</p>
      <a className="text-link" href={href}>
        {staticPage ? 'Portfolio home' : 'Back to top'} <ArrowUp size={16} aria-hidden="true" />
      </a>
    </footer>
  );
}
