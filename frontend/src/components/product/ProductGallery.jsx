import { useState } from 'react';
import { FALLBACK_IMAGE } from '../../utils/formatPrice';
import { IconZoomIn, IconChevronLeft, IconChevronRight } from '../common/Icons';

/**
 * Product image gallery with thumbnails, hover/click zoom, and keyboard arrow navigation.
 * Pass `key={product.id}` from parent when switching products to reset active image state.
 */
export default function ProductGallery({ images = [], productName = 'Product' }) {
  const safeImages = images.length ? images : [FALLBACK_IMAGE];
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  const clampedIndex = activeIndex < safeImages.length ? activeIndex : 0;
  const currentSrc = safeImages[clampedIndex] || FALLBACK_IMAGE;

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  const prev = () =>
    setActiveIndex((idx) => (idx - 1 + safeImages.length) % safeImages.length);
  const next = () => setActiveIndex((idx) => (idx + 1) % safeImages.length);

  return (
    <div className="pdp-gallery">
      <div
        className={`pdp-main-frame ${zoomed ? 'is-zoomed' : ''}`}
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
        onMouseMove={handleMove}
        onClick={() => setZoomed((z) => !z)}
        role="button"
        tabIndex={0}
        aria-label="Toggle product image zoom"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') next();
          if (e.key === 'ArrowLeft') prev();
          if (e.key === 'Enter' || e.key === ' ') setZoomed((z) => !z);
        }}
      >
        <img
          key={currentSrc}
          src={currentSrc}
          alt={`${productName} view ${clampedIndex + 1}`}
          className="pdp-main-img animate-img-fade"
          style={
            zoomed
              ? { transformOrigin: `${origin.x}% ${origin.y}%`, transform: 'scale(1.85)' }
              : undefined
          }
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />

        <span className="pdp-zoom-hint">
          <IconZoomIn size={15} /> {zoomed ? 'Zoomed' : 'Hover to zoom'}
        </span>

        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              className="pdp-nav-arrow left"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous image"
            >
              <IconChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="pdp-nav-arrow right"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next image"
            >
              <IconChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {safeImages.length > 1 && (
        <div className="pdp-thumbs" role="tablist" aria-label="Product image thumbnails">
          {safeImages.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              role="tab"
              aria-selected={idx === clampedIndex}
              className={`pdp-thumb ${idx === clampedIndex ? 'active' : ''}`}
              onClick={() => {
                setActiveIndex(idx);
                setZoomed(false);
              }}
            >
              <img
                src={src}
                alt={`${productName} thumbnail ${idx + 1}`}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
