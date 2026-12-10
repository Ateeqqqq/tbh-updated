import { PLACEHOLDER_TESTIMONIALS } from '../data/agencyData';
import './TestimonialsSection.css';

export function TestimonialsSection() {
  const hasPlaceholder = PLACEHOLDER_TESTIMONIALS.some(
    (item) => item.isPlaceholder
  );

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
          <p className="testimonials-section__sub">
            Sample editorial client feedback structured around our real work
            tracks—ready to swap with verified quotes at launch.
          </p>
        </div>

        <div className="testimonials-section__grid">
          {PLACEHOLDER_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="testimonial-card"
              data-placeholder={item.isPlaceholder ? 'true' : 'false'}
            >
              <div className="testimonial-card__top">
                <span className="testimonial-card__project">
                  {item.projectRef}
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

        {hasPlaceholder && (
          <p className="testimonials-section__footnote">
            * SAMPLE TESTIMONIAL COPY (MARKED{' '}
            <code>isPlaceholder: true</code> IN <code>agencyData.js</code>)
          </p>
        )}
      </div>
    </section>
  );
}
