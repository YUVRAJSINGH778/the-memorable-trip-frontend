const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const FAILED = 'Your review has not been sent. Please try again later, or send it to us by email.';

/** Resolves only when the backend accepted the review. It is published only after staff have checked it. */
export const submitReview = async (fields, photos) => {
  const form = new FormData();
  Object.entries(fields).forEach(([name, value]) => value !== '' && form.append(name, value));
  photos.forEach((photo) => form.append('photos', photo));
  let response;
  let body;
  try {
    response = await fetch(`${BASE_URL}/api/public/reviews`, { method: 'POST', body: form });
    body = await response.json();
  } catch {
    throw new Error(FAILED);
  }
  if (response.status === 202 && body?.message) return;
  const reasons = body?.details?.length ? body.details.join('. ') : body?.message;
  throw new Error(response.status >= 400 && response.status < 500 && reasons ? `Your review has not been sent. ${reasons}` : FAILED);
};

export default submitReview;
