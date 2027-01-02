import { describe, expect, it } from 'vitest';
import { DESTINATIONS_DATA, SAMPLE_ITINERARIES_DATA } from './mockData';
import { SITE_CONTENT } from './siteContent';
import { REVISED_AT, fingerprint, reviseDestination, reviseGuideSummary, reviseItinerary, reviseSite } from './contentRevisions';
import { GUIDE_BODIES, reviseGuide } from './guideBodies';

// The first wording, as the admin panel still publishes it
const OLD_TAGLINE = 'The Abode of the Clouds & Living Root Wonders';
const OLD_TITLE = '5-Day Meghalaya Highland & Living Roots Explorer';
const meghalaya = DESTINATIONS_DATA.find((d) => d.slug === 'meghalaya');
const fiveDays = SAMPLE_ITINERARIES_DATA[0];

describe('corrected wording', () => {
  it('replaces the old built-in wording', () => {
    expect(reviseDestination({ slug: 'meghalaya', tagline: OLD_TAGLINE }).tagline).toBe(meghalaya.tagline);
    expect(reviseItinerary({ slug: fiveDays.slug, title: OLD_TITLE }).title).toBe(fiveDays.title);
    const about = reviseSite({ sections: { about: { storyHeading: 'Why Northeast India?' } } }).sections.about;
    expect(about.storyHeading).toBe(SITE_CONTENT.sections.about.storyHeading);
  });

  it('never replaces what staff wrote, or what it does not know', () => {
    const edited = { slug: 'meghalaya', tagline: 'Our own words', price: 5, fullDescription: 'Also ours' };
    expect(reviseDestination(edited)).toBe(edited);
    const other = { slug: 'arunachal', tagline: OLD_TAGLINE };
    expect(reviseDestination(other)).toBe(other);
    expect(reviseItinerary(null)).toBeNull();
    expect(reviseSite({ sections: { terms: { badge: 'x' } } }).sections.terms).toEqual({ badge: 'x' });
  });

  it('compares content, not key order or empty fields', () => {
    expect(fingerprint({ a: 1, b: null, c: [1] })).toBe(fingerprint({ c: [1], a: 1 }));
    expect(fingerprint('a')).not.toBe(fingerprint('b'));
  });
});

describe('guide corrections', () => {
  const live = { slug: 'sikkim-permits-explained', title: 'Old', body: '<p>Old</p>', updatedAt: '2026-12-31T10:19:04Z', packages: [{ slug: fiveDays.slug, title: OLD_TITLE }] };

  it('apply until staff save the guide in the admin panel', () => {
    const revised = reviseGuide(live);
    expect(revised.title).toContain('2027');
    expect(revised.body).toContain('1 January 2027');
    expect(revised.updatedAt).toBe(REVISED_AT);
    expect(revised.packages[0].title).toBe(fiveDays.title);
    expect(reviseGuide({ ...live, updatedAt: '2027-01-03T00:00:00Z' })).toMatchObject({ title: 'Old', body: '<p>Old</p>' });
  });

  it('leave a summary without a text', () => {
    expect(reviseGuideSummary({ ...live, body: null }).body).toBeNull();
    expect(reviseGuide({ slug: 'unknown', title: 'New', updatedAt: '2026-01-01' })).toMatchObject({ title: 'New' });
  });

  it('stop the build instead of silently skipping a passage that changed', () => {
    expect(() => reviseGuide({ ...live, slug: 'gangtok-travel-guide' })).toThrow('passage to correct is missing');
  });

  it('use only the tags the article styles know', () => {
    const html = Object.values(GUIDE_BODIES).map(({ body = '', afterIntro = '' }) => body + afterIntro).join('');
    const tags = new Set([...html.matchAll(/<([a-z0-9]+)/g)].map((match) => match[1]));
    tags.forEach((tag) => expect(['p', 'h2', 'ul', 'ol', 'li', 'a', 'strong', 'table', 'thead', 'tbody', 'tr', 'th', 'td']).toContain(tag));
  });
});
