import { DESTINATION_PAGES, INFORMATION_ONLY, ITINERARY_PAGES } from '../data/pageSeo';
import { TRIP_PAGES, TRIPS_UPDATED, tripPhoto } from '../data/tripPages';
import { guidePhoto, itineraryPhoto } from '../data/locationGallery';
/**
 * Title, description, canonical address, sharing image and structured data of every public page.
 * Used at build time (scripts/prerender.mjs) and in the browser (useDocumentMeta), so both always agree.
 * Only genuine business information: no ratings, prices or addresses that the business has not published.
 */
export const SITE_URL = 'https://thememorabletrip.com';
export const BRAND = 'The Memorable Trip';
export const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

const absolute = (src) => (!src ? DEFAULT_IMAGE : /^https?:\/\//.test(src) ? src : `${SITE_URL}${src.startsWith('/') ? '' : '/'}${src}`);

/** Shortens text at a word boundary, for descriptions of about 155 characters. */
export const clip = (text = '', max = 158) => {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s-]+$/, '')}…`;
};

/** Search results cut titles at about 60 characters, so the brand is added only where it fits. */
export const TITLE_MAX = 60;
export const withBrand = (title) => (title.includes(BRAND) || `${title} | ${BRAND}`.length > TITLE_MAX ? title : `${title} | ${BRAND}`);

const page = (path, title, description, extra = {}) => ({
  path,
  title,
  description: clip(description),
  canonical: `${SITE_URL}${path === '/' ? '/' : path}`,
  image: DEFAULT_IMAGE,
  type: 'website',
  noindex: false,
  jsonLd: [],
  ...extra,
});

const crumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

const faqPage = (faqs) => (faqs?.length
  ? [{
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
  }]
  : []);

/** The business, as published on the website's contact page. */
export const organization = (contact = {}, social = {}) => ({
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  '@id': `${SITE_URL}/#organization`,
  name: BRAND,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo-icon.svg`,
  image: DEFAULT_IMAGE,
  description: 'Private trip planning for Meghalaya, with travel guides for Assam and Sikkim in Northeast India.',
  ...(contact.phoneDisplay ? { telephone: contact.phoneDisplay.replace(/\s+/g, '') } : {}),
  ...(contact.email ? { email: contact.email } : {}),
  // Official details appear only once the owner has filled them in and confirmed them in the admin panel
  ...(contact.legalName ? { legalName: contact.legalName } : {}),
  ...(contact.address ? { address: contact.address } : {}),
  ...(contact.gstNumber ? { taxID: contact.gstNumber } : {}),
  ...(contact.phoneDisplay
    ? { contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: contact.phoneDisplay.replace(/\s+/g, ''), areaServed: 'IN' } }
    : {}),
  ...(social.links?.length ? { sameAs: social.links.map((link) => link.url) } : {}),
  areaServed: ['Meghalaya', 'Assam', 'Sikkim', 'Northeast India'].map((name) => ({ '@type': 'Place', name })),
});

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: BRAND,
  url: `${SITE_URL}/`,
  publisher: { '@id': `${SITE_URL}/#organization` },
};

