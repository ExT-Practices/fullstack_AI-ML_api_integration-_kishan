import { useState } from 'react';

/**
 * Renders a photo with a graceful fallback if the external placeholder image fails to load.
 */
function PhotoPreview({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className={`photo-fallback ${className}`.trim()} role="img" aria-label={alt}>
        <span>Photo unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default PhotoPreview;
