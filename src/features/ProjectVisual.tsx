import type { CSSProperties } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Braces,
  Database,
  FileCheck2,
  GitFork,
  Layers3,
  ScanLine,
} from 'lucide-react';
import { formatMetric, resultsFor, type ResultGroup } from '../content/evaluation';
import { type Project } from '../content/projects';
import { type CaseStudy } from '../content/studies';

const resultKinds = {
  'historical held-out': 'Historical held-out results',
  'historical validation': 'Historical validation results',
  'historical functional': 'Historical functional results',
  dataset: 'Dataset',
  method: 'Method',
} as const;

export function ResultFigure({ group, compact = false }: { group: ResultGroup; compact?: boolean }) {
  return (
    <figure className={`result-figure${compact ? ' result-compact' : ''}`}>
      <figcaption>
        {compact ? <span className="eyebrow">{group.title}</span> : <h3>{group.title}</h3>}
        <span className="result-source">{resultKinds[group.kind]}</span>
      </figcaption>
      {group.scale === undefined ? (
        <dl className="metric-grid">
          {group.metrics.map((metric) => (
            <div key={metric.id}>
              <dt>{metric.label}</dt>
              <dd>
                <strong>{formatMetric(metric)}</strong>
                <span>{metric.context}</span>
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <>
          <ul className="result-bars">
            {group.metrics.map((metric) => (
              <li key={metric.id}>
                <div className="result-bar-label">
                  <span>
                    {metric.label}
                    {!compact && <small>{metric.context}</small>}
                  </span>
                  <strong>{formatMetric(metric)}</strong>
                </div>
                <div className="result-track" aria-hidden="true">
                  <span style={{ width: `${(metric.value / (group.scale ?? 1)) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <div className="result-axis" aria-hidden="true">
            {[0, group.scale / 2, group.scale].map((value) => (
              <span key={value}>
                {value.toLocaleString('en-US')}
                {group.scale === 100 ? '%' : ''}
              </span>
            ))}
          </div>
        </>
      )}
      {!compact && <p className="result-note">{group.note}</p>}
    </figure>
  );
}

export function CaseFlow({ flow }: { flow: CaseStudy['flow'] }) {
  return (
    <figure className="case-flow">
      <figcaption>
        <h3>{flow.title}</h3>
        {flow.note && <p>{flow.note}</p>}
      </figcaption>
      {flow.tracks.map(({ label, steps }) => (
        <div className="flow-track" key={label ?? steps[0]}>
          {label && <h4>{label}</h4>}
          <ol style={{ '--steps': steps.length } as CSSProperties}>
            {steps.map((step, index) => (
              <li key={step}>
                {step}
                {index < steps.length - 1 && (
                  <span className="flow-arrow" aria-hidden="true">
                    <ArrowRight size={15} />
                    <ArrowDown size={15} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </figure>
  );
}

export function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === 'clinical')
    return <ResultFigure group={resultsFor(project.id)[0]} compact />;
  if (project.visual === 'language') {
    const group = resultsFor(project.id)[1];
    return (
      <ResultFigure
        group={{
          ...group,
          title: 'Classical models & NumPy LSTM',
          metrics: [group.metrics[0], group.metrics[3]],
        }}
        compact
      />
    );
  }
  if (project.visual === 'retrieval') {
    return (
      <figure className="retrieval-map">
        <figcaption className="eyebrow">
          <GitFork size={17} aria-hidden="true" /> Conceptual retrieval workflow
        </figcaption>
        <div className="retrieval-grid">
          <div className="retrieval-input">Scoped query</div>
          <span className="retrieval-wire" aria-hidden="true" />
          <div className="retrieval-lanes">
            <span>Semantic</span>
            <span>BM25</span>
          </div>
          <span className="retrieval-wire" aria-hidden="true" />
          <div className="retrieval-merge">Fuse ranks</div>
        </div>
        <div className="retrieval-release">
          <FileCheck2 size={19} aria-hidden="true" /> Verify evidence before returning citations
        </div>
      </figure>
    );
  }
  if (project.visual === 'anemia') {
    return (
      <figure className="mini-workflow">
        <figcaption className="eyebrow">Separate experiments</figcaption>
        <div>
          <Database size={19} aria-hidden="true" />
          <span>Hematology rows</span>
          <ArrowRight size={15} aria-hidden="true" />
          <strong>XGBoost</strong>
        </div>
        <div>
          <ScanLine size={19} aria-hidden="true" />
          <span>Palm images</span>
          <ArrowRight size={15} aria-hidden="true" />
          <strong>CNN & ResNet</strong>
        </div>
      </figure>
    );
  }
  if (project.visual === 'readership') {
    return (
      <figure className="mini-workflow">
        <figcaption className="eyebrow">Event analytics & recommendation</figcaption>
        <div>
          <Braces size={19} aria-hidden="true" />
          <span>NDJSON events</span>
          <ArrowRight size={15} aria-hidden="true" />
          <strong>Reader sets</strong>
        </div>
        <div>
          <Layers3 size={19} aria-hidden="true" />
          <span>Reader overlap</span>
          <ArrowRight size={15} aria-hidden="true" />
          <strong>Ranked documents</strong>
        </div>
      </figure>
    );
  }
  if (project.visual === 'jobs') {
    return (
      <figure className="mini-workflow">
        <figcaption className="eyebrow">Simulated job lifecycle</figcaption>
        <div>
          <span className="http-method">POST</span>
          <code>/upload</code>
          <ArrowRight size={15} aria-hidden="true" />
          <strong>Job ID</strong>
        </div>
        <div>
          <span className="http-method">GET</span>
          <code>/status/&#123;job_id&#125;</code>
          <ArrowRight size={15} aria-hidden="true" />
          <strong>Status</strong>
        </div>
      </figure>
    );
  }
  return null;
}
