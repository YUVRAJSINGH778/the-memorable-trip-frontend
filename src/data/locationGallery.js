// Curated, licensed photographs. Labels name the actual location, not a promised itinerary.
const entry = (name, label) => ({ src: '/assets/destinations/' + name + '.jpg', label });
export const LOCATION_GALLERIES = {
  meghalaya: [
    entry('dawki', 'Umngot River · Dawki'),
    entry('nohkalikai', 'Nohkalikai Falls · Sohra'),
    entry('meghalaya', 'Living root bridge · Nongriat'),
    entry('umiam', 'Umiam Lake · Shillong'),
    entry('krang-suri', 'Krang Suri Falls · West Jaintia Hills'),
    entry('mawlynnong', 'Mawlynnong village'),
    entry('northeast-hero', 'Seven Sisters Falls · Sohra'),
  ],
  'assam-guwahati': [
    entry('assam', 'One-horned rhinoceros · Kaziranga'),
    entry('kaziranga-elephant', 'Elephant · Kaziranga'),
    entry('brahmaputra', 'Brahmaputra River · Guwahati'),
    entry('kamakhya', 'Kamakhya Temple · Guwahati'),
  ],
  sikkim: [
    entry('sikkim', 'Gurudongmar Lake · North Sikkim'),
    entry('tsomgo', 'Tsomgo Lake · East Sikkim'),
    entry('rumtek', 'Rumtek Monastery'),
    entry('yumthang', 'Yumthang Valley · North Sikkim'),
  ],
  arunachal: [
    entry('tawang', 'Tawang Monastery'),
    entry('sela-pass', 'Sela Pass · Arunachal Pradesh'),
  ],
};
export const galleryFor = (slug) => LOCATION_GALLERIES[slug === 'assam' ? 'assam-guwahati' : slug] ?? [];
export const withLocationGallery = (photos, slug) => [...new Set([...(photos ?? []), ...galleryFor(slug).map(p => p.src)])];
export const ITINERARY_GALLERIES = {
  '5-day-meghalaya-wonder': ['umiam','nohkalikai','meghalaya','dawki','mawlynnong'],
  '6-day-assam-meghalaya-harmony': ['assam','kaziranga-elephant','brahmaputra','umiam','northeast-hero'],
  '7-day-sikkim-himalayan-grandeur': ['tsomgo','rumtek'],
};
// Specific sample route photographs: do not imply inaccessible high-altitude areas are included.
export const withItineraryGallery = (photos, slug) => [...new Set([...(photos ?? []), ...(ITINERARY_GALLERIES[slug] ?? []).map(name => entry(name, '').src)])];

const GUIDE_COVERS = {
  'dawki-shnongpdeng-mawlynnong-guide': 'dawki',
  'cherrapunji-sohra-living-root-bridges-guide': 'meghalaya',
  'how-to-reach-shillong-and-meghalaya': 'umiam',
  'best-time-to-visit-meghalaya': 'northeast-hero',
  'kaziranga-national-park-safari-guide': 'kaziranga-elephant',
  'sikkim-permits-explained': 'tsomgo',
  'best-time-to-visit-sikkim': 'yumthang',
  'gangtok-travel-guide': 'rumtek',
  'northeast-india-itinerary-ideas': 'brahmaputra',
  'what-to-pack-for-northeast-india': 'krang-suri',
};
// Curate published guides by exact slug, and offer topic-specific covers for future known subjects.
// Preserve admin-uploaded custom photography. Only replace old generic bundled covers.
export function guidePhoto(guide) {
  const original = guide.heroImage;
  const oldBundled = !original || /^\/assets\/destinations\/(?:meghalaya|assam|sikkim|northeast-hero|default-fallback)\.(?:jpg|svg)$/.test(original);
  if (!oldBundled) return { src: original, alt: guide.heroAlt || guide.title };
  const slug = guide.slug || '';
  let cover = GUIDE_COVERS[slug];
  if (!cover) {
    const topic = slug.toLowerCase();
    if (/kaziranga|wildlife|safari/.test(topic)) cover = 'kaziranga-elephant';
    else if (/guwahati|kamakhya/.test(topic)) cover = 'kamakhya';
    else if (/brahmaputra|assam/.test(topic)) cover = 'brahmaputra';
    else if (/sikkim.*permit|permit.*sikkim|tsomgo/.test(topic)) cover = 'tsomgo';
    else if (/north-sikkim|yumthang|lachung/.test(topic)) cover = 'yumthang';
    else if (/sikkim|gangtok|monaster/.test(topic)) cover = 'rumtek';
    else if (/arunachal|tawang/.test(topic)) cover = 'tawang';
    else if (/mawlynnong/.test(topic)) cover = 'mawlynnong';
    else if (/dawki|shnongpdeng/.test(topic)) cover = 'dawki';
    else if (/waterfall|sohra|cherrapunji/.test(topic)) cover = 'nohkalikai';
    else if (/meghalaya|shillong/.test(topic)) cover = 'krang-suri';
  }
  return cover ? { src: entry(cover, '').src, alt: guide.title } : { src: original, alt: guide.heroAlt || guide.title };
}

// Route-specific portraits for the three existing sample itineraries when an admin cover is absent.
const ITINERARY_COVERS = { '5-day-meghalaya-wonder':'nohkalikai', '6-day-assam-meghalaya-harmony':'assam', '7-day-sikkim-himalayan-grandeur':'tsomgo' };
export const itineraryPhoto = itinerary => itinerary.heroImage || (ITINERARY_COVERS[itinerary.slug] ? entry(ITINERARY_COVERS[itinerary.slug], '').src : null);
