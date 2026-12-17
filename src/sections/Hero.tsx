import { ArrowDown, ArrowUpRight, FileText, MapPin } from 'lucide-react';
import { useRef, useState, type PointerEvent } from 'react';
import { assetUrl, contactLinks, profile } from '../content/profile';

const stages = [
  { label: 'Data', caption: 'Structure information' },
  { label: 'Reasoning', caption: 'Connect the evidence' },
  { label: 'Delivery', caption: 'Make the result usable' },
];

function Atlas() {
  const [stage, setStage] = useState(1);
  const frame = useRef<HTMLDivElement>(null);
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    const area = event.currentTarget.getBoundingClientRect();
    frame.current?.style.setProperty(
      '--shift-x',
      `${(event.clientX - area.left - area.width / 2) * 0.035}px`,
    );
    frame.current?.style.setProperty(
      '--shift-y',
      `${(event.clientY - area.top - area.height / 2) * 0.035}px`,
    );
  }
  return (
    <figure className="atlas" data-stage={stage}>
      <div className="atlas-head eyebrow">
        <span>
          <span className="dot" /> The Intelligence Atlas
        </span>
        <span>MS / 2026</span>
      </div>
      <div
        ref={frame}
        className="atlas-frame"
        onPointerMove={move}
        onPointerLeave={() => {
          frame.current?.style.removeProperty('--shift-x');
          frame.current?.style.removeProperty('--shift-y');
        }}
      >
        <span className="atlas-corner tl" aria-hidden="true" />
        <span className="atlas-corner tr" aria-hidden="true" />
        <span className="atlas-corner bl" aria-hidden="true" />
        <span className="atlas-corner br" aria-hidden="true" />
        <span className="atlas-coordinate" aria-hidden="true">
          25°12′ N &nbsp; 55°16′ E
        </span>
        <img
          className="atlas-art"
          src={assetUrl('images/intelligence-atlas.webp')}
          alt=""
          width="760"
          height="600"
          fetchPriority="high"
        />
        <div className="atlas-marker" aria-hidden="true">
          <span />
        </div>
      </div>
      <figcaption className="atlas-caption">
        <div className="atlas-stages" aria-label="Atlas stages">
          {stages.map(({ label }, index) => (
            <button
              type="button"
              key={label}
              aria-pressed={stage === index}
              onClick={() => setStage(index)}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="atlas-caption-text" aria-live="polite">
          {stages[stage].caption}
        </span>
      </figcaption>
    </figure>
  );
}

export function Hero() {
  const socials = contactLinks().filter(({ label }) => label !== 'Email');
  return (
    <section className="hero wrap" id="top" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="eyebrow hero-location">
          <span className="dot" />
          <MapPin size={13} />
          {profile.location}
        </p>
        <p className="hero-name">{profile.name}</p>
        <h1 id="hero-heading">
          {profile.statement.split(' ')[0]}
          <br />
          <em>{profile.statement.split(' ')[1]}</em>
        </h1>
        <p className="hero-discipline">{profile.discipline}</p>
        <p className="hero-description">{profile.intro}</p>
        <div className="hero-actions">
          <a className="button primary" href="#work">
            Explore my work <ArrowDown size={17} />
          </a>
          <a className="button secondary" href="#resume">
            <FileText size={17} />
            {profile.resume ? 'View résumé' : 'Career summary'}
          </a>
        </div>
        <div className="hero-socials" aria-label="Professional profiles">
          {socials.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer">
              {label} <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
      </div>
      <Atlas />
    </section>
  );
}
