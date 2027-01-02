import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { prerendered } from '../services/prerendered';
import guideService from '../services/guideService';
import { guidesFor } from './DestinationDetailPage';
import GuideCard from '../components/common/GuideCard';

export function GuideCards({ destination }) {
  const [items, setItems] = useState(() => prerendered('guides') ?? []);
  useEffect(() => {
    let active = true;
    guideService.getAllGuides().then(list => { if (active) setItems(list); });
    return () => { active = false; };
  }, []);
  const visible = destination ? guidesFor(destination, items) : items.slice(0, 6);
  if (!visible.length) return null;
  return <section className="max-w-7xl mx-auto px-5">
    <h2 className="text-4xl font-serif text-forest mb-8">Travel guides</h2>
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {visible.map(g => <GuideCard key={g.slug} guide={g} headingLevel="h3" />)}
    </div>
    <Link to="/guides" className="inline-block mt-6 font-semibold underline">Explore all travel guides</Link>
  </section>;
}
