import { useState } from 'react';
import { FALLBACK_IMAGE } from '../../utils/formatPrice';

/**
 * Lazy-loading image component with shimmer placeholder and automatic fallback.
 */
export default function SmartImage({
  src,
  alt = '',
  className = '',
  wrapperClassName = '',
  aspectRatio,
  eager = false,
  ...rest
}) {
  const [loadedSrc, setLoadedSrc] = useState(null);
  const [failedSrc, setFailedSrc] = useState(null);

  const resolvedSrc = !src || failedSrc === src ? FALLBACK_IMAGE : src;
  const isLoaded = loadedSrc === resolvedSrc || resolvedSrc === FALLBACK_IMAGE;

  return (
    <div
      className={`smart-img-wrap ${!isLoaded ? 'is-loading skeleton-shimmer' : ''} ${wrapperClassName}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      <img
        src={resolvedSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoadedSrc(resolvedSrc)}
        onError={() => {
          if (src && failedSrc !== src) setFailedSrc(src);
        }}
        className={`smart-img ${isLoaded ? 'is-visible' : ''} ${className}`}
        {...rest}
      />
    </div>
  );
}
