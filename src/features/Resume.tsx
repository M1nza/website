import { ArrowUpRight, Download } from 'lucide-react';
import { assetUrl, profile, type Profile } from '../content/profile';
import { education, experience } from '../content/journey';

export function Resume({ person = profile }: { person?: Profile }) {
  const resume = person.resume ? assetUrl(person.resume) : undefined;
  const preview = person.resumePreview;
  const summary = (
    <section className="resume-summary" aria-label="Accessible career summary">
      <h3>Experience</h3>
      <ul>
        {experience.map((role) => (
          <li key={role.id}>
            <strong>
              {role.title} · {role.company}
            </strong>
            <span>{role.period}</span>
          </li>
        ))}
      </ul>
      <h3>Education</h3>
      <ul>
        {education.map((item) => (
          <li key={item.id}>
            <strong>
              {item.title} · {item.institution}
            </strong>
            <span>{item.period}</span>
          </li>
        ))}
      </ul>
    </section>
  );
  return (
    <div className="resume-body">
      <p className="eyebrow section-kicker">
        <span />
        {resume ? 'Résumé' : 'Career summary'}
      </p>
      <h2>{person.name}</h2>
      <p>{person.discipline}</p>
      {resume ? (
        <>
          <div className="resume-actions">
            <a className="button primary" href={resume} target="_blank" rel="noreferrer">
              Open PDF <ArrowUpRight size={17} />
            </a>
            <a className="button secondary" href={resume} download>
              <Download size={18} />
              Download PDF
            </a>
          </div>
          {preview ? (
            <img
              className="resume-page"
              src={assetUrl(preview.path)}
              width={preview.width}
              height={preview.height}
              alt={`${person.name}’s original résumé. Open the PDF for selectable text.`}
            />
          ) : (
            <iframe className="resume-frame" src={resume} title={`${person.name} résumé PDF`} />
          )}
          <details className="resume-summary-details">
            <summary>Read career summary</summary>
            {summary}
          </details>
        </>
      ) : (
        summary
      )}
    </div>
  );
}
