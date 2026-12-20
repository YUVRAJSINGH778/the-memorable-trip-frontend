/**
 * Unsaved content that the admin panel shows on this website, in the staff member's own tab only.
 * Empty for visitors. See preview/PreviewApp.jsx.
 */
let preview = null;

export const setPreview = (content) => {
  preview = content;
};

/** The previewed item, when it is of this kind. */
export const previewOf = (kind) => (preview?.kind === kind ? preview.data : null);

/** The list with the previewed item in place of its published version, or added to it. */
export const withPreview = (kind, items) => {
  const item = previewOf(kind);
  if (!item) return items;
  return items.some((i) => i.slug === item.slug) ? items.map((i) => (i.slug === item.slug ? item : i)) : [...items, item];
};

/** Texts, banners, offers and questions with the previewed one in place. */
export const sitePreview = (site) => {
  const sections = previewOf('sections');
  const banner = previewOf('banners');
  const offer = previewOf('offers');
  const question = previewOf('faqs');
  return {
    ...site,
    sections: sections ? { ...site.sections, ...sections } : site.sections,
    banners: banner ? [banner, ...site.banners] : site.banners,
    offers: offer ? [offer, ...site.offers.filter((o) => o.id !== offer.id)] : site.offers,
    faqs: question ? [question, ...site.faqs.filter((f) => f.q !== question.q)] : site.faqs,
  };
};
