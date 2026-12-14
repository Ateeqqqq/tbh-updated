import { useState } from 'react';
import {
  AGENCY_PROFILE,
  BLOG_CATEGORIES,
  BLOG_POSTS,
} from '../data/agencyData';
import { Link } from '../router/Router';
import { ClosingCtaSection } from '../components/ClosingCtaSection';
import { ArrowUpRightIcon, CloseIcon } from '../components/Icons';
import './BlogPage.css';

export function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visiblePosts =
    activeCategory === 'all'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  return (
    <>
      <section className="blog-hero">
        <div className="container">
          <span className="eyebrow-tag">06 · Founder Insights &amp; Guides</span>
          <h1 className="blog-hero__title">
            Playbooks on web, apps,{' '}
            <span className="serif-accent">SEO &amp; digital growth.</span>
          </h1>
          <p className="blog-hero__sub">
            Practical notes from our Hyderabad studio on building fast websites,
            shipping Flutter apps, structuring SEO / AEO / GEO, and turning
            attention into qualified pipeline.
          </p>
        </div>
      </section>

      <section className="blog-main">
        <div className="container">
          <div
            className="blog-filters"
            role="tablist"
            aria-label="Filter articles by topic"
          >
            {BLOG_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`blog-filter-btn ${
                    isActive ? 'blog-filter-btn--active' : ''
                  }`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="blog-grid">
            {visiblePosts.map((post) => (
              <article key={post.id} className="blog-card">
                <div className="blog-card__meta">
                  <span className="blog-card__cat">{post.categoryLabel}</span>
                  <span className="blog-card__time">{post.readTime}</span>
                </div>

                <h2 className="blog-card__title">{post.title}</h2>
                <p className="blog-card__excerpt">{post.excerpt}</p>

                <div className="blog-card__footer">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="btn btn--primary btn--sm"
                  >
                    <span>Read Article</span>
                    <ArrowUpRightIcon size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaSection />
    </>
  );
}
