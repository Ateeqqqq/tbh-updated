import { PLACEHOLDER_METRICS } from '../data/agencyData';
import './StatsStrip.css';

export function StatsStrip() {
  const hasPlaceholder = PLACEHOLDER_METRICS.some((item) => item.isPlaceholder);

  return (
    <section className="stats-strip" aria-label="Agency Metrics">
      <div className="container">
        <div className="stats-strip__grid">
          {PLACEHOLDER_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="stats-strip__item"
              data-placeholder={metric.isPlaceholder ? 'true' : 'false'}
            >
              <div className="stats-strip__top">
                <span className="stats-strip__code">{metric.code}</span>
              </div>
              <div className="stats-strip__value">{metric.value}</div>
              <div className="stats-strip__label">{metric.label}</div>
              <p className="stats-strip__detail">{metric.detail}</p>
            </div>
          ))}
        </div>

        {hasPlaceholder && (
          <div className="stats-strip__footnote">
            <span>
              * REPRESENTATIVE BENCHMARK METRICS (MARKED{' '}
              <code>isPlaceholder: true</code> IN DATA CONFIG)
            </span>
            <span>HYDERABAD STUDIO · DIGITAL GROWTH &amp; ENGINEERING</span>
          </div>
        )}
      </div>
    </section>
  );
}
