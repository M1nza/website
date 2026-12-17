import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { assetUrl, profile } from '../content/profile';
import { projectHref, type Project } from '../content/projects';
import { relatedProjects } from './catalogue';

const samples = [
  {
    question: 'Which sites have extended hours?',
    evidence: [
      { source: 'A · Clinic opening guide', excerpt: 'North Clinic opens until 20:00 on Tuesdays.' },
      {
        source: 'B · Evening services notice',
        excerpt: 'Central Clinic opens until 19:00 on Thursdays.',
      },
    ],
    answer:
      'North Clinic has extended hours on Tuesday until 20:00 [A]. Central Clinic has extended hours on Thursday until 19:00 [B].',
  },
  {
    question: 'Is weekend imaging available?',
    evidence: [
      {
        source: 'C · Imaging schedule',
        excerpt: 'Imaging is scheduled Monday through Friday. Weekend availability is not recorded.',
      },
    ],
    answer:
      'The imaging schedule lists weekday services only. It contains no confirmation of weekend imaging [C].',
  },
];

function Pipeline({ steps }: { steps: string[] }) {
  return (
    <ol className="pipeline">
      {steps.map((step, index) => (
        <li key={step}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          {step}
          {index < steps.length - 1 && <ArrowDown size={16} aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}

function RetrievalDemo({ steps }: { steps: string[] }) {
  const [selected, setSelected] = useState(0);
  const [stage, setStage] = useState(0);
  const current = samples[selected];

  return (
    <section className="detail-block demo">
      <p className="eyebrow section-kicker">
        <span />
        Synthetic portfolio demonstration
      </p>
      <h3>Follow the evidence</h3>
      <p>
        Explore a preset question against fictional documents, with scripted retrieval and responses.
      </p>
      <div className="demo-questions">
        {samples.map((sample, index) => (
          <button
            type="button"
            className="chip"
            aria-pressed={selected === index}
            key={sample.question}
            onClick={() => {
              setSelected(index);
              setStage(0);
            }}
          >
            {sample.question}
          </button>
        ))}
      </div>
      <div className="demo-output" aria-live="polite">
        <p className="eyebrow">
          <span className="dot" />
          {steps[stage]}
        </p>
        {stage === 0 && <p>{current.question}</p>}
        {stage === 1 && (
          <p>The example checks document access and identifies the evidence the question asks for.</p>
        )}
        {stage >= 2 && (
          <ul>
            {current.evidence.map((item) => (
              <li key={item.source}>
                <strong>{item.source}</strong>
                <span>{item.excerpt}</span>
              </li>
            ))}
          </ul>
        )}
        {stage === 3 && (
          <p>The example combines relevant excerpts and identifies gaps in coverage.</p>
        )}
        {stage === 4 && (
          <p>
            <CheckCircle2 size={16} /> The preset response is checked against the cited excerpts.
          </p>
        )}
        {stage === 5 && <p className="demo-answer">{current.answer}</p>}
      </div>
      <button
        className="button secondary"
        type="button"
        onClick={() => setStage((stage + 1) % steps.length)}
      >
        {stage === steps.length - 1 ? 'Restart example' : 'Next stage'} <ArrowRight size={16} />
      </button>
    </section>
  );
}

function ResearchVisual({ project }: { project: Project }) {
  const metrics = project.metrics ?? [];
  return (
    <figure className="detail-figure research-visual">
      <figcaption>
        <h3>Discrimination by research task</h3>
        <p>Reported ROC-AUC on a common 0–1 scale. The tasks concern different outcomes.</p>
      </figcaption>
      <div className="research-bars">
        {metrics.slice(0, 2).map(({ label, value, number }) => (
          <div className="research-row" key={label}>
            <p>
              {label} <strong>{value}</strong>
            </p>
            <div className="research-track" aria-hidden="true">
              <span style={{ width: `${(number ?? 0) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="research-axis" aria-hidden="true">
        <span>0</span>
        <span>0.5</span>
        <span>1.0</span>
      </div>
      <div className="result-metrics">
        {metrics.slice(2).map((metric) => (
          <div key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

function LanguageDemo({ project }: { project: Project }) {
  const [review, setReview] = useState('The coffee was good but the service was slow.');
  const tokens = review.toLocaleLowerCase().match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? [];
  const bigrams = tokens.slice(1).map((token, index) => `${tokens[index]} ${token}`);
  return (
    <>
      <figure className="detail-figure language-visual">
        <figcaption>
          <h3>Review dataset and validation</h3>
          <p>Labelled training reviews and unlabelled test reviews from the original project.</p>
        </figcaption>
        <div className="result-metrics">
          {project.metrics?.slice(1).map((metric) => (
            <div key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
        <div className="dataset-track" aria-hidden="true">
          <i />
          <i />
        </div>
        <p className="validation-result">
          <strong>{project.metrics?.[0].value}</strong> {project.metrics?.[0].label}
        </p>
      </figure>
      <section className="detail-block demo">
        <p className="eyebrow section-kicker">
          <span />
          Illustrative text processing
        </p>
        <h3>From text to features</h3>
        <p>
          The local tokeniser shows words and adjacent word pairs. The original trained classifiers do
          not run here.
        </p>
        <label className="review-input">
          Sample review
          <textarea
            maxLength={180}
            value={review}
            onChange={(event) => setReview(event.target.value)}
            rows={2}
          />
        </label>
        <div className="token-output">
          <div>
            <strong>Tokens</strong>
            <p>{tokens.join(' · ') || 'Enter a sample review.'}</p>
          </div>
          <div>
            <strong>Bigrams</strong>
            <p>{bigrams.join(' · ') || 'Enter at least two words.'}</p>
          </div>
        </div>
      </section>
    </>
  );
}

const reading = {
  'Field notes': ['Atlas', 'Index', 'Brief'],
  'Research digest': ['Index', 'Brief'],
  'Release memo': ['Atlas', 'Brief', 'Log'],
};
function ReaderOverlap() {
  const [selection, setSelection] = useState<keyof typeof reading>('Field notes');
  const matches = Object.entries(reading)
    .filter(([name]) => name !== selection)
    .map(([name, readers]) => ({
      name,
      overlap: reading[selection].filter((reader) => readers.includes(reader)).length,
    }))
    .sort((a, b) => b.overlap - a.overlap);
  return (
    <section className="detail-block demo">
      <p className="eyebrow section-kicker">
        <span />
        Synthetic reader relationships
      </p>
      <h3>Shared readership</h3>
      <div className="demo-questions">
        {Object.keys(reading).map((doc) => (
          <button
            type="button"
            className="chip"
            key={doc}
            aria-pressed={selection === doc}
            onClick={() => setSelection(doc as keyof typeof reading)}
          >
            {doc}
          </button>
        ))}
      </div>
      <ul className="overlap-results" aria-live="polite">
        {matches.map(({ name, overlap }) => (
          <li key={name}>
            <span>{name}</span>
            <strong>{overlap} shared readers</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const links = profile.projectLinks[project.id];
  return (
    <article className={`case-study case-${project.featured ?? 'index'}`}>
      <header className="case-header">
        <p className="eyebrow feature-domain">
          {project.domain} <span> / </span> {project.period}
        </p>
        <h2>{project.title}</h2>
        <p>{project.summary}</p>
        {project.contribution && <p className="contribution">{project.contribution}</p>}
        {(links?.repository || links?.demo) && (
          <div className="hero-actions">
            {links.repository && (
              <a
                className="button secondary"
                href={links.repository}
                target="_blank"
                rel="noreferrer"
              >
                Repository <ArrowUpRight size={16} />
              </a>
            )}
            {links.demo && (
              <a className="button secondary" href={links.demo} target="_blank" rel="noreferrer">
                Project demo <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        )}
      </header>
      {project.featured === 'clinical' && <ResearchVisual project={project} />}
      {project.featured === 'agentic' && (
        <section className="detail-block architecture">
          <p className="eyebrow section-kicker">
            <span />
            Conceptual architecture
          </p>
          <h3>From question to cited response</h3>
          <Pipeline steps={project.pipeline} />
        </section>
      )}
      {project.featured === 'language' && <LanguageDemo project={project} />}
      <section className="detail-block">
        <h3>Problem and motivation</h3>
        <p>{project.problem}</p>
      </section>
      <section className="detail-block">
        <h3>Technical approach</h3>
        <ul>
          {project.approach.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {project.featured !== 'agentic' && <Pipeline steps={project.pipeline} />}
      </section>
      {project.featured === 'agentic' && <RetrievalDemo steps={project.pipeline} />}
      {project.id === 'document-tracker' && <ReaderOverlap />}
      <section className="detail-block">
        <h3>Outcome</h3>
        <p>{project.outcome}</p>
        {project.metrics && !project.featured && (
          <div className="result-metrics">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        )}
      </section>
      <section className="detail-block limits">
        <h3>Scope and limitations</h3>
        <p>{project.limits}</p>
      </section>
      {links?.image && (
        <figure className="detail-figure">
          <img src={assetUrl(links.image.path)} alt={links.image.alt} loading="lazy" />
        </figure>
      )}
      <section className="detail-block">
        <h3>Technologies</h3>
        <div className="tags">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>
      <section className="detail-block related">
        <h3>Related case studies</h3>
        {relatedProjects(project).map((item) => (
          <a key={item.id} href={projectHref(item.id)}>
            {item.short}
            <ArrowUpRight size={17} />
          </a>
        ))}
      </section>
    </article>
  );
}
