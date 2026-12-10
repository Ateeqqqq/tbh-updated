import { useState } from 'react';
import {
  ABOUT_SECTION_DATA,
  AGENCY_PROFILE,
  FOUNDER_PROFILE,
} from '../data/agencyData';
import { Link } from '../router/Router';
import { ArrowUpRightIcon, UserIcon } from './Icons';
import './AboutSection.css';

export function AboutSection() {
  const [photoError, setPhotoError] = useState(false);
  const hasPhoto = Boolean(FOUNDER_PROFILE.founderPhoto) && !photoError;

  return (
    <section id="about" className="about-section">
      <div className="container about-section__grid">
        <div className="founder-portrait">
          <div className="founder-portrait__frame">
            {hasPhoto ? (
              <img
                src={FOUNDER_PROFILE.founderPhoto}
                alt={FOUNDER_PROFILE.photoAlt}
                className="founder-portrait__img"
                onError={() => setPhotoError(true)}
              />
            ) : (
              <>
                <span
                  className="founder-portrait__corner founder-portrait__corner--tl"
                  aria-hidden="true"
                />
                <span
                  className="founder-portrait__corner founder-portrait__corner--br"
                  aria-hidden="true"
                />
                <div className="founder-portrait__avatar">
                  <UserIcon size={30} />
                </div>
                <span className="founder-portrait__placeholder-title">
                  {FOUNDER_PROFILE.placeholderLabel}
                </span>
                <p className="founder-portrait__placeholder-sub">
                  Dedicated portrait slot ready for founder photography (
                  <code>founderPhoto</code>).
                </p>
              </>
            )}
          </div>

          <div className="founder-portrait__caption">
            <span className="founder-portrait__role">
              {FOUNDER_PROFILE.role}
            </span>
            <span className="founder-portrait__loc">
              {FOUNDER_PROFILE.locationLabel}
            </span>
          </div>
        </div>

        <div>
          <span className="eyebrow-tag">{ABOUT_SECTION_DATA.eyebrow}</span>
          <h1 className="about-copy__title">
            {ABOUT_SECTION_DATA.headlinePrefix}{' '}
            <span className="serif-accent">
              {ABOUT_SECTION_DATA.headlineEmphasis}
            </span>{' '}
            {ABOUT_SECTION_DATA.headlineSuffix}
          </h1>

          <div className="about-copy__body">
            {ABOUT_SECTION_DATA.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <div
            className="about-copy__tags"
            aria-label="Capabilities Under One Roof"
          >
            {ABOUT_SECTION_DATA.capabilitiesList.map((item) => (
              <span key={item} className="about-copy__tag">
                {item}
              </span>
            ))}
          </div>

          <p className="about-copy__note">{FOUNDER_PROFILE.directAccessNote}</p>

          <div className="about-copy__actions">
            <Link to="/contact" className="btn btn--primary">
              <span>{AGENCY_PROFILE.primaryCtaLabel}</span>
              <ArrowUpRightIcon size={17} />
            </Link>
            <Link to="/work" className="btn btn--outline">
              <span>See Live Client Work</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
