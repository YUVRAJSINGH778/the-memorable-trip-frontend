/**
 * Keeps an unsent enquiry for the current browser tab, so a reload or a trip to
 * WhatsApp does not lose what the customer typed. Cleared once the enquiry is confirmed.
 */
const key = (form) => `tmt_unsent_enquiry_${form}`;

export const saveDraft = (form, data) => {
  try {
    sessionStorage.setItem(key(form), JSON.stringify(data));
  } catch {
    // Storage unavailable: the details are still held in the open form
  }
};

export const loadDraft = (form) => {
  try {
    return JSON.parse(sessionStorage.getItem(key(form)));
  } catch {
    return null;
  }
};

export const clearDraft = (form) => {
  try {
    sessionStorage.removeItem(key(form));
  } catch {
    // Nothing stored
  }
};
