import { PortfolioCoverflow } from '../components/PortfolioCoverflow';
import { ClosingCtaSection } from '../components/ClosingCtaSection';

export function WorkPage() {
  return (
    <>
      <PortfolioCoverflow isPreview={false} />
      <ClosingCtaSection />
    </>
  );
}
