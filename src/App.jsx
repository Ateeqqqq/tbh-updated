import { useEffect } from 'react';
import { Route, RouterProvider, Routes, useLocation } from './router/Router';
import { SiteHeader } from './components/SiteHeader';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { ContactPage } from './pages/ContactPage';

const ROUTE_TITLES = {
  '/': 'The Buzz Media — Digital Growth, Creative & Technology Agency | Hyderabad',
  '/about': 'About & 4-Step Process — The Buzz Media | Hyderabad',
  '/services': '13 Integrated Services — The Buzz Media | Hyderabad',
  '/work': 'Selected Client Work (18 Projects) — The Buzz Media',
  '/contact': 'Book Free Consultation & Contact — The Buzz Media',
};

const ROUTE_THEME_CLASSES = {
  '/': 'page-theme--home',
  '/about': 'page-theme--about',
  '/services': 'page-theme--services',
  '/work': 'page-theme--work',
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
