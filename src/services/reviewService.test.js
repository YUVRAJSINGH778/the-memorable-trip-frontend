import { afterEach, expect, test, vi } from 'vitest';
import { submitReview } from './reviewService';

const reply = (status, body) => vi.stubGlobal('fetch', vi.fn(async () => new Response(typeof body === 'string' ? body : JSON.stringify(body), { status })));
afterEach(() => vi.unstubAllGlobals());

test('a review counts as sent only when the backend confirms it', async () => {
  reply(202, { message: 'Received' });
  await expect(submitReview({ quote: 'x', rating: '' }, [])).resolves.toBeUndefined();
  expect([...fetch.mock.calls[0][1].body.keys()]).toEqual(['quote']);
});

test.each([
  ['a page from another server', 200, '<html>'],
  ['an answer without confirmation', 200, { message: 'ok' }],
  ['a failing server', 500, { message: 'internal detail' }],
])('%s is reported as not sent', async (_, status, body) => {
  reply(status, body);
  await expect(submitReview({}, [])).rejects.toThrow('Your review has not been sent. Please try again later');
});

test('reasons from the backend are shown', async () => {
  reply(400, { message: 'Invalid', details: ['Your name is required'] });
  await expect(submitReview({}, [])).rejects.toThrow('Your review has not been sent. Your name is required');
});

test('a lost connection is reported as not sent', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('offline'); }));
  await expect(submitReview({}, [])).rejects.toThrow('has not been sent');
});
