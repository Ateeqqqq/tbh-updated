import { AboutSection } from '../components/AboutSection';
import { ProcessSection } from '../components/ProcessSection';
import { ClosingCtaSection } from '../components/ClosingCtaSection';

export function AboutPage() {
  return (
    <>
      <div className="page-identity-bar page-identity-bar--offwhite">
        <div className="container page-identity-bar__inner">
          <span className="page-identity-bar__kicker">
            01 · About The Buzz Media
          </span>
          <span className="page-identity-bar__trail">
            Founder-Led Story · 4-Step Process
          </span>
        </div>
      </div>
      <AboutSection />
      <ProcessSection />
      <ClosingCtaSection />
    </>
  );
}
