import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Compass, MessageCircle } from 'lucide-react';
import DestinationImage from '../components/common/DestinationImage';
import { PhotoCredit } from '../components/common/PhotoCredits';
import ContentSections from '../components/common/ContentSections';
import FaqList from '../components/common/FaqList';
import { TripCards } from './TripsPage';
import NotFoundPage from './NotFoundPage';
import { TRIPS_UPDATED, tripPage, tripPhoto } from '../data/tripPages';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { shortDate } from '../utils/formatters';

/** A page that is information only points to more planning help and offers nothing for sale. */
const PlanningLinks = ({ trip }) => (
  <p className="text-sm sm:text-base text-charcoal/85">
    Compare the <Link to={`/itineraries/${trip.itinerary}`} className="text-forest font-medium underline">{ITINERARY_LABEL[trip.itinerary]}</Link> or read
    our <a href="/guides" className="text-forest font-medium underline">travel guides</a>.
  </p>
);

const ITINERARY_LABEL = {
  '6-day-assam-meghalaya-harmony': '6-day Assam Meghalaya itinerary',
  '7-day-sikkim-himalayan-grandeur': '7-day Gangtok and Pelling itinerary',
};

const Actions = ({ trip }) => (
  <div className="flex flex-col sm:flex-row gap-3">
    <Link to={`/plan-trip?dest=${trip.dest}&itinerary=${trip.itinerary}`} className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gold hover:bg-gold-dark text-forest-dark font-bold text-sm">
      <Compass size={16} aria-hidden="true" /> Get a quote for this trip
    </Link>
    <a href={buildWhatsAppUrl(`Hello The Memorable Trip team, I was reading your page "${trip.heading}". I would like a quote for our dates.`)} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm">
      <MessageCircle size={16} aria-hidden="true" /> Ask on WhatsApp
    </a>
  </div>
);

export const TripDetailPage = () => {
  const { slug } = useParams();
  const trip = tripPage(slug);
  if (!trip) return <NotFoundPage />;
  return (
    <div className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-20">
      <Link to="/trips" className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline">
        <ArrowLeft size={14} aria-hidden="true" /> All trip types
      </Link>
      <div className="space-y-6">
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-forest-dark leading-tight">{trip.heading}</h1>
        <p className="max-w-3xl text-base sm:text-lg text-charcoal/85 leading-relaxed">{trip.intro}</p>
        {trip.info ? <PlanningLinks trip={trip} /> : <Actions trip={trip} />}
        <p className="text-xs text-charcoal/80">Last checked <time dateTime={TRIPS_UPDATED.slice(0, 10)}>{shortDate(TRIPS_UPDATED.slice(0, 10))}</time>. {trip.info ? 'This page is travel information, not an offer. Rules, roads and park dates change, so confirm them before you book.' : 'Sample plan: hotels, car and price are confirmed in your quotation.'}</p>
      </div>
      <div className="relative h-64 sm:h-96 rounded-3xl overflow-hidden bg-forest-dark">
        <DestinationImage src={tripPhoto(trip)} alt={trip.photoAlt} sizes="(min-width: 1024px) 960px, 100vw" loading="eager" priority className="w-full h-full object-cover" />
        <PhotoCredit src={tripPhoto(trip)} />
      </div>
      <ContentSections sections={trip.sections} />
      <section className="max-w-4xl space-y-4">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark">Common questions</h2>
        <FaqList key={slug} faqs={trip.faqs} id="trip-faq" />
      </section>
      {!trip.info && <aside className="bg-ivory rounded-3xl p-8 border border-gold/40 space-y-5">
        <h2 className="text-2xl font-serif font-bold text-forest-dark">Get this route for your dates</h2>
        <p className="text-sm text-charcoal/80 leading-relaxed max-w-2xl">Send your dates, group size and budget. You receive a day-by-day plan with a written quotation, and an enquiry costs nothing.</p>
        <Actions trip={trip} />
      </aside>}
      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark">Related trips</h2>
        <TripCards trips={trip.related.map(tripPage)} headingLevel="h3" />
      </section>
    </div>
  );
};

export default TripDetailPage;
