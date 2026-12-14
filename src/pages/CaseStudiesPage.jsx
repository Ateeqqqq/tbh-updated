import { useState } from 'react';
import {
  CASE_STUDIES_DATA,
  CASE_STUDY_CATEGORIES,
} from '../data/agencyData';
import { Link } from '../router/Router';
import { ClosingCtaSection } from '../components/ClosingCtaSection';
import { ArrowUpRightIcon } from '../components/Icons';
import './CaseStudiesPage.css';

function CaseStudyCard({ study }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="cs-card">
      <div className="cs-card__media">
        {!imgError ? (
          <img
            src={study.imageUrl}
            alt={`${study.title} — Case Study`}
            className="cs-card__img"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="cs-card__fallback">
            <span>{study.title}</span>
          </div>
        )}
        <span className="cs-card__cat">{study.categoryLabel}</span>
      </div>

      <div className="cs-card__body">
        <h2 className="cs-card__title">{study.title}</h2>

        <div>
          <span className="cs-card__block-label">Challenge</span>
          <p className="cs-card__text">{study.challenge}</p>
        </div>

        <div>
          <span className="cs-card__block-label">Build Scope</span>
          <ul className="cs-card__scope">
            {study.buildScope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <span className="cs-card__block-label">Live Outcome</span>
          <p className="cs-card__text">{study.outcome}</p>
        </div>

        <div className="cs-card__footer">
          <a
            href={study.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--sm"
          >
            <span>Visit Live Site</span>
            <ArrowUpRightIcon size={15} />
          </a>
          <Link to="/contact" className="btn btn--outline btn--sm">
            <span>Build Similar</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export function CaseStudiesPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleStudies =
    activeCategory === 'all'
      ? CASE_STUDIES_DATA
      : CASE_STUDIES_DATA.filter((s) => s.category === activeCategory);

  return (
    <>
      <section className="cs-hero">
        <div className="container">
          <span className="eyebrow-tag">05 · Client Case Studies</span>
          <h1 className="cs-hero__title">
            How real client builds{' '}
            <span className="serif-accent">went from brief to live.</span>
          </h1>
          <p className="cs-hero__sub">
            Structured breakdowns of our shipped websites, D2C stores, SaaS
            platforms, and regional service launches—grounded strictly in real
            project scope.
          </p>
        </div>
      </section>

      <section className="cs-main">
        <div className="container">
          <div
            className="cs-filters"
            role="tablist"
            aria-label="Filter case studies"
          >
            {CASE_STUDY_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`cs-filter-btn ${
                    isActive ? 'cs-filter-btn--active' : ''
                  }`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="cs-grid">
            {visibleStudies.map((study) => (
              <CaseStudyCard key={study.id} study={study} />
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaSection />
    </>
  );
}
