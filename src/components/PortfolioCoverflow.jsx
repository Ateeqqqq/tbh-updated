import { useEffect, useRef, useState } from 'react';
import {
  CLIENT_PROJECTS,
  FEATURED_HOME_PROJECT_SLUGS,
  PROJECT_CATEGORIES,
} from '../data/agencyData';
import { Link, useLocation, useNavigate } from '../router/Router';
import { ArrowUpRightIcon } from './Icons';
import './PortfolioCoverflow.css';

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');
}

function getWorkCategoryFromSearch(search) {
  const params = new URLSearchParams(search);
  const cat = params.get('cat');
  return PROJECT_CATEGORIES.some((c) => c.id === cat) ? cat : 'all';
}

function getCircularDiff(index, activeIndex, total) {
  if (total <= 1) return 0;
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

function CoverflowCardMedia({ project }) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="coverflow-card__fallback" aria-label={project.name}>
        <span className="coverflow-card__fallback-mark">
          {getInitials(project.name)}
        </span>
        <span className="coverflow-card__fallback-title">{project.name}</span>
      </div>
    );
  }

  return (
    <img
      src={project.imageUrl}
      alt={`${project.name} — Client Project`}
      className="coverflow-card__img"
      loading="lazy"
      onError={() => setImgError(true)}
    />
  );
}

export function PortfolioCoverflow({ isPreview = false }) {
  const location = useLocation();
  const navigate = useNavigate();
  const touchStartX = useRef(null);

  const [activeCategory, setActiveCategory] = useState(() =>
    isPreview ? 'all' : getWorkCategoryFromSearch(location.search)
  );
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isPreview) {
      setActiveCategory(getWorkCategoryFromSearch(location.search));
      setActiveIndex(0);
    }
  }, [isPreview, location.search]);

  const baseProjects = isPreview
    ? CLIENT_PROJECTS.filter((p) =>
        FEATURED_HOME_PROJECT_SLUGS.includes(p.slug)
      )
    : CLIENT_PROJECTS;

  const visibleProjects =
    isPreview || activeCategory === 'all'
      ? baseProjects
      : baseProjects.filter((project) => project.category === activeCategory);

  const total = visibleProjects.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setActiveIndex(0);
    if (!isPreview) {
      navigate(catId === 'all' ? '/work' : `/work?cat=${catId}`);
    }
  };

  const goPrev = () => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  const HeadingTag = isPreview ? 'h2' : 'h1';

  return (
    <section
      id={isPreview ? 'work-preview' : 'work'}
      className="coverflow-section"
      aria-label="Client Portfolio Coverflow"
    >
      <div className="container">
        <div className="coverflow-header">
          <div>
            <span className="eyebrow-tag">
              {isPreview
                ? 'Featured Work · 3D Deck Preview'
                : 'Selected Work · 18 Client Projects'}
            </span>
            <HeadingTag className="coverflow-header__title">
              Real brands, stores &amp; platforms{' '}
              <span className="serif-accent">in production.</span>
            </HeadingTag>
          </div>

          <p className="coverflow-header__desc">
            {isPreview
              ? 'Swipe or click through a curated preview of our client builds—then explore all 18 launches on our dedicated Work page.'
              : 'Browse all 18 live launches across D2C retail, healthcare, real estate, education, and custom software using the 3D deck or industry filters.'}
          </p>
        </div>

        {!isPreview && (
          <div
            className="coverflow-filters"
            role="tablist"
            aria-label="Filter projects by industry"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`coverflow-filter-btn ${
                    isActive ? 'coverflow-filter-btn--active' : ''
                  }`}
                  onClick={() => handleCategoryChange(cat.id)}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="coverflow-stage-wrap">
          <div
            className="coverflow-stage"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            aria-roledescription="carousel"
            aria-label="3D Project Coverflow"
          >
            {visibleProjects.map((project, idx) => {
              const diff = getCircularDiff(idx, safeIndex, total);
              const abs = Math.abs(diff);
              const isCenter = diff === 0;
              const isVisible = abs <= 2;

              const scale = isCenter ? 1 : abs === 1 ? 0.86 : 0.72;
              const rotateY = isCenter ? 0 : -diff * 13;
              const translateX = `calc(${diff} * var(--deck-offset))`;
              const opacity = !isVisible ? 0 : isCenter ? 1 : abs === 1 ? 0.84 : 0.45;
              const zIndex = 30 - abs * 10;

              return (
                <article
                  key={project.id}
                  className={`coverflow-card ${
                    isCenter ? 'coverflow-card--active' : ''
                  }`}
                  style={{
                    transform: `translateX(${translateX}) scale(${scale}) rotateY(${rotateY}deg)`,
                    opacity,
                    zIndex,
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  onClick={() => {
                    if (!isCenter) setActiveIndex(idx);
                  }}
                  aria-hidden={!isVisible}
                >
                  <div className="coverflow-card__media">
                    <CoverflowCardMedia project={project} />
                    <span className="coverflow-card__badge">
                      {String(project.id).padStart(2, '0')}
                    </span>
                    <span className="coverflow-card__cat-pill">
                      {project.categoryLabel}
                    </span>
                  </div>

                  <div className="coverflow-card__body">
                    <div className="coverflow-card__info">
                      <h3 className="coverflow-card__title">{project.name}</h3>
                      <div className="coverflow-card__domain">
                        {project.domain}
                      </div>
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="coverflow-card__visit"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>Visit Site</span>
                      <ArrowUpRightIcon size={15} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="coverflow-controls">
            <div className="coverflow-nav-btns">
              <button
                type="button"
                className="coverflow-arrow"
                aria-label="Previous project"
                onClick={goPrev}
              >
                ←
              </button>
              <span className="coverflow-counter">
                {String(safeIndex + 1).padStart(2, '0')} /{' '}
                {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="coverflow-arrow"
                aria-label="Next project"
                onClick={goNext}
              >
                →
              </button>
            </div>

            <div className="coverflow-dots" aria-label="Select project slide">
              {visibleProjects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  className={`coverflow-dot ${
                    idx === safeIndex ? 'coverflow-dot--active' : ''
                  }`}
                  aria-label={`Show ${project.name}`}
                  aria-current={idx === safeIndex ? 'true' : undefined}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>
          </div>

          {!isPreview && (
            <div
              className="coverflow-rail"
              aria-label="Quick Jump to Client Project"
            >
              {visibleProjects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  className={`coverflow-rail__btn ${
                    idx === safeIndex ? 'coverflow-rail__btn--active' : ''
                  }`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span>{String(project.id).padStart(2, '0')}</span>
                  <span>{project.name}</span>
                </button>
              ))}
            </div>
          )}

          {isPreview && (
            <div className="coverflow-preview-cta">
              <Link to="/work" className="btn btn--dark">
                <span>Explore All 18 Client Projects</span>
                <ArrowUpRightIcon size={17} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
