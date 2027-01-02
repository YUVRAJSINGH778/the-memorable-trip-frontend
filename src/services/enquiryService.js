import apiClient from './apiClient';

/**
 * Failure kinds the enquiry forms can act on:
 *  - 'invalid'     the server rejected the details; the customer can correct them
 *  - 'rate_limit'  submitted again too quickly; the customer can wait and retry
 *  - 'unconfirmed' no answer arrived, so the enquiry may or may not have been saved
 *  - 'offline'     this device has no connection, so nothing was sent
 *  - 'unavailable' the enquiry was not saved
 */
export class EnquiryError extends Error {
  constructor(kind, message) {
    super(message);
    this.name = 'EnquiryError';
    this.kind = kind;
  }
}

const toEnquiryError = (err) => {
  if (err.status === 400 || err.status === 422) {
    const details = err.details?.length ? err.details.join('. ') : 'Please check your details and try again.';
    return new EnquiryError('invalid', `Your enquiry has not been sent. ${details}`);
  }
  if (err.status === 429) {
    return new EnquiryError('rate_limit', 'Your enquiry has not been sent. Please wait a few seconds and try again.');
  }
  if (err.isTimeout) {
    return new EnquiryError(
      'unconfirmed',
      'We could not confirm that your enquiry was received. Please try again, or send it to us on WhatsApp.'
    );
  }
  if (isOffline()) {
    return new EnquiryError('offline', 'Your enquiry has not been sent, because this device is offline. Please try again once you are connected.');
  }
  return new EnquiryError(
    'unavailable',
    'Your enquiry has not been sent, because our online form is not available right now. Please send it to us on WhatsApp, or try again.'
  );
};

const KEY_STORAGE = 'tmt_enquiry_key';

const newKey = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('');

/**
 * The same enquiry keeps the same key, also after a reload. If the first attempt was saved but its reply
 * got lost, the backend recognises the key and returns that enquiry instead of saving a second one.
 */
const submissionKey = (body) => {
  try {
    const stored = JSON.parse(sessionStorage.getItem(KEY_STORAGE));
    if (stored?.body === body) return stored.key;
    const key = newKey();
    sessionStorage.setItem(KEY_STORAGE, JSON.stringify({ key, body }));
    return key;
  } catch {
    return newKey(); // Storage unavailable: the backend still recognises identical enquiries
  }
};

const forgetKey = () => {
  try {
    sessionStorage.removeItem(KEY_STORAGE);
  } catch {
    // Nothing stored
  }
};

/**
 * The server sleeps when idle and has taken over 20 seconds to wake. While it wakes, a request may wait, be refused, or
 * be answered by the host with 502, 503 or 504. One attempt may therefore wait as long as the whole time limit, and quick
 * failures are repeated. Every repeat carries the same Idempotency-Key. An attempt that got no answer in time is never
 * repeated automatically, because it may still be running on the server.
 */
export const TIME_LIMIT = 90_000;
export const RETRY_DELAYS = [1_500, 3_000, 6_000, 12_000, 18_000];

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const isOffline = () => typeof navigator !== 'undefined' && navigator.onLine === false;
/** fetch reports a refused or dropped connection, and a reply without CORS headers, as a TypeError. */
const isTemporary = (err) => [502, 503, 504].includes(err.status) || (!err.status && err instanceof TypeError);

const send = async (enquiryPayload, body) => {
  const started = Date.now();
  const key = submissionKey(body);
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await apiClient.post('/api/public/enquiries', enquiryPayload, {
        headers: { 'Idempotency-Key': key },
        timeout: Math.max(1_000, TIME_LIMIT - (Date.now() - started)),
      });
    } catch (err) {
      const delay = RETRY_DELAYS[attempt];
      if (!isTemporary(err) || isOffline() || delay === undefined || Date.now() - started + delay >= TIME_LIMIT) throw err;
      await pause(delay);
    }
  }
};

// A second click or an Enter key press while the same enquiry is on its way joins the first request
const inFlight = new Map();

let lastWake = 0;

export const enquiryService = {
  /** Called when a form opens or is first used, so the server is usually awake by the time the enquiry is sent. */
  wakeServer() {
    if (Date.now() - lastWake < 5 * 60_000) return;
    lastWake = Date.now();
    apiClient.get('/api/public/content-version', { timeout: TIME_LIMIT }).catch(() => { lastWake = 0; });
  },

  /**
   * Resolves only when the backend confirms the enquiry was saved (it returns the
   * stored record's id and reference). Every other outcome throws an EnquiryError.
   */
  submitEnquiry(enquiryPayload) {
    const body = JSON.stringify(enquiryPayload);
    if (!inFlight.has(body)) {
      inFlight.set(body, this.deliver(enquiryPayload, body).finally(() => inFlight.delete(body)));
    }
    return inFlight.get(body);
  },

  async deliver(enquiryPayload, body) {
    let response;
    try {
      response = await send(enquiryPayload, body);
    } catch (err) {
      console.warn('Enquiry submission failed:', err.message);
      throw toEnquiryError(err);
    }
    if (!response?.id || !response?.reference) {
      throw toEnquiryError(new Error('Backend did not confirm the enquiry'));
    }
    forgetKey();
    return response;
  }
};

export default enquiryService;
