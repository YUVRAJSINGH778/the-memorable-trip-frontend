import React from 'react';
import { DESTINATION_PHOTOS, findPhoto } from '../../data/destinationPhotos';

const linkClass = 'underline hover:text-gold transition-colors';

/** Small credit shown over a banner photograph. */
export const PhotoCredit = ({ src }) => {
  const photo = findPhoto(src);
  if (!photo) return null;
  return (
    <p className="absolute bottom-2 left-3 z-10 text-[10px] text-ivory/70">
      Photo:{' '}
      <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>{photo.author}</a>
      {' / '}
      <a href={photo.licence.url} target="_blank" rel="noopener noreferrer license" className={linkClass}>{photo.licence.name}</a>
    </p>
  );
};

/** Full credits for every photograph, collapsed in the footer of each page. */
export const PhotoCreditsList = () => (
  <details className="pt-6 text-xs text-ivory/60">
    <summary className="cursor-pointer hover:text-ivory transition-colors w-fit">Photo credits</summary>
    <ul className="mt-3 space-y-2">
      {DESTINATION_PHOTOS.map((photo) => (
        <li key={photo.src}>
          <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>{photo.title}</a>
          {' by '}
          <a href={photo.authorUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>{photo.author}</a>
          {', '}
          <a href={photo.licence.url} target="_blank" rel="noopener noreferrer license" className={linkClass}>{photo.licence.name}</a>
          {`. ${photo.changes}.`}
        </li>
      ))}
    </ul>
  </details>
);
