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
export const organization = (contact = {}) => ({
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  '@id': `${SITE_URL}/#organization`,
  name: BRAND,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo-icon.svg`,
  image: DEFAULT_IMAGE,
  description: 'Custom, private trips across Northeast India: Meghalaya, Assam and Sikkim, planned around each traveller.',
  ...(contact.phoneDisplay ? { telephone: contact.phoneDisplay.replace(/\s+/g, '') } : {}),
  ...(contact.email ? { email: contact.email } : {}),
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

/** Pages with fixed addresses. */
export const staticMeta = (path, site = {}) => {
  const contact = site.sections?.contact;
  switch (path) {
    case '/':
      return page('/', 'Northeast India Tour Packages & Custom Trips | The Memorable Trip',
        'Plan a private Northeast India trip to Meghalaya, Assam or Sikkim. Explore sample itineraries and request a custom quote for your dates and budget.',
        { jsonLd: [organization(contact), website, ...faqPage(site.faqs)] });
    case '/destinations':
      return page(path, 'Northeast India Destinations: Meghalaya, Assam & Sikkim | The Memorable Trip',
        'Explore Meghalaya, Assam and Sikkim: when to go, how long to stay, the highlights and practical tips, with sample itineraries you can tailor.',
        { jsonLd: [crumbs([['Home', '/'], ['Destinations', '/destinations']])] });
    case '/itineraries':
      return page(path, 'Sample Northeast India Itineraries & Tour Packages | The Memorable Trip',
        'Day-by-day sample itineraries for Meghalaya, Assam and Sikkim, from 5 to 7 days. Use one as a starting point and we will tailor it to your dates and pace.',
        { jsonLd: [crumbs([['Home', '/'], ['Sample Itineraries', '/itineraries']])] });
    case '/plan-trip':
      return page(path, 'Plan a Custom Northeast India Trip | The Memorable Trip',
        'Plan your Northeast India trip in six short steps. Share your dates, group size and budget to receive a personalised itinerary proposal, with no payment.',
        { jsonLd: [crumbs([['Home', '/'], ['Plan Your Trip', '/plan-trip']])] });
    case '/about':
      return page(path, 'About Us: Northeast India Travel Specialists | The Memorable Trip',
        'We plan unhurried, private journeys across Meghalaya, Assam and Sikkim with local drivers, guides and hand-picked stays. Meet the team behind The Memorable Trip.',
        { jsonLd: [crumbs([['Home', '/'], ['About Us', '/about']])] });
    case '/contact':
      return page(path, 'Contact The Memorable Trip: Northeast India Trip Planning',
        `Call, WhatsApp or write to us to plan your Northeast India trip.${contact?.operatingHours ? ` ${contact.operatingHours.replace(/\s+/g, ' ')}.` : ''}`,
        { jsonLd: [crumbs([['Home', '/'], ['Contact', '/contact']])] });
    case '/review':
      return page(path, 'Share Your Trip Review | The Memorable Trip',
        'Travelled with The Memorable Trip? Share your experience using your trip reference.', { noindex: true });
    case '/privacy-policy':
      return page(path, 'Privacy Policy | The Memorable Trip', 'How The Memorable Trip collects, uses and protects the details you share when planning a trip.');
    case '/terms':
      return page(path, 'Terms of Service | The Memorable Trip', 'The terms that apply to trip planning, quotations and bookings with The Memorable Trip.');
    default:
      return page(path, 'Page Not Found | The Memorable Trip', 'This page could not be found. Explore our Northeast India destinations and sample itineraries instead.',
        { noindex: true, canonical: null });
  }
};

export const destinationMeta = (destination) => {
  const path = `/destinations/${destination.slug}`;
  const description = [destination.shortDescription, destination.bestTimeToVisit && `Best time: ${destination.bestTimeToVisit.split('(')[0].trim()}.`]
    .filter(Boolean).join(' ');
  const concise = `Plan a custom ${destination.name} trip. Explore highlights, best travel seasons and sample itineraries, then request a personalised quote.`;
  return page(path, `${destination.name} Tour Packages & Travel Guide | ${BRAND}`, description.length > 0 && description.length <= 158 ? description : destination.shortDescription?.length > 50 && destination.shortDescription.length <= 158 ? destination.shortDescription : concise, {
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
  return page(path, `${itinerary.title} | ${BRAND}`, itinerary.summary, {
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
        provider: { '@id': `${SITE_URL}/#organization` },
        ...(itinerary.days?.length
          ? {
            itinerary: {
              '@type': 'ItemList',
              itemListElement: itinerary.days.map((day, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: { '@type': 'TouristAttraction', name: day.title, description: clip(day.description, 300) },
              })),
            },
          }
          : {}),
      },
      crumbs([['Home', '/'], ['Sample Itineraries', '/itineraries'], [itinerary.title, path]]),
    ],
  });
};

/** The list of guides. Without published guides it is kept out of search results. */
export const guidesIndexMeta = (guides = []) => page('/guides', 'Northeast India Travel Guides: Meghalaya, Assam & Sikkim | The Memorable Trip',
  'Practical travel guides for Meghalaya, Assam and Sikkim: when to go, how to get there, permits, and what to expect, from the team that plans trips there.',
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
  const title = guide.seoTitle ? `${guide.seoTitle}${guide.seoTitle.includes(BRAND) ? '' : ` | ${BRAND}`}` : `${guide.title} | ${BRAND}`;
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
        author: team ? { '@id': `${SITE_URL}/#organization` } : { '@type': 'Person', name: guide.author },
        publisher: { '@id': `${SITE_URL}/#organization` },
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
