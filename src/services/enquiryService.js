import apiClient from './apiClient';

/**
 * Failure kinds the enquiry forms can act on:
 *  - 'invalid'     the server rejected the details; the customer can correct them
 *  - 'rate_limit'  submitted again too quickly; the customer can wait and retry
 *  - 'unconfirmed' no answer arrived, so the enquiry may or may not have been saved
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

export const enquiryService = {
  /**
   * Resolves only when the backend confirms the enquiry was saved (it returns the
   * stored record's id and reference). Every other outcome throws an EnquiryError.
   */
  async submitEnquiry(enquiryPayload) {
    let response;
    try {
      response = await apiClient.post('/api/public/enquiries', enquiryPayload, {
        headers: { 'Idempotency-Key': submissionKey(JSON.stringify(enquiryPayload)) },
      });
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
