import { ArrowDown, ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { useState } from 'react';
import {
  categories,
  featuredProjects,
  projects,
  projectHref,
  type Category,
  type Project,
} from '../content/projects';
import { searchProjects } from '../features/catalogue';

export function SectionHeading({
  label,
  title,
  accent,
  note,
}: {
  label: string;
  title: string;
  accent?: string;
  note?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow section-kicker">
          <span />
          {label}
        </p>
        <h2>
          {title}
          {accent && (
            <>
              {' '}
              <em>{accent}</em>
            </>
          )}
        </h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

function AgenticArtwork() {
  return (
    <div className="agentic-art" aria-hidden="true">
      <div className="art-caption">
        <span>Document intelligence</span>
        <span>Conceptual flow</span>
      </div>
      <div className="agentic-map">
        <svg viewBox="0 0 540 230" className="agentic-paths" preserveAspectRatio="none" fill="none">
          <path
            d="M80 117h62m0 0c48 0 44-62 95-62h31m-126 62c48 0 44 62 95 62h31m0-124h30c49 0 47 62 96 62h56m-182 62h30c49 0 47-62 96-62"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M83 117h368" stroke="currentColor" strokeDasharray="3 7" opacity=".5" />
          <circle cx="142" cy="117" r="4" fill="currentColor" />
          <circle cx="394" cy="117" r="4" fill="currentColor" />
        </svg>
        <span className="diagram-node question">Question</span>
        <span className="diagram-node semantic">Semantic</span>
        <span className="diagram-node lexical">BM25</span>
        <span className="diagram-node cited">Cited answer</span>
      </div>
      <div className="art-footer">
        <span className="dot" /> Hybrid retrieval · verification
      </div>
    </div>
  );
}

function ClinicalArtwork({ project }: { project: Project }) {
  return (
    <div className="mini-art clinical-art" aria-hidden="true">
      <div className="art-caption">
        <span>Discrimination</span>
        <span>ROC-AUC</span>
      </div>
      {project.metrics?.slice(0, 2).map((metric) => (
        <div className="mini-measure" key={metric.label}>
          <span>{metric.label.replace(' ROC-AUC', '')}</span>
          <i>
            <b style={{ width: `${(metric.number ?? 0) * 100}%` }} />
          </i>
          <strong>{metric.value}</strong>
        </div>
      ))}
    </div>
  );
}

function LanguageArtwork({ project }: { project: Project }) {
  return (
    <div className="mini-art language-art" aria-hidden="true">
      <div className="art-caption">
        <span>Text → features → rating</span>
        <span>Five classes</span>
      </div>
      <div className="language-art-body">
        <div className="token-grid">
          <span>TF-IDF</span>
          <span>N-grams</span>
          <span>NumPy LSTM</span>
          <span>Ensemble</span>
        </div>
        <div className="language-art-metric">
          <strong>{project.metrics?.[0].value}</strong>
          <span>Validation accuracy</span>
        </div>
      </div>
    </div>
  );
}

export function Work() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>();
  const shown = searchProjects(query, category);
  return (
    <section className="section wrap work" id="work" aria-label="Selected work">
      <SectionHeading
        label="Portfolio"
        title="Selected"
        accent="work."
        note="From evidence-backed AI systems to explainable models and language research."
      />
      <div className="featured">
        {featuredProjects.map((project) => (
          <article className={`feature feature-${project.featured}`} key={project.id}>
            {project.featured === 'agentic' ? (
              <AgenticArtwork />
            ) : project.featured === 'clinical' ? (
              <ClinicalArtwork project={project} />
            ) : (
              <LanguageArtwork project={project} />
            )}
            <div className="feature-body">
              <p className="eyebrow feature-domain">{project.domain}</p>
              <h3>
                <a href={projectHref(project.id)}>
                  {project.short}
                  <ArrowUpRight size={22} />
                </a>
              </h3>
              <p>{project.summary}</p>
              {project.featured === 'agentic' && (
                <div className="tags">
                  {['RAG', 'FastAPI', 'Qdrant'].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              )}
              <a
                className="text-link"
                href={projectHref(project.id)}
                aria-label={`Read case study: ${project.short}`}
              >
                Read case study <ArrowRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="catalogue" id="catalogue">
        <div className="catalogue-title">
          <div>
            <p className="eyebrow section-kicker">
              <span />
              Project index
            </p>
            <h3>All {projects.length} projects</h3>
          </div>
          <ArrowDown size={26} aria-hidden="true" />
        </div>
        <div className="catalogue-controls">
          <div className="search">
            <Search size={20} />
            <label className="sr-only" htmlFor="project-search">
              Search projects
            </label>
            <input
              id="project-search"
              type="search"
              placeholder="Search projects or technologies"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query && (
              <button
                type="button"
                className="icon-button"
                aria-label="Clear project search"
                onClick={() => setQuery('')}
              >
                <X size={17} />
              </button>
            )}
          </div>
          <label className="select-wrap">
            <span>Category</span>
            <select
              aria-label="Project category"
              value={category ?? ''}
              onChange={(event) =>
                setCategory((event.target.value || undefined) as Category | undefined)
              }
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        <p className="result-count eyebrow" role="status">
          {shown.length} {shown.length === 1 ? 'project' : 'projects'}
        </p>
        {shown.length ? (
          <ul className="project-index">
            {shown.map((project) => (
              <li key={project.id}>
                <a href={projectHref(project.id)}>
                  <span>
                    <strong>{project.title}</strong>
                    <span className="index-summary">{project.summary}</span>
                  </span>
                  <span className="index-domain">{project.domain}</span>
                  <ArrowUpRight size={20} />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-state">
            <p>No projects match your search.</p>
            <button
              className="button secondary"
              type="button"
              onClick={() => {
                setQuery('');
                setCategory(undefined);
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
