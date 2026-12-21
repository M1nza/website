import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Link2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { resultsFor } from '../content/evaluation';
import { assetUrl } from '../content/profile';
import type { Project } from '../content/projects';
import { repositoryFile } from '../content/repositories';
import { studies } from '../content/studies';
import { relatedProjects } from './catalogue';
import { caseLink, homeUrl, projectPageUrl, returnToCatalogue } from './navigation';
import { ProjectLinks } from './ProjectLinks';
import { CaseFlow, ResultFigure } from './ProjectVisual';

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

const demoStages = [
  'Question',
  'Document access',
  'Candidate excerpts',
  'Evidence synthesis',
  'Verification',
  'Cited answer',
];

function RetrievalDemo() {
  const [selection, setSelection] = useState(0);
  const [stage, setStage] = useState(0);
  const current = samples[selection];
  return (
    <section className="detail-demo" aria-labelledby="retrieval-demo-title">
      <h3 id="retrieval-demo-title">Follow the evidence</h3>
      <p>Synthetic walkthrough. The documents, retrieval steps and answers are scripted.</p>
      <div className="demo-questions">
        {samples.map(({ question }, index) => (
          <button
            key={question}
            className="chip"
            type="button"
            aria-pressed={selection === index}
            onClick={() => {
              setSelection(index);
              setStage(0);
            }}
          >
            {question}
          </button>
        ))}
      </div>
      <div className="demo-output" aria-live="polite">
        <p className="eyebrow">
          {stage + 1}/{demoStages.length} · {demoStages[stage]}
        </p>
        {stage === 0 && <p>{current.question}</p>}
        {stage === 1 && (
          <p>The example scopes the question to the documents the reader can access.</p>
        )}
        {stage >= 2 && (
          <ul>
            {current.evidence.map(({ source, excerpt }) => (
              <li key={source}>
                <strong>{source}</strong>
                <span>{excerpt}</span>
              </li>
            ))}
          </ul>
        )}
        {stage === 3 && (
          <p>Compare the excerpts and identify any part of the question without evidence.</p>
        )}
        {stage === 4 && (
          <p>Check that every factual claim in the answer is supported by one of the excerpts.</p>
        )}
        {stage === 5 && <p className="demo-answer">{current.answer}</p>}
      </div>
      <button
        className="button secondary"
        type="button"
        onClick={() => setStage((stage + 1) % demoStages.length)}
      >
        {stage === demoStages.length - 1 ? 'Restart example' : 'Next stage'}{' '}
        <ArrowRight size={16} aria-hidden="true" />
      </button>
    </section>
  );
}

function LanguageDemo() {
  const [review, setReview] = useState('The coffee was good but the service was slow.');
  const tokens = review.toLocaleLowerCase().match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? [];
  const bigrams = tokens.slice(1).map((token, index) => `${tokens[index]} ${token}`);
  return (
    <section className="detail-demo" aria-labelledby="language-demo-title">
      <h3 id="language-demo-title">From text to features</h3>
      <p>
        Try this local tokeniser to see tokens and adjacent pairs. It illustrates preprocessing and
        outputs no rating prediction.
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
  );
}

const reading = {
  'Field notes': ['Atlas', 'Index', 'Brief'],
  'Research digest': ['Index', 'Brief'],
  'Release memo': ['Atlas', 'Brief', 'Log'],
};
const documents = Object.keys(reading) as (keyof typeof reading)[];

