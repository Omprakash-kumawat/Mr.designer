/**
 * Reusable skeleton card matching exact ProductCard dimensions to prevent layout shifts.
 */
export default function ProductSkeleton({ count = 1 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="product-card product-skeleton" aria-hidden="true">
          <div className="skeleton-shimmer sk-product-img" />
          <div className="product-card-body">
            <div className="skeleton-shimmer sk-line sk-xs sk-w-35" />
            <div className="skeleton-shimmer sk-line sk-md sk-w-80" />
            <div className="skeleton-shimmer sk-line sk-sm sk-w-100" />
            <div className="skeleton-shimmer sk-line sk-sm sk-w-65" />
            <div className="sk-product-footer">
              <div className="skeleton-shimmer sk-line sk-lg sk-w-35" />
              <div className="skeleton-shimmer sk-btn" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
