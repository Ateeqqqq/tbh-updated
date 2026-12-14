import { AGENCY_PROFILE } from '../data/agencyData';
import { Link } from '../router/Router';
import {
  trackEmailClick,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../utils/analytics';
import { HeroSphereVisual } from './HeroSphereVisual';
import { QuickBuildStrip } from './QuickBuildStrip';
import { SocialLinks } from './SocialLinks';
import { ArrowUpRightIcon } from './Icons';
import './ClosingCtaSection.css';

export function ClosingCtaSection() {
  return (
    <section id="contact-cta" className="closing-cta">
      <div className="container closing-cta__grid">
        <div>
          <span className="eyebrow-tag">Start A Conversation</span>
          <h2 className="closing-cta__title">
            Ready to build the{' '}
            <span className="serif-accent">buzz</span> around your brand?
          </h2>
          <p className="closing-cta__desc">
            {AGENCY_PROFILE.tagline} Book a free 30-minute consultation with our
            Hyderabad team to map out your growth, creative, and technology
            roadmap—or message us directly on WhatsApp.
          </p>

          <div className="closing-cta__actions">
            <Link to="/contact" className="btn btn--primary">
              <span>{AGENCY_PROFILE.primaryCtaLabel}</span>
              <ArrowUpRightIcon size={17} />
            </Link>

            <a
              href="https://wa.me/919703012914?text=Hi%20The%20Buzz%20Media%2C%20I%20would%20like%20to%20book%20a%20free%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline-dark"
              onClick={() => trackWhatsAppClick('closing_cta')}
            >
              <span>WhatsApp 97030 12914</span>
              <ArrowUpRightIcon size={16} />
            </a>
          </div>

          <QuickBuildStrip surface="dark" className="closing-cta__quick-build" />

          <div style={{ marginTop: '1.35rem' }}>
            <SocialLinks surface="dark" showLabels={true} />
          </div>

          <div className="closing-cta__strip">
            <div>
              <span className="closing-cta__label">Call Direct</span>
              <div>
                <a
                  href="tel:9703012914"
                  className="closing-cta__link"
                  onClick={() => trackPhoneClick('closing_cta')}
                >
                  97030 12914
                </a>
              </div>
              <div>
                <a
                  href="tel:9182041323"
                  className="closing-cta__link"
                  onClick={() => trackPhoneClick('closing_cta')}
                >
                  9182041323
                </a>
              </div>
            </div>

            <div>
              <span className="closing-cta__label">Email &amp; Social</span>
              <div>
                <a
                  href={`mailto:${AGENCY_PROFILE.contact.email}`}
                  className="closing-cta__link"
                  onClick={() => trackEmailClick('closing_cta')}
                >
                  {AGENCY_PROFILE.contact.email}
                </a>
              </div>
              <div>
                <a
                  href={AGENCY_PROFILE.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="closing-cta__link"
                >
                  Instagram {AGENCY_PROFILE.contact.instagramHandle}
                </a>
              </div>
            </div>

            <div>
              <span className="closing-cta__label">Hyderabad Studio</span>
              <span>MQ Splendor, Unit 305, Pillar No. 209</span>
            </div>
          </div>
        </div>

        <div>
          <HeroSphereVisual
            variant="cta"
            topLabel="BOOK CONSULTATION"
            bottomLabel="THEBUZZM"
          />
        </div>
      </div>
    </section>
  );
}
