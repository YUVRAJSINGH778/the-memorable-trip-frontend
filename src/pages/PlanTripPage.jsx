import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShieldCheck, HeartHandshake, PhoneCall } from 'lucide-react';
import { useSite } from '../services/siteContent';
import TripWizard from '../components/enquiries/TripWizard';

const BADGE_ICONS = [ShieldCheck, HeartHandshake, PhoneCall];

export const PlanTripPage = () => {
  const page = useSite().sections.planTripPage;
  const [searchParams] = useSearchParams();
  const initialDestination = searchParams.get('dest') || '';
  const initialMonth = searchParams.get('month') || '';
  const initialAdults = searchParams.get('adults') || '';

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-24">
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-gold-text font-semibold">{page.eyebrow}</span>
        <h1 className="text-4xl sm:text-5xl font-serif font-bold text-forest-dark mt-2 mb-4">
          {page.heading}
        </h1>
        <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed font-light">
          {page.text}
        </p>
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto text-center">
        {page.badges.map((badge, index) => {
          const Icon = BADGE_ICONS[index % BADGE_ICONS.length];
          return (
            <div key={badge} className="flex items-center justify-center gap-2 text-xs font-medium text-forest-dark bg-white p-3 rounded-xl border border-neutral-border shadow-soft">
              <Icon className="w-4 h-4 text-gold shrink-0" />
              <span>{badge}</span>
            </div>
          );
        })}
      </div>

      {/* Multi-Step Wizard */}
      <TripWizard initialDestination={initialDestination} initialMonth={initialMonth} initialAdults={initialAdults} />
    </div>
  );
};

export default PlanTripPage;
