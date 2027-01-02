import apiClient from './apiClient';
import { reviseGuideSummary } from '../data/contentRevisions';
import { prerendered } from './prerendered';
import { previewOf, withPreview } from './preview';

/** Travel guides written in the admin panel. There are no built-in guides: without the API the list is empty. */
export const guideService = {
  async getAllGuides() {
    try {
      const data = await apiClient.get('/api/public/guides');
      return withPreview('guides', Array.isArray(data) ? data.map(reviseGuideSummary) : []);
    } catch (err) {
      console.warn('Backend unavailable, no guides to show:', err.message);
      return withPreview('guides', prerendered('guides') ?? []);
    }
  },

  async getGuideBySlug(slug) {
    if (previewOf('guides')?.slug === slug) return previewOf('guides');
    try {
      const live = await apiClient.get(`/api/public/guides/${encodeURIComponent(slug)}`);
      const built = prerendered(`guide:${slug}`);
      // The page may have been built with corrections that are newer than the published guide
      return built?.updatedAt > live.updatedAt ? built : live;
    } catch (err) {
      const snapshot = prerendered(`guide:${slug}`);
      if (snapshot && !(err.status === 404 && err.answeredByBackend)) return snapshot;
      throw new Error(err.status === 404 ? `Guide '${slug}' not found` : 'This guide could not be loaded. Please try again shortly.');
    }
  },
};

export const GUIDE_CATEGORIES = {
  PLANNING: 'Planning',
  DESTINATION: 'Destination guide',
  PERMITS: 'Permits & documents',
  SEASONS: 'Seasons & weather',
  ITINERARY_IDEAS: 'Itinerary ideas',
  CULTURE_FOOD: 'Culture & food',
  PACKING: 'Packing & practical tips',
};

/** "2026-12-22T10:00:00Z" as "22 Dec 2026", in India's time zone. */
export const guideDate = (instant) => (instant
  ? new Date(instant).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' })
  : null);

export default guideService;
