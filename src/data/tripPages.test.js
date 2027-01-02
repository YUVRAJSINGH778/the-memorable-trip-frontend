import { describe, expect, it } from 'vitest';
import { render, SITE_CONTENT } from '../entry-server';
import { GUIDE_BODIES } from './guideBodies';
import { HOME_TRIPS, TRIP_PAGES, tripsForGuide } from './tripPages';

const page = (path, data = {}) => render(path, { site: SITE_CONTENT, ...data });

describe('links to the trip pages', () => {
  it('shows the Meghalaya trips on the homepage', () => {
    const home = page('/');
    for (const slug of HOME_TRIPS) expect(home).toContain(`href="/trips/${slug}"`);
  });

  it('reaches every trip from the hub and the itineraries page', () => {
    for (const path of ['/trips', '/itineraries']) for (const { slug } of TRIP_PAGES) expect(page(path)).toContain(`href="/trips/${slug}"`);
    expect(page('/trips')).not.toContain('](/');
  });

  it('gives every guide at least one trip that exists, and every trip at least one guide', () => {
    const linked = Object.keys(GUIDE_BODIES).flatMap((slug) => {
      const trips = tripsForGuide(slug);
      expect(trips.length, slug).toBeGreaterThan(0);
      expect(trips, slug).not.toContain(null);
      const html = page(`/guides/${slug}`, { [`guide:${slug}`]: { slug, title: slug, published: true, body: '<p>Text</p>' } });
      for (const trip of trips) expect(html).toContain(`href="/trips/${trip.slug}"`);
      return trips.map((trip) => trip.slug);
    });
    expect(new Set(linked)).toEqual(new Set(TRIP_PAGES.map((trip) => trip.slug)));
  });
});
