import { useSyncExternalStore } from 'react';
import apiClient from './apiClient';
import { reviseSite } from '../data/contentRevisions';
import { SITE_CONTENT } from '../data/siteContent.js';
import { sitePreview } from './preview';
import { prerendered } from './prerendered';

/** The backend's content over the built-in one. A section that is unpublished or missing keeps its built-in text, so no page breaks. */
export const mergeSite = (live) => {
  const site = reviseSite(live);
  return {
  ...SITE_CONTENT,
  ...site,
  sections: { ...SITE_CONTENT.sections, ...site.sections },
  banners: site.banners?.length ? site.banners : SITE_CONTENT.banners,
  // Keep admin-supplied photography and include credits/responsive variants for the bundled photos.
  photos: [...new Map([...(site.photos ?? []), ...SITE_CONTENT.photos].map(photo => [photo.src, photo])).values()],
  };
};

let published = prerendered('site') ?? SITE_CONTENT;
let current = published;
const listeners = new Set();

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** Current texts, banners and photographs. Components use useSite() instead. */
export const getSite = () => current;

/** The same content, rendering the component again when the backend's version arrives. */
export const useSite = () => useSyncExternalStore(subscribe, getSite, getSite);

/** Used by the pre-renderer: the content one page is built with. */
export const primeSite = (site) => {
  published = site;
  current = site;
};

/** Shows the published content, with the admin panel's preview if there is one. */
export const refreshSite = () => {
  current = sitePreview(published);
  listeners.forEach((listener) => listener());
};

/** Replaces the built-in content with the backend's. Keeps the built-in content if that fails. */
export const loadSite = async () => {
  try {
    const site = await apiClient.get('/api/public/site');
    if (!site?.sections) return;
    published = mergeSite(site);
    refreshSite();
  } catch (err) {
    console.warn('Backend unavailable, showing the built-in content:', err.message);
  }
};

/** Known photo for an image address, or undefined. */
export const findPhoto = (src) => current.photos.find((photo) => photo.src === src);
