import { useState } from 'react';
import { AGENCY_PROFILE, SEO_FOCUS_DATA } from '../data/agencyData';
import { Link } from '../router/Router';
import { ArrowUpRightIcon } from './Icons';
import './SeoSection.css';

export function SeoSection() {
  const [activeId, setActiveId] = useState(SEO_FOCUS_DATA.pillars[0].id);

  const activePillar =
    SEO_FOCUS_DATA.pillars.find((item) => item.id === activeId) ||
    SEO_FOCUS_DATA.pillars[0];

  return (
    <section
      id="seo-aeo-geo"
      className="seo-section"
      aria-label="Search, AEO and GEO"
    >
      <div className="container">
        <div className="seo-header">
          <div>
            <span className="eyebrow-tag">{SEO_FOCUS_DATA.eyebrow}</span>
            <h2 className="seo-header__title">
              {SEO_FOCUS_DATA.headlinePrefix}{' '}
              <span className="serif-accent">
                {SEO_FOCUS_DATA.headlineAccent}
              </span>
            </h2>
          </div>

          <p className="seo-header__desc">{SEO_FOCUS_DATA.description}</p>
        </div>

        <div
          className="seo-tabs"
          role="tablist"
          aria-label="Search, AEO and GEO Focus Areas"
        >
          {SEO_FOCUS_DATA.pillars.map((pillar) => {
            const isActive = pillar.id === activeId;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`seo-tab ${isActive ? 'seo-tab--active' : ''}`}
                onClick={() => setActiveId(pillar.id)}
              >
                <span className="seo-tab__num">{pillar.index}</span>
                <span>{pillar.tabLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="seo-grid">
          <div className="seo-cards">
            {SEO_FOCUS_DATA.pillars.map((pillar) => {
              const isActive = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  className={`seo-card ${isActive ? 'seo-card--active' : ''}`}
                  onMouseEnter={() => setActiveId(pillar.id)}
                  onClick={() => setActiveId(pillar.id)}
                >
                  <div className="seo-card__top">
                    <span className="seo-card__num">{pillar.index}</span>
                    <span className="seo-card__tag">{pillar.tag}</span>
                  </div>
                  <h3 className="seo-card__title">{pillar.title}</h3>
                  <p className="seo-card__summary">{pillar.summary}</p>
                </button>
              );
            })}
          </div>

          <aside className="seo-blueprint" key={activePillar.id}>
            <div className="seo-blueprint__meta">
              <span className="seo-blueprint__badge">
                PILLAR {activePillar.index} FOCUS
              </span>
              <span className="seo-blueprint__tag">{activePillar.tag}</span>
            </div>

            <h3 className="seo-blueprint__title">{activePillar.title}</h3>
            <p className="seo-blueprint__summary">{activePillar.summary}</p>

            <ul className="seo-blueprint__list">
              {activePillar.checklist.map((point) => (
                <li key={point} className="seo-blueprint__item">
                  <span className="seo-blueprint__check" aria-hidden="true">
                    ✓
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="seo-blueprint__actions">
              <Link
                to="/contact?build=marketing-growth"
                className="btn btn--primary"
              >
                <span>{AGENCY_PROFILE.primaryCtaLabel}</span>
                <ArrowUpRightIcon size={17} />
              </Link>
              <Link to="/services?cat=growth" className="btn btn--outline-dark">
                <span>View SEO / AEO / GEO Packages</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
