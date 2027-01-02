import React from 'react';
import { findPhoto } from '../../services/siteContent';

const FALLBACK = '/assets/destinations/default-fallback.svg';

/** Serves the right size for known photos, and the plain image for any other address. */
export const DestinationImage = ({ src, alt, sizes, className, loading = 'lazy', priority = false }) => {
  const address = src || FALLBACK;
  const photo = findPhoto(address);

  const showFallback = (e) => {
    const image = e.currentTarget;
    image.onerror = null;
    image.parentElement.querySelector('source')?.remove();
    image.src = FALLBACK;
  };

  return (
    <picture>
      {photo && <source type={photo.srcSetType} srcSet={photo.srcSet} sizes={sizes} />}
      <img src={address} alt={photo?.alt ?? alt ?? ''} className={className} loading={loading} decoding={priority ? 'sync' : 'async'} {...(photo?.width ? { width: photo.width, height: photo.height } : {})}
        {...(priority ? { fetchpriority: 'high' } : {})} onError={showFallback} />
    </picture>
  );
};

export default DestinationImage;
