/**
 * Centralized Business & Contact Configuration
 * Single source of truth for THE MEMORABLE TRIP.
 */

export const BUSINESS_CONFIG = {
  name: 'THE MEMORABLE TRIP',
  tagline: 'Discover Northeast India. Your Journey, Your Way.',
  altTagline: 'Every Journey Is Personal. Every Memory Is Yours.',
  phoneDisplay: '+91 7905780774',
  phoneRaw: '917905780774',
  email: 'raghuvanshiyash06@gmail.com',
  operatingHours: 'Monday – Saturday: 9:30 AM – 7:00 PM IST',
  emergencySupport: '24/7 On-Trip WhatsApp Support for Active Travelers',
  locations: {
    operations: 'Northeast Regional Operations & Dispatch Desk (Guwahati & Shillong)',
  },
  // Partner statements stay hidden while empty. Fill in only with supporting evidence.
  partnership: {
    footerNote: '',
    aboutNote: '',
  },
  images: {
    fallback: '/assets/destinations/default-fallback.svg',
    meghalaya: '/assets/destinations/meghalaya.jpg',
    assam: '/assets/destinations/assam.jpg',
    sikkim: '/assets/destinations/sikkim.jpg',
  }
};

export default BUSINESS_CONFIG;
