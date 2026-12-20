import React, { useState } from 'react';
import { CheckCircle, Send, Star } from 'lucide-react';
import { submitReview } from '../services/reviewService';

const EMPTY = { reference: '', email: '', author: '', location: '', quote: '', rating: '' };
const MAX_PHOTOS = 3;
const INPUT = 'w-full px-4 py-2.5 rounded-xl border border-neutral-border text-sm focus:ring-2 focus:ring-forest focus:outline-none';

const Field = ({ label, hint, children }) => (
  <label className="block">
    <span className="block text-xs font-semibold text-charcoal mb-1">{label}</span>
    {children}
    {hint && <span className="block text-xs text-charcoal/70 mt-1">{hint}</span>}
  </label>
);

/** For customers who received this address from staff. It needs the reference of a real enquiry. */
export const ReviewPage = () => {
  const [form, setForm] = useState(EMPTY);
  const [photos, setPhotos] = useState([]);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState('ready');
  const [error, setError] = useState(null);
  const field = (name) => ({ value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }) });

  const submit = async (e) => {
    e.preventDefault();
    if (photos.length > MAX_PHOTOS) return setError(`Please choose at most ${MAX_PHOTOS} photos.`);
    setStatus('sending');
    setError(null);
    try {
      await submitReview({ ...form, publishConsent: consent }, photos);
      setStatus('sent');
    } catch (err) {
      setError(err.message);
      setStatus('ready');
    }
  };

  return (
    <div className="py-12 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
      <h1 className="text-4xl font-serif font-bold text-forest-dark mb-4">Tell Us About Your Trip</h1>
      {status === 'sent' ? (
        <div role="status" className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3 text-emerald-900">
          <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" aria-hidden="true" />
          <p className="text-sm">Thank you. We check every review before it appears on the website.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-5 bg-white rounded-3xl p-6 sm:p-10 border border-neutral-border shadow-soft">
          <p className="text-sm text-charcoal/80">Your reference and email address show us that you travelled with us. We do not publish them.</p>
          {error && <p role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-900">{error}</p>}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Enquiry reference *" hint="It starts with TMT"><input required maxLength={50} className={INPUT} {...field('reference')} /></Field>
            <Field label="Email address of the enquiry *"><input required type="email" maxLength={150} autoComplete="email" className={INPUT} {...field('email')} /></Field>
            <Field label="Your name, as we may show it *"><input required maxLength={150} autoComplete="name" className={INPUT} {...field('author')} /></Field>
            <Field label="Your city (optional)"><input maxLength={150} className={INPUT} {...field('location')} /></Field>
          </div>
          <fieldset>
            <legend className="text-xs font-semibold text-charcoal mb-1">Stars (optional)</legend>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className="relative cursor-pointer rounded p-1 focus-within:ring-2 focus-within:ring-forest">
                  <input type="radio" name="rating" value={n} checked={form.rating === n} onChange={() => setForm({ ...form, rating: n })} className="sr-only" />
                  <span className="sr-only">{n} of 5</span>
                  <Star aria-hidden="true" className={`w-7 h-7 ${n <= form.rating ? 'fill-gold text-gold' : 'text-charcoal/50'}`} />
                </label>
              ))}
            </div>
          </fieldset>
          <Field label="Your review *"><textarea required minLength={10} maxLength={2000} rows={6} className={INPUT} {...field('quote')} /></Field>
          <Field label="Photos (optional)" hint="Up to 3 of your own photos, JPEG, PNG or WebP. Please ask the people in them first.">
            <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="block w-full text-sm" onChange={(e) => setPhotos([...e.target.files])} />
          </Field>
          <label className="flex items-start gap-3 text-sm text-charcoal">
            <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" />
            <span>You may publish this review and the photos on your website with my name and city.</span>
          </label>
          <button type="submit" disabled={status === 'sending'} className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-forest hover:bg-forest-dark text-ivory font-bold text-sm disabled:opacity-60">
            <Send size={16} aria-hidden="true" /> {status === 'sending' ? 'Sending' : 'Send review'}
          </button>
        </form>
      )}
    </div>
  );
};

export default ReviewPage;
