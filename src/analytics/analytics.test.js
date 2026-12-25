import { describe, expect, it } from 'vitest';
import { contactMethod, enquiryKind } from './analytics';

describe('analytics', () => {
  it('names the kind of enquiry from the page, never from the visitor', () => {
    expect(enquiryKind('/plan-trip?itinerary=5-day-meghalaya-wonder')).toBe('package');
    expect(enquiryKind('/plan-trip?dest=sikkim')).toBe('destination');
    expect(enquiryKind('/contact')).toBe('contact');
    expect(enquiryKind('/plan-trip')).toBe('custom_trip');
  });

  it('recognises WhatsApp, phone and email links only', () => {
    expect(contactMethod('https://wa.me/917905780774?text=Hi')).toBe('whatsapp');
    expect(contactMethod('tel:+917905780774')).toBe('phone');
    expect(contactMethod('mailto:info@thememorabletrip.com')).toBe('email');
    expect(contactMethod('/destinations')).toBeNull();
    expect(contactMethod('https://example.com/wa.me/')).toBeNull();
  });
});

it('counts a form once after consent and excludes enquiry details', async () => {
  const { vi } = await import('vitest');
  vi.stubEnv('VITE_GA_MEASUREMENT_ID', 'G-TEST99');
  vi.resetModules();
  try {
    const analytics = await import('./analytics');
    history.replaceState({}, '', '/plan-trip?dest=sikkim&name=private');
    const start = analytics.enquiryStart();
    start();
    expect(window.dataLayer).toBeUndefined();
    analytics.setConsent('granted');
    start();
    start();
    analytics.setConsent('denied');
    analytics.enquiryStart()();
    const events = window.dataLayer.filter(row => row[1] === 'enquiry_start');
    expect(events).toHaveLength(1);
    expect(events[0][2]).toEqual({form_location:'/plan-trip',enquiry_type:'destination'});
    expect(analytics.pageGroup('/guides/seasons')).toBe('travel_guide');
  } finally {
    history.replaceState({}, '', '/');
    localStorage.removeItem('tmt_analytics_consent');
    delete window.dataLayer;
    delete window.gtag;
    vi.unstubAllEnvs();
    vi.resetModules();
  }
});
