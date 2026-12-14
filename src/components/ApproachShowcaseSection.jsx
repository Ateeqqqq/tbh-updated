import { useState } from 'react';
import {
  AGENCY_PROFILE,
  CLIENT_PROJECTS,
  FOUNDER_PROFILE,
} from '../data/agencyData';
import { Link } from '../router/Router';
import { ArrowUpRightIcon } from './Icons';
import './ApproachShowcaseSection.css';

const SHOWCASE_ITEMS = [
  {
    id: 'founder-studio',
    label: 'Founder-Led Studio',
    imageUrl: FOUNDER_PROFILE.founderPhoto,
    alt: FOUNDER_PROFILE.photoAlt,
  },
  ...['interior-solutions', 'ameerah', 'nexus-document-parser']
    .map((slug) => CLIENT_PROJECTS.find((p) => p.slug === slug))
    .filter(Boolean)
    .map((project) => ({
      id: project.slug,
      label: project.name,
      imageUrl: project.imageUrl,
      alt: `${project.name} — Client Project`,
    })),
];

function VisualCard({ item }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="approach-visual-card">
      {!failed && item.imageUrl ? (
        <img
          src={item.imageUrl}
          alt={item.alt}
          className="approach-visual-card__img"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="approach-visual-card__fallback">
          <span>{item.label}</span>
        </div>
      )}
      <span className="approach-visual-card__tag">{item.label}</span>
    </div>
  );
}

export function ApproachShowcaseSection() {
  return (
    <section className="approach-band" aria-label="Our Approach and Showcase">
      <div className="container">
        <div className="approach-grid">
          <div>
            <span className="eyebrow-tag">Our Approach</span>
            <h2 className="approach-headline">
              <span>Smart Strategies</span>
              <span className="approach-headline__accent">Real Results</span>
              <span>Meaningful Growth</span>
            </h2>
          </div>

          <div className="approach-right">
            <p className="approach-copy">
              {AGENCY_PROFILE.founderVoiceNote}
            </p>
            <p className="approach-prompt">
              Ready to align your brand, website, and growth engine?
            </p>
            <div className="approach-actions">
              <Link to="/contact" className="btn btn--primary">
                <span>{AGENCY_PROFILE.primaryCtaLabel}</span>
                <ArrowUpRightIcon size={17} />
              </Link>
              <Link to="/about" className="btn btn--outline">
                <span>About Our Process</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="approach-showcase-row">
          {SHOWCASE_ITEMS.map((item) => (
            <VisualCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
