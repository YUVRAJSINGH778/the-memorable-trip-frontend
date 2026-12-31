import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Clock3, Compass } from 'lucide-react';
import { itineraryPhoto } from '../../data/locationGallery';
import DestinationImage from './DestinationImage';
import PackagePrice from './PackagePrice';

export default function JourneyCatalog({ itineraries, destinations, copy }) {
  const [filter, setFilter] = useState('all');
  const choices = destinations.filter(d => itineraries.some(i => i.destinationSlug === d.slug));
  const active = choices.some(d => d.slug === filter) ? filter : 'all';
  const display = active === 'all' ? itineraries : itineraries.filter(i => i.destinationSlug === active);
  return (
    <section className="coast-container coast-catalog" aria-labelledby="journey-heading">
      <div className="coast-section-title">
        <div><p className="coast-kicker">{copy.eyebrow}</p><h2 id="journey-heading">{copy.heading}</h2><p>{copy.text}</p></div>
        <Link to="/itineraries" className="coast-text-link">All itineraries <ArrowUpRight size={18} /></Link>
      </div>
      <div className="coast-catalog-layout">
        <aside className="coast-filter" aria-label="Filter itineraries">
          <h3><Compass size={19} aria-hidden="true" /> Filter by destination</h3>
          <div className="coast-filter-options">
            <button type="button" aria-pressed={active === 'all'} onClick={() => setFilter('all')}>All journeys</button>
            {choices.map(d => <button type="button" key={d.slug} aria-pressed={active === d.slug} onClick={() => setFilter(d.slug)}>{d.name}</button>)}
          </div>
          <Link className="coast-filter-custom" to="/plan-trip">Customize a trip <ArrowUpRight size={15} /></Link>
        </aside>
        <div className="coast-package-grid">
          {display.map(itinerary => {
            const d = destinations.find(item => item.slug === itinerary.destinationSlug);
            return (
              <article className="coast-package" key={itinerary.slug}>
                <Link to={`/itineraries/${itinerary.slug}`} className="coast-package-photo" aria-label={`Explore ${itinerary.title} — ${itinerary.suggestedDuration}`}>
                  <DestinationImage src={itineraryPhoto(itinerary) || d?.cardImage || d?.heroImage} alt={d?.name || itinerary.destinationName} sizes="(min-width: 1100px) 26vw, (min-width: 650px) 50vw, 100vw" className="coast-cover" />
                  <span className="coast-duration"><Clock3 size={14} aria-hidden="true" /> {itinerary.suggestedDuration}</span>
                </Link>
                <div className="coast-package-copy">
                  <span className="coast-location"><MapPin size={14} aria-hidden="true" /> {itinerary.destinationName}</span>
                  <h3><Link to={`/itineraries/${itinerary.slug}`}>{itinerary.title}</Link></h3>
                  <p>{itinerary.summary}</p>
                  <PackagePrice price={itinerary.price} className="text-sm font-semibold text-forest-dark" />
                  <div className="coast-package-actions">
                    <Link to={`/itineraries/${itinerary.slug}`}>View itinerary <ArrowUpRight size={16} /></Link>
                    <Link className="coast-mini-cta" to={`/plan-trip?dest=${itinerary.destinationSlug}&itinerary=${itinerary.slug}`}>Customize</Link>
                  </div>
                </div>
              </article>
            );
          })}
          {display.length === 0 && <p>No journeys are published right now. <Link to="/plan-trip" className="underline">Plan a custom trip</Link>.</p>}
        </div>
      </div>
    </section>
  );
}
