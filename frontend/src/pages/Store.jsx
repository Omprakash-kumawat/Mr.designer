import { useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CATEGORIES,
  getCategoryBySlug,
  getSubcategoryBySlug,
  resolveCategorySlug,
} from '../data/categories';
import { getAllProducts, getPriceBounds } from '../data/products';
import StoreSlider from '../components/StoreSlider';
import Breadcrumb from '../components/common/Breadcrumb';
import SearchBar from '../components/store/SearchBar';
import ProductFilters from '../components/store/ProductFilters';
import ProductGrid from '../components/store/ProductGrid';
import StoreSkeleton from '../components/skeletons/StoreSkeleton';
import { IconClose, IconFilter } from '../components/common/Icons';

const PAGE_SIZE = 9;

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'discount', label: 'Biggest Savings' },
];

export default function Store() {
  const [searchParams, setSearchParams] = useSearchParams();
  const bounds = useMemo(() => getPriceBounds(), []);
  const allProducts = useMemo(() => getAllProducts(), []);

  // Read filters from URL query parameters so filtered pages are shareable & refresh-safe
  const urlCategory = resolveCategorySlug(searchParams.get('category') || '');
  const urlSub = searchParams.get('sub') || '';
  const urlQuery = searchParams.get('q') || '';
  const urlSort = searchParams.get('sort') || 'featured';
  const urlFeatured = searchParams.get('featured') === 'true';
  const urlNew = searchParams.get('new') === 'true';
  const urlMin = searchParams.get('min') ? Number(searchParams.get('min')) : bounds.min;
  const urlMax = searchParams.get('max') ? Number(searchParams.get('max')) : bounds.max;

  const [searchInput, setSearchInput] = useState(urlQuery);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSearchInput(urlQuery);
  }, [urlQuery]);

  // Simulate realistic async catalog loading with skeleton shimmer on filter/sort changes
  useEffect(() => {
    setLoading(true);
    setVisibleCount(PAGE_SIZE);
    const t = setTimeout(() => setLoading(false), 320);
    return () => clearTimeout(t);
  }, [urlCategory, urlSub, urlSort, urlFeatured, urlNew, urlQuery]);

  // Debounce live search query into URL
  useEffect(() => {
    const t = setTimeout(() => {
      if (searchInput.trim() === urlQuery) return;
      const next = new URLSearchParams(searchParams);
      if (searchInput.trim()) next.set('q', searchInput.trim());
      else next.delete('q');
      setSearchParams(next, { replace: true });
    }, 220);
    return () => clearTimeout(t);
  }, [searchInput, urlQuery, searchParams, setSearchParams]);

  const updateParam = useCallback(
    (updates) => {
      const next = new URLSearchParams(searchParams);
      Object.entries(updates).forEach(([k, v]) => {
        if (v === '' || v === null || v === undefined || v === false) {
          next.delete(k);
        } else {
          next.set(k, String(v));
        }
      });
      setSearchParams(next);
    },
    [searchParams, setSearchParams]
  );

  const handleSelectCategory = (slug) => {
    updateParam({ category: slug, sub: '' });
  };

  const handleSelectSubcategory = (slug) => {
    updateParam({ sub: slug });
  };

  const handlePriceChange = ([min, max]) => {
    updateParam({
      min: min <= bounds.min ? '' : min,
      max: max >= bounds.max ? '' : max,
    });
  };

  const handleClearAll = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    const q = urlQuery.trim().toLowerCase();
    const list = allProducts.filter((p) => {
      if (urlCategory && p.category !== urlCategory) return false;
      if (urlSub && p.subcategory !== urlSub) return false;
      if (urlFeatured && !p.isFeatured) return false;
      if (urlNew && !p.isNew) return false;

      const activePrice = Number(p.discountPrice || p.price);
      if (activePrice < urlMin || activePrice > urlMax) return false;

      if (q) {
        const hay = `${p.name} ${p.shortDescription || ''} ${p.description || ''} ${p.category} ${p.subcategory}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (urlSort) {
      case 'price-asc':
        sorted.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
        break;
      case 'price-desc':
        sorted.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
        break;
      case 'newest':
        sorted.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        break;
      case 'discount':
        sorted.sort((a, b) => {
          const da = a.discountPrice ? (a.price - a.discountPrice) / a.price : 0;
          const db = b.discountPrice ? (b.price - b.discountPrice) / b.price : 0;
          return db - da;
        });
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
        break;
    }
    return sorted;
  }, [allProducts, urlCategory, urlSub, urlQuery, urlSort, urlFeatured, urlNew, urlMin, urlMax]);

  const activeCategoryObj = getCategoryBySlug(urlCategory);
  const activeSubObj = urlSub ? getSubcategoryBySlug(urlCategory, urlSub) : null;
  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;
  const hasActiveFilters = Boolean(
    urlCategory ||
      urlSub ||
      urlQuery ||
      urlFeatured ||
      urlNew ||
      urlMin > bounds.min ||
      urlMax < bounds.max
  );

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Store', to: urlCategory ? '/store' : undefined },
  ];
  if (activeCategoryObj) {
    breadcrumbs.push({
      label: activeCategoryObj.name,
      to: activeSubObj ? `/store?category=${activeCategoryObj.slug}` : undefined,
    });
  }
  if (activeSubObj) {
    breadcrumbs.push({ label: activeSubObj.name });
  }

  return (
    <div className="store-page">
      <div className="container">
        <Breadcrumb items={breadcrumbs} />

        {/* Store Header */}
        <div className="store-hero-head">
          <div>
            <h1 className="store-title">
              {activeSubObj
                ? activeSubObj.name
                : activeCategoryObj
                  ? activeCategoryObj.name
                  : 'All Products'}
            </h1>
            <p className="store-subtitle">
              {activeSubObj
                ? activeSubObj.description
                : activeCategoryObj
                  ? activeCategoryObj.description
                  : 'Browse our complete range of custom printing, personalized gifts, Acrylic CNC crafts & UV printed products.'}
            </p>
          </div>
        </div>

        {/* Compact Offer Slider on main store view */}
        {!urlCategory && !urlQuery && (
          <div className="store-slider-wrap">
            <StoreSlider />
          </div>
        )}

        {/* Quick Category Tabs */}
        <div className="category-tabs-bar" role="tablist" aria-label="Product Categories">
          <button
            type="button"
            className={`cat-pill ${!urlCategory ? 'active' : ''}`}
            onClick={() => handleSelectCategory('')}
          >
            All Products
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              className={`cat-pill ${urlCategory === cat.slug ? 'active' : ''}`}
              style={urlCategory === cat.slug ? { background: cat.accent, borderColor: cat.accent } : undefined}
              onClick={() => handleSelectCategory(cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Store Toolbar: Search + Mobile Filter Trigger + Sort */}
        <div className="store-toolbar">
          <SearchBar value={searchInput} onChange={setSearchInput} />

          <div className="store-toolbar-right">
            <button
              type="button"
              className="btn btn-outline-subtle mobile-filter-btn"
              onClick={() => setMobileFilterOpen(true)}
            >
              <IconFilter size={16} /> Filters
              {hasActiveFilters && <span className="filter-dot-indicator" />}
            </button>

            <span className="store-results-count">
              <strong>{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </span>

            <label className="sort-select-wrap">
              <span className="sr-only">Sort products</span>
              <select
                value={urlSort}
                onChange={(e) => updateParam({ sort: e.target.value === 'featured' ? '' : e.target.value })}
                className="sort-select"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    Sort: {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div className="active-filters-bar">
            {activeCategoryObj && (
              <button
                type="button"
                className="active-chip"
                onClick={() => handleSelectCategory('')}
              >
                {activeCategoryObj.shortName} <IconClose size={13} />
              </button>
            )}
            {activeSubObj && (
              <button
                type="button"
                className="active-chip"
                onClick={() => handleSelectSubcategory('')}
              >
                {activeSubObj.name} <IconClose size={13} />
              </button>
            )}
            {urlQuery && (
              <button
                type="button"
                className="active-chip"
                onClick={() => {
                  setSearchInput('');
                  updateParam({ q: '' });
                }}
              >
                “{urlQuery}” <IconClose size={13} />
              </button>
            )}
            {urlFeatured && (
              <button
                type="button"
                className="active-chip"
                onClick={() => updateParam({ featured: '' })}
              >
                Featured <IconClose size={13} />
              </button>
            )}
            {urlNew && (
              <button
                type="button"
                className="active-chip"
                onClick={() => updateParam({ new: '' })}
              >
                New Arrivals <IconClose size={13} />
              </button>
            )}
            {(urlMin > bounds.min || urlMax < bounds.max) && (
              <button
                type="button"
                className="active-chip"
                onClick={() => updateParam({ min: '', max: '' })}
              >
                ₹{urlMin} – ₹{urlMax} <IconClose size={13} />
              </button>
            )}
            <button type="button" className="clear-all-link" onClick={handleClearAll}>
              Clear all filters
            </button>
          </div>
        )}

        {/* Main Store Content */}
        {loading ? (
          <StoreSkeleton count={6} withSidebar />
        ) : (
          <div className="store-layout">
            <aside className="store-sidebar">
              <ProductFilters
                selectedCategory={urlCategory}
                selectedSubcategory={urlSub}
                priceRange={[urlMin, urlMax]}
                bounds={bounds}
                onlyFeatured={urlFeatured}
                onlyNew={urlNew}
                hasActiveFilters={hasActiveFilters}
                onSelectCategory={handleSelectCategory}
                onSelectSubcategory={handleSelectSubcategory}
                onPriceChange={handlePriceChange}
                onToggleFeatured={() => updateParam({ featured: !urlFeatured })}
                onToggleNew={() => updateParam({ new: !urlNew })}
                onClearAll={handleClearAll}
              />
            </aside>

            <div className="store-main">
              <ProductGrid products={visibleProducts} onClearFilters={handleClearAll} />

              {hasMore && (
                <div className="load-more-wrap">
                  <p className="load-more-caption">
                    Showing {visibleProducts.length} of {filteredProducts.length} products
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline-dark btn-lg"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  >
                    Load More Products
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Filter Drawer */}
        {mobileFilterOpen && (
          <div className="filter-drawer-backdrop" onClick={() => setMobileFilterOpen(false)}>
            <div className="filter-drawer-panel" onClick={(e) => e.stopPropagation()}>
              <ProductFilters
                isMobileDrawer
                selectedCategory={urlCategory}
                selectedSubcategory={urlSub}
                priceRange={[urlMin, urlMax]}
                bounds={bounds}
                onlyFeatured={urlFeatured}
                onlyNew={urlNew}
                hasActiveFilters={hasActiveFilters}
                onSelectCategory={(slug) => {
                  handleSelectCategory(slug);
                }}
                onSelectSubcategory={(slug) => {
                  handleSelectSubcategory(slug);
                }}
                onPriceChange={handlePriceChange}
                onToggleFeatured={() => updateParam({ featured: !urlFeatured })}
                onToggleNew={() => updateParam({ new: !urlNew })}
                onClearAll={handleClearAll}
                onCloseMobile={() => setMobileFilterOpen(false)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
