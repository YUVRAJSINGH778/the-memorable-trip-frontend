import { SITE_URL } from './meta';

// Fallback until a host-scoped Cloudflare Bulk Redirect handles the old public alias.
// Never pass an untrusted path to new URL(path, base): a // prefix can change the host.
export function publicReplacement({ hostname, pathname, search, hash }) {
  if (hostname !== 'the-memorable-trip-frontend.pages.dev') return null;
  if (!/^\/(?:destinations(?:\/[a-z0-9-]+)?|itineraries(?:\/[a-z0-9-]+)?|guides(?:\/[a-z0-9-]+)?|trips(?:\/[a-z0-9-]+)?|about|contact|plan-trip|review|privacy-policy|terms)?\/?$/.test(pathname)) return null;
  const target = new URL(SITE_URL);
  target.pathname = pathname;
  target.search = search;
  target.hash = hash;
  return target.href;
}
