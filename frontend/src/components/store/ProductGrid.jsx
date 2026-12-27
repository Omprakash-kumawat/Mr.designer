import ProductCard from './ProductCard';
import { IconSearch } from '../common/Icons';

export default function ProductGrid({ products, onClearFilters }) {
  if (!products.length) {
    return (
      <div className="store-empty-state">
        <div className="empty-icon-circle">
          <IconSearch size={28} />
        </div>
        <h3>No matching products found</h3>
        <p>
          Try adjusting your search keywords, clearing the price filter, or exploring another
          category.
        </p>
        {onClearFilters && (
          <button type="button" className="btn btn-primary" onClick={onClearFilters}>
            Reset All Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="product-grid-modern">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
