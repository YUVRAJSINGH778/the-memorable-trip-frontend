import React, { useState } from 'react';
import { Search, MapPin, CalendarDays, UsersRound, Minus, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TravelSearch({ destinations }) {
  const [selected, setSelected] = useState('');
  const [month, setMonth] = useState('');
  const [adults, setAdults] = useState(2);
  const params = new URLSearchParams();
  if (destinations.some(item => item.slug === selected)) params.set('dest', selected);
  if (month) params.set('month', month);
  if (adults !== 2) params.set('adults', String(adults));
  const href = '/plan-trip' + (params.size ? '?' + params : '');
  return (
    <section className="coast-search" aria-label="Start your custom trip">
      <div className="coast-search-field">
        <MapPin size={23} aria-hidden="true" />
        <div>
          <label htmlFor="trip-destination">Destination</label>
          <select id="trip-destination" value={selected} onChange={(e) => setSelected(e.target.value)}>
            <option value="">Where to?</option>
            {destinations.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
          </select>
        </div>
      </div>
      <div className="coast-search-field">
        <CalendarDays size={23} aria-hidden="true" />
        <div>
          <label htmlFor="trip-month">Travel month (optional)</label>
          <input id="trip-month" type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
        </div>
      </div>
      <div className="coast-search-field">
        <UsersRound size={23} aria-hidden="true" />
        <div>
          <span className="coast-field-label" id="trip-adults-label">Adults</span>
          <div className="coast-counter" role="group" aria-labelledby="trip-adults-label">
            <button type="button" disabled={adults === 1} onClick={() => setAdults(v => v - 1)} aria-label="Remove adult"><Minus size={14} /></button>
            <output id="trip-adults" aria-live="polite">{adults}</output>
            <button type="button" disabled={adults === 12} onClick={() => setAdults(v => v + 1)} aria-label="Add adult"><Plus size={14} /></button>
          </div>
        </div>
      </div>
      <Link className="coast-search-button" to={href}><Search size={20} aria-hidden="true" /><span>Continue to trip planner</span></Link>
    </section>
  );
}
