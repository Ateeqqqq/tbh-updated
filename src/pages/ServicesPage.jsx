import { ServicesSection } from '../components/ServicesSection';
import { TechStackSection } from '../components/TechStackSection';
import { ClosingCtaSection } from '../components/ClosingCtaSection';

export function ServicesPage() {
  return (
    <>
      <div className="page-identity-bar page-identity-bar--dark">
        <div className="container page-identity-bar__inner">
          <span className="page-identity-bar__kicker">
            02 · Capability &amp; Systems Index
          </span>
          <span className="page-identity-bar__trail">
            13 Integrated Services · Engineering Stack
          </span>
        </div>
      </div>
      <ServicesSection />
      <TechStackSection />
      <ClosingCtaSection />
    </>
  );
}
