import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Compass, ChevronRight } from 'lucide-react';
import destinationService from '../services/destinationService';
import { useSite } from '../services/siteContent';
import { prerendered } from '../services/prerendered';
import DestinationImage from '../components/common/DestinationImage';

export const DestinationsPage = () => {
  const page = useSite().sections.destinationsPage;
  const [destinations, setDestinations] = useState(() => prerendered('destinations') ?? []);
  const [query, setQuery] = useState('');
  const filtered = destinations.filter((dest) => [dest.name, dest.tagline, dest.shortDescription].some((value) => String(value ?? '').toLowerCase().includes(query.trim().toLowerCase())));
  const [loading, setLoading] = useState(() => !prerendered('destinations'));

  useEffect(() => {
    destinationService.getAllDestinations()
      .then(data => setDestinations(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Editorial Header */}
      <div className="max-w-3xl">
        <span className="text-xs uppercase tracking-widest text-gold-text font-semibold">{page.eyebrow}</span>
        <h1 className="text-4xl sm:text-5xl font-serif font-bold text-forest-dark mt-2 mb-4">
          {page.heading}
        </h1>
        <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed font-light">
          {page.text}
        </p>
      </div>

      {!loading && (
        <div className="expedition-search" role="search" aria-label="Search destinations">
          <label htmlFor="destination-search" className="font-semibold text-forest-dark text-sm">Find a destination</label>
          <div className="flex flex-wrap items-center gap-3">
            <input id="destination-search" type="search" value={query} placeholder="Search destinations"
              onChange={(event) => setQuery(event.target.value)} />
            {query && <button type="button" className="min-h-11 px-3 text-sm font-semibold text-forest underline" onClick={() => setQuery('')}>Clear search</button>}
          </div>
          <p role="status" className="text-sm text-charcoal/80">{filtered.length} {filtered.length === 1 ? 'destination' : 'destinations'} found</p>
        </div>
      )}
      {loading ? (
        <div className="py-20 text-center text-neutral-grey">Loading destination catalog...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
          {filtered.map((dest) => (
            <div key={dest.id} className="journey-card expedition-destination-card bg-white rounded-3xl overflow-hidden border border-neutral-border shadow-soft flex flex-col justify-between group">
              <div>
                <Link to={`/destinations/${dest.slug}`} aria-label={`View ${dest.name} destination`} className="journey-card-photo relative block overflow-hidden bg-forest-dark">
                  <DestinationImage
                    src={dest.cardImage || dest.heroImage}
                    alt={dest.name}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-forest-dark/85 backdrop-blur-sm text-gold px-3 py-1 rounded-full text-xs font-semibold border border-gold/30">
                    {dest.suggestedDuration}
                  </div>
                </Link>

                <div className="p-6">
                  <h2 className="text-2xl font-serif font-bold text-forest-dark mb-1 group-hover:text-forest transition-colors">
                    {dest.name}
                  </h2>
                  <p className="text-xs text-gold-text font-medium mb-3 italic">
                    {dest.tagline}
                  </p>
                  <p className="text-sm text-charcoal/70 mb-4 line-clamp-3 leading-relaxed">
                    {dest.shortDescription}
                  </p>

                  <div className="bg-ivory rounded-xl p-3 border border-neutral-border/60 text-xs text-charcoal/80 mb-4">
                    <strong className="block text-forest-dark mb-1 font-semibold">Best Time to Visit:</strong>
                    <span>{dest.bestTimeToVisit}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between gap-3">
                <Link
                  to={`/destinations/${dest.slug}`}
                  className="w-1/2 text-center py-2.5 px-3 rounded-xl border border-forest text-forest hover:bg-forest hover:text-ivory text-xs font-semibold transition-colors"
                >
                  Explore Guide
                </Link>
                <Link
                  to={`/plan-trip?dest=${dest.slug}`}
                  className="w-1/2 text-center py-2.5 px-3 rounded-xl bg-forest hover:bg-forest-dark text-ivory text-xs font-semibold transition-colors shadow-sm"
                >
                  Plan Trip
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
      {!loading && filtered.length === 0 && <p className="text-center text-charcoal/80 py-8">No destinations match your search. Try another term.</p>}
    </div>
  );
};

export default DestinationsPage;

