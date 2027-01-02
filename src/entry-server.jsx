import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import SiteRoutes from './SiteRoutes';
import { primeSite } from './services/siteContent';
import { setPrerendered } from './services/prerendered';

/** Used only at build time by scripts/prerender.mjs: the HTML of one page, built from the given content. */
export function render(url, data) {
  setPrerendered(data);
  primeSite(data.site);
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <SiteRoutes />
      </StaticRouter>
    </React.StrictMode>
  );
}

export { staticMeta, destinationMeta, itineraryMeta, guideMeta, guidesIndexMeta, tripMeta, headTags, SITE_URL } from './seo/meta';
export { mergeSite } from './services/siteContent';
export { reviseDestination, reviseItinerary, REVISED_AT } from './data/contentRevisions';
export { reviseGuide } from './data/guideBodies';
export { relatedTo, guidesFor } from './pages/DestinationDetailPage';
export { TRIP_PAGES, TRIPS_UPDATED } from './data/tripPages';
export { SITE_CONTENT } from './data/siteContent.js';
export { DESTINATIONS_DATA, SAMPLE_ITINERARIES_DATA } from './data/mockData';
