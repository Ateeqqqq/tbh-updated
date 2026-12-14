import { useEffect } from 'react';
import { AGENCY_PROFILE, BLOG_POSTS } from '../data/agencyData';
import { Link } from '../router/Router';
import { ClosingCtaSection } from '../components/ClosingCtaSection';
import { ArrowUpRightIcon } from '../components/Icons';
import './BlogPage.css';

export function BlogPostPage({ slug }) {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  const resolvedSlug = slug || pathname.replace(/^\/blog\//, '').replace(/\/$/, '');
  const post = BLOG_POSTS.find((item) => item.slug === resolvedSlug) || BLOG_POSTS[0];
  const cleanTitle = post.title.replace(/\.$/, '');

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${cleanTitle} | The Buzz Media`;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    if (metaDesc) {
      metaDesc.setAttribute('content', post.excerpt);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical ? canonical.getAttribute('href') : '';
    const postUrl = `https://www.thebuzzmedia.co.in/blog/${post.slug}`;
    if (canonical) {
      canonical.setAttribute('href', postUrl);
    }

    const scriptId = 'tbm-blog-post-ldjson';
    let ldScript = document.getElementById(scriptId);
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = scriptId;
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: cleanTitle,
      description: post.excerpt,
      url: postUrl,
      publisher: {
        '@type': 'Organization',
        name: 'The Buzz Media',
        url: 'https://www.thebuzzmedia.co.in/',
      },
    });

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      if (canonical && prevCanonical) canonical.setAttribute('href', prevCanonical);
      if (ldScript && ldScript.parentNode) ldScript.parentNode.removeChild(ldScript);
    };
  }, [cleanTitle, post.excerpt, post.slug]);

  return (
    <>
      <section className="blog-hero">
        <div className="container">
          <Link to="/blog" className="blog-post__back">
            <span aria-hidden="true">←</span>
            <span>Back to Blog</span>
          </Link>

          <p className="blog-post__meta">
            {post.categoryLabel} · {post.readTime}
          </p>
          <h1 className="blog-hero__title">{cleanTitle}</h1>
          <p className="blog-hero__sub">{post.excerpt}</p>
        </div>
      </section>

      <section className="blog-grid-section">
        <div className="container">
          <article className="blog-post__article">
            {post.sections.map((para, idx) => (
              <p key={idx} className="blog-post__para">
                {para}
              </p>
            ))}

            <div className="blog-post__actions">
              <Link to="/contact" className="btn btn--primary">
                <span>{AGENCY_PROFILE.primaryCtaLabel}</span>
                <ArrowUpRightIcon size={16} />
              </Link>
              <Link to="/blog" className="btn btn--outline">
                <span>More Articles</span>
              </Link>
            </div>
          </article>
        </div>
      </section>

      <ClosingCtaSection />
    </>
  );
}
