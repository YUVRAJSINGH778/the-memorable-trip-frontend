import React from 'react';
import Stars from './Stars';

/** Reviews that staff matched to a trip and approved in the admin panel. */
export const ReviewList = ({ reviews }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {reviews.map((t) => (
      <div key={t.id} className="bg-white p-6 rounded-2xl border border-neutral-border shadow-soft flex flex-col justify-between">
        <div className="mb-6 space-y-3">
          <Stars rating={t.rating} />
          <p className="text-sm text-charcoal/80 italic leading-relaxed">
            "{t.quote}"
          </p>
          {t.photos?.length > 0 && (
            <div className="flex gap-2">
              {t.photos.map((photo) => (
                <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" className="w-20 h-20 rounded-lg object-cover" />
              ))}
            </div>
          )}
        </div>
        <div className="pt-4 border-t border-neutral-border">
          <p className="font-semibold text-forest-dark text-sm">{t.author}</p>
          <p className="text-xs text-neutral-grey">{[t.location, t.tripType].filter(Boolean).join(' • ')}</p>
        </div>
      </div>
    ))}
  </div>
);

export default ReviewList;
