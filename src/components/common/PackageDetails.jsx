import React from 'react';
import { Check, X } from 'lucide-react';

const Card = ({ title, children }) => (
  <div className="bg-white rounded-2xl p-6 border border-neutral-border shadow-soft">
    <h3 className="text-forest-dark font-serif font-bold text-lg mb-3">{title}</h3>
    <div className="text-sm text-charcoal/80 leading-relaxed whitespace-pre-line">{children}</div>
  </div>
);

const Items = ({ items, icon: Icon, color }) => (
  <ul className="space-y-2">
    {items.map((item) => <li key={item} className="flex items-start gap-2"><Icon aria-hidden="true" className={`w-4 h-4 shrink-0 mt-0.5 ${color}`} /><span>{item}</span></li>)}
  </ul>
);

/** What staff entered about a package. Each part appears only when it has been filled in. */
export const PackageDetails = ({ item }) => {
  const texts = [['Accommodation', item.accommodation], ['Transport', item.transportation], ['Meals', item.mealPlan], ['Terms', item.terms], ['Cancellation', item.cancellationPolicy]]
    .filter(([, text]) => text);
  const included = item.inclusions ?? [];
  const excluded = item.exclusions ?? [];
  if (!texts.length && !included.length && !excluded.length) return null;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {included.length > 0 && <Card title="Included"><Items items={included} icon={Check} color="text-emerald-700" /></Card>}
      {excluded.length > 0 && <Card title="Not Included"><Items items={excluded} icon={X} color="text-red-700" /></Card>}
      {texts.map(([title, text]) => <Card key={title} title={title}>{text}</Card>)}
    </div>
  );
};

export default PackageDetails;