function ReaderOverlap() {
  const [selection, setSelection] = useState<keyof typeof reading>('Field notes');
  const readers = new Set(reading[selection]);
  const matches = documents
    .filter((name) => name !== selection)
    .map((name) => ({
      name,
      overlap: new Set(reading[name].filter((reader) => readers.has(reader))).size,
    }))
    .sort((a, b) => b.overlap - a.overlap);
  return (
    <section className="detail-demo" aria-labelledby="reader-demo-title">
      <h3 id="reader-demo-title">Shared readership</h3>
      <p>
        Choose a document to rank the others by the number of distinct readers in common in this
        synthetic dataset.
      </p>
      <div className="demo-questions">
        {documents.map((doc) => (
          <button
            className="chip"
            type="button"
            key={doc}
            aria-pressed={selection === doc}
            onClick={() => setSelection(doc)}
          >
            {doc}
          </button>
        ))}
      </div>
      <ul className="overlap-results" aria-live="polite">
        {matches.map(({ name, overlap }) => (
          <li key={name}>
            <span>{name}</span>
            <strong>
              {overlap} shared {overlap === 1 ? 'reader' : 'readers'}
            </strong>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CopyProjectLink({ id }: { id: string }) {
  const [status, setStatus] = useState('');
  const [manual, setManual] = useState('');
  async function copy() {
    const link = new URL(projectPageUrl(id), window.location.href).href;
    try {
      await navigator.clipboard.writeText(link);
      setStatus('Project link copied.');
    } catch {
      setManual(link);
      setStatus('Select the project link to copy it.');
    }
  }
  return (
    <div className="copy-project">
      <button className="button secondary" type="button" onClick={copy}>
        {status && !manual ? (
          <Check size={17} aria-hidden="true" />
        ) : (
          <Link2 size={17} aria-hidden="true" />
        )}
        Copy project link
      </button>
      {manual && (
        <input
          aria-label="Shareable project link"
          value={manual}
          readOnly
          onFocus={(event) => event.target.select()}
        />
      )}
      {status && (
        <p className="copy-status" role="status">
          {status}
        </p>
      )}
    </div>
  );
}

function jumpToSection(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const section = document.getElementById(id);
  if (!section) return;
  event.preventDefault();
  section.scrollIntoView({ block: 'start' });
  section.focus({ preventScroll: true });
}

export function ProjectDetail({
  project,
  standalone = false,
}: {
  project: Project;
  standalone?: boolean;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!standalone) heading.current?.focus({ preventScroll: true });
  }, [standalone]);
  const study = studies[project.id];
  const groups = resultsFor(project.id);
  const repository = project.source.kind === 'public' ? project.source.repository : undefined;
  const related = relatedProjects(project);
  const nav = [
    ['overview', 'Overview'],
    ['implementation', 'Implementation'],
    ['results', 'Results'],
    ...(repository ? [['evidence', 'Technical evidence']] : []),
    ['limitations', 'Scope and reproduction'],
  ] as const;

  return (
    <article
      className={`case-page case-${project.visual ?? 'standard'}`}
      aria-labelledby="case-heading"
    >
      <header className="case-hero">
        <div className="wrap case-hero-inner">
          <a
            className="text-link case-back"
            href={`${standalone ? homeUrl : ''}#catalogue`}
            onClick={standalone ? undefined : returnToCatalogue}
          >
            <ArrowLeft size={18} aria-hidden="true" /> Back to projects
          </a>
          <p className="eyebrow case-type">
            {project.kind}
            {project.period && ` · ${project.period}`}
          </p>
          <h1 id="case-heading" ref={heading} tabIndex={-1}>
            {project.title}
          </h1>
          <p className="case-summary">{project.summary}</p>
          <p className="case-contribution">{study.contribution}</p>
          <div className="case-actions">
            <ProjectLinks project={project} detail />
            <CopyProjectLink id={project.id} />
          </div>
        </div>
      </header>
      <div className="wrap case-layout">
        <aside className="case-sidebar">
          <nav aria-label="Case study sections">
            <p className="eyebrow">On this page</p>
            {nav.map(([id, label]) => (
              <a
                key={id}
                href={`${standalone ? '' : projectPageUrl(project.id)}#case-${id}`}
                onClick={standalone ? undefined : (event) => jumpToSection(event, `case-${id}`)}
              >
                {label}
              </a>
            ))}
          </nav>
        </aside>
        <div className="case-content">
          <section className="case-section" id="case-overview" tabIndex={-1}>
            <h2>Overview</h2>
            <p>{study.problem}</p>
            <ul className="tags case-stack" aria-label="Technologies and methods">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="case-section" id="case-implementation" tabIndex={-1}>
            <h2>Implementation</h2>
            <CaseFlow flow={study.flow} />
            <div className="case-methods">
              {study.methods.map(({ title, points }) => (
                <div key={title}>
                  <h3>{title}</h3>
                  {points.map((point) => (
                    <p key={point}>{point}</p>
                  ))}
                </div>
              ))}
            </div>
            {project.id === 'healthcare-agentic-intelligence' && <RetrievalDemo />}
            {project.id === 'review-rating-classification' && <LanguageDemo />}
            {project.id === 'document-tracker' && <ReaderOverlap />}
          </section>
          <section className="case-section" id="case-results" tabIndex={-1}>
            <h2>{groups.length ? 'Results' : 'Outcome'}</h2>
            <p>{study.outcome}</p>
            {groups.map((group) => (
              <ResultFigure key={group.title} group={group} />
            ))}
          </section>
          {repository && (
            <section className="case-section" id="case-evidence" tabIndex={-1}>
              <h2>Technical evidence</h2>
              <ul className="case-evidence-list">
                <li>
                  <a href={repositoryFile(repository, 'README.md')} target="_blank" rel="noreferrer">
                    Repository README <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </li>
                {study.evidence?.map((item) => (
                  <li key={item.label}>
                    <a
                      href={'path' in item ? repositoryFile(repository, item.path) : item.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {item.label}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              {study.figure && (
                <figure className="case-original-figure">
                  <img
                    src={assetUrl(study.figure.path)}
                    alt={study.figure.alt}
                    width={study.figure.width}
                    height={study.figure.height}
                    loading="lazy"
                  />
                  <figcaption>{study.figure.caption}</figcaption>
                </figure>
              )}
            </section>
          )}
          <section className="case-section" id="case-limitations" tabIndex={-1}>
            <h2>Scope and reproduction</h2>
            <p>{study.limits}</p>
            <p>{study.reproduce}</p>
          </section>
          {related.length > 0 && (
            <section className="case-section">
              <h2>Related work</h2>
              <ul className="case-evidence-list">
                {related.map((item) => (
                  <li key={item.id}>
                    <a {...caseLink(item.id)} id={`related-${item.id}`}>
                      {item.short}
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <a
            className="text-link case-back"
            href={`${standalone ? homeUrl : ''}#catalogue`}
            onClick={standalone ? undefined : returnToCatalogue}
          >
            <ArrowLeft size={18} aria-hidden="true" /> Back to projects
          </a>
        </div>
      </div>
    </article>
  );
}
