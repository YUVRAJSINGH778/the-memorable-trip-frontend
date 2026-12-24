/**
 * Google Analytics 4, loaded only after the visitor agrees. Nothing that identifies a person is ever sent: no names,
 * phone numbers, email addresses, messages or enquiry references; only which page, which kind of enquiry, and which
 * contact button. Advertising features and Google signals are off.
 */
export const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';
const CONSENT_KEY = 'tmt_analytics_consent';
const listeners = new Set();

export const analyticsAvailable = () => /^G-[A-Z0-9]{4,}$/.test(MEASUREMENT_ID);

export const getConsent = () => {
  try {
    return localStorage.getItem(CONSENT_KEY); // 'granted', 'denied' or null (not asked yet)
  } catch {
    return 'denied';
  }
};

let loaded = false;
const load = () => {
  if (loaded || !analyticsAvailable() || typeof document === 'undefined') return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);
};

export const setConsent = (value) => {
  const previous = getConsent();
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage blocked: the choice lasts for this visit
  }
  if (value === 'granted') {
    if (loaded) window.gtag('consent', 'update', { analytics_storage: 'granted' });
    load();
    if (previous !== 'granted') trackPage();
  } else if (loaded) {
    window.gtag('consent', 'update', { analytics_storage: 'denied' });
  }
  listeners.forEach((listener) => listener(value));
};

export const onConsentChange = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** Asks the banner to show again, from the footer's "Cookie settings". */
export const reopenConsent = () => listeners.forEach((listener) => listener(null));

const active = () => typeof window !== 'undefined' && window.location.pathname !== '/preview' && analyticsAvailable() && getConsent() === 'granted';

export const track = (name, params = {}) => {
  if (!active()) return;
  load();
  window.gtag('event', name, params);
};

/** One page view per address, sent by the router on every navigation. */
export const trackPage = () => {
  if (!active()) return;
  track('page_view', { page_location: `${window.location.origin}${window.location.pathname}`, page_title: document.title, content_group: pageGroup(window.location.pathname) });
};

/** The kind of enquiry, from the page it was sent from. Never the visitor's details. */
export const enquiryKind = (sourcePage = '') => (sourcePage.includes('itinerary=') ? 'package'
  : sourcePage.includes('dest=') ? 'destination' : sourcePage.startsWith('/contact') ? 'contact' : 'custom_trip');

/** Counted only after the API confirmed the enquiry was saved. */
export const trackLead = (sourcePage) => track('generate_lead', { enquiry_type: enquiryKind(sourcePage), form_location: sourcePage.split('?')[0] });

/** WhatsApp, phone and email links anywhere on the site. */
export const contactMethod = (href = '') => (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href) ? 'whatsapp'
  : href.startsWith('tel:') ? 'phone' : href.startsWith('mailto:') ? 'email' : null);

export const listenForContactClicks = () => {
  const handler = (event) => {
    const link = event.target.closest?.('a[href]');
    const method = link && contactMethod(link.getAttribute('href'));
    if (method) track('contact_click', { method, link_location: window.location.pathname });
  };
  document.addEventListener('click', handler, true);
  return () => document.removeEventListener('click', handler, true);
};

if (typeof window !== 'undefined' && active()) load();

export const pageGroup = path => ({
  guides: 'travel_guide', destinations: 'destination', itineraries: 'itinerary',
}[path.split('/')[1]] || 'general');

// One event per form instance, including keyboard edits. No field values are read.
export const enquiryStart = () => {
  let started = false;
  return () => {
    if (started || !active()) return;
    started = true;
    const { pathname, search } = window.location;
    track('enquiry_start', { form_location: pathname, enquiry_type: enquiryKind(pathname + search) });
  };
};
