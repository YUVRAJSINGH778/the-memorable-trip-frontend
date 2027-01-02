import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import enquiryService, { RETRY_DELAYS, TIME_LIMIT } from './enquiryService';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

/** Lets all waiting and retrying happen at once. */
const settle = async (promise) => {
  const result = promise.then((value) => ({ value }), (error) => ({ error }));
  await vi.runAllTimersAsync();
  const { value, error } = await result;
  if (error) throw error;
  return value;
};
const submit = (details) => settle(enquiryService.submitEnquiry(details));

const reply = (status, body) => new Response(body === undefined ? null : JSON.stringify(body), { status });
const serverReturns = (response) => vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(response.clone())));

describe('submitEnquiry', () => {
  it('succeeds only with a stored id and reference', async () => {
    serverReturns(reply(201, { id: 7, reference: 'TMT-123456' }));
    await expect(submit({})).resolves.toMatchObject({ reference: 'TMT-123456' });
  });

  it.each([
    ['an empty object', reply(201, {})],
    ['a reference without an id', reply(201, { reference: 'TMT-1' })],
    ['an id without a reference', reply(201, { id: 1 })],
    ['no content', reply(204)],
    ['a web page instead of data', new Response('<!doctype html>', { status: 200 })],
    ['405, as the live host answers without a backend', reply(405)],
    ['404', reply(404)],
    ['500', reply(500, { message: 'An unexpected server error occurred.' })],
    ['503', reply(503)],
  ])('reports the enquiry as not sent after %s', async (_, response) => {
    serverReturns(response);
    await expect(submit({})).rejects.toMatchObject({
      kind: 'unavailable',
      message: expect.stringContaining('has not been sent'),
    });
  });

  it('reports the enquiry as not sent when the connection fails', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new TypeError('Failed to fetch'))));
    await expect(submit({})).rejects.toMatchObject({ kind: 'unavailable' });
  });

  it('passes on what the customer needs to correct', async () => {
    serverReturns(reply(400, { message: 'Validation', details: ['Please provide a valid contact phone number'] }));
    await expect(submit({})).rejects.toMatchObject({
      kind: 'invalid',
      message: 'Your enquiry has not been sent. Please provide a valid contact phone number',
    });
  });

  it('asks the customer to wait after repeated submissions', async () => {
    serverReturns(reply(429));
    await expect(submit({})).rejects.toMatchObject({ kind: 'rate_limit' });
  });

  it('does not claim either result, or send again, when no answer arrives within the time limit', async () => {
    vi.stubGlobal('fetch', vi.fn((_, { signal }) => new Promise((resolve, reject) => {
      signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
    })));
    await expect(submit({})).rejects.toMatchObject({ kind: 'unconfirmed', message: expect.stringContaining('could not confirm') });
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});

describe('a server that is waking up', () => {
  const saved = () => reply(201, { id: 1, reference: 'TMT-1' });

  it('is given longer than the 23 seconds measured on the live API', async () => {
    vi.stubGlobal('fetch', vi.fn((_, { signal }) => new Promise((resolve, reject) => {
      signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
      setTimeout(() => resolve(saved()), 60_000);
    })));
    await expect(submit({ n: 1 })).resolves.toMatchObject({ reference: 'TMT-1' });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['502', () => Promise.resolve(reply(502))],
    ['503', () => Promise.resolve(reply(503))],
    ['504', () => Promise.resolve(reply(504))],
    ['a refused connection', () => Promise.reject(new TypeError('Failed to fetch'))],
  ])('is tried again after %s, with the same key', async (_, fail) => {
    vi.stubGlobal('fetch', vi.fn().mockImplementationOnce(fail).mockImplementationOnce(fail).mockImplementation(() => Promise.resolve(saved())));
    await expect(submit({ n: 2 })).resolves.toMatchObject({ reference: 'TMT-1' });
    expect(fetch).toHaveBeenCalledTimes(3);
    expect(new Set(fetch.mock.calls.map(([, options]) => options.headers['Idempotency-Key'])).size).toBe(1);
  });

  it('is not tried for ever', async () => {
    serverReturns(reply(503));
    const started = Date.now();
    await expect(submit({ n: 3 })).rejects.toMatchObject({ kind: 'unavailable' });
    expect(fetch).toHaveBeenCalledTimes(RETRY_DELAYS.length + 1);
    expect(Date.now() - started).toBeLessThan(TIME_LIMIT);
  });

  it.each([400, 405, 409, 422, 429, 500])('is not tried again after %s, which would fail the same way', async (status) => {
    serverReturns(reply(status, {}));
    await submit({ n: 4 }).catch(() => {});
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('gives up if the answer starts but never finishes', async () => {
    vi.stubGlobal('fetch', vi.fn((_, { signal }) => Promise.resolve({ ok: true, status: 201, json: () => new Promise((resolve, reject) => {
      signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
    }) })));
    await expect(submit({ n: 5 })).rejects.toMatchObject({ kind: 'unconfirmed' });
  });
});

it('says so at once when the device is offline', async () => {
  vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
  vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new TypeError('Failed to fetch'))));
  await expect(submit({ n: 6 })).rejects.toMatchObject({ kind: 'offline' });
  expect(fetch).toHaveBeenCalledTimes(1);
});

describe('repeated submissions', () => {
  const sentKeys = () => fetch.mock.calls.map(([, options]) => options.headers['Idempotency-Key']);

  it('keep their key until saved, so a lost reply cannot create a second enquiry', async () => {
    serverReturns(reply(500));
    await submit({ email: 'a' }).catch(() => {});
    await submit({ email: 'a' }).catch(() => {});
    await submit({ email: 'b' }).catch(() => {});
    const [first, repeated, changed] = sentKeys();
    expect(first).toMatch(/^[0-9a-f]{32}$/);
    expect(repeated).toBe(first);
    expect(changed).not.toBe(first);
  });

  it('made at the same moment join the first one', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(reply(201, { id: 1, reference: 'TMT-1' }))));
    const both = await settle(Promise.all([enquiryService.submitEnquiry({ n: 7 }), enquiryService.submitEnquiry({ n: 7 })]));
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(both.map((saved) => saved.reference)).toEqual(['TMT-1', 'TMT-1']);
  });

  it('get a new key after a saved enquiry', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(reply(201, { id: 1, reference: 'TMT-1' }))));
    await enquiryService.submitEnquiry({ email: 'c' });
    await enquiryService.submitEnquiry({ email: 'c' });
    const [first, second] = sentKeys();
    expect(second).not.toBe(first);
  });
});
