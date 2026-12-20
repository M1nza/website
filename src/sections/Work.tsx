import { Search, X } from 'lucide-react';
import { useState } from 'react';
import {
  categories,
  featuredProjects,
  projects,
  projectTiers,
  type Category,
  type Project,
  type ProjectTier,
} from '../content/projects';
import { formatMetric, resultsFor } from '../content/evaluation';
import { searchProjects } from '../features/catalogue';
import { ProjectLinks } from '../features/ProjectLinks';
import { ProjectVisual } from '../features/ProjectVisual';

export function SectionHeading({ title, note }: { title: string; note?: string }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

function FeatureCard({ project }: { project: Project }) {
  const group = resultsFor(project.id).find(({ metrics }) =>
    metrics.some(({ id }) => id === project.highlight),
  );
  const metric = group?.metrics.find(({ id }) => id === project.highlight);
  return (
    <article className={`feature feature-${project.visual}`}>
      <div className="feature-visual">
        <ProjectVisual project={project} />
      </div>
      <div className="feature-body">
        <p className="eyebrow feature-domain">{project.kind}</p>
        <h3>{project.short}</h3>
        <p>{project.summary}</p>
        {metric && project.visual !== 'clinical' && project.visual !== 'language' && (
          <p className="feature-result">
            <strong>{formatMetric(metric)}</strong> {metric.label.toLowerCase()} ·{' '}
            {project.visual === 'anemia' ? 'tabular dataset' : group?.kind}
          </p>
        )}
        <div className="tags" aria-label="Key technologies">
          {project.stack.slice(0, 4).map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <ProjectLinks project={project} origin="feature" />
      </div>
    </article>
  );
}

const tierLabels: Record<ProjectTier, string> = {
  Featured: 'Selected projects',
  Project: 'Project case studies',
  'Earlier work': 'Earlier & supporting work',
};

export function Work() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>();
  const [tier, setTier] = useState<ProjectTier>();
  const shown = searchProjects(query, category, tier);
  const filtered = Boolean(query.trim() || category || tier);
  function clear() {
    setQuery('');
    setCategory(undefined);
    setTier(undefined);
  }
  return (
    <section className="section wrap work" id="work" aria-label="Projects">
      <SectionHeading title="Selected work" />
      <div className="featured">
        {featuredProjects.map((project) => (
          <FeatureCard project={project} key={project.id} />
        ))}
      </div>
      <section className="catalogue" id="catalogue" aria-labelledby="catalogue-heading">
        <div className="catalogue-title">
          <h2 id="catalogue-heading">Project catalogue</h2>
        </div>
        <div className="catalogue-controls">
          <label className="search-control">
            <span>Search projects</span>
            <span className="search">
              <Search size={19} aria-hidden="true" />
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Title, technology or repository"
              />
            </span>
          </label>
          <label className="select-wrap">
            <span>Discipline</span>
            <select
              aria-label="Project category"
              value={category ?? ''}
              onChange={(event) =>
                setCategory(categories.find((item) => item === event.target.value))
              }
            >
              <option value="">All disciplines</option>
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="select-wrap">
            <span>Collection</span>
            <select
              aria-label="Project collection"
              value={tier ?? ''}
              onChange={(event) => setTier(projectTiers.find((item) => item === event.target.value))}
            >
              <option value="">All projects</option>
              <option value="Featured">Selected work</option>
              <option value="Project">Standard projects</option>
              <option value="Earlier work">Earlier & supporting</option>
            </select>
          </label>
        </div>
        <div className="catalogue-status">
          <p className="result-count" role="status">
            {shown.length} {shown.length === 1 ? 'project' : 'projects'}
            {filtered && ` of ${projects.length}`}
          </p>
          {filtered && (
            <button className="text-link clear-filters" type="button" onClick={clear}>
              <X size={16} aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>
        {shown.length ? (
          projectTiers.map((collection) => {
            const items = shown.filter((project) => project.tier === collection);
            if (!items.length) return null;
            return (
              <div className="project-collection" key={collection}>
                <h3>{tierLabels[collection]}</h3>
                <ul className="project-index">
                  {items.map((project) => (
                    <li key={project.id} className="index-row">
                      <div className="index-copy">
                        <h4>{project.short}</h4>
                        <p>{project.summary}</p>
                        <span className="index-discipline">{project.categories[0]}</span>
                      </div>
                      <ProjectLinks project={project} origin="catalogue" />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })
        ) : (
          <div className="empty-state">
            <p>No projects match your search.</p>
            <p>
              Try a broader term such as Python, NLP or dashboards, or clear the selected filters.
            </p>
          </div>
        )}
      </section>
    </section>
  );
}
