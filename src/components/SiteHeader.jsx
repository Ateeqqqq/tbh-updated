import { useEffect, useState } from 'react';
import {
  HEADER_CONFIG_BY_ROUTE,
  NAVIGATION_ITEMS,
} from '../data/agencyData';
import { Link, useLocation } from '../router/Router';
import { trackPhoneClick } from '../utils/analytics';
import { BrandLogo } from './BrandLogo';
import { SocialLinks } from './SocialLinks';
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from './Icons';
import './SiteHeader.css';

function isNavItemActive(itemTo, currentLocation) {
  const [rawPath, rawHash] = itemTo.split('#');
  const [itemPath, itemQuery = ''] = rawPath.split('?');
  const fullCurrentQuery = currentLocation.search
    ? currentLocation.search.slice(1)
    : '';

  if (rawHash) {
    const isLightPage = [
    '/about',
    '/services',
    '/work',
    '/case-studies',
    '/blog',
    '/contact',
  ].some(
    (p) => location.pathname === p || location.pathname.startsWith(`${p}/`)
  );
  const isLightAtRest = !scrolled && isLightPage;

  return (
      currentLocation.pathname === itemPath &&
      currentLocation.hash === `#${rawHash}`
    );
  }

  if (itemQuery) {
    const isLightPage = [
    '/about',
    '/services',
    '/work',
    '/case-studies',
    '/blog',
    '/contact',
  ].some(
    (p) => location.pathname === p || location.pathname.startsWith(`${p}/`)
  );
  const isLightAtRest = !scrolled && isLightPage;

  return (
      currentLocation.pathname === itemPath && fullCurrentQuery === itemQuery
    );
  }

  if (itemPath === currentLocation.pathname) {
    return !fullCurrentQuery && !currentLocation.hash;
  }

  return false;
}

export function SiteHeader() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const config =
    HEADER_CONFIG_BY_ROUTE[location.pathname] || HEADER_CONFIG_BY_ROUTE['/'];

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    const isLightPage = [
    '/about',
    '/services',
    '/work',
    '/case-studies',
    '/blog',
    '/contact',
  ].some(
    (p) => location.pathname === p || location.pathname.startsWith(`${p}/`)
  );
  const isLightAtRest = !scrolled && isLightPage;

  return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const isLightPage = [
    '/about',
    '/services',
    '/work',
    '/case-studies',
    '/blog',
    '/contact',
  ].some(
    (p) => location.pathname === p || location.pathname.startsWith(`${p}/`)
  );
  const isLightAtRest = !scrolled && isLightPage;

  return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const ctaBtnClass =
    config.cta.variant === 'dark' ? 'btn--outline-dark' : 'btn--primary';

  const isLightPage = [
    '/about',
    '/services',
    '/work',
    '/case-studies',
    '/blog',
    '/contact',
  ].some(
    (p) => location.pathname === p || location.pathname.startsWith(`${p}/`)
  );
  const isLightAtRest = !scrolled && isLightPage;

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="site-header__inner">
        <div className="site-header__brand-group">
          <BrandLogo
            variant="transparent"
            size="lg"
            surface={isLightAtRest ? 'light' : 'dark'}
            to="/"
          />
        </div>

        <nav className="site-nav" aria-label="Page Navigation">
          {config.navItems.map((item) => {
            const active = isNavItemActive(item.to, location);
            const isLightPage = [
    '/about',
    '/services',
    '/work',
    '/case-studies',
    '/blog',
    '/contact',
  ].some(
    (p) => location.pathname === p || location.pathname.startsWith(`${p}/`)
  );
  const isLightAtRest = !scrolled && isLightPage;

  return (
              <Link
                key={item.id}
                to={item.to}
                className={`site-nav__link ${
                  active ? 'site-nav__link--active' : ''
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <div className="site-header__socials">
            <SocialLinks surface={isLightAtRest ? 'light' : 'dark'} />
          </div>

          {config.cta.href ? (
            <a
              href={config.cta.href}
              className="header-luxury-cta site-header__desktop-cta"
              onClick={() => trackPhoneClick('header_cta')}
            >
              <span>{config.cta.label}</span>
              <span className="header-luxury-cta__circle" aria-hidden="true">
                <ArrowUpRightIcon size={15} />
              </span>
            </a>
          ) : (
            <Link
              to={config.cta.to}
              className="header-luxury-cta site-header__desktop-cta"
            >
              <span>{config.cta.label}</span>
              <span className="header-luxury-cta__circle" aria-hidden="true">
                <ArrowUpRightIcon size={15} />
              </span>
            </Link>
          )}

          <button
            type="button"
            className="site-header__menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'mobile-drawer--open' : ''}`}>
        <nav className="mobile-drawer__links" aria-label="Page Contextual Navigation">
          {config.navItems.map((item) => {
            const active = isNavItemActive(item.to, location);
            const isLightPage = [
    '/about',
    '/services',
    '/work',
    '/case-studies',
    '/blog',
    '/contact',
  ].some(
    (p) => location.pathname === p || location.pathname.startsWith(`${p}/`)
  );
  const isLightAtRest = !scrolled && isLightPage;

  return (
              <Link
                key={item.id}
                to={item.to}
                className={`mobile-drawer__link ${
                  active ? 'mobile-drawer__link--active' : ''
                }`}
                aria-current={active ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
              >
                <span>{item.label}</span>
                {active && (
                  <span className="mono-badge mono-badge--peach">Active</span>
                )}
              </Link>
            );
          })}
        </nav>

        {config.cta.href ? (
          <a
            href={config.cta.href}
            className={`btn ${ctaBtnClass}`}
            style={{ width: '100%' }}
            onClick={() => {
              trackPhoneClick('header_mobile_cta');
              setMobileOpen(false);
            }}
          >
            <span>{config.cta.label}</span>
            <ArrowUpRightIcon size={16} />
          </a>
        ) : (
          <Link
            to={config.cta.to}
            className={`btn ${ctaBtnClass}`}
            style={{ width: '100%' }}
            onClick={() => setMobileOpen(false)}
          >
            <span>{config.cta.label}</span>
            <ArrowUpRightIcon size={16} />
          </Link>
        )}

        <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center' }}>
          <SocialLinks surface="dark" />
        </div>
      </div>
    </header>
  );
}
