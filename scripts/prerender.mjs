/**
 * Runs after `vite build`: writes every public page as real HTML, with its own title, description, canonical address,
 * sharing tags and structured data, plus sitemap.xml and 404.html.
 *
 * Content: on Cloudflare Pages (CF_PAGES) or with PRERENDER_API set, the published content is read from the API, so
 * pages match what staff published. Anywhere else (tests, local builds) the built-in content is used and nothing is
 * requested from production. If the API cannot be reached, the build uses the built-in content and says so.
 */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const server = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, staticMeta, destinationMeta, itineraryMeta, headTags, mergeSite, SITE_CONTENT, DESTINATIONS_DATA, SAMPLE_ITINERARIES_DATA } = server;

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
    itineraries: SAMPLE_ITINERARIES_DATA.filter((i) => i.published !== false), source: 'built-in content' };
  if (!api) return builtIn;
  try {
    const [site, destinations, itineraries] = await Promise.all([get('/api/public/site'), get('/api/public/destinations'), get('/api/public/itineraries')]);
    if (!site?.sections || !Array.isArray(destinations) || !Array.isArray(itineraries)) throw new Error('unexpected answer');
    const details = async (list, path) => (await Promise.all(list.map((item) => get(`${path}/${item.slug}`)))).filter(Boolean);
    return {
      site: mergeSite(site),
      destinations: await details(destinations, '/api/public/destinations'),
      itineraries: await details(itineraries, '/api/public/itineraries'),
      source: `published content from ${api}`,
      lists: { destinations, itineraries },
    };
  } catch (error) {
    console.warn(`prerender: the API could not be read (${error.message}); using the built-in content`);
    return builtIn;
  }
};

const content = await loadContent();
const lists = content.lists ?? { destinations: content.destinations, itineraries: content.itineraries };
const template = await readFile(join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--seo-->') || !template.includes('<div id="root"></div>')) throw new Error('index.html is missing its placeholders');

const write = async (file, path, meta, data) => {
  const seed = { ...data, site: content.site, path };
  const html = template
    .replace('<!--seo-->', headTags(meta))
    .replace('<div id="root"></div>', `<div id="root">${render(path === '/404' ? '/page-not-found' : path, seed)}</div>`
      + `<script>window.__TMT_DATA__=${JSON.stringify(seed).replace(/</g, '\\u003c')}</script>`);
  const target = join(dist, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
};

const common = { destinations: lists.destinations, itineraries: lists.itineraries };
const pages = [];
for (const path of ['/', '/destinations', '/itineraries', '/plan-trip', '/about', '/contact', '/review', '/privacy-policy', '/terms']) {
  pages.push({ file: path === '/' ? 'index.html' : `${path.slice(1)}.html`, path, meta: staticMeta(path, content.site), data: common });
}
for (const destination of content.destinations) {
  pages.push({ file: `destinations/${destination.slug}.html`, path: `/destinations/${destination.slug}`, meta: destinationMeta(destination),
    data: { itineraries: lists.itineraries, [`destination:${destination.slug}`]: destination } });
}
for (const itinerary of content.itineraries) {
  pages.push({ file: `itineraries/${itinerary.slug}.html`, path: `/itineraries/${itinerary.slug}`, meta: itineraryMeta(itinerary),
    data: { [`itinerary:${itinerary.slug}`]: itinerary } });
}

for (const page of pages) await write(page.file, page.path, page.meta, page.data);
await write('404.html', '/404', staticMeta('*', content.site), {});

const urls = pages.filter((page) => !page.meta.noindex).map((page) => page.meta.canonical);
await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`);

await rm(join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`prerender: ${pages.length} pages and 404.html from ${content.source}; ${urls.length} addresses in sitemap.xml`);
