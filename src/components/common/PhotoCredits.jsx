import React from 'react';
import { findPhoto, useSite } from '../../services/siteContent';

/** A link, or plain text when there is no address. */
const Credit = ({ href, rel = 'noopener noreferrer', children }) => (href
  ? <a href={href} target="_blank" rel={rel} className="underline hover:text-gold transition-colors">{children}</a>
  : children);

/** Small credit shown over a banner photograph. */
export const PhotoCredit = ({ src }) => {
  const photo = findPhoto(src);
  if (!photo?.author) return null;
  return (
    <p className="absolute bottom-2 left-3 z-10 text-[10px] text-ivory/70">
      Photo:{' '}
      <Credit href={photo.sourceUrl}>{photo.author}</Credit>
      {' / '}
      <Credit href={photo.licence.url} rel="noopener noreferrer license">{photo.licence.name}</Credit>
    </p>
  );
};

/** Full credits for every photograph, collapsed in the footer of each page. */
export const PhotoCreditsList = () => (
  <details className="pt-6 text-xs text-ivory/60">
    <summary className="cursor-pointer hover:text-ivory transition-colors w-fit">Photo credits</summary>
    <ul className="mt-3 space-y-2">
      {useSite().photos.filter((photo) => photo.author).map((photo) => (
        <li key={photo.src}>
          <Credit href={photo.sourceUrl}>{photo.title || photo.alt}</Credit>
          {' by '}
          <Credit href={photo.authorUrl}>{photo.author}</Credit>
          {', '}
          <Credit href={photo.licence.url} rel="noopener noreferrer license">{photo.licence.name}</Credit>
          {photo.changes ? `. ${photo.changes}.` : '.'}
        </li>
      ))}
    </ul>
  </details>
);
