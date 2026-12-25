import { expect, it } from 'vitest';
import { render, SITE_CONTENT, guideMeta, headTags } from '../entry-server';

it('renders guide text, attribution, related content and the quotation path without JavaScript', () => {
  const guide = {
    published: true, title: 'When to walk', slug: 'when-to-walk', author: 'The Memorable Trip team',
    publishedAt: '2026-12-20T00:00:00Z', summary: 'Planning a day outside',
    body: '<h2>Walking days</h2><p>Leave time for the return climb.</p>',
    destinations: [{ slug: 'meghalaya', name: 'Meghalaya' }],
    packages: [{ slug: 'example', title: 'Our route' }],
    related: [{ slug: 'walking-shoes', title: 'Packing' }],
  };
  const html = render('/guides/when-to-walk', { site: SITE_CONTENT, ['guide:' + guide.slug]: guide });
  expect(html).toContain(guide.body);
  expect(html).toContain(guide.author);
  for (const path of ['/destinations/meghalaya','/itineraries/example','/guides/walking-shoes','/plan-trip?dest=meghalaya']) {
    expect(html).toContain('href="' + path + '"');
  }
  expect(headTags(guideMeta(guide))).toContain('Article');
  const home = guides => render('/', { site: SITE_CONTENT, guides });
  expect(home([guide])).toContain('href="/guides/when-to-walk"');
  expect(home([])).not.toContain('/guides/when-to-walk');
});
