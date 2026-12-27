/**
 * Reusable skeleton card matching exact CategoryCard dimensions to prevent layout shifts.
 */
export default function CategorySkeleton({ count = 4 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="cat-card cat-skeleton" aria-hidden="true">
          <div className="skeleton-shimmer sk-cat-img" />
          <div className="cat-card-body">
            <div className="skeleton-shimmer sk-line sk-md sk-w-75" />
            <div className="skeleton-shimmer sk-line sk-sm sk-w-100" />
            <div className="skeleton-shimmer sk-line sk-sm sk-w-60" />
            <div className="skeleton-shimmer sk-line sk-sm sk-w-35 sk-mt" />
          </div>
        </div>
      ))}
    </>
  );
}
