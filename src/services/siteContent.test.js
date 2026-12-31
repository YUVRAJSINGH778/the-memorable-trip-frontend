import { beforeEach, describe, expect, it, vi } from 'vitest';

const reply = (status, body) => new Response(JSON.stringify(body), { status });
const serverReturns = (response) => vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(response)));

describe('content from the backend', () => {
  let site;
  let whatsapp;
  beforeEach(async () => {
    vi.resetModules();
    site = await import('./siteContent');
    whatsapp = await import('../utils/whatsapp');
  });

  it('replaces the built-in texts and the number used in WhatsApp links', async () => {
    const contact = { ...site.getSite().sections.contact, phoneRaw: '919000000000' };
    serverReturns(reply(200, { sections: { contact }, banners: [], faqs: [], offers: [], reviews: [], photos: [] }));
    await site.loadSite();
    expect(whatsapp.buildWhatsAppUrl('Hi')).toBe('https://wa.me/919000000000?text=Hi');
  });

  it('keeps built-in text for sections the backend does not send', async () => {
    const before = site.getSite();
    serverReturns(reply(200, { sections: { home: { changed: true } }, banners: [], faqs: [], offers: [], reviews: [], photos: [] }));
    await site.loadSite();
    expect(site.getSite().sections.home).toEqual({ changed: true });
    expect(site.getSite().sections.about).toEqual(before.sections.about);
    expect(site.getSite().banners).toEqual(before.banners);
  });

  it.each([
    ['the connection fails', null],
    ['the backend fails', () => reply(500, { message: 'x' })],
    ['a web page answers, as on the live host', () => new Response('<!doctype html>', { status: 200 })],
  ])('stays built in when %s', async (_, response) => {
    if (response) serverReturns(response());
    const before = site.getSite();
    await site.loadSite();
    expect(site.getSite()).toBe(before);
  });
});

describe('a destination that is not published', () => {
  it('is not replaced by the built-in copy', async () => {
    const { default: destinationService } = await import('./destinationService');
    serverReturns(reply(404, { message: 'This destination was not found' }));
    await expect(destinationService.getDestinationBySlug('sikkim')).rejects.toThrow('not found');
    serverReturns(reply(200, []));
    await expect(destinationService.getAllDestinations()).resolves.toEqual([]);
  });

  it('uses the built-in copy only when no backend answers', async () => {
    const { default: destinationService } = await import('./destinationService');
    serverReturns(new Response('<!doctype html>', { status: 404 }));
    await expect(destinationService.getDestinationBySlug('sikkim')).resolves.toMatchObject({ name: 'Sikkim' });
  });
});

it('keeps admin uploaded photo metadata alongside bundled gallery photo credits', async () => {
  const { mergeSite } = await import('./siteContent');
  const site = mergeSite({ sections: {}, photos: [{src:'/media/upload.jpg',author:'Staff'}] });
  expect(site.photos.some(p => p.src === '/media/upload.jpg')).toBe(true);
  expect(site.photos.some(p => p.src === '/assets/destinations/umiam.jpg' && p.licence)).toBe(true);
});
