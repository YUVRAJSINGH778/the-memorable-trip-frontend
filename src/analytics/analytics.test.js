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
