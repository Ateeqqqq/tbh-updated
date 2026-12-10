import { MANIFESTO_DATA } from '../data/agencyData';
import './ManifestoSection.css';

export function ManifestoSection() {
  return (
    <section className="manifesto-section" aria-label="Agency Philosophy">
      <div className="container">
        <div className="manifesto-statement">
          <span className="eyebrow-tag">Founder Manifesto</span>
          <h2 className="manifesto-statement__quote">
            “{MANIFESTO_DATA.quotePrefix}{' '}
            <span className="serif-accent">{MANIFESTO_DATA.quoteEmphasis}</span>{' '}
            {MANIFESTO_DATA.quoteSuffix}”
          </h2>
        </div>

        <div className="manifesto-layout">
          <div className="manifesto-body">
            <p className="manifesto-body__lead">
              {MANIFESTO_DATA.leadParagraph}
            </p>
            <p className="manifesto-body__copy">
              {MANIFESTO_DATA.bodyParagraph}
            </p>
          </div>

          <div className="manifesto-pillars">
            {MANIFESTO_DATA.pillars.map((pillar) => (
              <div key={pillar.index} className="manifesto-pillar">
                <span className="manifesto-pillar__num">{pillar.index}</span>
                <div>
                  <h3 className="manifesto-pillar__title">{pillar.title}</h3>
                  <p className="manifesto-pillar__copy">{pillar.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
