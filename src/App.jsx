import { useEffect } from 'react';
import { Route, RouterProvider, Routes, useLocation } from './router/Router';
import { SiteHeader } from './components/SiteHeader';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { CrmPage } from './pages/CrmPage';
import { ContactPage } from './pages/ContactPage';

const CANONICAL_ORIGIN = 'https://www.thebuzzmedia.co.in';

const ROUTE_META = {
  '/': {
    title:
      'The Buzz Media | Digital Marketing, SEO & Web Development Agency in Hyderabad',
    description:
      'Founder-led digital marketing, SEO/AEO/GEO, custom websites, and mobile apps agency in Hyderabad helping businesses across India, the Gulf, and the US generate qualified leads.',
    theme: 'page-theme--home',
  },
  '/about': {
    title: 'About Us & 4-Step Process — The Buzz Media | Hyderabad',
    description:
      'Meet the founder-led team behind The Buzz Media in Hyderabad. Learn how we unite brand strategy, creative production, web/app engineering, and growth systems.',
    theme: 'page-theme--about',
  },
  '/services': {
    title:
      'Services: Web, App Dev, SEO/AEO/GEO & Digital Marketing — The Buzz Media',
    description:
      'Explore The Buzz Media services in Hyderabad: websites, custom web apps & ERP, Flutter/iOS/Android app dev, SEO/AEO/GEO, paid ads, branding, and WhatsApp automation.',
    theme: 'page-theme--services',
  },
  '/work': {
    title: 'Selected Work (18 Live Projects) — The Buzz Media | Hyderabad',
    description:
      'Browse 18 live websites, e-commerce stores, SaaS platforms, and digital brand launches built by The Buzz Media for clients in Hyderabad and globally.',
    theme: 'page-theme--work',
  },
  '/case-studies': {
    title: 'Client Case Studies — The Buzz Media | Hyderabad',
    description:
      'See how The Buzz Media ships custom websites, D2C storefronts, and SaaS platforms—from challenge and build scope to live launch.',
    theme: 'page-theme--case-studies',
  },
  '/blog': {
    title:
      'Blog: Web Engineering, App Dev, SEO & Digital Growth — The Buzz Media',
    description:
      'Practical guides from The Buzz Media in Hyderabad on SEO, AEO, GEO, high-converting web engineering, Flutter app launches, and WhatsApp growth systems.',
    theme: 'page-theme--blog',
  },
  '/contact': {
    title: 'Book Free Consultation & Contact — The Buzz Media | Hyderabad',
    description:
      'Start a quick project brief or reach The Buzz Media in Hyderabad via WhatsApp, phone (+91 97030 12914), or email (hello.thebuzzmedia@gmail.com).',
    theme: 'page-theme--contact',
  },
};

function upsertMetaTag(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(href) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function AppShell() {
  const { pathname } = useLocation();
  const meta = ROUTE_META[pathname] || ROUTE_META['/'];

  useEffect(() => {
    document.title = meta.title;
    upsertMetaTag('description', meta.description);
    const canonicalPath = ROUTE_META[pathname] ? pathname : '/';
    upsertCanonicalLink(`${CANONICAL_ORIGIN}${canonicalPath}`);
  }, [pathname, meta.title, meta.description]);

  const themeClass = meta.theme;

  return (
    <div className={`app-shell ${themeClass}`} data-route={pathname}>
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/crm" element={<CrmPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}

export default App;
