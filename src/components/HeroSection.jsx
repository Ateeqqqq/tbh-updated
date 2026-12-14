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

const FEATURED_HERO_PROJECTS = ['interior-solutions', 'nexus-document-parser', 'ameerah']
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
    <section id="home" className="hero-bili">
      <div className="hero-bili__glow" aria-hidden="true" />

      <div className="container hero-bili__container">
        <div className="hero-bili__topbar">
          <span className="hero-bili__eyebrow">
            <span className="hero-bili__dot" aria-hidden="true" />
            <span>FOUNDER-LED STUDIO · HYDERABAD &amp; GLOBAL</span>
          </span>
          <span className="hero-bili__pill">BUZZ = ATTENTION</span>
        </div>

        <div className="hero-bili__stage">
          {/* Left Column: Bold Tight Display Headline + Concise Copy + CTAs */}
          <div className="hero-bili__left">
            <h1 className="hero-bili__title">
              <span>WE BUILD</span>
              <span className="hero-bili__title-accent">DIGITAL</span>
              <span>GROWTH</span>
            </h1>

            <p className="hero-bili__desc">
              Practical websites, mobile apps, SEO / AEO / GEO, and creative
              systems engineered in Hyderabad to turn attention into measurable
              action.
            </p>

            <div className="hero-bili__actions">
              <Link to="/contact" className="btn btn--primary">
                <span>Start a Project</span>
                <ArrowUpRightIcon size={17} />
              </Link>
              <Link to="/work" className="btn btn--outline-dark">
                <span>Our Work</span>
                <ArrowUpRightIcon size={16} />
              </Link>
            </div>
          </div>

          {/* Center-Right: Floating Background-Less Portrait (BG less.png) */}
          <div className="hero-bili__portrait-col">
            {!cutoutError ? (
              <img
                src={FOUNDER_PROFILE.cutoutPhoto}
                alt={FOUNDER_PROFILE.photoAlt}
                className="hero-bili__portrait"
                loading="eager"
                onError={() => setCutoutError(true)}
              />
            ) : (
              <div
                className="hero-bili__portrait-fallback"
                aria-label={AGENCY_PROFILE.name}
              >
                <UserIcon size={44} />
                <span>{AGENCY_PROFILE.name}</span>
              </div>
            )}
          </div>

          {/* Right-Side Featured Highlight Card */}
          {featured && (
            <aside
              className="hero-featured-card"
              aria-label="Featured Client Work"
            >
              <div className="hero-featured-card__head">
                <span className="hero-featured-card__tag">FEATURED WORK</span>
                <div className="hero-featured-card__arrows">
                  <button
                    type="button"
                    className="hero-featured-card__arrow"
                    aria-label="Previous featured project"
                    onClick={handlePrevFeatured}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="hero-featured-card__arrow"
                    aria-label="Next featured project"
                    onClick={handleNextFeatured}
                  >
                    →
                  </button>
                </div>
              </div>

              <div className="hero-featured-card__media">
                {!cardImgError[featured.id] ? (
                  <img
                    src={featured.imageUrl}
                    alt={featured.name}
                    className="hero-featured-card__img"
                    onError={() =>
                      setCardImgError((prev) => ({
                        ...prev,
                        [featured.id]: true,
                      }))
                    }
                  />
                ) : (
                  <div className="hero-featured-card__fallback">
                    <span>{featured.name}</span>
                  </div>
                )}
              </div>

              <div className="hero-featured-card__body">
                <span className="hero-featured-card__cat">
                  {featured.categoryLabel}
                </span>
                <h2 className="hero-featured-card__title">{featured.name}</h2>

                <div className="hero-featured-card__footer">
                  <Link
                    to="/case-studies"
                    className="hero-featured-card__link"
                  >
                    <span>Case Studies</span>
                    <ArrowUpRightIcon size={14} />
                  </Link>
                  <a
                    href={featured.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-featured-card__ext"
                    aria-label={`Visit ${featured.name}`}
                  >
                    <ArrowUpRightIcon size={16} />
                  </a>
                </div>
              </div>
            </aside>
          )}
        </div>

        {/* Bottom Horizontal Strip Above Section Divider Line */}
        <div className="hero-bili__bottom-strip" aria-label="Core Capabilities">
          {HERO_PILLARS.map((pillar) => (
            <Link
              key={pillar.num}
              to={pillar.to}
              className="hero-bili__strip-item"
            >
              <span className="hero-bili__strip-num">{pillar.num}</span>
              <span className="hero-bili__strip-title">{pillar.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
