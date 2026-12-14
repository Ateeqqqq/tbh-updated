import { useState } from 'react';
import { TECH_STACK_ITEMS, TECH_STACK_TABS } from '../data/agencyData';
import './TechStackSection.css';

function TechToolGlyph({ code }) {
  return (
    <span className="tech-square__icon-box" aria-hidden="true">
      <span className="tech-square__code">{code}</span>
    </span>
  );
}

export function TechStackSection() {
  const [activeTab, setActiveTab] = useState(TECH_STACK_TABS[0].id);
  const items = TECH_STACK_ITEMS[activeTab] || [];

  return (
    <section
      className="tech-stack"
      aria-label="Technical Stack and Engineering Tools"
    >
      <div className="container">
        <div className="tech-stack__header">
          <div>
            <h2 className="tech-stack__title">Engineering &amp; Platforms</h2>
            <p className="tech-stack__lead">Technical stack in production</p>
          </div>

          <p className="tech-stack__sub">
            Switch categories to explore the mobile, web, programming, and
            backend technologies behind our client launches.
          </p>
        </div>

        <div
          className="tech-stack__tabs"
          role="tablist"
          aria-label="Technical Stack Categories"
        >
          {TECH_STACK_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`tech-stack__tab ${
                  isActive ? 'tech-stack__tab--active' : ''
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          className={`tech-stack__grid ${
            items.length === 3 ? 'tech-stack__grid--three' : ''
          }`}
          key={activeTab}
        >
          {items.map((tool) => (
            <article key={tool.name} className="tbm-stack-card">
              <div className="tbm-stack-card__blob" aria-hidden="true" />
              <div className="tbm-stack-card__bg">
                <TechToolGlyph code={tool.code} />

                <h3 className="tech-square__title">{tool.name}</h3>

                <div
                  className="tech-square__dots"
                  aria-label={`Stack focus level ${tool.dots} of 5`}
                >
                  {[1, 2, 3, 4, 5].map((dot) => (
                    <span
                      key={dot}
                      className={`tech-square__dot ${
                        dot <= tool.dots ? 'tech-square__dot--active' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
