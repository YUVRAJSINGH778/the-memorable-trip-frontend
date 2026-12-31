import React from 'react';
import DestinationImage from '../common/DestinationImage';
import { PhotoCredit } from '../common/PhotoCredits';
import { galleryFor } from '../../data/locationGallery';
const NAMES = { meghalaya: 'Meghalaya', assam: 'Assam & Guwahati', sikkim: 'Sikkim', arunachal: 'Arunachal Pradesh' };

export default function TripInspiration({ destinations }) {
  const selected = destinations.filter(id => galleryFor(id).length > 0);
  if (!selected.length) return null;
  return <section className="trip-inspiration" aria-label="Selected destination photos">
    {selected.map(id => <div className="trip-inspiration-group" key={id}>
      <h3>{NAMES[id]} in pictures</h3>
      <div className="trip-inspiration-scroll" tabIndex={0} role="region" aria-label={`Scroll through ${NAMES[id]} photos`}>
        {galleryFor(id).map(photo => <figure key={photo.src} className="trip-inspiration-card">
          <div className="trip-inspiration-photo">
            <DestinationImage src={photo.src} alt={photo.label} sizes="(min-width: 640px) 240px, 65vw" className="w-full h-full object-cover" />
            <PhotoCredit src={photo.src} />
          </div>
          <figcaption>{photo.label}</figcaption>
        </figure>)}
      </div>
    </div>)}
  </section>;
}
