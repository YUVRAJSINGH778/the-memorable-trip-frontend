/**
 * Runs after `vite build`: writes every public page as real HTML, with its own title, description, canonical address,
 * sharing tags and structured data, plus sitemap.xml, 404.html and build-info.json (the fingerprint of the published
 * content, which the backend and the daily rebuild check compare before asking for another build).
 *
 * Content: on Cloudflare Pages (CF_PAGES) or with PRERENDER_API set, the published content is read from the API, so
 * pages match what staff published. Anywhere else (tests, local builds) the built-in content is used and nothing is
 * requested from production. A failed API build leaves the previous deployment in place.
 */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const server = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, staticMeta, destinationMeta, itineraryMeta, guideMeta, guidesIndexMeta, tripMeta, TRIP_PAGES, TRIPS_UPDATED, guidesFor, headTags, mergeSite, reviseDestination, reviseItinerary, reviseGuide, REVISED_AT, SITE_URL, SITE_CONTENT,
  DESTINATIONS_DATA, SAMPLE_ITINERARIES_DATA } = server;

const api = process.env.PRERENDER_API || (process.env.CF_PAGES ? process.env.VITE_API_BASE_URL : '');

const get = async (path, attempts = 3) => {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(`${api}${path}`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(90_000) });
      if (response.status === 404) return null;
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      // The free API sleeps when idle and takes up to a minute to wake
      if (attempt >= attempts) throw error;
      await new Promise((wait) => setTimeout(wait, 10_000));
    }
  }
};

const loadContent = async () => {
  const builtIn = { site: SITE_CONTENT, destinations: DESTINATIONS_DATA.filter((d) => d.published !== false),
    itineraries: SAMPLE_ITINERARIES_DATA.filter((i) => i.published !== false), guides: [], version: null, source: 'built-in content' };
  if (!api) return builtIn;
  // The fingerprint first: if content changes during the build, the next check sees a difference and builds again
  const version = (await get('/api/public/content-version'))?.version ?? null;
  const [site, destinations, itineraries, guides] = await Promise.all([get('/api/public/site'), get('/api/public/destinations'),
    get('/api/public/itineraries'), get('/api/public/guides/all')]);
  if ((version && !Array.isArray(guides)) || !site?.sections || !Array.isArray(destinations) || !Array.isArray(itineraries)) throw new Error('unexpected answer');
  const details = async (list, path) => (await Promise.all(list.map((item) => get(`${path}/${item.slug}`)))).filter(Boolean);
  return {
    site: mergeSite(site),
    destinations: (await details(destinations, '/api/public/destinations')).map(reviseDestination),
    itineraries: (await details(itineraries, '/api/public/itineraries')).map(reviseItinerary),
    guides: Array.isArray(guides) ? guides.map(reviseGuide) : [],
    version,
    source: `published content from ${api}`,
    lists: { destinations: destinations.map(reviseDestination), itineraries: itineraries.map(reviseItinerary) },
  };
};

const content = await loadContent();
if (content.guides.some(g => !g.published || !g.body || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(g.slug))) {
  throw new Error('Unexpected guide in the published collection');
}
if (content.version && (await get('/api/public/content-version'))?.version !== content.version) {
  throw new Error('Published content changed during the build. Retry the build.');
}
const lists = content.lists ?? { destinations: content.destinations, itineraries: content.itineraries };
const template = await readFile(join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--seo-->') || !template.includes('<div id="root"></div>')) throw new Error('index.html is missing its placeholders');

// A rewrite to the homepage also serves its indexable metadata. Keep this
// client-only route free of published content and homepage canonical tags.
await writeFile(join(dist, 'preview.html'), template.replace('<!--seo-->',
  '<title>Admin preview</title><meta name="robots" content="noindex, nofollow">'));

const write = async (file, path, meta, data) => {
  const seed = { ...data, site: content.site, path, guidesAvailable: content.guides.length > 0 };
  const html = template
    .replace('<!--seo-->', () => headTags(meta))
    // Cloudflare otherwise swaps email addresses for links to /cdn-cgi/l/email-protection, which crawlers report as broken
    .replace('<div id="root"></div>', () => `<!--email_off--><div id="root">${render(path === '/404' ? '/page-not-found' : path, seed)}</div><!--/email_off-->`
      + `<script>window.__TMT_DATA__=${JSON.stringify(seed).replace(/</g, '\\u003c')}</script>`);
  const visible = html.split('<script>window.__TMT_DATA__=')[0];
  if (/https?:\/\/[^\"'<>\s/]*\.pages\.dev(?:[/?#\"'<>\s]|$)/i.test(visible)) {
    throw new Error('Hosting URL in public markup for ' + path);
  }
  const target = join(dist, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
};

const common = { destinations: lists.destinations, itineraries: lists.itineraries };
const pages = [];
for (const path of ['/', '/destinations', '/itineraries', '/trips', '/plan-trip', '/about', '/contact', '/review', '/privacy-policy', '/terms']) {
  pages.push({ file: path === '/' ? 'index.html' : `${path.slice(1)}.html`, path, meta: staticMeta(path, content.site), data: common });
}
for (const trip of TRIP_PAGES) {
  pages.push({ file: `trips/${trip.slug}.html`, path: `/trips/${trip.slug}`, meta: tripMeta(trip), data: {}, modified: TRIPS_UPDATED });
}
for (const destination of content.destinations) {
  pages.push({ file: `destinations/${destination.slug}.html`, path: `/destinations/${destination.slug}`, meta: destinationMeta(destination),
    data: { itineraries: lists.itineraries, [`destination:${destination.slug}`]: destination }, modified: REVISED_AT });
}
for (const itinerary of content.itineraries) {
  pages.push({ file: `itineraries/${itinerary.slug}.html`, path: `/itineraries/${itinerary.slug}`, meta: itineraryMeta(itinerary),
    data: { [`itinerary:${itinerary.slug}`]: itinerary }, modified: REVISED_AT });
}

const summaries = content.guides.map((guide) => ({ ...guide, body: null, packages: [], related: [] }));
for (const page of pages) {
  if (page.path === '/' || page.path.startsWith('/itineraries/')) {
    page.data = { ...page.data, guides: summaries };
  }
  if (page.path.startsWith('/destinations/')) {
    const slug = page.path.split('/')[2];
    page.data = { ...page.data, [`guidesFor:${slug}`]: guidesFor(slug, summaries) };
  }
}
pages.push({ file: 'guides.html', path: '/guides', meta: guidesIndexMeta(summaries), data: { guides: summaries } });
for (const guide of content.guides) {
  pages.push({ file: `guides/${guide.slug}.html`, path: `/guides/${guide.slug}`, meta: guideMeta(guide), data: { [`guide:${guide.slug}`]: guide },
    modified: guide.updatedAt });
}

for (const page of pages) await write(page.file, page.path, page.meta, page.data);
await write('404.html', '/404', staticMeta('*', content.site), {});

// Only pages that are their own canonical address: a guide first published elsewhere points there instead
const listed = pages.filter((page) => !page.meta.noindex && page.meta.canonical === `${SITE_URL}${page.path}`);
const urls = listed.map((page) => page.meta.canonical);
await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${listed.map((page) => `  <url><loc>${page.meta.canonical}</loc>${page.modified ? `<lastmod>${page.modified.slice(0, 10)}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`);
await writeFile(join(dist, 'build-info.json'), `${JSON.stringify({ contentVersion: content.version, builtAt: new Date().toISOString() })}\n`);

await rm(join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`prerender: ${pages.length} pages and 404.html from ${content.source}; ${urls.length} addresses in sitemap.xml`);
