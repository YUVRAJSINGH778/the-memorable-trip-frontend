import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import DestinationImage from './DestinationImage';
import { PhotoCredit } from './PhotoCredits';
import { shortDate } from '../../utils/formatters';

const target = (offer) => {
  if (offer.packageSlug) return `/itineraries/${offer.packageSlug}`;
  if (offer.destinationSlug) return `/destinations/${offer.destinationSlug}`;
  return offer.linkUrl;
};
const LINK = 'inline-flex items-center gap-1 text-sm font-semibold text-forest hover:text-gold-dark';

/** Offers that staff published and that are running today. Nothing is shown without one. */
export const OfferList = ({ offers }) => {
  if (!offers?.length) return null;
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl sm:text-4xl font-serif font-bold text-forest-dark text-center mb-10">Current Offers</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {offers.map((offer) => {
          const to = target(offer);
          const text = <>See details <span className="sr-only">of {offer.title}</span><ChevronRight size={16} aria-hidden="true" /></>;
          return (
            <div key={offer.id ?? 'new'} className="bg-white rounded-2xl overflow-hidden border border-gold/50 shadow-soft">
              {offer.image && (
                <div className="relative h-48 bg-forest-dark">
                  <DestinationImage src={offer.image} alt={offer.title} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="w-full h-full object-cover" />
                  <PhotoCredit src={offer.image} />
                </div>
              )}
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-serif font-bold text-forest-dark">{offer.title}</h3>
                {offer.body && <p className="text-sm text-charcoal/80 leading-relaxed whitespace-pre-line">{offer.body}</p>}
                {offer.endsOn && <p className="text-xs font-semibold text-charcoal">Until {shortDate(offer.endsOn)}</p>}
                {to?.startsWith('/') && <Link to={to} className={LINK}>{text}</Link>}
                {to?.startsWith('https://') && <a href={to} target="_blank" rel="noopener noreferrer" className={LINK}>{text}</a>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default OfferList;
