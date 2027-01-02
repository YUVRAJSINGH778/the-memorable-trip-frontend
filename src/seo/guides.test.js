import { describe, expect, it } from 'vitest';
import { guideMeta, guidesIndexMeta, headTags } from './meta';

const guide = {
  slug: 'sikkim-permits', title: 'Sikkim Permits', summary: 'Which areas need a permit.', author: 'The Memorable Trip team',
  publishedAt: '2026-12-20T10:00:00Z', updatedAt: '2026-12-22T10:00:00Z', heroImage: '/images/x.webp',
  destinations: [{ slug: 'sikkim', name: 'Sikkim' }],
};

describe('guide pages', () => {
  it('have their own title, canonical address and article data', () => {
    const meta = guideMeta(guide);
    expect(meta.title).toBe('Sikkim Permits | The Memorable Trip');
    expect(meta.canonical).toBe('https://thememorabletrip.com/guides/sikkim-permits');
    expect(meta.type).toBe('article');
    const [article, crumbs] = meta.jsonLd;
    expect(article['@type']).toBe('Article');
    expect(article.datePublished).toBe('2026-12-20T10:00:00Z');
    expect(article.author).toMatchObject({ '@id': 'https://thememorabletrip.com/#organization', name: 'The Memorable Trip' });
    expect(crumbs.itemListElement.map((i) => i.name)).toEqual(['Home', 'Travel Guides', 'Sikkim Permits']);
    expect(headTags(meta)).toContain('<meta property="article:modified_time" content="2026-12-22T10:00:00Z" />');
    expect(JSON.stringify(meta.jsonLd)).not.toMatch(/"(aggregateRating|review|offers|price)"/);
  });

  it('use the search title, description and canonical address written in the panel', () => {
    const meta = guideMeta({ ...guide, seoTitle: 'Permits for Sikkim', seoDescription: 'Short.', canonicalUrl: 'https://example.org/a', author: 'Asha' });
    expect(meta.title).toBe('Permits for Sikkim | The Memorable Trip');
    expect(meta.description).toBe('Short.');
    expect(meta.canonical).toBe('https://example.org/a');
    expect(meta.jsonLd[0].author).toEqual({ '@type': 'Person', name: 'Asha' });
  });

  it('keep an empty guide list out of search results', () => {
    expect(guidesIndexMeta([]).noindex).toBe(true);
    const meta = guidesIndexMeta([guide]);
    expect(meta.noindex).toBe(false);
    expect(meta.jsonLd[1].itemListElement[0].url).toBe('https://thememorabletrip.com/guides/sikkim-permits');
  });
});
