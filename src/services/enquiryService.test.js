import { describe, expect, it, vi } from 'vitest';
import enquiryService from './enquiryService';

const reply = (status, body) => new Response(body === undefined ? null : JSON.stringify(body), { status });
const serverReturns = (response) => vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(response)));

describe('submitEnquiry', () => {
  it('succeeds only with a stored id and reference', async () => {
    serverReturns(reply(201, { id: 7, reference: 'TMT-123456' }));
    await expect(enquiryService.submitEnquiry({})).resolves.toMatchObject({ reference: 'TMT-123456' });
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
    await expect(enquiryService.submitEnquiry({})).rejects.toMatchObject({
      kind: 'unavailable',
      message: expect.stringContaining('has not been sent'),
    });
  });

  it('reports the enquiry as not sent when the connection fails', async () => {
    await expect(enquiryService.submitEnquiry({})).rejects.toMatchObject({ kind: 'unavailable' });
  });

  it('passes on what the customer needs to correct', async () => {
    serverReturns(reply(400, { message: 'Validation', details: ['Please provide a valid contact phone number'] }));
    await expect(enquiryService.submitEnquiry({})).rejects.toMatchObject({
      kind: 'invalid',
      message: 'Your enquiry has not been sent. Please provide a valid contact phone number',
    });
  });

  it('asks the customer to wait after repeated submissions', async () => {
    serverReturns(reply(429));
    await expect(enquiryService.submitEnquiry({})).rejects.toMatchObject({ kind: 'rate_limit' });
  });

  it('does not claim either result when no answer arrives within 15 seconds', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('fetch', vi.fn((_, { signal }) => new Promise((resolve, reject) => {
      signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
    })));
    const result = expect(enquiryService.submitEnquiry({})).rejects.toMatchObject({
      kind: 'unconfirmed',
      message: expect.stringContaining('could not confirm'),
    });
    await vi.advanceTimersByTimeAsync(15000);
    await result;
    vi.useRealTimers();
  });
});

describe('repeated submissions', () => {
  const sentKeys = () => fetch.mock.calls.map(([, options]) => options.headers['Idempotency-Key']);

  it('keep their key until saved, so a lost reply cannot create a second enquiry', async () => {
    serverReturns(reply(503));
    await enquiryService.submitEnquiry({ email: 'a' }).catch(() => {});
    await enquiryService.submitEnquiry({ email: 'a' }).catch(() => {});
    await enquiryService.submitEnquiry({ email: 'b' }).catch(() => {});
    const [first, repeated, changed] = sentKeys();
    expect(first).toMatch(/^[0-9a-f]{32}$/);
    expect(repeated).toBe(first);
    expect(changed).not.toBe(first);
  });

  it('get a new key after a saved enquiry', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(reply(201, { id: 1, reference: 'TMT-1' }))));
    await enquiryService.submitEnquiry({ email: 'c' });
    await enquiryService.submitEnquiry({ email: 'c' });
    const [first, second] = sentKeys();
    expect(second).not.toBe(first);
  });
});
