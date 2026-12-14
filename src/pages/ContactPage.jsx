import { AGENCY_PROFILE } from '../data/agencyData';
import { HeroSphereVisual } from '../components/HeroSphereVisual';
import { ProjectDiscoveryFlow } from '../components/ProjectDiscoveryFlow';
import { SocialLinks } from '../components/SocialLinks';
import {
  trackEmailClick,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../utils/analytics';
import { ArrowUpRightIcon } from '../components/Icons';
import './ContactPage.css';

export function ContactPage() {
  return (
    <>
      <div className="page-identity-bar page-identity-bar--dark">
        <div className="container page-identity-bar__inner">
          <span className="page-identity-bar__kicker">
            04 · Direct Consultation &amp; Studio Desk
          </span>
          <span className="page-identity-bar__trail">
            Hyderabad, Telangana 500048 · Interactive Brief
          </span>
        </div>
      </div>

      <section className="contact-hero">
        <div className="container contact-hero__grid">
          <div>
            <span className="eyebrow-tag">
              Contact The Buzz Media · Hyderabad
            </span>
            <h1 className="contact-hero__title">
              {AGENCY_PROFILE.primaryCtaLabel}{' '}
              <span className="serif-accent">in 30 seconds.</span>
            </h1>
            <p className="contact-hero__sub">
              {AGENCY_PROFILE.tagline} Answer a few quick prompts below so we
              can map out the right growth, creative, or software plan—or reach
              our Hyderabad studio directly.
            </p>
          </div>

          <div>
            <HeroSphereVisual
              variant="hero"
              topLabel="WHAT WILL WE BUILD?"
              bottomLabel="HYD · 500048"
            />
          </div>
        </div>
      </section>

      <section className="contact-main">
        <div className="container contact-main__grid">
          <ProjectDiscoveryFlow />

          <aside
            className="contact-info-stack"
            aria-label="Direct Contact Details"
          >
            <div className="contact-info-card">
              <span className="contact-info-card__label">
                Tap to Call or WhatsApp
              </span>
              <a
                href="tel:9703012914"
                className="contact-info-card__link"
                onClick={() => trackPhoneClick('contact_sidebar')}
              >
                <span>97030 12914</span>
                <ArrowUpRightIcon size={15} />
              </a>
              <a
                href="tel:9182041323"
                className="contact-info-card__link"
                onClick={() => trackPhoneClick('contact_sidebar')}
              >
                <span>9182041323</span>
                <ArrowUpRightIcon size={15} />
              </a>
              <a
                href="https://wa.me/919703012914"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--sm"
                style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
                onClick={() => trackWhatsAppClick('contact_sidebar')}
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRightIcon size={15} />
              </a>
            </div>

            <div className="contact-info-card">
              <span className="contact-info-card__label">Email</span>
              <a
                href={`mailto:${AGENCY_PROFILE.contact.email}`}
                className="contact-info-card__link"
                onClick={() => trackEmailClick('contact_sidebar')}
              >
                <span>{AGENCY_PROFILE.contact.email}</span>
                <ArrowUpRightIcon size={15} />
              </a>
            </div>

            <div className="contact-info-card">
              <span className="contact-info-card__label">
                Socials &amp; Website
              </span>
              <div style={{ marginTop: '0.25rem', marginBottom: '0.35rem' }}>
                <SocialLinks surface="light" showLabels={true} />
              </div>
              <a
                href={AGENCY_PROFILE.contact.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-card__link"
              >
                <span>{AGENCY_PROFILE.contact.website}</span>
                <ArrowUpRightIcon size={15} />
              </a>
            </div>

            <div className="contact-info-card contact-info-card--dark">
              <span className="contact-info-card__label">
                Hyderabad Studio Address
              </span>
              <address className="contact-info-card__address">
                {AGENCY_PROFILE.location.addressLine}
              </address>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
