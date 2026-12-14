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
import { ContactPage } from './pages/ContactPage';

const ROUTE_TITLES = {
  '/': 'The Buzz Media — Digital Growth, Creative & Technology Agency | Hyderabad',
  '/about': 'About & 4-Step Process — The Buzz Media | Hyderabad',
  '/services': '13 Integrated Services — The Buzz Media | Hyderabad',
  '/work': 'Selected Client Work (18 Projects) — The Buzz Media',
  '/case-studies': 'Client Case Studies — The Buzz Media | Hyderabad',
  '/blog': 'Founder Insights & Guides — The Buzz Media | Hyderabad',
  '/contact': 'Book Free Consultation & Contact — The Buzz Media',
};

const ROUTE_THEME_CLASSES = {
  '/': 'page-theme--home',
  '/about': 'page-theme--about',
  '/services': 'page-theme--services',
  '/work': 'page-theme--work',
  '/case-studies': 'page-theme--case-studies',
  '/blog': 'page-theme--blog',
  '/contact': 'page-theme--contact',
};

function AppShell() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] || ROUTE_TITLES['/'];
  }, [pathname]);

  const themeClass = ROUTE_THEME_CLASSES[pathname] || 'page-theme--home';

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
          <Route path="/contact" element={<ContactPage />} />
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
