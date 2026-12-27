import { Link } from 'react-router-dom';
import CategoryCard from './CategoryCard';
import CategorySkeleton from '../skeletons/CategorySkeleton';
import { IconArrowRight } from '../common/Icons';

export default function CategorySection({ category, loading = false, index = 0 }) {
  const isAltBg = index % 2 === 1;

  return (
    <section
      id={category.slug}
      className={`home-cat-section ${isAltBg ? 'alt-surface' : ''}`}
    >
      <div className="container">
        <div className="section-head-row">
          <div className="section-head-left">
            <span
              className="section-badge"
              style={{ color: category.accent, background: category.accentSoft }}
            >
              0{index + 1} · {category.shortName}
            </span>
            <h2 className="section-title">{category.name}</h2>
            <p className="section-subtitle">{category.tagline}</p>
          </div>

          <Link
            to={`/store?category=${category.slug}`}
            className="section-view-all"
            style={{ '--cat-accent': category.accent }}
          >
            Explore All {category.shortName}
            <IconArrowRight size={16} />
          </Link>
        </div>

        <div className="cat-grid">
          {loading ? (
            <CategorySkeleton count={Math.min(category.subcategories.length, 4)} />
          ) : (
            category.subcategories.map((sub) => (
              <CategoryCard
                key={sub.slug}
                image={sub.image}
                name={sub.name}
                description={sub.description}
                accent={category.accent}
                to={`/store?category=${category.slug}&sub=${sub.slug}`}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
