import { useEffect, useState } from 'react';
import { CATEGORIES } from '../data/categories';
import Hero from '../components/home/Hero';
import CategorySection from '../components/home/CategorySection';
import PromoBanner from '../components/home/PromoBanner';
import WhyChooseUs from '../components/home/WhyChooseUs';
import CtaSection from '../components/home/CtaSection';

/**
 * Redesigned categories-focused homepage.
 * Displays the 4 major product categories instead of dumping the entire product catalog.
 */
export default function Home() {
  const [loading, setLoading] = useState(true);

  // Brief simulated async load to demonstrate smooth CategorySkeleton shimmer
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 380);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="home-page">
      <Hero />

      {/* Category Jump Bar */}
      <div id="categories-start" className="home-cat-nav">
        <div className="container home-cat-nav-inner">
          <span className="home-cat-nav-label">Shop by Category</span>
          <div className="home-cat-nav-links">
            {CATEGORIES.map((cat, i) => (
              <a
                key={cat.slug}
                href={`#${cat.slug}`}
                className="home-cat-jump"
                style={{ '--cat-accent': cat.accent }}
              >
                <span className="jump-num">0{i + 1}</span>
                {cat.shortName}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* First two main categories */}
      {CATEGORIES.slice(0, 2).map((cat, idx) => (
        <CategorySection key={cat.slug} category={cat} loading={loading} index={idx} />
      ))}

      {/* Featured Services / Promotional Banner */}
      <PromoBanner />

      {/* Next two main categories (Acrylic CNC & UV Printing) */}
      {CATEGORIES.slice(2).map((cat, idx) => (
        <CategorySection key={cat.slug} category={cat} loading={loading} index={idx + 2} />
      ))}

      <WhyChooseUs />
      <CtaSection />
    </div>
  );
}
