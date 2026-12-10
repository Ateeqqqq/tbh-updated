import { useState } from 'react';
import { PLACEHOLDER_TESTIMONIALS } from '../data/agencyData';
import './TestimonialsSection.css';

export function TestimonialsSection() {
  const [touchPaused, setTouchPaused] = useState(false);

  const hasPlaceholder = PLACEHOLDER_TESTIMONIALS.some(
    (item) => item.isPlaceholder
  );

  // Duplicate list for seamless infinite horizontal marquee
  const marqueeCards = [
    ...PLACEHOLDER_TESTIMONIALS,
    ...PLACEHOLDER_TESTIMONIALS,
  ];

  return (
    <section
      className="testimonials-section"
      aria-label="Client Testimonials"
    >
      <div className="container">
        <div className="testimonials-section__header">
          <div>
            <span className="eyebrow-tag">Client Perspective</span>
            <h2 className="testimonials-section__title">
              Built for founders who value{' '}
              <span className="serif-accent">clarity &amp; speed.</span>
            </h2>
          </div>

          <div className="testimonials-section__right">
            <p className="testimonials-section__sub">
              Sample editorial client feedback structured around our real work
              tracks—hover or tap to pause and read.
            </p>
            <button
              type="button"
              className="testimonials-pause-btn"
              onClick={() => setTouchPaused((prev) => !prev)}
              aria-pressed={touchPaused}
            >
              {touchPaused ? '▶ Resume Scroll' : '❚❚ Pause Scroll'}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`testimonials-marquee ${
          touchPaused ? 'testimonials-marquee--paused' : ''
        }`}
        onTouchStart={() => setTouchPaused(true)}
        onTouchEnd={() => setTouchPaused(false)}
      >
        <div className="testimonials-track">
          {marqueeCards.map((item, idx) => (
            <blockquote
              key={`${item.id}-${idx}`}
              className="testimonial-card"
              data-placeholder={item.isPlaceholder ? 'true' : 'false'}
              tabIndex={0}
              aria-hidden={idx >= PLACEHOLDER_TESTIMONIALS.length}
            >
              <div className="testimonial-card__top">
                <span className="testimonial-card__project">
                  {item.projectRef}
                </span>
                <span className="testimonial-card__quote-mark" aria-hidden="true">
                  “”
                </span>
              </div>
              <p className="testimonial-card__quote">“{item.quote}”</p>
              <footer className="testimonial-card__footer">
                <div className="testimonial-card__author">{item.author}</div>
                <div className="testimonial-card__company">{item.company}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>

      {hasPlaceholder && (
        <div className="container">
          <p className="testimonials-section__footnote">
            * SAMPLE TESTIMONIAL COPY (MARKED{' '}
            <code>isPlaceholder: true</code> IN <code>agencyData.js</code>)
          </p>
        </div>
      )}
    </section>
  );
}
