import React from 'react';
import DestinationImage from './DestinationImage';
import { PhotoCredit } from './PhotoCredits';

/** Photos that are not already shown elsewhere on the page. */
export const PhotoGallery = ({ photos, shown, heading }) => {
  const more = (photos ?? []).filter((src) => !shown.includes(src));
  if (more.length === 0) return null;
  return (
    <section className="space-y-6">
      <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark">{heading}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {more.map((src) => (
          <div key={src} className="relative h-56 rounded-2xl overflow-hidden bg-forest-dark">
            <DestinationImage src={src} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="w-full h-full object-cover" />
            <PhotoCredit src={src} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PhotoGallery;
