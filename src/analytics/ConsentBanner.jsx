import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { analyticsAvailable, getConsent, listenForContactClicks, onConsentChange, setConsent, trackPage } from './analytics';

/** Asks once before any analytics cookie is set. Shown only when analytics is configured. */
export const ConsentBanner = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!analyticsAvailable()) return undefined;
    setOpen(getConsent() === null);
    const stopClicks = listenForContactClicks();
    const stopListening = onConsentChange((value) => setOpen(value === null));
    return () => { stopClicks(); stopListening(); };
  }, []);

  useEffect(() => {
    // After the page's own title is set
    const timer = setTimeout(trackPage, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  if (!open) return null;
  return (
    <div role="region" aria-label="Cookie choice" className="fixed inset-x-3 bottom-3 z-50 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-md rounded-2xl bg-white border border-neutral-border shadow-elevated p-5 text-sm text-charcoal">
      <p className="leading-relaxed">
        May we use Google Analytics cookies to learn which pages help travellers? We never share your name, phone number or email.{' '}
        <Link to="/privacy-policy" className="underline text-forest">Privacy Policy</Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => setConsent('granted')} className="px-4 py-2 rounded-xl bg-forest text-ivory font-semibold">Accept</button>
        <button type="button" onClick={() => setConsent('denied')} className="px-4 py-2 rounded-xl border border-neutral-border font-semibold">Decline</button>
      </div>
    </div>
  );
};

export default ConsentBanner;
