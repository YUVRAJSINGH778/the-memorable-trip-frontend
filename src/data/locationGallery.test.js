import { expect, it } from 'vitest';
import { DESTINATION_PHOTOS } from './destinationPhotos';
import { galleryFor, guidePhoto, withItineraryGallery, withLocationGallery } from './locationGallery';
import { guideMeta } from '../seo/meta';

it('all curated galleries are location-specific, unique and licensed', () => {
  const all = new Set(DESTINATION_PHOTOS.map(p => p.src));
  for (const slug of ['meghalaya', 'assam', 'sikkim', 'arunachal']) {
    expect(galleryFor(slug).length).toBeGreaterThanOrEqual(2);
    expect(new Set(galleryFor(slug).map(p => p.src)).size).toBe(galleryFor(slug).length);
    for (const p of galleryFor(slug)) expect(all.has(p.src)).toBe(true);
  }
  expect(galleryFor('other')).toEqual([]);
  expect(galleryFor('assam-guwahati')).toEqual(galleryFor('assam'));
  expect(withLocationGallery(['/media/admin.jpg'], 'sikkim')).toContain('/media/admin.jpg');
  expect(withItineraryGallery([], '7-day-sikkim-himalayan-grandeur')).not.toContain('/assets/destinations/sikkim.jpg');
});

it('every currently published guide has its own accurate cover and matching article metadata', () => {
  const slugs = ['dawki-shnongpdeng-mawlynnong-guide','cherrapunji-sohra-living-root-bridges-guide','how-to-reach-shillong-and-meghalaya','best-time-to-visit-meghalaya','kaziranga-national-park-safari-guide','sikkim-permits-explained','best-time-to-visit-sikkim','gangtok-travel-guide','northeast-india-itinerary-ideas','what-to-pack-for-northeast-india'];
  const covers = slugs.map(slug => {
    const guide = { slug, title: slug, summary: 'Sample guide', heroImage: '/assets/destinations/meghalaya.jpg', published: true };
    const cover = guidePhoto(guide);
    expect(guideMeta(guide).image).toBe('https://thememorabletrip.com' + cover.src);
    expect(DESTINATION_PHOTOS.some(p => p.src === cover.src)).toBe(true);
    return cover.src;
  });
  expect(new Set(covers).size).toBe(slugs.length);
  expect(guidePhoto({ slug:slugs[0], heroImage: '/media/admin-photo.webp', heroAlt: 'Staff photograph' })).toEqual({src:'/media/admin-photo.webp',alt:'Staff photograph'});
});
