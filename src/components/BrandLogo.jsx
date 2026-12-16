import { useState } from 'react';
import { AGENCY_PROFILE, BRAND_LOGOS } from '../data/agencyData';
import { Link } from '../router/Router';
import './BrandLogo.css';

/**
 * Reusable BrandLogo component.
 * - Preserves original colors and aspect ratio (no stretching or recoloring).
 * - Maintains built-in clear-space padding.
 * - Falls back cleanly to a typographic mark if the remote logo fails to load.
 */
export function BrandLogo({
  variant = 'transparent',
  size = 'md',
  surface = 'light',
  showWordmark = true,
  to = '/',
  className = '',
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const src = variant === 'simple' ? BRAND_LOGOS.simple : BRAND_LOGOS.transparent;
  const isSimple = variant === 'simple';

  const content = (
    <>
      <span className="brand-logo__media">
        {!imgFailed ? (
          <img
            src={src}
            alt={`${AGENCY_PROFILE.name} logo`}
            className={`brand-logo__img ${isSimple ? 'brand-logo__img--framed' : ''}`}
            loading="eager"
            decoding="async"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span className="brand-logo__fallback" aria-label={AGENCY_PROFILE.name}>
            {AGENCY_PROFILE.shortName}
          </span>
        )}
      </span>

      {showWordmark && (
        <span className="brand-logo__wordmark">
          <span
            className="brand-logo__name"
            style={{ color: surface === 'light' ? '#111111' : '#FFFFFF' }}
          >
            {AGENCY_PROFILE.name}
          </span>
          <span
            className="brand-logo__sub"
            style={{ color: surface === 'light' ? '#333333' : '#A3A3A3' }}
          >
            Hyderabad · Digital Agency
          </span>
        </span>
      )}
    </>
  );

  const classes = [
    'brand-logo',
    `brand-logo--${size}`,
    surface === 'dark' ? 'brand-logo--on-dark' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={`${AGENCY_PROFILE.name} — Home`}>
        {content}
      </Link>
    );
  }

  return <div className={classes}>{content}</div>;
}
