import apiClient from './apiClient';
import { DESTINATIONS_DATA } from '../data/mockData';
import { reviseDestination } from '../data/contentRevisions';
import { prerendered } from './prerendered';
import { previewOf, withPreview } from './preview';

export const destinationService = {
  async getAllDestinations() {
    try {
      const data = await apiClient.get('/api/public/destinations');
      return withPreview('destinations', Array.isArray(data) ? data.map(reviseDestination) : DESTINATIONS_DATA);
    } catch (err) {
      console.warn('Backend unavailable, falling back to local destination catalog:', err.message);
      // What this page was published with is newer than the built-in copy
      return prerendered('destinations') ?? DESTINATIONS_DATA;
    }
  },

  async getDestinationBySlug(slug) {
    if (previewOf('destinations')?.slug === slug) return previewOf('destinations');
    try {
      const data = reviseDestination(await apiClient.get(`/api/public/destinations/${slug}`));
      const question = previewOf('faqs');
      return question ? { ...data, faqs: [question, ...data.faqs.filter((f) => f.q !== question.q)] } : data;
    } catch (err) {
      // Not published: do not show the built-in copy instead
      if (err.status === 404 && err.answeredByBackend) throw new Error(`Destination '${slug}' not found`);
      console.warn(`Backend unavailable for destination ${slug}, falling back to local data:`, err.message);
      const match = prerendered(`destination:${slug}`) ?? DESTINATIONS_DATA.find(d => d.slug === slug);
      if (match) return match;
      throw new Error(`Destination '${slug}' not found`);
    }
  }
};

export default destinationService;
