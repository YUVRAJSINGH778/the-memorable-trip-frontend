import { afterEach, expect, it, vi } from 'vitest';
import guideService from './guideService';
import { setPrerendered } from './prerendered';
const guide = { slug:'best-time-to-visit-meghalaya', title:'Best time to visit Meghalaya', published:true };
afterEach(() => setPrerendered({}));
it('keeps the published snapshot when the free backend returns 502 or times out', async () => {
  setPrerendered({ guides:[guide], ['guide:'+guide.slug]:guide });
  vi.stubGlobal('fetch',vi.fn(async () => new Response('Bad gateway',{status:502})));
  expect(await guideService.getAllGuides()).toEqual([guide]);
  expect(await guideService.getGuideBySlug(guide.slug)).toEqual(guide);
});
it('does not reuse hidden content when Java API explicitly returns a 404', async () => {
  setPrerendered({ ['guide:'+guide.slug]:guide });
  vi.stubGlobal('fetch',vi.fn(async () => new Response(JSON.stringify({message:'Not found'}),{status:404})));
  await expect(guideService.getGuideBySlug(guide.slug)).rejects.toThrow('not found');
});
