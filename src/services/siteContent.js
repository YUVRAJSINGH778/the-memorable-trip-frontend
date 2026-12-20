import { useSyncExternalStore } from 'react';
import apiClient from './apiClient';
import { SITE_CONTENT } from '../data/siteContent.js';
import { sitePreview } from './preview';

let published = SITE_CONTENT;
let current = SITE_CONTENT;
const listeners = new Set();

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** Current texts, banners and photographs. Components use useSite() instead. */
export const getSite = () => current;

/** The same content, rendering the component again when the backend's version arrives. */
export const useSite = () => useSyncExternalStore(subscribe, getSite);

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
    published = {
      ...SITE_CONTENT,
      ...site,
      // A section that is unpublished or missing falls back to its built-in text, so no page breaks
      sections: { ...SITE_CONTENT.sections, ...site.sections },
      banners: site.banners?.length ? site.banners : SITE_CONTENT.banners,
    };
    refreshSite();
  } catch (err) {
    console.warn('Backend unavailable, showing the built-in content:', err.message);
  }
};

/** Known photo for an image address, or undefined. */
export const findPhoto = (src) => current.photos.find((photo) => photo.src === src);
