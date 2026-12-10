import { PROCESS_STEPS } from '../data/agencyData';
import './ProcessSection.css';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="process-section"
      aria-label="How We Work — 4-Step Process"
    >
      <div className="container">
        <div className="process-section__header">
          <div>
            <span className="eyebrow-tag">Execution Cadence</span>
            <h2 className="process-section__title">
              From raw idea to{' '}
              <span className="serif-accent">live momentum</span> in four steps.
            </h2>
          </div>
          <p className="process-section__sub">
            A repeatable founder-led sprint model that keeps discovery, design,
            engineering, and launch tightly aligned.
          </p>
        </div>

        <div className="process-grid">
          {PROCESS_STEPS.map((item) => (
            <article
              key={item.step}
              className={`process-card ${
                item.highlight ? 'process-card--highlight' : ''
              }`}
            >
              <div className="process-card__top">
                <span className="process-card__num">STEP {item.step}</span>
                {item.highlight && (
                  <span className="process-card__pill">Core Build</span>
                )}
              </div>

              <h3 className="process-card__title">
                {item.step} {item.title}
              </h3>

              <p className="process-card__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
