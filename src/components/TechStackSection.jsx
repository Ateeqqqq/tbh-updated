import { useState } from 'react';
import { TECH_STACK_ITEMS, TECH_STACK_TABS } from '../data/agencyData';
import './TechStackSection.css';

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
            <span className="eyebrow-tag">Engineering &amp; Platforms</span>
            <h2 className="tech-stack__title">
              Our technical stack{' '}
              <span className="serif-accent">in production.</span>
            </h2>
          </div>

          <p className="tech-stack__sub">
            Switch disciplines below to see the core mobile, web, programming,
            and backend technologies powering our client builds.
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

        <div className="tech-stack__grid" key={activeTab}>
          {items.map((tool) => (
            <article key={tool.name} className="tech-card">
              <div className="tech-card__top">
                <span className="tech-card__badge" aria-hidden="true">
                  {tool.code}
                </span>
                <span className="tech-card__role">{tool.role}</span>
              </div>
              <h3 className="tech-card__name">{tool.name}</h3>
              <p className="tech-card__detail">{tool.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
