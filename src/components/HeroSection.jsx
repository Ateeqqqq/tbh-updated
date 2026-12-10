import { useState } from 'react';
import {
  AGENCY_PROFILE,
  FOUNDER_PROFILE,
  PLACEHOLDER_METRICS,
} from '../data/agencyData';
import { Link } from '../router/Router';
import { HeroSphereVisual } from './HeroSphereVisual';
import { ArrowUpRightIcon, UserIcon } from './Icons';
import './HeroSection.css';

export function HeroSection() {
  const [photoError, setPhotoError] = useState(false);

  const compactStats = PLACEHOLDER_METRICS.slice(0, 3);
  const hasFounderPhoto = Boolean(FOUNDER_PROFILE.founderPhoto) && !photoError;

  return (
    <section id="home" className="hero-section">
      <div className="container hero-section__grid">
        {/* Left Column: Crisp Warm-Cream Editorial Copy + CTAs + 3 Compact Stats */}
        <div className="hero-left">
          <div className="hero-status-pill">
            <span className="hero-status-pill__dot" aria-hidden="true" />
            <span>Founder-Led Studio · Hyderabad &amp; Global Delivery</span>
          </div>

          <h1 className="hero-section__title">
            <span className="hero-title__line">Buzz = the attention</span>
            <span className="hero-title__accent">your brand deserves.</span>
          </h1>

          <p className="hero-section__lead">
            In Hyderabad, The Buzz Media brings strategy, creative production,
            high-converting websites, mobile apps, custom software, and
            measurable growth systems under one founder-led roof.
          </p>

          <div className="hero-section__actions">
            <Link to="/contact" className="btn btn--primary">
              <span>{AGENCY_PROFILE.primaryCtaLabel}</span>
              <ArrowUpRightIcon size={17} />
            </Link>
            <Link to="/work" className="btn btn--outline">
              <span>Explore Work</span>
              <ArrowUpRightIcon size={16} />
            </Link>
          </div>

          <div className="hero-stats-strip" aria-label="Agency Benchmark Stats">
            {compactStats.map((metric) => (
              <div
                key={metric.id}
                className="hero-stat-item"
                data-placeholder={metric.isPlaceholder ? 'true' : 'false'}
              >
                <span className="hero-stat-item__value">{metric.value}</span>
                <span className="hero-stat-item__label">{metric.label}</span>
              </div>
            ))}
          </div>
          <p className="hero-stats-footnote">
            * Placeholder benchmark figures (<code>isPlaceholder: true</code>)
          </p>
        </div>

        {/* Right Column: Clean Floating Sphere Showcase + Subtle Founder Portrait Slot */}
        <div className="hero-right">
          <div className="hero-showcase">
            <HeroSphereVisual
              variant="hero"
              topLabel="BUZZ = ATTENTION"
              bottomLabel="HYD · INDIA"
            />

            <div className="hero-founder-slot">
              {hasFounderPhoto ? (
                <img
                  src={FOUNDER_PROFILE.founderPhoto}
                  alt={FOUNDER_PROFILE.photoAlt}
                  className="hero-founder-slot__avatar-img"
                  onError={() => setPhotoError(true)}
                />
              ) : (
                <span className="hero-founder-slot__avatar" aria-hidden="true">
                  <UserIcon size={16} />
                </span>
              )}
              <div className="hero-founder-slot__text">
                <span className="hero-founder-slot__title">
                  {hasFounderPhoto
                    ? FOUNDER_PROFILE.role
                    : FOUNDER_PROFILE.placeholderLabel}
                </span>
                <span className="hero-founder-slot__sub">
                  {FOUNDER_PROFILE.locationLabel} ·{' '}
                  {AGENCY_PROFILE.contact.instagramHandle}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