/** Named as well as linked by @id, so a page that does not describe the whole business still says who it is. */
const PUBLISHER = { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: BRAND, url: `${SITE_URL}/`, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-icon.svg` } };

/** Only a price that staff confirmed and published in the admin panel. */
const offer = (price, url) => (price
  ? { offers: { '@type': 'Offer', url, price: price.discountedAmount ?? price.amount, priceCurrency: price.currency } }
  : {});

/** Pages with fixed addresses. */
export const staticMeta = (path, site = {}) => {
  const contact = site.sections?.contact;
  switch (path) {
    case '/':
      return page('/', 'The Memorable Trip: Meghalaya & Northeast India Travel',
        'The Memorable Trip plans private Meghalaya trips and publishes day-by-day routes and guides for Assam and Sikkim. Ask for a written quote for your dates.',
        { jsonLd: [organization(contact, site.sections?.social), website, ...faqPage(site.faqs)] });
    case '/destinations':
      return page(path, 'Northeast India Destinations: Meghalaya, Assam & Sikkim',
        'Compare Meghalaya, Assam and Sikkim: best months, how many days each needs, permits, drive times and sample routes for a private trip.',
        { jsonLd: [crumbs([['Home', '/'], ['Destinations', '/destinations']])] });
    case '/itineraries':
      return page(path, 'Northeast India Itineraries: 5, 6 & 7-Day Private Trips',
        'Day-by-day Northeast India itineraries: 5 days in Meghalaya, 6 days in Assam and Meghalaya, or 7 days in Sikkim. Adapt one to your dates and budget.',
        { jsonLd: [crumbs([['Home', '/'], ['Sample Itineraries', '/itineraries']])] });
    case '/trips':
      return page(path, 'Northeast India Trip Ideas: Family, Couple & Wildlife',
        'Northeast India trip ideas by who is travelling: parents, kids or couples, plus day-by-day routes for Kaziranga, North Sikkim and Assam with Meghalaya.',
        { jsonLd: [crumbs([['Home', '/'], ['Trips', '/trips']]),
          { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: TRIP_PAGES.map((trip, index) => ({ '@type': 'ListItem', position: index + 1, url: `${SITE_URL}/trips/${trip.slug}`, name: trip.heading })) }] });
    case '/plan-trip':
      return page(path, 'Plan a Custom Northeast India Trip | The Memorable Trip',
        'Tell us your dates, group size and budget in six short steps and get a day-by-day Northeast India itinerary with a written quote. Enquiries cost nothing.',
        { jsonLd: [crumbs([['Home', '/'], ['Plan Your Trip', '/plan-trip']])] });
    case '/about':
      return page(path, 'About The Memorable Trip: Northeast India Trip Planners',
        'How The Memorable Trip plans private journeys in Meghalaya, Assam and Sikkim, what your quotation includes and what to check before you pay anyone.',
        { jsonLd: [organization(contact, site.sections?.social), crumbs([['Home', '/'], ['About Us', '/about']])] });
    case '/contact':
      return page(path, 'Contact The Memorable Trip: Northeast India Trip Planning',
        'Call, WhatsApp or message The Memorable Trip about a private trip to Meghalaya, Assam or Sikkim. See our hours and what details to send for a quote.',
        { jsonLd: [organization(contact, site.sections?.social), crumbs([['Home', '/'], ['Contact', '/contact']])] });
    case '/review':
      return page(path, 'Share Your Trip Review | The Memorable Trip',
        'Travelled with The Memorable Trip? Share your experience using your trip reference.', { noindex: true });
    case '/privacy-policy':
      return page(path, 'Privacy Policy | The Memorable Trip', 'How The Memorable Trip collects, uses and protects the details you share when planning a trip, and how to ask for them to be removed.');
    case '/terms':
      return page(path, 'Terms of Service | The Memorable Trip', 'The terms for trip enquiries, quotations, permits, weather changes, bookings and cancellations with The Memorable Trip.');
    default:
      return page(path, 'Page Not Found | The Memorable Trip', 'This page could not be found. Explore our Northeast India destinations and sample itineraries instead.',
        { noindex: true, canonical: null });
  }
};

export const destinationMeta = (destination) => {
  const path = `/destinations/${destination.slug}`;
  const copy = DESTINATION_PAGES[destination.slug];
  const title = destination.seoTitle || copy?.title || withBrand(`${destination.name} Tour Packages & Travel Guide`);
  const description = destination.seoDescription || copy?.description || (destination.shortDescription?.length > 50 && destination.shortDescription.length <= 158 ? destination.shortDescription
    : `Plan a custom ${destination.name} trip. Explore highlights, best travel seasons and sample itineraries, then request a personalised quote.`);
  return page(path, title, description, {
    image: absolute(destination.heroImage || destination.cardImage),
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'TouristDestination',
        name: destination.name,
        description: clip(destination.fullDescription || destination.shortDescription, 500),
        url: `${SITE_URL}${path}`,
        image: absolute(destination.heroImage || destination.cardImage),
        ...(destination.keyHighlights?.length
          ? { includesAttraction: destination.keyHighlights.map((name) => ({ '@type': 'TouristAttraction', name })) }
          : {}),
      },
      crumbs([['Home', '/'], ['Destinations', '/destinations'], [destination.name, path]]),
      ...faqPage(destination.faqs),
    ],
  });
};

export const itineraryMeta = (itinerary) => {
  const path = `/itineraries/${itinerary.slug}`;
  const copy = ITINERARY_PAGES[itinerary.slug];
  return page(path, itinerary.seoTitle || copy?.title || withBrand(itinerary.title), itinerary.seoDescription || copy?.description || itinerary.summary, {
    image: absolute(itineraryPhoto(itinerary)),
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'TouristTrip',
        name: itinerary.title,
        description: clip(itinerary.summary, 500),
        url: `${SITE_URL}${path}`,
        image: absolute(itineraryPhoto(itinerary)),
        ...(itinerary.targetAudience ? { touristType: itinerary.targetAudience } : {}),
        ...(INFORMATION_ONLY.has(itinerary.slug) ? {} : { provider: PUBLISHER }),
        ...offer(itinerary.price, `${SITE_URL}${path}`),
        ...(itinerary.days?.length
          ? {
            itinerary: {
              '@type': 'ItemList',
              itemListElement: itinerary.days.map((day, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: `Day ${day.dayNumber ?? index + 1}: ${day.title}`,
                description: clip(day.description, 300),
              })),
            },
          }
          : {}),
      },
      crumbs([['Home', '/'], ['Sample Itineraries', '/itineraries'], [itinerary.title, path]]),
    ],
  });
};

/** A landing page for one kind of trip. It describes a service, and never a price we have not published. */
export const tripMeta = (trip) => {
  const path = `/trips/${trip.slug}`;
  return page(path, trip.title, trip.description, {
    image: absolute(tripPhoto(trip)),
    jsonLd: [
      {
        '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${SITE_URL}${path}`, url: `${SITE_URL}${path}`, name: trip.heading, description: trip.description,
        dateModified: TRIPS_UPDATED, primaryImageOfPage: absolute(tripPhoto(trip)), publisher: PUBLISHER, isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      crumbs([['Home', '/'], ['Trips', '/trips'], [trip.heading, path]]),
      ...faqPage(trip.faqs),
    ],
  });
};

