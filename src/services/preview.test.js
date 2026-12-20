import { afterEach, expect, test } from 'vitest';
import { previewOf, setPreview, sitePreview, withPreview } from './preview';

const site = { sections: { home: 1, about: 2 }, banners: ['old'], offers: [{ id: 1, title: 'A' }], faqs: [{ q: 'Q', a: 'old' }] };

afterEach(() => setPreview(null));

test('visitors get exactly the published content', () => {
  const items = [{ slug: 'a' }];
  expect(withPreview('destinations', items)).toBe(items);
  expect(sitePreview(site)).toEqual(site);
  expect(previewOf('packages')).toBeNull();
});

test('a previewed item replaces its published version, or is added', () => {
  setPreview({ kind: 'destinations', data: { slug: 'a', name: 'New' } });
  expect(withPreview('destinations', [{ slug: 'a', name: 'Old' }, { slug: 'b' }])).toEqual([{ slug: 'a', name: 'New' }, { slug: 'b' }]);
  expect(withPreview('destinations', [{ slug: 'b' }])).toHaveLength(2);
  expect(withPreview('packages', [{ slug: 'a' }])).toEqual([{ slug: 'a' }]);
});

test('texts, offers and questions appear in place', () => {
  setPreview({ kind: 'sections', data: { home: 9 } });
  expect(sitePreview(site).sections).toEqual({ home: 9, about: 2 });
  setPreview({ kind: 'offers', data: { id: 1, title: 'B' } });
  expect(sitePreview(site).offers).toEqual([{ id: 1, title: 'B' }]);
  setPreview({ kind: 'faqs', data: { q: 'Q', a: 'new' } });
  expect(sitePreview(site).faqs).toEqual([{ q: 'Q', a: 'new' }]);
});
