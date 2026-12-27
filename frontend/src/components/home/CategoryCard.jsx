import { Link } from 'react-router-dom';
import SmartImage from '../common/SmartImage';
import { IconArrowRight } from '../common/Icons';

/**
 * Category card for homepage showcase sections.
 * Clicking navigates directly to Store with category (+ optional subcategory) filter applied.
 */
export default function CategoryCard({ image, name, description, to, accent = '#0284c7' }) {
  return (
    <Link to={to} className="cat-card" style={{ '--cat-accent': accent }}>
      <div className="cat-card-media">
        <SmartImage src={image} alt={name} aspectRatio="4 / 3" className="cat-card-img" />
      </div>
      <div className="cat-card-body">
        <h3 className="cat-card-title">{name}</h3>
        <p className="cat-card-desc">{description}</p>
        <span className="cat-card-cta">
          Explore <IconArrowRight size={15} className="cta-arrow" />
        </span>
      </div>
    </Link>
  );
}
