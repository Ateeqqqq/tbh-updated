import { useEffect, useState } from 'react';
import {
  AGENCY_PROFILE,
  SERVICE_CATEGORIES,
  SERVICE_PACK_GROUPS,
} from '../data/agencyData';
import { Link, useLocation, useNavigate } from '../router/Router';
import { trackWhatsAppClick } from '../utils/analytics';
import { ArrowUpRightIcon } from './Icons';
import './ServicesSection.css';

function getCategoryFromSearch(search) {
  const params = new URLSearchParams(search);
  const cat = params.get('cat');
  return SERVICE_CATEGORIES.some((c) => c.id === cat) ? cat : 'all';
}

function buildPricingWhatsAppUrl(groupTitle, packageName) {
  const text = `Hi The Buzz Media Team! I'd like pricing details for "${groupTitle} — ${packageName}". Please share scope & next steps.`;
  return `https://wa.me/919703012914?text=${encodeURIComponent(text)}`;
}

export function ServicesSection() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(() =>
    getCategoryFromSearch(location.search)
  );

  useEffect(() => {
    setActiveCategory(getCategoryFromSearch(location.search));
  }, [location.search]);

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    navigate(catId === 'all' ? '/services' : `/services?cat=${catId}`);
  };

  const visibleGroups =
    activeCategory === 'all'
      ? SERVICE_PACK_GROUPS
      : SERVICE_PACK_GROUPS.filter(
          (group) => group.filterKey === activeCategory
        );

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="services-section__header">
          <span className="eyebrow-tag">
            Capabilities &amp; Packages · 13 Integrated Services
          </span>
          <h1 className="services-section__title">
            Strategy, creative production &amp; engineering{' '}
            <span className="serif-accent">built to work together.</span>
          </h1>
          <p className="services-section__desc">
            Explore our structured service categories and tailored packages—from
            websites, ERP software, and Flutter/iOS/Android App Dev to SEO / AEO
            / GEO, paid media, studio shoots, and WhatsApp automation.
          </p>

          <div
            className="services-filter"
            role="tablist"
            aria-label="Filter service categories"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`services-filter__btn ${
                    isActive ? 'services-filter__btn--active' : ''
                  }`}
                  onClick={() => handleSelectCategory(cat.id)}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="service-groups-list">
          {visibleGroups.map((group) => (
            <div key={group.id} className="service-group-row">
              <div className="service-group__meta">
                <span className="service-group__num">{group.number}</span>
                <h2 className="service-group__title">{group.title}</h2>
                <p className="service-group__summary">{group.summary}</p>
                <ul className="service-group__indicators">
                  {group.indicators.map((indicator) => (
                    <li key={indicator} className="service-group__indicator">
                      <span>{indicator}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="service-group__packages">
                {group.packages.map((pkg) => {
                  const isDark = pkg.variant === 'dark';
                  const whatsappHref = buildPricingWhatsAppUrl(
                    `${group.number} ${group.title}`,
                    pkg.name
                  );

                  return (
                    <article
                      key={pkg.id}
                      className={`pack-card ${
                        isDark ? 'pack-card--dark' : 'pack-card--light'
                      }`}
                    >
                      <div className="pack-card__top">
                        <span
                          className={`pack-card__badge ${
                            pkg.recommended ? 'pack-card__badge--recommended' : ''
                          }`}
                        >
                          {pkg.tag}
                        </span>
                      </div>

                      <h3 className="pack-card__name">{pkg.name}</h3>
                      <p className="pack-card__desc">{pkg.description}</p>

                      <ul className="pack-card__scope">
                        {pkg.scope.map((line) => (
                          <li key={line} className="pack-card__scope-item">
                            <span className="pack-card__check" aria-hidden="true">
                              ✓
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pack-card__cta">
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`btn ${
                            isDark ? 'btn--primary' : 'btn--dark'
                          }`}
                          onClick={() =>
                            trackWhatsAppClick('services_pricing_card')
                          }
                        >
                          <span>Tap for pricing</span>
                          <ArrowUpRightIcon size={16} />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="services-cta-bar">
          <div>
            <h2 className="services-cta-bar__title">
              Want a custom multi-service roadmap?
            </h2>
            <p className="services-cta-bar__sub">
              Answer 5 quick clickable questions to map your website, app, ads,
              or WhatsApp automation stack in under 30 seconds.
            </p>
          </div>
          <Link to="/contact" className="btn btn--primary">
            <span>{AGENCY_PROFILE.primaryCtaLabel}</span>
            <ArrowUpRightIcon size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
