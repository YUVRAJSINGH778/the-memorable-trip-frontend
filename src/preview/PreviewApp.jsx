import React, { useEffect, useState } from 'react';
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom';
import SiteRoutes from '../SiteRoutes';
import { setPreview } from '../services/preview';
import { refreshSite } from '../services/siteContent';

const ADMIN_ORIGIN = import.meta.env.VITE_ADMIN_ORIGIN;
const SAME_PAGE = /^\/(?!\/)/;

/** Opens the page that the panel names. */
const Follow = ({ content }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  useEffect(() => {
    if (content.path !== pathname) navigate(content.path);
    // Only a new message moves the page, not a click on a link inside it
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content]);
  return null;
};

/**
 * Shows unpublished content to staff. It comes as a message from the admin panel that opened this tab, is accepted
 * only from the address this website was built for, and is never stored or sent anywhere.
 */
export const PreviewApp = () => {
  const [content, setContent] = useState(null);

  useEffect(() => {
    const receive = ({ origin, source, data }) => {
      if (origin !== ADMIN_ORIGIN || source !== window.opener || data?.type !== 'tmt-preview' || !SAME_PAGE.test(data.path)) return;
      const { scrollY } = window;
      setPreview(data);
      refreshSite();
      setContent({ path: data.path, version: Date.now() });
      // The page is built anew, so the place someone was looking at has to be restored
      requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo({ top: scrollY, behavior: 'instant' })));
    };
    window.addEventListener('message', receive);
    window.opener?.postMessage({ type: 'tmt-preview-ready' }, ADMIN_ORIGIN);
    return () => window.removeEventListener('message', receive);
  }, []);

  if (!content) {
    return <p className="p-10 text-center text-sm text-charcoal">{window.opener ? 'Waiting for the admin panel.' : 'Open the preview from the admin panel.'}</p>;
  }
  return (
    <MemoryRouter initialEntries={[content.path]}>
      <Follow content={content} />
      <SiteRoutes key={content.version} />
      <p role="status" className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-gold text-forest-dark text-xs font-bold shadow-elevated whitespace-nowrap">
        Preview. Visitors do not see this yet
      </p>
    </MemoryRouter>
  );
};

export default PreviewApp;
