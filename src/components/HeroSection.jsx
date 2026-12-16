import { useState } from 'react';
import {
  AGENCY_PROFILE,
  CLIENT_PROJECTS,
  FOUNDER_PROFILE,
  HERO_PILLARS,
} from '../data/agencyData';
import { Link } from '../router/Router';
import { ArrowUpRightIcon, UserIcon } from './Icons';
import './HeroSection.css';

const FEATURED_HERO_PROJECTS = [
  'interior-solutions',
  'nexus-document-parser',
  'ameerah',
]
  .map((slug) => CLIENT_PROJECTS.find((p) => p.slug === slug))
  .filter(Boolean);

export function HeroSection() {
  const [cutoutError, setCutoutError] = useState(false);
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [cardImgError, setCardImgError] = useState({});

  const featured =
    FEATURED_HERO_PROJECTS[featuredIdx] || FEATURED_HERO_PROJECTS[0];

  const handleNextFeatured = () => {
    setFeaturedIdx((prev) => (prev + 1) % FEATURED_HERO_PROJECTS.length);
  };

  const handlePrevFeatured = () => {
    setFeaturedIdx(
      (prev) =>
        (prev - 1 + FEATURED_HERO_PROJECTS.length) %
        FEATURED_HERO_PROJECTS.length
    );
  };

  return (
    <section id="home" className="hero-luxury">
      <div className="hero-luxury__glow" aria-hidden="true" />
      <div className="hero-luxury__grain" aria-hidden="true" />

      {/* Center-Right Full-Height Seamless Founder Portrait */}
      <div className="hero-luxury__portrait-layer">
        {!cutoutError ? (
          <>
            <img
              src={FOUNDER_PROFILE.cutoutPhoto}
              alt={FOUNDER_PROFILE.photoAlt}
              className="hero-luxury__portrait"
              loading="eager"
              onError={() => setCutoutError(true)}
            />
            <div className="hero-mobile-stage-actions">
              <Link
                to="/contact"
                className="hero-mobile-stage-btn hero-mobile-stage-btn--top-left"
              >
                START A PROJECT
              </Link>
              <Link
                to="/work"
                className="hero-mobile-stage-btn hero-mobile-stage-btn--bottom-left"
              >
                OUR WORK
              </Link>
              <Link
                to="/about"
                className="hero-mobile-stage-btn hero-mobile-stage-btn--bottom-right"
              >
                Founder @ The Buzz Media
              </Link>
            </div>
          </>
        ) : (
          <div
            className="hero-luxury__portrait-fallback"
            aria-label={AGENCY_PROFILE.name}
          >
            <UserIcon size={48} />
            <span>{AGENCY_PROFILE.name}</span>
          </div>
        )}
      </div>

      <div className="container hero-luxury__inner">
        <div className="hero-luxury__grid">
          {/* Left Column: Oversized Editorial Typography + Dual Luxury Cards + Pill CTAs */}
          <div className="hero-luxury__left">
            <h1 className="hero-luxury__title">
              <span>WE BUILD</span>
              <span className="hero-luxury__title-orange">DIGITAL</span>
              <span>GROWTH</span>
            </h1>

            <p className="hero-luxury__desc">
              Practical websites, mobile apps, SEO / AEO / GEO, and creative
              systems engineered in Hyderabad to turn attention into qualified
              leads across India, the Gulf, and the US.
            </p>

            {/* Dual Luxury Contrast Metric Cards */}
            <div className="hero-luxury__cards">
              <div className="hero-metric-card hero-metric-card--white">
                <span className="hero-metric-card__val">50+</span>
                <span className="hero-metric-card__lbl">
                  Projects &amp; Campaigns Delivered
                </span>
              </div>
              <div className="hero-metric-card hero-metric-card--glass">
                <span className="hero-metric-card__val">98%</span>
                <span className="hero-metric-card__lbl">
                  Client Retention &amp; Satisfaction
                </span>
              </div>
            </div>

            {/* Luxury Pill CTAs with Nested Circular Arrow Badges */}
            <div className="hero-luxury__actions">
              <Link to="/contact" className="hero-pill-btn hero-pill-btn--white">
                <span>START A PROJECT</span>
                <span className="hero-pill-btn__circle hero-pill-btn__circle--orange">
                  <ArrowUpRightIcon size={15} />
                </span>
              </Link>
              <Link to="/work" className="hero-pill-btn hero-pill-btn--glass">
                <span>OUR WORK</span>
                <span className="hero-pill-btn__circle hero-pill-btn__circle--white">
                  <ArrowUpRightIcon size={15} />
                </span>
              </Link>
            </div>
          </div>

          {/* Right Column: Floating Featured Work Frosted-Glass Card */}
          {featured && (
            <div className="hero-luxury__right">
              <aside
                className="hero-featured-glass"
              aria-label="Featured Client Work"
            >
              <div className="hero-featured-glass__head">
                <span className="hero-featured-glass__tag">FEATURED WORK</span>
                <div className="hero-featured-glass__arrows">
                  <button
                    type="button"
                    className="hero-featured-glass__arrow"
                    aria-label="Previous featured project"
                    onClick={handlePrevFeatured}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="hero-featured-glass__arrow"
                    aria-label="Next featured project"
                    onClick={handleNextFeatured}
                  >
                    →
                  </button>
                </div>
              </div>

              <div className="hero-featured-glass__media">
                {!cardImgError[featured.id] ? (
                  <img
                    src={featured.imageUrl}
                    alt={featured.name}
                    className="hero-featured-glass__img"
                    onError={() =>
                      setCardImgError((prev) => ({
                        ...prev,
                        [featured.id]: true,
                      }))
                    }
                  />
                ) : (
                  <div className="hero-featured-glass__fallback">
                    <span>{featured.name}</span>
                  </div>
                )}
              </div>

              <div className="hero-featured-glass__body">
                <span className="hero-featured-glass__cat">
                  {featured.categoryLabel}
                </span>
                <h2 className="hero-featured-glass__title">{featured.name}</h2>

                <Link
                  to="/case-studies"
                  className="hero-featured-glass__cta"
                >
                  <span>VIEW CASE STUDY</span>
                  <span className="hero-pill-btn__circle hero-pill-btn__circle--white">
                    <ArrowUpRightIcon size={14} />
                  </span>
                </Link>
              </div>
            </aside>
            <Link
              to="/about"
              className="hero-founder-btn"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  '--mx',
                  `${e.clientX - rect.left}px`
                );
                e.currentTarget.style.setProperty(
                  '--my',
                  `${e.clientY - rect.top}px`
                );
              }}
            >
              <span className="hero-founder-btn__icon" aria-hidden="true">
                ▶
              </span>
              <span className="hero-founder-btn__text">
                Founder @ The Buzz Media
              </span>
            </Link>
            </div>
          )}
        </div>

        {/* Bottom Service Ticker / Bar */}
        <div className="hero-luxury__bottom-bar" aria-label="Core Capabilities">
          {HERO_PILLARS.map((pillar) => (
            <Link
              key={pillar.num}
              to={pillar.to}
              className="hero-luxury__strip-item"
            >
              <span className="hero-luxury__strip-num">{pillar.num}</span>
              <span className="hero-luxury__strip-title">{pillar.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
