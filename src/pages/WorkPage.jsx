import { PortfolioCoverflow } from '../components/PortfolioCoverflow';
import { ClosingCtaSection } from '../components/ClosingCtaSection';

export function WorkPage() {
  return (
    <>
      <div className="page-identity-bar page-identity-bar--ivory">
        <div className="container page-identity-bar__inner">
          <span className="page-identity-bar__kicker">
            03 · Selected Client Portfolio
          </span>
          <span className="page-identity-bar__trail">
            18 Live Digital Launches · 3D Deck Showcase
          </span>
        </div>
      </div>
      <PortfolioCoverflow isPreview={false} />
      <ClosingCtaSection />
    </>
  );
}
