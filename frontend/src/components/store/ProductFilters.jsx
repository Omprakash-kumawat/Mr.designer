import { CATEGORIES } from '../../data/categories';
import { formatPrice } from '../../utils/formatPrice';
import { IconClose } from '../common/Icons';

export default function ProductFilters({
  selectedCategory,
  selectedSubcategory,
  priceRange,
  bounds,
  onlyFeatured,
  onlyNew,
  hasActiveFilters,
  onSelectCategory,
  onSelectSubcategory,
  onPriceChange,
  onToggleFeatured,
  onToggleNew,
  onClearAll,
  onCloseMobile,
  isMobileDrawer = false,
}) {
  const activeCatObj = CATEGORIES.find((c) => c.slug === selectedCategory) || null;

  return (
    <div className={`filters-panel ${isMobileDrawer ? 'is-drawer' : ''}`}>
      <div className="filters-header">
        <h3>Filters</h3>
        <div className="filters-header-actions">
          {hasActiveFilters && (
            <button type="button" className="filters-reset-link" onClick={onClearAll}>
              Clear all
            </button>
          )}
          {isMobileDrawer && (
            <button
              type="button"
              className="filters-close-btn"
              onClick={onCloseMobile}
              aria-label="Close filters"
            >
              <IconClose size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <div className="filter-group">
        <h4 className="filter-group-title">Category</h4>
        <div className="filter-list">
          <button
            type="button"
            className={`filter-option ${!selectedCategory ? 'active' : ''}`}
            onClick={() => onSelectCategory('')}
          >
            <span>All Categories</span>
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              className={`filter-option ${selectedCategory === cat.slug ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat.slug)}
            >
              <span className="filter-option-inner">
                <span className="cat-dot" style={{ background: cat.accent }} />
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Subcategory Filter (dynamically responds to selected category) */}
      {activeCatObj && (
        <div className="filter-group">
          <h4 className="filter-group-title">Subcategory</h4>
          <div className="filter-list">
            <button
              type="button"
              className={`filter-option ${!selectedSubcategory ? 'active' : ''}`}
              onClick={() => onSelectSubcategory('')}
            >
              <span>All {activeCatObj.shortName}</span>
            </button>
            {activeCatObj.subcategories.map((sub) => (
              <button
                key={sub.slug}
                type="button"
                className={`filter-option ${selectedSubcategory === sub.slug ? 'active' : ''}`}
                onClick={() => onSelectSubcategory(sub.slug)}
              >
                <span>{sub.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price Range Filter */}
      <div className="filter-group">
        <h4 className="filter-group-title">Price Range</h4>
        <div className="price-range-display">
          <span>{formatPrice(priceRange[0])}</span>
          <span>—</span>
          <span>{formatPrice(priceRange[1])}</span>
        </div>
        <div className="price-inputs-row">
          <label className="price-input-box">
            <span>Min</span>
            <input
              type="number"
              min={bounds.min}
              max={priceRange[1]}
              value={priceRange[0]}
              onChange={(e) => {
                const v = Math.max(bounds.min, Math.min(Number(e.target.value) || 0, priceRange[1]));
                onPriceChange([v, priceRange[1]]);
              }}
            />
          </label>
          <label className="price-input-box">
            <span>Max</span>
            <input
              type="number"
              min={priceRange[0]}
              max={bounds.max}
              value={priceRange[1]}
              onChange={(e) => {
                const v = Math.min(bounds.max, Math.max(Number(e.target.value) || 0, priceRange[0]));
                onPriceChange([priceRange[0], v]);
              }}
            />
          </label>
        </div>
        <input
          type="range"
          min={bounds.min}
          max={bounds.max}
          step={50}
          value={priceRange[1]}
          onChange={(e) => onPriceChange([priceRange[0], Number(e.target.value)])}
          className="price-slider"
          aria-label="Maximum price filter"
        />
      </div>

      {/* Highlights Toggles */}
      <div className="filter-group">
        <h4 className="filter-group-title">Highlights</h4>
        <label className="filter-checkbox">
          <input type="checkbox" checked={onlyFeatured} onChange={onToggleFeatured} />
          <span>Featured Products Only</span>
        </label>
        <label className="filter-checkbox">
          <input type="checkbox" checked={onlyNew} onChange={onToggleNew} />
          <span>New Arrivals Only</span>
        </label>
      </div>

      {isMobileDrawer && (
        <button type="button" className="btn btn-primary btn-full" onClick={onCloseMobile}>
          Apply Filters
        </button>
      )}
    </div>
  );
}
