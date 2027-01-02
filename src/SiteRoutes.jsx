import React from 'react';
import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { useSite } from './services/siteContent';

import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import WhatsAppButton from './components/common/WhatsAppButton';

import HomePage from './pages/HomePage';
import DestinationsPage from './pages/DestinationsPage';
import DestinationDetailPage from './pages/DestinationDetailPage';
import ItinerariesPage from './pages/ItinerariesPage';
import ItineraryDetailPage from './pages/ItineraryDetailPage';
import PlanTripPage from './pages/PlanTripPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ReviewPage from './pages/ReviewPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import GuidesPage from './pages/GuidesPage';
import GuideDetailPage from './pages/GuideDetailPage';
import TripsPage from './pages/TripsPage';
import TripDetailPage from './pages/TripDetailPage';
import { tripPage } from './data/tripPages';
import NotFoundPage from './pages/NotFoundPage';
import ConsentBanner from './analytics/ConsentBanner';
import { staticMeta, tripMeta } from './seo/meta';
import { useDocumentMeta } from './seo/useDocumentMeta';

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

/** Pages with their own address keep their own title and description. Destination and itinerary pages set theirs. */
function RouteMeta() {
  const { pathname } = useLocation();
  const site = useSite();
  const path = pathname.replace(/\/+$/, '') || '/';
  const detail = /^\/(destinations|itineraries|guides)\/[^/]+$/.test(path) || path === '/guides';
  const trip = path.startsWith('/trips/') ? tripPage(path.slice(7)) : null;
  useDocumentMeta(detail ? null : trip ? tripMeta(trip) : staticMeta(KNOWN.has(path) ? path : '*', site));
  return null;
}

const KNOWN = new Set(['/', '/destinations', '/itineraries', '/trips', '/plan-trip', '/about', '/contact', '/review', '/privacy-policy', '/terms']);

const PublicLayout = () => (
  <div className="flex flex-col min-h-screen">
    <a href="#main-content" className="skip-navigation">Skip to main content</a>
    <Navbar />
    <main id="main-content" tabIndex={-1} className="flex-grow">
      <Outlet />
    </main>
    <Footer />
    <WhatsAppButton />
    <ConsentBanner />
  </div>
);

/** Every page of the public website. */
export const SiteRoutes = () => {
  // Shows the new content everywhere, including links built outside components
  useSite();
  return (
    <>
      <ScrollToTop />
      <RouteMeta />
      <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="destinations" element={<DestinationsPage />} />
          <Route path="destinations/:slug" element={<DestinationDetailPage />} />
          <Route path="itineraries" element={<ItinerariesPage />} />
          <Route path="itineraries/:slug" element={<ItineraryDetailPage />} />
          <Route path="trips" element={<TripsPage />} />
          <Route path="trips/:slug" element={<TripDetailPage />} />
          <Route path="guides" element={<GuidesPage />} />
          <Route path="guides/:slug" element={<GuideDetailPage />} />
          <Route path="plan-trip" element={<PlanTripPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="review" element={<ReviewPage />} />
          <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
};

export default SiteRoutes;
