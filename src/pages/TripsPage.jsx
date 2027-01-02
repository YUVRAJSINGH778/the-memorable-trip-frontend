import React from 'react';
import { Link } from 'react-router-dom';
import ContentSections from '../components/common/ContentSections';
import DestinationImage from '../components/common/DestinationImage';
import { TRIP_HUB_SECTIONS, TRIP_PAGES, tripPhoto } from '../data/tripPages';
import { Compass } from 'lucide-react';

/** One card for each kind of trip. */
export const TripCards = ({ trips, headingLevel: Heading = 'h2' }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {trips.map((trip) => (
      <Link key={trip.slug} to={`/trips/${trip.slug}`} className="group flex flex-col bg-white rounded-2xl border border-neutral-border overflow-hidden shadow-soft hover:border-gold">
        <div className="h-44 bg-forest-dark overflow-hidden">
          <DestinationImage src={tripPhoto(trip)} alt={trip.photoAlt} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="w-full h-full object-cover" />
        </div>
        <div className="p-6 space-y-2">
          <Heading className="text-xl font-serif font-bold text-forest-dark group-hover:underline">{trip.name}</Heading>
          <p className="text-sm text-charcoal/80 leading-relaxed">{trip.card}</p>
        </div>
      </Link>
    ))}
  </div>
);

export const TripsPage = () => (
  <div className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-20">
    <div className="max-w-3xl space-y-4">
      <h1 className="text-4xl sm:text-5xl font-serif font-bold text-forest-dark">Northeast India Trip Ideas by Type</h1>
      <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed">
        Start with who is travelling or how many days you have. Each page gives a day-by-day route, the sights to skip, and what to ask before you pay anyone.
        To compare regions first, see our <Link to="/destinations" className="text-forest font-medium underline">Northeast India destinations</Link>.
      </p>
    </div>
    <ContentSections sections={TRIP_HUB_SECTIONS} />
    <section className="space-y-6">
      <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark">All trip pages</h2>
      <TripCards trips={TRIP_PAGES} headingLevel="h3" />
    </section>
    <p>
      <Link to="/plan-trip" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold hover:bg-gold-dark text-forest-dark font-bold text-sm">
        <Compass size={16} aria-hidden="true" /> Plan a different trip
      </Link>
    </p>
  </div>
);

export default TripsPage;
