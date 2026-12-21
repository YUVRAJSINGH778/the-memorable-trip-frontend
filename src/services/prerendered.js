/**
 * Content a page was pre-rendered with at build time (scripts/prerender.mjs). The first render in the browser uses the
 * same content, so it matches the HTML that search engines and visitors received. Each page then loads the current
 * content from the API as before.
 */
let seed = typeof window !== 'undefined' && window.__TMT_DATA__ ? window.__TMT_DATA__ : {};

/** Used by the pre-renderer for each page. */
export const setPrerendered = (data) => {
  seed = data || {};
};

/** The pre-rendered value for a key such as "destinations" or "destination:meghalaya", or undefined. */
export const prerendered = (key) => seed[key];
