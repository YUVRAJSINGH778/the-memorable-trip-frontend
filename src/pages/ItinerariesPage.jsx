import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, CheckCircle2, ChevronRight, Info } from 'lucide-react';
import itineraryService from '../services/itineraryService';
import destinationService from '../services/destinationService';
import { itineraryPhoto } from '../data/locationGallery';
import DestinationImage from '../components/common/DestinationImage';
import { prerendered } from '../services/prerendered';
import { useSite } from '../services/siteContent';
import { TRIP_PAGES } from '../data/tripPages';
import PackagePrice from '../components/common/PackagePrice';

export const ItinerariesPage = () => {
  const page = useSite().sections.itinerariesPage;
  const [itineraries, setItineraries] = useState(() => prerendered('itineraries') ?? []);
  const [destinations, setDestinations] = useState(() => prerendered('destinations') ?? []);
  const [loading, setLoading] = useState(() => !prerendered('itineraries'));

  useEffect(() => {
    destinationService.getAllDestinations().then(setDestinations);
    itineraryService.getAllItineraries()
      .then(data => setItineraries(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="max-w-3xl">
        <span className="text-xs uppercase tracking-widest text-gold-text font-semibold">{page.eyebrow}</span>
        <h1 className="text-4xl sm:text-5xl font-serif font-bold text-forest-dark mt-2 mb-4">
          {page.heading}
        </h1>
        <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed font-light">
          {page.text}
        </p>

        {/* Disclaimer Callout */}
        <div className="mt-6 p-4 bg-ivory rounded-xl border border-gold/40 flex items-start gap-3 text-xs sm:text-sm text-charcoal/85">
          <Info className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
          <span>
            <strong>{page.noteTitle}</strong> {page.note}
          </span>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-neutral-grey">Loading sample itineraries...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {itineraries.map((itin) => {
            const destination = destinations.find(d => d.slug === itin.destinationSlug);
            return (
            <div key={itin.id} className="coast-package">
              <Link to={`/itineraries/${itin.slug}`} aria-label={`Explore ${itin.title} — ${itin.suggestedDuration}`} className="coast-package-photo">
                <DestinationImage src={itineraryPhoto(itin) || destination?.cardImage || destination?.heroImage} alt={destination?.name || itin.destinationName} sizes="(min-width: 768px) 33vw, 100vw" className="coast-cover" />
                <span className="coast-duration"><Calendar size={14} /> {itin.suggestedDuration}</span>
              </Link>
              <div className="p-5 flex-1">
                <div className="flex items-center justify-between text-xs mb-3 pb-3 border-b border-neutral-border">
                  <span className="font-semibold text-forest flex items-center gap-1">
                    <MapPin size={14} /> {itin.destinationName}
                  </span>
                  <span className="bg-ivory text-charcoal font-semibold px-2.5 py-1 rounded-md border border-neutral-border/60">
                    {itin.suggestedDuration}
                  </span>
                </div>

                <h2 className="text-2xl font-serif font-bold text-forest-dark mb-2 leading-snug">
                  {itin.title}
                </h2>
                <p className="text-xs text-charcoal/70 mb-5 leading-relaxed line-clamp-3">
                  {itin.summary}
                </p>
                <PackagePrice price={itin.price} className="text-sm text-forest-dark mb-4" />

                <div className="space-y-2 mb-6">
                  <span className="text-[11px] uppercase tracking-wider text-neutral-grey font-semibold block">Trip Highlights:</span>
                  {itin.highlights?.slice(0, 3).map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-charcoal/80">
                      <CheckCircle2 size={13} className="text-gold shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-5 pb-5 flex items-center justify-between gap-2 flex-wrap">
                <Link
                  to={`/itineraries/${itin.slug}`}
                  className="text-xs font-semibold text-forest hover:text-gold"
                >
                  View Day-by-Day
                </Link>
                <Link
                  to={`/plan-trip?dest=${itin.destinationSlug}&itinerary=${itin.slug}`}
                  className="text-xs font-bold px-3.5 py-2 rounded-xl bg-forest hover:bg-forest-dark text-ivory transition-colors shadow-sm"
                >
                  Request Custom Quote
                </Link>
              </div>
            </div>
          ); })}
        </div>
      )}

      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark">Find a trip by who is travelling</h2>
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3 text-base">
          {TRIP_PAGES.map((trip) => <li key={trip.slug}><Link to={`/trips/${trip.slug}`} className="inline-block py-1 text-forest font-medium underline hover:text-gold-text">{trip.name}</Link></li>)}
        </ul>
        <p><Link to="/trips" className="inline-block py-1 font-semibold text-forest underline">Compare all trip types</Link></p>
      </section>
    </div>
  );
};

export default ItinerariesPage;
