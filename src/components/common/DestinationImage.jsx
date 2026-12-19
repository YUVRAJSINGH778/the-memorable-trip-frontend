import React from 'react';
import { findPhoto } from '../../data/destinationPhotos';
import { BUSINESS_CONFIG } from '../../config/contact';

/** Serves WebP in the right size for known photos, and the plain image for any other address. */
export const DestinationImage = ({ src, alt, sizes, className, loading = 'lazy' }) => {
  const address = src || BUSINESS_CONFIG.images.fallback;
  const photo = findPhoto(address);

  const showFallback = (e) => {
    const image = e.currentTarget;
    image.onerror = null;
    image.parentElement.querySelector('source')?.remove();
    image.src = BUSINESS_CONFIG.images.fallback;
  };

  return (
    <picture>
      {photo && <source type="image/webp" srcSet={photo.srcSet} sizes={sizes} />}
      <img src={address} alt={photo?.alt ?? alt ?? ''} className={className} loading={loading} onError={showFallback} />
    </picture>
  );
};

export default DestinationImage;
