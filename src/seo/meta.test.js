import { describe, expect, it } from 'vitest';
import { clip, destinationMeta, headTags, itineraryMeta, staticMeta, tripMeta } from './meta';
import { DESTINATIONS_DATA, SAMPLE_ITINERARIES_DATA } from '../data/mockData';
import { TRIP_PAGES, tripPage } from '../data/tripPages';
import { SITE_CONTENT } from '../data/siteContent';

const PATHS = ['/', '/destinations', '/itineraries', '/trips', '/plan-trip', '/about', '/contact', '/review', '/privacy-policy', '/terms'];

describe('page metadata', () => {
  const all = [...PATHS.map((path) => staticMeta(path, SITE_CONTENT)), ...DESTINATIONS_DATA.map(destinationMeta), ...SAMPLE_ITINERARIES_DATA.map(itineraryMeta), ...TRIP_PAGES.map(tripMeta)];

  it('gives every page its own title and description', () => {
    expect(new Set(all.map((meta) => meta.title)).size).toBe(all.length);
    expect(new Set(all.map((meta) => meta.description)).size).toBe(all.length);
    all.forEach((meta) => {
      expect(meta.description.length).toBeGreaterThan(50);
      expect(meta.description.length).toBeLessThanOrEqual(158);
      expect(meta.description).not.toMatch(/…$/);
      expect(meta.title.length).toBeLessThanOrEqual(60);
    });
  });

  it('points canonical addresses at the main domain without a trailing slash', () => {
    all.forEach((meta) => expect(meta.canonical).toMatch(/^https:\/\/thememorabletrip\.com(\/|\/[a-z0-9/-]+[a-z0-9])$/));
  });

  it('keeps the review form and unknown pages out of search results', () => {
    expect(staticMeta('/review').noindex).toBe(true);
    expect(staticMeta('*').noindex).toBe(true);
    expect(staticMeta('*').canonical).toBeNull();
  });

  it('describes only genuine business facts: no ratings, prices or addresses', () => {
    const text = JSON.stringify(all.flatMap((meta) => meta.jsonLd));
    ['"aggregateRating":', '"review":', '"offers":', '"priceRange":', '"address":'].forEach((word) => expect(text).not.toContain(word));
  });

  it('prefers the search texts staff wrote in the admin panel', () => {
    const own = { seoTitle: 'Own title', seoDescription: 'Own description' };
    expect(destinationMeta({ ...DESTINATIONS_DATA[0], ...own })).toMatchObject({ title: 'Own title', description: 'Own description' });
    expect(itineraryMeta({ ...SAMPLE_ITINERARIES_DATA[0], ...own })).toMatchObject({ title: 'Own title', description: 'Own description' });
    expect(destinationMeta({ ...DESTINATIONS_DATA[0], seoTitle: null, seoDescription: null })).toEqual(destinationMeta(DESTINATIONS_DATA[0]));
  });

  it('names official business details only when they are filled in', () => {
    const about = (contact) => staticMeta('/contact', { sections: { contact } }).jsonLd[0];
    expect(about({ legalName: '', address: '', gstNumber: '' })).not.toHaveProperty('legalName');
    expect(about({ legalName: 'Test Ltd', address: 'Test Road 1', gstNumber: 'TEST' })).toMatchObject({ legalName: 'Test Ltd', address: 'Test Road 1', taxID: 'TEST' });
  });

  it('adds an offer only for a price that staff published', () => {
    const [trip] = itineraryMeta({ ...SAMPLE_ITINERARIES_DATA[0], price: { amount: 30000, discountedAmount: null, currency: 'INR' } }).jsonLd;
    expect(trip.offers).toMatchObject({ price: 30000, priceCurrency: 'INR' });
  });

  it('keeps every trip page complete and linked to real pages', () => {
    TRIP_PAGES.forEach((trip) => {
      expect(trip.related.every((slug) => slug !== trip.slug && tripPage(slug))).toBe(true);
      expect(DESTINATIONS_DATA.some((d) => d.slug === trip.dest)).toBe(true);
      expect(SAMPLE_ITINERARIES_DATA.some((i) => i.slug === trip.itinerary)).toBe(true);
      expect(trip.faqs.length).toBeGreaterThan(1);
      // Assam and Sikkim require tour operators to register: no offer on those pages until that is confirmed
      if (trip.dest !== 'meghalaya') {
        expect(trip.info).toBe(true);
        expect(`${trip.title} ${trip.description} ${trip.heading}`).not.toMatch(/package|private|quote/i);
      }
    });
  });

  it('escapes text inside the head', () => {
    const html = headTags({ ...staticMeta('/'), title: 'A "quoted" <b>title</b>', jsonLd: [{ name: '</script><script>alert(1)</script>' }] });
    expect(html).toContain('A &quot;quoted&quot; &lt;b&gt;title&lt;/b&gt;');
    expect(html).not.toContain('</script><script>');
  });

  it('shortens long descriptions at a word', () => {
    expect(clip('word '.repeat(60), 40)).toMatch(/^(word ){6}word…$/);
  });
});
