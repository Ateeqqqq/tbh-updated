import { useState } from 'react';
import { AboutSection } from '../components/AboutSection';
import { ProcessSection } from '../components/ProcessSection';
import { BrandLogo } from '../components/BrandLogo';
import { SocialLinks } from '../components/SocialLinks';
import { Link } from '../router/Router';
import { trackEmailClick, trackPhoneClick } from '../utils/analytics';
import './AboutPage.css';

const VALUE_CARDS = [
  {
    id: 'rev-web',
    title: 'Revenue-Focused Web & Apps',
    desc: 'Conversion-ready websites, e-commerce stores, and mobile apps engineered for speed and clarity.',
  },
  {
    id: 'search-ai',
    title: 'Search & AI Visibility',
    desc: 'Technical SEO, local Hyderabad map pack visibility, and AEO/GEO entity architecture.',
  },
  {
    id: 'fast-exec',
    title: 'Fast Execution Without Bloat',
    desc: 'Direct founder-led collaboration from strategy to launch without agency layers.',
  },
  {
    id: 'lead-funnels',
    title: 'Automated Lead Funnels',
    desc: 'WhatsApp Business API routing, CRM capture, and instant lead qualification flows.',
  },
  {
    id: 'high-speed',
    title: 'High-Speed Engineering',
    desc: 'Clean React, Flutter, Python, and FastAPI builds structured for long-term scale.',
  },
  {
    id: 'transparent',
    title: 'Transparent Delivery',
    desc: 'Clear milestones, honest timelines, and measurable outcomes at every stage.',
  },
];

const COLLAB_SERVICES = [
  'Website Design',
  'Website & App Development',
  'SEO / AEO / GEO',
  'Performance Ads',
  'AI & WhatsApp Automation',
  'Something Else',
];

const CORE_TEAM = [
  {
    name: 'Syed Ateeq Uddin',
    role: 'Founder & Lead Architect',
    focus: 'Product strategy, technical architecture, and client growth systems.',
  },
  {
    name: 'Asim Awais',
    role: 'Full-Stack & Systems Developer',
    focus: 'Web applications, mobile builds, APIs, and production deployments.',
  },
  {
    name: 'Mariya Fatima',
    role: 'Creative & Brand Strategist',
    focus: 'Brand storytelling, campaign direction, and conversion copy.',
  },
];

export function AboutPage() {
  const [selectedService, setSelectedService] = useState(COLLAB_SERVICES[0]);

  return (
    <>
      <AboutSection />

      <section
        className="about-values"
        aria-label="Digital Systems That Power Your Business Growth"
      >
        <div className="container">
          <h2 className="about-values__title">
            Launch Digital Systems That Power Your Business Growth
          </h2>
          <div className="about-values__grid">
            {VALUE_CARDS.map((card) => (
              <article key={card.id} className="about-value-card">
                <span className="about-value-card__icon" aria-hidden="true">
                  ◆
                </span>
                <h3 className="about-value-card__title">{card.title}</h3>
                <p className="about-value-card__desc">{card.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />

      <section className="about-team" aria-label="Core Team">
        <div className="container">
          <h2 className="about-team__title">People Behind The Work</h2>
          <div className="about-team__grid">
            {CORE_TEAM.map((member) => (
              <article key={member.name} className="about-team-card">
                <h3 className="about-team-card__name">{member.name}</h3>
                <p className="about-team-card__role">{member.role}</p>
                <p className="about-team-card__focus">{member.focus}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="about-collab"
        aria-label="Collaborate with The Buzz Media"
      >
        <div className="container about-collab__grid">
          <div className="about-collab__left">
            <BrandLogo variant="on-dark" />
            <h2 className="about-collab__title">
              We&apos;d love to collaborate! Let us know what you&apos;re after
            </h2>

            <div className="about-collab__details">
              <div>
                <span className="about-collab__label">Chat to us</span>
                <a
                  href="mailto:hello.thebuzzmedia@gmail.com"
                  className="about-collab__link"
                  onClick={() => trackEmailClick('about_collab')}
                >
                  hello.thebuzzmedia@gmail.com
                </a>
              </div>
              <div>
                <span className="about-collab__label">Studio</span>
                <p className="about-collab__text">
                  Pillar No 208, MQ Splendor, Unit No 305, 3rd Floor, Rajendra
                  Nagar Rd, Upperpally, Hyderabad, Telangana 500048
                </p>
              </div>
              <div>
                <span className="about-collab__label">Phone</span>
                <a
                  href="tel:+919703012914"
                  className="about-collab__link"
                  onClick={() => trackPhoneClick('about_collab')}
                >
                  +91 97030 12914
                </a>
              </div>
            </div>

            <SocialLinks variant="dark" />
          </div>

          <div className="about-collab__right">
            <div className="about-collab__services">
              {COLLAB_SERVICES.map((service) => {
                const isSelected = selectedService === service;
                return (
                  <button
                    key={service}
                    type="button"
                    className={`about-collab__card ${
                      isSelected ? 'about-collab__card--selected' : ''
                    }`}
                    onClick={() => setSelectedService(service)}
                  >
                    <span className="about-collab__check" aria-hidden="true">
                      {isSelected ? '✓' : ''}
                    </span>
                    <span>{service}</span>
                  </button>
                );
              })}
            </div>

            <div className="about-collab__footer">
              <div className="about-collab__progress" aria-hidden="true">
                <div className="about-collab__progress-bar" />
              </div>
              <Link to="/contact" className="about-collab__continue">
                Continue
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
