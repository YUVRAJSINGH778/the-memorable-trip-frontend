import { useEffect } from 'react';

const setTag = (selector, create, attribute, value) => {
  let element = document.head.querySelector(selector);
  if (value == null) {
    element?.remove();
    return;
  }
  if (!element) {
    element = create();
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
};

const meta = (key, name) => () => {
  const element = document.createElement('meta');
  element.setAttribute(key, name);
  return element;
};

/** Keeps the page's title, description, canonical address, sharing tags and structured data in step with the page shown. */
export const applyDocumentMeta = (data) => {
  document.title = data.title;
  const named = { description: data.description, robots: window.location.pathname === '/preview' ? 'noindex, nofollow' : data.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    'twitter:card': 'summary_large_image', 'twitter:title': data.title, 'twitter:description': data.description, 'twitter:image': data.image };
  Object.entries(named).forEach(([name, value]) => setTag(`meta[name="${name}"]`, meta('name', name), 'content', value));
  const properties = { 'og:type': data.type, 'og:title': data.title, 'og:description': data.description, 'og:url': data.canonical, 'og:image': data.image,
    'article:published_time': data.article?.published ?? null, 'article:modified_time': data.article?.modified ?? null };
  Object.entries(properties).forEach(([name, value]) => setTag(`meta[property="${name}"]`, meta('property', name), 'content', value));
  setTag('link[rel="canonical"]', () => {
    const link = document.createElement('link');
    link.rel = 'canonical';
    return link;
  }, 'href', data.canonical);
  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((script) => script.remove());
  data.jsonLd.forEach((item) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(item);
    document.head.appendChild(script);
  });
};

/** Applies the page's metadata once it is known. Passing null leaves the current metadata alone. */
export const useDocumentMeta = (data) => {
  const key = data ? JSON.stringify(data) : null;
  useEffect(() => {
    if (key) applyDocumentMeta(JSON.parse(key));
  }, [key]);
};
