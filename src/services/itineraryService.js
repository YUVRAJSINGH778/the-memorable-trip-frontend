import apiClient from './apiClient';
import { SAMPLE_ITINERARIES_DATA } from '../data/mockData';
import { reviseItinerary } from '../data/contentRevisions';
import { prerendered } from './prerendered';
import { previewOf, withPreview } from './preview';

export const itineraryService = {
  async getAllItineraries() {
    try {
      const data = await apiClient.get('/api/public/itineraries');
      return withPreview('packages', Array.isArray(data) ? data.map(reviseItinerary) : SAMPLE_ITINERARIES_DATA);
    } catch (err) {
      console.warn('Backend unavailable, falling back to local itineraries:', err.message);
      // What this page was published with is newer than the built-in copy
      return prerendered('itineraries') ?? SAMPLE_ITINERARIES_DATA;
    }
  },

  async getItineraryBySlug(slug) {
    if (previewOf('packages')?.slug === slug) return previewOf('packages');
    try {
      const data = reviseItinerary(await apiClient.get(`/api/public/itineraries/${slug}`));
      return data;
    } catch (err) {
      // Not published: do not show the built-in copy instead
      if (err.status === 404 && err.answeredByBackend) throw new Error(`Itinerary '${slug}' not found`);
      console.warn(`Backend unavailable for itinerary ${slug}, falling back to local data:`, err.message);
      const match = prerendered(`itinerary:${slug}`) ?? SAMPLE_ITINERARIES_DATA.find(i => i.slug === slug);
      if (match) return match;
      throw new Error(`Itinerary '${slug}' not found`);
    }
  }
};

export default itineraryService;
