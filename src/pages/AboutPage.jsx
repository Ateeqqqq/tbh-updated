import { AboutSection } from '../components/AboutSection';
import { ProcessSection } from '../components/ProcessSection';
import { FiveStepIntakeFlow } from '../components/FiveStepIntakeFlow';
import { ClosingCtaSection } from '../components/ClosingCtaSection';

export function AboutPage() {
  return (
    <>
      <AboutSection />
      <ProcessSection />
      <section className="about-intake-band" aria-label="Start a Studio Brief">
        <div className="container">
          <FiveStepIntakeFlow
            surface="dark"
            title="Start a Studio Brief with Our Hyderabad Team"
          />
        </div>
      </section>
      <ClosingCtaSection />
    </>
  );
}
