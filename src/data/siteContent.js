/**
 * Built-in copy of the website's texts, banners and photographs. It is shown until the backend answers,
 * and whenever the backend is unavailable. The backend's first content was imported from this file
 * (see scripts/export-website-content.mjs in the backend).
 */
import { DESTINATION_PHOTOS, HOME_HERO_PHOTO } from './destinationPhotos.js';
import { FAQS_DATA } from './mockData.js';

export const SITE_CONTENT = {
  banners: [
    {
      placement: 'home-hero',
      badge: 'Northeast India Personalized Travel Specialist',
      heading: 'Discover Northeast India.',
      accent: 'Your Journey, Your Way.',
      body: 'No rigid group departures or cookie-cutter packages. We craft bespoke journeys across the living root bridges of Meghalaya, wild safaris of Assam, and sacred peaks of Sikkim.',
      image: HOME_HERO_PHOTO.src,
    },
  ],
  faqs: FAQS_DATA,
  offers: [],
  // Only reviews approved by staff appear here, so there are none built in
  reviews: [],
  photos: DESTINATION_PHOTOS,
  sections: {
    contact: {
      phoneDisplay: '+91 7905780774',
      phoneRaw: '917905780774',
      email: 'raghuvanshiyash06@gmail.com',
      operatingHours: 'Monday – Saturday: 9:30 AM – 7:00 PM',
      emergencySupport: 'Emergency on-trip WhatsApp support: 24/7',
      operationsCenter: 'Northeast Regional Operations & Dispatch Desk',
    },
    // Only the pages of this website. "to" decides which page opens, "label" what visitors read.
    navigation: {
      links: [
        { label: 'Destinations', to: '/destinations' },
        { label: 'Sample Itineraries', to: '/itineraries' },
        { label: 'About Us', to: '/about' },
        { label: 'Contact', to: '/contact' },
      ],
    },
    // Hidden while empty. Each link has a label and a url.
    social: { links: [] },
    home: {
      approach: {
        eyebrow: 'A Different Way to Travel',
        heading: 'Tailor-Made Rather Than Pre-Packaged',
        text: 'Every traveler is unique. We provide destination insight and sample itineraries as inspiration, then tailor every detail around your preferences.',
        destinations: {
          title: '1. Explore Destinations',
          text: "Deep-dive into Meghalaya's rainforests, Assam's rhino sanctuaries, and Sikkim's mountain monasteries with practical seasonal advice.",
          link: 'View destination guides',
        },
        itineraries: {
          title: '2. Discover Sample Itineraries',
          text: 'Get inspired by our 5, 6, and 7-day handcrafted illustrative itineraries. Use them as starting points for your own dream journey.',
          link: 'Browse itinerary blueprints',
        },
        customTrip: {
          title: '3. Plan Your Custom Trip',
          text: 'Share your dates, budget, group size, and interests. Our Northeast planning desk will design your private itinerary and transparent quotation.',
          link: 'Start Planning Now',
        },
      },
      destinations: {
        eyebrow: 'Northeast Highlights',
        heading: 'Unrivaled Northeast Destinations',
        link: 'Explore all destinations',
      },
      itineraries: {
        eyebrow: 'Curated Itinerary Blueprints',
        heading: 'Sample Journeys to Inspire You',
        text: 'These illustrative travel blueprints showcase our favorite regional routes. Every timing, stop, and stay will be calibrated to your exact travel pace.',
      },
      philosophy: {
        eyebrow: 'The Memorable Trip Philosophy',
        heading: 'Every Journey Is Personal.',
        accent: 'Every Memory Is Yours.',
        text: 'Northeast India is not a destination for rushed checklists. Its misty valleys, sacred monoliths, and indigenous tribal heritage reveal themselves when you travel with intention, respectful pacing, and trusted local guidance.',
        points: [
          {
            title: 'Verified Hill Drivers',
            text: 'Experienced, courteous mountain chauffeurs who know Northeast winding terrains in all weather conditions.',
          },
          {
            title: 'Hand-Selected Stays',
            text: 'From colonial tea garden bungalows in Assam to scenic boutique valley retreats in Shillong and Pelling.',
          },
          {
            title: 'Zero Forced Shopping',
            text: 'No commercial tourist traps or artificial commission detours. Your precious holiday time is fully yours.',
          },
          {
            title: 'Dedicated Trip Concierge',
            text: 'Direct WhatsApp & phone coordination before departure, during hill transit, and throughout your stay.',
          },
        ],
        quote: 'Our approach is simple: listen closely to how you like to travel, recommend only what we have experienced firsthand in the Northeast, and support you from your first enquiry until you return safely home.',
        quoteName: 'Travel Operations Desk',
        quoteRole: 'The Memorable Trip — Northeast India',
      },
      process: {
        eyebrow: 'Simple & Transparent',
        heading: 'Your Custom Journey in 4 Steps',
        steps: [
          {
            title: 'Tell Us Your Style',
            text: 'Fill out our 6-step enquiry wizard with your target dates, travel companions, comfort level, and preferred Northeast regions.',
          },
          {
            title: 'Expert Consultation',
            text: 'Our Northeast trip specialist reviews road times, seasonal weather, and connects over WhatsApp or phone to refine details.',
          },
          {
            title: 'Tailored Itinerary & Quote',
            text: 'Receive a transparent day-by-day itinerary with verified hotel categories, vehicle options, and permit notes.',
          },
          {
            title: 'Unforgettable Journey',
            text: 'Travel with confidence with our local hill drivers and on-trip WhatsApp support throughout your Northeast holiday.',
          },
        ],
      },
      reviews: { eyebrow: 'Traveler Stories', heading: 'Memories From Our Travelers' },
      faqs: { eyebrow: 'Got Questions?', heading: 'Frequently Asked Questions' },
      closing: {
        eyebrow: 'Your Northeast Adventure Awaits',
        heading: 'Ready to Craft Your Custom Northeast Itinerary?',
        text: 'Tell us your preferred destinations and travel dates. Receive a personalized, non-binding itinerary proposal within 24 business hours.',
        link: 'Plan Your Custom Trip Now',
        whatsapp: 'Chat with an Expert on WhatsApp',
      },
    },
    destinationsPage: {
      eyebrow: 'Destination Portfolios',
      heading: 'Discover Northeast India',
      text: 'From the cloud-kissed canyons and living root bridges of Meghalaya to the mighty Brahmaputra wildlife corridors of Assam and the sacred Himalayan heights of Sikkim.',
    },
    itinerariesPage: {
      eyebrow: 'Inspiration Blueprints',
      heading: 'Sample Northeast Itineraries',
      text: 'Illustrative travel schedules designed to showcase the natural flow, driving durations, and iconic highlights of Northeast India. Use these blueprints as inspiration for your personalized journey.',
      noteTitle: 'Note on Customization:',
      note: 'These sample itineraries are non-binding planning guides rather than fixed-package purchases. Your final itinerary, preferred hotels, transport vehicle, and quotation will be tailored specifically around your schedule and interests.',
    },
    planTripPage: {
      eyebrow: 'Custom Travel Planning',
      heading: 'Plan Your Custom Northeast Journey',
      text: 'Share your travel dates, preferred pace, companions, and inspirations. Our Northeast India specialists will craft an exclusive, personalized itinerary proposal for your review.',
      badges: ['100% Customized Itineraries', 'No Obligation Quotation', 'Direct Specialist Consultation'],
    },
    about: {
      eyebrow: 'About The Memorable Trip',
      heading: 'Our Philosophy: Every Journey Is Personal',
      text: 'We believe travel in Northeast India should never feel like an assembly-line tour. It should be an unhurried, deeply immersive encounter with living traditions, sacred landscapes, and warm indigenous communities.',
      storyHeading: 'Why Northeast India?',
      story: [
        "Northeast India is one of the world's great biodiversity hotspots and cultural tapestries. From the mist-draped living root bridges of Meghalaya's Khasi Hills to the prehistoric one-horned rhinoceroses thriving in Assam's Kaziranga floodplains, and the dramatic high-altitude monasteries guarding Sikkim's Kanchenjunga vistas — this region demands nuanced local understanding.",
        'Standard tour packages often schedule excessive daily driving and superficial stopovers. At THE MEMORABLE TRIP, we design journeys around comfortable transit pacing, verified hill chauffeurs, vetted boutique accommodations, and genuine cultural respect.',
      ],
      values: [
        {
          title: 'Tailored With Care',
          text: 'We listen to your physical comfort, culinary preferences, travel pace, and dates before proposing an itinerary.',
        },
        {
          title: 'Safety & Reliability',
          text: 'All mountain transfers are handled by experienced, vetted hill chauffeurs who respect Northeast terrain dynamics.',
        },
        {
          title: 'Transparent Quotations',
          text: 'Clear itemized breakdowns of hotel categories, vehicle provisions, permits, and inclusions without hidden surprises.',
        },
      ],
      // Hidden while empty. Fill in only with supporting evidence.
      partnerNote: '',
      link: 'Start Planning With Us',
    },
    contactPage: {
      eyebrow: 'Get In Touch',
      heading: 'Connect With Our Northeast Travel Specialists',
      text: 'Have questions about road conditions, seasonal weather, or customized itineraries? Reach out through our planning form, direct WhatsApp, or email.',
      deskHeading: 'Planning Desk',
      deskText: 'Our travel managers are available to assist you with tailored itinerary designs across Northeast India.',
      formHeading: 'Send a Message',
      formText: 'Share a brief note and our travel coordinator will respond via your preferred channel.',
    },
    footer: {
      about: 'Discover Northeast India. Your Journey, Your Way. Tailor-made, slow travel experiences across Meghalaya, Assam, Sikkim, and the Eastern Himalayas.',
      // Hidden while empty. Fill in only with supporting evidence.
      partnerNote: '',
      destinationsHeading: 'Destinations',
      destinationLinks: [
        { label: 'Meghalaya (Sohra & Dawki)', to: '/destinations/meghalaya' },
        { label: 'Assam & Guwahati (Kaziranga)', to: '/destinations/assam-guwahati' },
        { label: 'Sikkim (Gangtok & Pelling)', to: '/destinations/sikkim' },
      ],
      travelHeading: 'Custom Travel',
      contactHeading: 'Connect',
      operations: 'Northeast Regional Operations & Dispatch Desk (Guwahati & Shillong)',
      copyright: 'THE MEMORABLE TRIP. All rights reserved. Every journey is personal.',
    },
    // Each block is a paragraph (text), a list, or a small note. {email} becomes a link to the address below.
    privacyPolicy: {
      badge: 'Draft Policy • Subject to Agency Owner Legal Sign-Off',
      heading: 'Privacy Policy',
      updated: 'Last Updated: December 2026',
      email: 'privacy@thememorabletrip.com',
      sections: [
        {
          heading: '1. Overview',
          blocks: [
            { text: 'THE MEMORABLE TRIP ("we", "our", "us") values your personal privacy. This Privacy Policy outlines how we collect, store, and utilize information provided when you interact with our website, request personalized itineraries, or submit travel enquiries.' },
          ],
        },
        {
          heading: '2. Information We Collect',
          blocks: [
            { text: 'When you complete our custom trip planner or contact form, we collect information necessary to design your itinerary and prepare quotations:' },
            {
              list: [
                'Contact details: Full Name, Email Address, and Phone/WhatsApp Number.',
                'Travel preferences: Desired Northeast destinations, estimated travel dates, group composition, budget tier, and special accommodation requests.',
              ],
            },
            { note: '* We do not collect or store credit card or payment card data through this website.' },
          ],
        },
        {
          heading: '3. Purpose of Processing',
          blocks: [
            { text: 'Your details are used strictly to:' },
            {
              list: [
                'Review travel feasibility and road durations across Northeast India.',
                'Communicate with you regarding your customized itinerary and quotation.',
                'Coordinate operational requirements (such as tourist permits for protected regions in Sikkim) upon your booking confirmation.',
              ],
            },
          ],
        },
        {
          heading: '4. Third-Party Sharing',
          blocks: [
            { text: 'We do not sell, rent, or trade your contact information to external advertisers. Details are shared solely with operational service partners (e.g., vetted hotel properties or registered hill chauffeurs) strictly as required to execute confirmed travel reservations.' },
            { text: 'Our website runs on service providers that store or transmit your enquiry on our behalf: website hosting (Cloudflare), the application and database (Render and Neon), and email delivery (Resend and Zoho Mail). They may not use your details for their own purposes.' },
          ],
        },
        {
          heading: '5. Cookies & Analytics',
          blocks: [
            { text: 'The website works without cookies. If you choose Accept in the cookie notice, Google Analytics sets cookies that tell us which pages are visited, which kind of enquiry is sent (for example, a package or a custom trip) and whether the WhatsApp, phone or email buttons are used. Your name, phone number, email address and messages are never sent to Google Analytics, and advertising features are switched off.' },
            { text: 'If you choose Decline, no analytics cookies are set. You can change your choice at any time through Cookie settings at the bottom of every page.' },
          ],
        },
        {
          heading: '6. Contact & Privacy Requests',
          blocks: [
            { text: 'If you have questions about your data or wish to have your submitted enquiry removed from our planning database, contact us at {email}.' },
          ],
        },
      ],
    },
    terms: {
      badge: 'Draft Legal Terms • Subject to Agency Owner Legal Sign-Off',
      heading: 'Terms of Service & Enquiry Conditions',
      updated: 'Last Updated: October 2026',
      email: '',
      sections: [
        {
          heading: '1. Non-Binding Nature of Sample Itineraries & Enquiries',
          blocks: [
            { text: 'All itineraries, durations, highlights, and sample routes presented on this website are illustrative frameworks intended for travel planning and inspiration. Submitting an enquiry or receiving an initial proposal does not constitute a guaranteed hotel reservation or binding contract until an official booking voucher and payment confirmation are issued by THE MEMORABLE TRIP.' },
          ],
        },
        {
          heading: '2. Custom Quotations & Validity',
          blocks: [
            { text: 'Customized travel quotations prepared by our team reflect real-time seasonal hotel tariffs, vehicle categories, and government park permit fees. Each quotation includes a specified validity window. Tariffs are subject to adjustment if booking confirmations or deposit milestones are delayed.' },
          ],
        },
        {
          heading: '3. Weather, Road Conditions & Force Majeure in Northeast India',
          blocks: [
            { text: 'Travel in the Himalayan and Eastern hill regions is inherently subject to natural weather conditions, seasonal landslides, road maintenance closures, and unexpected administrative border regulations. In such circumstances, our operations desk will cooperate with travelers to adjust routes safely, while primary safety remains paramount.' },
          ],
        },
        {
          heading: '4. Protected Area Permits (Sikkim & Arunachal Pradesh)',
          blocks: [
            { text: 'Access to certain high-altitude lakes and border zones requires valid government documentation (such as government photo ID and passport-size photographs). Guests are responsible for providing authentic identification documents in timely fashion to allow permit issuance.' },
          ],
        },
        {
          heading: '5. Cancellation & Refund Policy (Draft Baseline)',
          blocks: [
            { text: 'Cancellation terms and refund percentages vary based on individual boutique hotel booking policies and timing prior to travel departure. Detailed cancellation milestones will be explicitly stated on your personalized booking confirmation voucher prior to deposit payment.' },
          ],
        },
      ],
    },
  },
};
