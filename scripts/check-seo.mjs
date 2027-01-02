/**
 * Checks the built website (dist/) before it can be published: every address in the sitemap has its own page,
 * each page has one H1, a unique title and description, a canonical address matching its own, valid structured data,
 * sharing tags with an image that exists, and internal links that lead to real pages.
 */
import { readFile, access } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'dist');
const SITE = 'https://thememorabletrip.com';
const problems = [];
const fail = (message) => problems.push(message);
const exists = (file) => access(join(dist, file)).then(() => true, () => false);
const fileFor = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`);

const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (new Set(urls).size !== urls.length) fail('sitemap.xml contains duplicate addresses');
for (const url of urls) {
  if (!/^https:\/\/thememorabletrip\.com(?:\/|\/[a-z0-9-]+(?:\/[a-z0-9-]+)*)$/.test(url)) fail(`noncanonical or malformed sitemap address: ${url}`);
}
if (urls.length < 10) fail(`sitemap.xml lists only ${urls.length} addresses`);
if (!(await readFile(join(dist, 'robots.txt'), 'utf8')).includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('robots.txt does not name the sitemap');
if (!(await exists('og-image.jpg'))) fail('og-image.jpg is missing');
if (!(await exists('404.html'))) fail('404.html is missing');
if (!(await exists('preview.html'))) fail('preview.html is missing');
for (const file of ['404.html', 'review.html', 'preview.html']) {
  if (!(await exists(file))) { fail(`${file} is missing`); continue; }
  const html = await readFile(join(dist, file), 'utf8');
  if (!/<meta name="robots" content="noindex/.test(html)) fail(`${file} is not marked noindex`);
  if (file !== 'review.html' && /<link rel="canonical"/.test(html)) fail(`${file} must not declare a canonical URL`);
}
if (urls.includes(`${SITE}/review`)) fail('review form must not appear in sitemap.xml');

const titles = new Map();
const descriptions = new Map();
const links = new Set();
for (const url of urls) {
  const path = url.slice(SITE.length) || '/';
  const file = fileFor(path);
  if (!(await exists(file))) { fail(`${url}: no page file ${file}`); continue; }
  const html = await readFile(join(dist, file), 'utf8');
  const one = (pattern) => html.match(pattern)?.[1];
  const title = one(/<title>([^<]+)<\/title>/);
  const description = one(/<meta name="description" content="([^"]+)"/);
  const canonical = one(/<link rel="canonical" href="([^"]+)"/);
  if (!title) fail(`${url}: no title`);
  const shown = (text = '') => text.replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  if (shown(title).length > 60) fail(`${url}: title has ${shown(title).length} characters (60 at most)`);
  if (shown(description).length > 160 || description?.endsWith('…')) fail(`${url}: description is cut off or longer than 160 characters`);
  if (titles.has(title)) fail(`${url}: same title as ${titles.get(title)}`);
  titles.set(title, url);
  if (!description || description.length < 50) fail(`${url}: description missing or short`);
  if (descriptions.has(description)) fail(`${url}: same description as ${descriptions.get(description)}`);
  descriptions.set(description, url);
  if (one(/<meta property="og:url" content="([^"]+)"/) !== url) fail(url + ': incorrect Open Graph URL');
  if (canonical !== url) fail(`${url}: canonical is ${canonical}`);
  if (/<meta name="robots" content="noindex/.test(html)) fail(`${url}: in the sitemap but marked noindex`);
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((match) => Number(match[1]));
  levels.forEach((level, index) => { if (index && level > levels[index - 1] + 1) fail(`${url}: heading level jumps from h${levels[index - 1]} to h${level}`); });
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fail(`${url}: ${h1} H1 headings`);
  for (const tag of ['og:title', 'og:description', 'og:image', 'og:url']) if (!html.includes(`property="${tag}"`)) fail(`${url}: no ${tag}`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      if (data['@context'] !== 'https://schema.org' || !data['@type']) fail(`${url}: structured data without @context or @type`);
    } catch { fail(`${url}: structured data is not valid JSON`); }
  }
  // Ignore the hydration JSON when measuring visible text and checking links.
  const body = html.slice(html.indexOf('<div id="root">')).split('<script>')[0];
  if (path.startsWith('/guides/')) {
    if (!body.includes('<article') || !html.includes('"@type":"Article"')) fail(url + ': missing article content or schema');
    if (!html.includes('"@type":"BreadcrumbList"')) fail(url + ': missing guide breadcrumbs');
  }
  if (body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').length < 400) fail(`${url}: little visible text in the HTML`);
  for (const [, href] of body.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) links.add(href.replace(/\/+$/, '') || '/');
  const plain = (text) => text.replace(/<[^>]+>/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const data = JSON.parse(json);
    if (data['@type'] !== 'FAQPage') continue;
    for (const item of data.mainEntity) if (!plain(body).includes(item.acceptedAnswer.text)) fail(`${url}: the answer to "${item.name}" is only in structured data`);
  }
  for (const [image] of body.matchAll(/<img [^>]*>/g)) if (!/ width=/.test(image)) fail(`${url}: an image without dimensions: ${image.slice(0, 90)}`);
  for (const [, alt] of body.matchAll(/<img [^>]*?alt="([^"]*)"/g)) if (!alt.trim()) fail(`${url}: an image without alt text`);
}
// Guides exist only in a build with published content
const hasGuides = urls.some((url) => url.includes('/guides/'));
for (const link of links) {
  if (!hasGuides && link.startsWith('/guides/')) continue;
  if (!(await exists(fileFor(link))) && !(await exists(link.slice(1)))) fail(`internal link ${link} leads to no page`);
}

if (problems.length) {
  console.error(`SEO check failed:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`SEO check passed: ${urls.length} pages, ${links.size} internal links`);
