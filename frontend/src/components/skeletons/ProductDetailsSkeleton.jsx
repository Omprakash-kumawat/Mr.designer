/**
 * Reusable skeleton layout matching the full ProductDetails page structure.
 */
export default function ProductDetailsSkeleton() {
  return (
    <div className="pdp-page" aria-hidden="true">
      <div className="skeleton-shimmer sk-line sk-sm sk-w-35" style={{ marginBottom: '1.5rem' }} />
      <div className="pdp-grid">
        <div className="pdp-gallery">
          <div className="skeleton-shimmer sk-pdp-main" />
          <div className="sk-pdp-thumbs">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton-shimmer sk-pdp-thumb" />
            ))}
          </div>
        </div>

        <div className="pdp-info-sk">
          <div className="skeleton-shimmer sk-line sk-xs sk-w-35" />
          <div className="skeleton-shimmer sk-line sk-xl sk-w-80" />
          <div className="skeleton-shimmer sk-line sk-sm sk-w-45" />
          <div className="skeleton-shimmer sk-line sk-lg sk-w-40" style={{ marginTop: '0.75rem' }} />
          <div className="skeleton-shimmer sk-line sk-sm sk-w-100" style={{ marginTop: '0.75rem' }} />
          <div className="skeleton-shimmer sk-line sk-sm sk-w-90" />
          <div className="skeleton-shimmer sk-line sk-sm sk-w-70" />

          <div className="sk-pdp-options">
            <div className="skeleton-shimmer sk-line sk-xs sk-w-25" />
            <div className="sk-chip-row">
              <div className="skeleton-shimmer sk-chip" />
              <div className="skeleton-shimmer sk-chip" />
              <div className="skeleton-shimmer sk-chip" />
            </div>
          </div>

          <div className="sk-pdp-options">
            <div className="skeleton-shimmer sk-line sk-xs sk-w-25" />
            <div className="sk-chip-row">
              <div className="skeleton-shimmer sk-chip" />
              <div className="skeleton-shimmer sk-chip" />
            </div>
          </div>

          <div className="sk-pdp-actions">
            <div className="skeleton-shimmer sk-qty" />
            <div className="skeleton-shimmer sk-cta-btn" />
            <div className="skeleton-shimmer sk-cta-btn" />
          </div>
        </div>
      </div>

      <div className="sk-pdp-tabs">
        <div className="skeleton-shimmer sk-tab-bar" />
        <div className="skeleton-shimmer sk-line sk-sm sk-w-100" />
        <div className="skeleton-shimmer sk-line sk-sm sk-w-90" />
        <div className="skeleton-shimmer sk-line sk-sm sk-w-75" />
      </div>
    </div>
  );
}
