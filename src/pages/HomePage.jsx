import { HOME_TEASERS } from '../data/agencyData';
import { Link } from '../router/Router';
import { HeroSection } from '../components/HeroSection';
import { PlatformStrip } from '../components/PlatformStrip';
import { SeoSection } from '../components/SeoSection';
import { PortfolioCoverflow } from '../components/PortfolioCoverflow';
import { TechStackSection } from '../components/TechStackSection';
import { FiveStepIntakeFlow } from '../components/FiveStepIntakeFlow';
import { ArrowUpRightIcon } from '../components/Icons';
import './HomePage.css';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <PlatformStrip />
      <TechStackSection />
      <SeoSection />
      <PortfolioCoverflow isPreview={true} />

      <section className="home-intake-band" aria-label="Start a Project Brief">
        <div className="container">
          <FiveStepIntakeFlow surface="dark" title="Start Your Project Brief" />
        </div>
      </section>

      <section className="home-teasers" aria-label="Explore The Buzz Media">
        <div className="container">
          <div className="home-teasers__header">
            <div>
              <h2 className="home-teasers__title">
                See our story, services, work or start a brief
              </h2>
            </div>
            <p className="home-teasers__sub">
              Jump directly to the dedicated page for our Hyderabad studio
              process, all 13 capabilities, 18 live client launches, or our
              interactive discovery flow.
            </p>
          </div>

          <div className="home-teasers__grid">
            {HOME_TEASERS.map((item) => {
              const isContact = item.to === '/contact';
              return (
                <article
                  key={item.id}
                  className={`teaser-card ${
                    isContact ? 'teaser-card--accent' : ''
                  }`}
                >
                  <span className="teaser-card__code">{item.code}</span>
                  <h3 className="teaser-card__title">{item.title}</h3>
                  <p className="teaser-card__desc">{item.description}</p>
                  <Link to={item.to} className="teaser-card__link">
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRightIcon size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