/** The list of guides. Without published guides it is kept out of search results. */
export const guidesIndexMeta = (guides = []) => page('/guides', 'Northeast India Travel Guides: Permits, Seasons & Routes',
  'Practical Northeast India guides: Sikkim permits for 2027, best months, Kaziranga safaris, root bridge treks, Dawki boating and how to reach Shillong.',
  {
    noindex: guides.length === 0,
    jsonLd: [
      crumbs([['Home', '/'], ['Travel Guides', '/guides']]),
      ...(guides.length
        ? [{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: guides.map((guide, index) => ({ '@type': 'ListItem', position: index + 1, url: `${SITE_URL}/guides/${guide.slug}`, name: guide.title })),
        }]
        : []),
    ],
  });

export const guideMeta = (guide) => {
  const path = `/guides/${guide.slug}`;
  const title = withBrand(guide.seoTitle || guide.title);
  const image = absolute(guidePhoto(guide).src);
  const team = !guide.author || guide.author === 'The Memorable Trip team';
  return page(path, title, guide.seoDescription || guide.summary, {
    noindex: guide.published === false,
      canonical: guide.canonicalUrl || `${SITE_URL}${path}`,
    image,
    type: 'article',
    article: { published: guide.publishedAt, modified: guide.updatedAt },
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: clip(guide.title, 110),
        description: clip(guide.seoDescription || guide.summary, 300),
        image: [image],
        ...(guide.publishedAt ? { datePublished: guide.publishedAt } : {}),
        ...(guide.updatedAt ? { dateModified: guide.updatedAt } : {}),
        author: team ? PUBLISHER : { '@type': 'Person', name: guide.author },
        publisher: PUBLISHER,
        mainEntityOfPage: `${SITE_URL}${path}`,
        ...(guide.destinations?.length ? { about: guide.destinations.map((d) => ({ '@type': 'TouristDestination', name: d.name, url: `${SITE_URL}/destinations/${d.slug}` })) } : {}),
      },
      crumbs([['Home', '/'], ['Travel Guides', '/guides'], [guide.title, path]]),
    ],
  });
};

/** The tags inside <head> for one page, as HTML. Values are escaped. */
export const headTags = (meta) => {
  const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c');
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex ? '<meta name="robots" content="noindex, follow" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    meta.canonical ? `<link rel="canonical" href="${esc(meta.canonical)}" />` : '',
    `<meta property="og:site_name" content="${BRAND}" />`,
    '<meta property="og:locale" content="en_IN" />',
    `<meta property="og:type" content="${esc(meta.type)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    meta.canonical ? `<meta property="og:url" content="${esc(meta.canonical)}" />` : '',
    `<meta property="og:image" content="${esc(meta.image)}" />`,
    meta.article?.published ? `<meta property="article:published_time" content="${esc(meta.article.published)}" />` : '',
    meta.article?.modified ? `<meta property="article:modified_time" content="${esc(meta.article.modified)}" />` : '',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${esc(meta.image)}" />`,
    ...meta.jsonLd.map((data) => `<script type="application/ld+json">${json(data)}</script>`),
  ].filter(Boolean).join('\n    ');
};
