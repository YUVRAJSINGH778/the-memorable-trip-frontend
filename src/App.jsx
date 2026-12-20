import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { loadSite } from './services/siteContent';
import SiteRoutes from './SiteRoutes';

const PreviewApp = React.lazy(() => import('./preview/PreviewApp'));

export function App() {
  React.useEffect(() => {
    loadSite();
  }, []);

  if (import.meta.env.VITE_ADMIN_ORIGIN && window.location.pathname === '/preview') {
    return <React.Suspense fallback={null}><PreviewApp /></React.Suspense>;
  }
  return <BrowserRouter><SiteRoutes /></BrowserRouter>;
}

export default App;
