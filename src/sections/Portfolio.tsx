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
import { featuredProjects, projectHref, projects } from '../content/projects';
import { capabilities, evidenceFor } from '../content/skills';
import { Mark } from './Header';
import { SectionHeading } from './Work';

export function Experience() {
  return (
    <section id="experience" className="section wrap" aria-label="Professional experience">
      <SectionHeading
        label="Professional experience"
        title="Systems in"
        accent="practice."
        note="AI engineering, product development and the work of keeping software useful."
      />
      <div className="experience-list">
        {experience.map((role, index) => (
          <details key={role.id} id={role.id} open={index === 0}>
            <summary>
              <span className="role-company">
                <BriefcaseBusiness size={18} />
                <span>{role.company}</span>
              </span>
              <span className="role-title">
                <strong>{role.title}</strong>
                <span>
                  {role.period} · {role.type}
                </span>
              </span>
              <Plus className="details-plus" size={24} />
            </summary>
            <div className="role-details">
              <p className="role-summary">{role.summary}</p>
              <ul>
                {role.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              <div className="tags">
                {role.technologies.slice(0, 9).map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              {index === 0 && (
                <a className="text-link" href={projectHref(featuredProjects[0].id)}>
                  Explore the public case study <ArrowRight size={16} />
                </a>
              )}
              {role.id === 'jaid-solutions' && profile.jaidWebsite && (
                <a className="text-link" href={profile.jaidWebsite} target="_blank" rel="noreferrer">
                  Company website <ArrowUpRight size={16} />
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
        <SectionHeading label="About me" title="Research meets" accent="engineering." />
        <div className="about-copy">
          {profile.about.map((item) => (
            <p key={item}>{item}</p>
          ))}
          <div className="about-links">
            <a href="#catalogue">
              <strong>{projects.length}</strong>
              <span>
                Technical projects <ArrowUpRight size={15} />
              </span>
            </a>
            <a href="#journey">
              <GraduationCap size={30} />
              <span>
                {education[0].title} <ArrowUpRight size={15} />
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

export function Skills() {
  const [group, setGroup] = useState<Group>(groups[0]);
  const [skill, setSkill] = useState<string>(capabilities[groups[0]][0]);
  const evidence = evidenceFor(skill);
  return (
    <section className="section wrap" id="skills" aria-label="Capability explorer">
      <SectionHeading
        label="Capability explorer"
        title="Skills, with"
        accent="evidence."
        note="Select a technology to see where I’ve put it to work."
      />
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
                <ArrowRight size={15} />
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
        <div className="evidence-panel" aria-live="polite">
          <p className="eyebrow section-kicker">
            <span />
            Portfolio evidence
          </p>
          <h3>{skill}</h3>
          {evidence.projects.map((item) => (
            <a key={item.id} href={projectHref(item.id)}>
              {item.short} <ArrowUpRight size={17} />
            </a>
          ))}
          {evidence.roles.map((role) => (
            <a key={role.id} href={`#${role.id}`}>
              {role.title} · {role.company} <ArrowUpRight size={17} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const journeyFilters = ['All', 'Experience', 'Education', 'Certifications'] as const;

export function Journey() {
  const [filter, setFilter] = useState<(typeof journeyFilters)[number]>('All');
  const entries = journey.filter(({ type }) => filter === 'All' || type === filter);
  return (
    <section className="section wrap" id="journey" aria-label="Career and education journey">
      <SectionHeading label="Career & education" title="The" accent="journey." />
      <div className="journey-layout">
        <div className="journey-filters" aria-label="Journey filter">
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
                  <a className="text-link" href={projectHref(entry.project)}>
                    Dissertation case study <ArrowRight size={15} />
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
                    <ArrowUpRight size={15} />
                  </a>
                )}
                {'credential' in entry && entry.credential && (
                  <p className="credential">Credential ID {entry.credential}</p>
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
          <p className="eyebrow section-kicker">
            <span />
            Contact
          </p>
          <h2>
            Let’s get <em>in touch.</em>
          </h2>
          <p className="contact-note">
            For AI engineering roles, research conversations or technical collaboration.
          </p>
          {profile.availability && <p className="contact-note">{profile.availability}</p>}
          <p className="contact-location">
            <MapPin size={15} />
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
              <ArrowUpRight size={21} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer wrap">
      <a className="brand" href="#top">
        <Mark />
        {profile.name}
      </a>
      <p>AI Engineering · Dubai, UAE</p>
      <a className="text-link" href="#top">
        Back to top <ArrowUp size={16} />
      </a>
    </footer>
  );
}
