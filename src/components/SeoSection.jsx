import { useState } from 'react';
import { AGENCY_PROFILE } from '../data/agencyData';
import { Link } from '../router/Router';
import { ArrowUpRightIcon } from './Icons';
import './SeoSection.css';

const SEO_FOCUS_PILLARS = [
  {
    id: 'technical',
    num: '01',
    title: 'Technical & Speed Foundations',
    tag: 'CRAWL · CORE WEB VITALS',
    summary:
      'Clean semantic HTML, fast Core Web Vitals, structured sitemaps, and canonical architecture so search engines crawl and index every page cleanly.',
    deliverables: [
      'Core Web Vitals & mobile speed optimization',
      'XML sitemap, robots.txt & canonical URL hygiene',
      'Clean SPA routing & metadata delivery',
    ],
  },
  {
    id: 'local',
    num: '02',
    title: 'Local & Map Pack Visibility',
    tag: 'HYDERABAD & REGIONAL SEARCH',
    summary:
      'Consistent NAP citations, Google Business Profile alignment, and location-specific service pages built for high-intent local buyers.',
    deliverables: [
      'Google Business Profile & NAP consistency',
      'Hyderabad & regional service-area landing pages',
      'LocalBusiness & Organization JSON-LD schema',
    ],
  },
  {
    id: 'intent',
    num: '03',
    title: 'Search Intent & Content Structure',
    tag: 'ON-PAGE ARCHITECTURE',
    summary:
      'Clear heading hierarchies, internal linking, and conversion-focused service copy mapped to what real buyers search for.',
    deliverables: [
      'Service & industry keyword mapping',
      'Clean H1–H3 hierarchy & internal linking',
      'Dedicated blog & case study URL architecture',
    ],
  },
  {
    id: 'aeo-geo',
    num: '04',
    title: 'AI Answer & GEO Readiness',
    tag: 'AEO · GENERATIVE ENGINE OPT.',
    summary:
      'Structured entity definitions, direct-answer FAQ blocks, and citation-friendly brand positioning for AI search and answer engines.',
    deliverables: [
      'Direct-answer FAQ & schema blocks for AEO',
      'Clear entity definitions for AI knowledge graphs',
      'Citation-friendly brand & service positioning for GEO',
    ],
  },
];

export function SeoSection() {
  const [activeId, setActiveId] = useState(
    SEO_FOCUS_PILLARS[3]?.id || SEO_FOCUS_PILLARS[0].id
  );
  const activePillar =
    SEO_FOCUS_PILLARS.find((item) => item.id === activeId) ||
    SEO_FOCUS_PILLARS[0];

  return (
    <section
      id="seo-architecture"
      className="seo-section"
      aria-label="Search, AEO and GEO Architecture"
    >
      <div className="container">
        <div className="seo-section__header">
          <div>
            <h2 className="seo-section__title">
              Be the brand buyers find across Google, Maps &amp; AI answers
            </h2>
          </div>
          <p className="seo-section__sub">
            Structured technical foundations, Hyderabad &amp; regional local
            visibility, and entity-first content architecture built for modern
            search and generative engines.
          </p>
        </div>

        <div
          className="seo-pillars-grid"
          role="tablist"
          aria-label="Search, AEO and GEO Pillars"
        >
          {SEO_FOCUS_PILLARS.map((pillar) => {
            const isActive = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`seo-pillar-card ${
                  isActive ? 'seo-pillar-card--active' : ''
                }`}
                onClick={() => setActiveId(pillar.id)}
              >
                <span className="seo-pillar-card__num">{pillar.num}</span>
                <h3 className="seo-pillar-card__title">{pillar.title}</h3>
                <span className="seo-pillar-card__tag">{pillar.tag}</span>
              </button>
            );
          })}
        </div>

        <article className="seo-focus-panel" key={activePillar.id}>
          <div className="seo-focus-panel__left">
            <span className="seo-focus-panel__tag">{activePillar.tag}</span>
            <h3 className="seo-focus-panel__title">{activePillar.title}</h3>
            <p className="seo-focus-panel__desc">{activePillar.summary}</p>
          </div>

          <div className="seo-focus-panel__right">
            <ul className="seo-focus-panel__list">
              {activePillar.deliverables.map((item) => (
                <li key={item} className="seo-focus-panel__item">
                  <span className="seo-focus-panel__check" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="seo-focus-panel__actions">
              <Link to="/contact" className="btn btn--primary">
                <span>{AGENCY_PROFILE.primaryCtaLabel}</span>
                <ArrowUpRightIcon size={16} />
              </Link>
              <Link to="/services" className="btn btn--dark-outline">
                <span>View SEO / AEO / GEO Packages</span>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
