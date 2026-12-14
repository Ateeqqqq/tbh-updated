import { useState } from 'react';
import { PLACEHOLDER_TESTIMONIALS } from '../data/agencyData';
import './TestimonialsSection.css';

const GOOGLE_COLORS = ['#4285F4', '#EA4335', '#FBBC05', '#34A853'];

const SORTA_SHOWCASE_ITEM = {
  id: 'sorta-showcase',
  projectRef: 'Sorta',
  url: 'https://sorta.club/',
  imageUrl:
    'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/WhatsApp%20Image%202026-12-14%20at%2010.39.41%20PM%20(1).jpeg',
  quote:
    'Sorta launched with a clean community platform, fast mobile-first flows, and clear conversion paths built for everyday users.',
  author: 'Sorta Platform Launch',
  company: 'sorta.club',
  isPlaceholder: true,
};

export function TestimonialsSection() {
  const items = [SORTA_SHOWCASE_ITEM, ...PLACEHOLDER_TESTIMONIALS];
  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex];
  const accentColor = GOOGLE_COLORS[activeIndex % GOOGLE_COLORS.length];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      className="testimonials-section"
      aria-label="Client Testimonials"
    >
      <div className="container">
        <div className="testimonials-section__header">
          <h2 className="testimonials-section__title">
            Built for founders who value clarity &amp; speed
          </h2>
          <p className="testimonials-section__sub">
            Sample editorial client feedback structured around our real work
            tracks
          </p>
        </div>

        <div className="testimonials-carousel">
          <button
            type="button"
            className="testimonials-carousel__arrow testimonials-carousel__arrow--left"
            onClick={handlePrev}
            aria-label="Previous testimonial"
          >
            <span aria-hidden="true">←</span>
          </button>

          <blockquote
            className="testimonial-card"
            data-placeholder={current.isPlaceholder ? 'true' : 'false'}
            style={{ borderTopColor: accentColor }}
          >
            {current.imageUrl && (
              <div className="testimonial-card__media">
                <img
                  src={current.imageUrl}
                  alt={current.projectRef}
                  className="testimonial-card__img"
                  loading="lazy"
                />
              </div>
            )}

            <div className="testimonial-card__body">
              <div className="testimonial-card__top">
                {current.url ? (
                  <a
                    href={current.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="testimonial-card__project"
                    style={{ color: accentColor }}
                  >
                    {current.projectRef}
                  </a>
                ) : (
                  <span
                    className="testimonial-card__project"
                    style={{ color: accentColor }}
                  >
                    {current.projectRef}
                  </span>
                )}
                <span className="testimonial-card__counter">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>

              <p className="testimonial-card__quote">“{current.quote}”</p>

              <footer className="testimonial-card__footer">
                <div className="testimonial-card__author">{current.author}</div>
                <div className="testimonial-card__company">{current.company}</div>
              </footer>
            </div>
          </blockquote>

          <button
            type="button"
            className="testimonials-carousel__arrow testimonials-carousel__arrow--right"
            onClick={handleNext}
            aria-label="Next testimonial"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <p className="testimonials-section__footnote">
          * Sample testimonial copy (marked <code>isPlaceholder: true</code> in{' '}
          <code>agencyData.js</code>)
        </p>
      </div>
    </section>
  );
}
