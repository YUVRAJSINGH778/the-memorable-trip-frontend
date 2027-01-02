import { DESTINATIONS_DATA, SAMPLE_ITINERARIES_DATA } from './mockData.js';
import { SITE_CONTENT } from './siteContent.js';
import { GUIDE_REVISIONS, REVISED_AT } from './guideRevisions.js';
import PREVIOUS from './previousContent.json' with { type: 'json' };

/**
 * The website shows what staff publish in the admin panel, which was first filled from the built-in copy in this folder.
 * When the built-in copy is corrected, the panel still holds the old wording. These functions show the corrected wording
 * in its place, field by field, but only while the published field is exactly the old built-in one (its fingerprint is
 * in previousContent.json). Anything staff have changed themselves is never touched.
 */
export { REVISED_AT };

const canonical = (value) => {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).filter((key) => value[key] != null).sort().map((key) => `${key}:${canonical(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value ?? null);
};

/** A short fingerprint of a value (53-bit cyrb hash). The order of keys and empty fields make no difference. */
export const fingerprint = (value) => {
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (const char of canonical(value)) {
    const code = char.codePointAt(0);
    a = Math.imul(a ^ code, 2654435761);
    b = Math.imul(b ^ code, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
};

const reviseFields = (live, builtIn, previous) => {
  if (!live || !builtIn || !previous) return live;
  const changed = Object.entries(previous).filter(([field, print]) => live[field] != null && fingerprint(live[field]) === print);
  return changed.length ? { ...live, ...Object.fromEntries(changed.map(([field]) => [field, builtIn[field]])) } : live;
};

const bySlug = (items, slug) => items.find((item) => item.slug === slug);

export const reviseDestination = (live) => reviseFields(live, bySlug(DESTINATIONS_DATA, live?.slug), PREVIOUS.destinations[live?.slug]);
export const reviseItinerary = (live) => reviseFields(live, bySlug(SAMPLE_ITINERARIES_DATA, live?.slug), PREVIOUS.itineraries[live?.slug]);

/** Site texts are compared two levels down, for example sections.about.text, and sections.home part by part. */
export const reviseSite = (live) => {
  if (!live?.sections) return live;
  const sections = { ...live.sections };
  for (const [name, previous] of Object.entries(PREVIOUS.sections)) {
    if (sections[name]) sections[name] = reviseFields(sections[name], SITE_CONTENT.sections[name], previous);
  }
  return { ...reviseFields(live, SITE_CONTENT, { faqs: PREVIOUS.faqs }), sections };
};

/** Cards and links to sample itineraries carry their titles too. */
const revisePackages = (packages) => packages?.map((item) => reviseFields(item, bySlug(SAMPLE_ITINERARIES_DATA, item.slug),
  { title: PREVIOUS.itineraries[item.slug]?.title }));

/** Everything about a guide except its text, which is corrected when the page is built (guideBodies.js). */
export const reviseGuideSummary = (live) => {
  if (!live) return live;
  const guide = { ...live, ...(live.packages ? { packages: revisePackages(live.packages) } : {}), ...(live.related ? { related: live.related.map(reviseGuideSummary) } : {}) };
  const revision = GUIDE_REVISIONS[live.slug];
  return revision && live.updatedAt < REVISED_AT ? { ...guide, ...revision, updatedAt: REVISED_AT } : guide;
};
