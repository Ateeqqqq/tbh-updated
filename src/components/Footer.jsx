import { AGENCY_PROFILE, NAVIGATION_ITEMS } from '../data/agencyData';
import { Link } from '../router/Router';
import { trackEmailClick, trackPhoneClick } from '../utils/analytics';
import { BrandLogo } from './BrandLogo';
import { SocialLinks } from './SocialLinks';
import './Footer.css';

const FOOTER_SERVICE_GROUPS = [
  {
    label: 'Growth & Search',
    to: '/services?cat=growth',
    items:
      'Performance Marketing, Social Media, SEO / AEO / GEO, Lead Systems, Strategy',
  },
  {
    label: 'Creative & Studio',
    to: '/services?cat=creative',
    items: 'Content Creation & Studio Production, Graphic Design & Brand Creatives',
  },
  {
    label: 'Websites & ERP',
    to: '/services?cat=technology',
    items:
      'Website Design & Development, ERP & Business Software, Web Apps & Platforms',
  },
  {
    label: 'App Dev',
    to: '/services?cat=app-dev',
    items:
      'Flutter, Android, iOS, Play Store & App Store Launch, Push & API Sync',
  },
  {
    label: 'Automation & AI',
    to: '/services?cat=automation',
    items: 'WhatsApp Business API & Automation, AI-Powered Creative & Video',
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__grid">
          <div>
            <BrandLogo variant="simple" size="md" surface="dark" to="/" />
            <p className="site-footer__tagline">
              {AGENCY_PROFILE.tagline} {AGENCY_PROFILE.positioning}
            </p>
            <div style={{ marginTop: '1.1rem' }}>
              <SocialLinks surface="dark" />
            </div>
          </div>

          <div>
            <h2 className="site-footer__col-title">Pages</h2>
            <nav className="site-footer__nav" aria-label="Footer Navigation">
              {NAVIGATION_ITEMS.map((item) => (
                <Link key={item.id} to={item.to} className="site-footer__link">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="site-footer__col-title">Services</h2>
            <div className="site-footer__services-groups">
              {FOOTER_SERVICE_GROUPS.map((group) => (
                <div key={group.label}>
                  <Link to={group.to} className="site-footer__group-label">
                    {group.label}
                  </Link>
                  <p className="site-footer__group-items">{group.items}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="site-footer__col-title">Hyderabad Studio</h2>
            <address className="site-footer__address">
              {AGENCY_PROFILE.location.addressLine}
            </address>

            <div className="site-footer__contact-list">
              <div className="site-footer__phones">
                <a
                  href="tel:9703012914"
                  className="site-footer__link"
                  onClick={() => trackPhoneClick('footer')}
                >
                  97030 12914
                </a>
                <span className="site-footer__sep" aria-hidden="true">
                  /
                </span>
                <a
                  href="tel:9182041323"
                  className="site-footer__link"
                  onClick={() => trackPhoneClick('footer')}
                >
                  9182041323
                </a>
              </div>

              <a
                href={`mailto:${AGENCY_PROFILE.contact.email}`}
                className="site-footer__link"
                onClick={() => trackEmailClick('footer')}
              >
                {AGENCY_PROFILE.contact.email}
              </a>

              <a
                href={AGENCY_PROFILE.contact.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__link"
              >
                {AGENCY_PROFILE.contact.websiteUrl}
              </a>

              <a
                href={AGENCY_PROFILE.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__link"
              >
                Instagram: {AGENCY_PROFILE.contact.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>
            © {currentYear} {AGENCY_PROFILE.name}. All rights reserved.
          </span>
          <span>
            Founder-Led Digital Growth, Creative &amp; Technology · Hyderabad
          </span>
        </div>
      </div>
    </footer>
  );
}
