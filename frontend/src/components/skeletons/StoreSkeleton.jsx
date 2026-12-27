import ProductSkeleton from './ProductSkeleton';

/**
 * Reusable skeleton matching the full Store page layout (filters sidebar + toolbar + grid).
 */
export default function StoreSkeleton({ count = 9, withSidebar = true }) {
  return (
    <div className={`store-layout ${withSidebar ? '' : 'no-sidebar'}`} aria-hidden="true">
      {withSidebar && (
        <aside className="store-sidebar sk-sidebar">
          <div className="skeleton-shimmer sk-line sk-md sk-w-60" />
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={`c-${i}`} className="skeleton-shimmer sk-line sk-sm sk-w-85" />
          ))}
          <div className="sk-divider" />
          <div className="skeleton-shimmer sk-line sk-md sk-w-50" />
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={`s-${i}`} className="skeleton-shimmer sk-line sk-sm sk-w-75" />
          ))}
          <div className="sk-divider" />
          <div className="skeleton-shimmer sk-line sk-md sk-w-55" />
          <div className="skeleton-shimmer sk-line sk-lg sk-w-100" />
        </aside>
      )}
      <div className="store-main">
        <div className="product-grid-modern">
          <ProductSkeleton count={count} />
        </div>
      </div>
    </div>
  );
}
