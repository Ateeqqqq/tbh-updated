import { AGENCY_PROFILE } from '../data/agencyData';
import { Link } from '../router/Router';
import { HeroSphereVisual } from './HeroSphereVisual';
import { QuickBuildStrip } from './QuickBuildStrip';
import { ArrowUpRightIcon } from './Icons';
import './HeroSection.css';

export function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-section__grid">
        <div>
          <div className="hero-section__kicker-row">
            <span className="eyebrow-tag">Founder-Led Digital Agency</span>
            <span className="hero-section__location-pill">
              Hyderabad, India · Global Delivery
            </span>
          </div>

          <h1 className="hero-section__title">
            <span className="hero-section__formula">Buzz =</span> the{' '}
            <span className="serif-accent">attention</span> your brand deserves.
          </h1>

          <p className="hero-section__lead">{AGENCY_PROFILE.heroSubheadline}</p>

          <div className="hero-section__actions">
            <Link to="/contact" className="btn btn--primary">
              <span>{AGENCY_PROFILE.primaryCtaLabel}</span>
              <ArrowUpRightIcon size={17} />
            </Link>
            <Link to="/services" className="btn btn--outline">
              <span>Explore Our Services</span>
            </Link>
          </div>

          <QuickBuildStrip surface="light" className="hero-discovery-box" />
        </div>

        <div className="hero-section__visual">
          <HeroSphereVisual
            variant="hero"
            topLabel="STRATEGY · CREATIVE"
            bottomLabel="HYD · TECH"
          />
          <p className="hero-section__visual-caption">
            {AGENCY_PROFILE.contact.instagramHandle} · Direct Founder Access
          </p>
        </div>
      </div>
    </section>
  );
}
