/**
 * Used by vite.config.js. On Cloudflare Pages the website and the API have different addresses. Without the API's
 * address, every form would be sent to Cloudflare itself, which answers "405 Method Not Allowed". So that build
 * stops here, and the version already published stays online.
 */
export const checkApiAddress = (env) => {
  if (!env.CF_PAGES) return;
  if (!/^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(env.VITE_API_BASE_URL || '')) {
    throw new Error(
      'Set the build variable VITE_API_BASE_URL to the address of the API, such as https://api.example.com, '
        + 'without spaces, quotes, a path or a slash at the end. Then deploy again.'
    );
  }
};
