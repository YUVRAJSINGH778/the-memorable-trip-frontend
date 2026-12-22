import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Compass } from 'lucide-react';
import guideService, { GUIDE_CATEGORIES } from '../services/guideService';
import { prerendered } from '../services/prerendered';
import GuideCard from '../components/common/GuideCard';
import { useDocumentMeta } from '../seo/useDocumentMeta';
import { guidesIndexMeta } from '../seo/meta';

export const GuidesPage = () => {
  const [guides, setGuides] = useState(() => prerendered('guides') ?? null);
  const [params, setParams] = useSearchParams();
  const category = params.get('category');

  useEffect(() => {
    guideService.getAllGuides().then(setGuides);
  }, []);

  const categories = useMemo(() => [...new Set((guides ?? []).map((g) => g.category))].filter((c) => GUIDE_CATEGORIES[c]), [guides]);
  const shown = (guides ?? []).filter((g) => !category || g.category === category);
  useDocumentMeta(guides === null ? null : guidesIndexMeta(guides));

  return (
    <div className="pb-20">
      <section className="bg-forest-dark text-ivory py-16 sm:py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light mb-3">Travel Guides</p>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold mb-4 leading-tight">Northeast India Travel Guides</h1>
          <p className="text-base sm:text-lg text-ivory/80 font-light leading-relaxed">
            Practical advice for planning a trip to Meghalaya, Assam and Sikkim: when to go, how to get there, permits, and what to expect on the ground.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {categories.length > 1 && (
          <nav aria-label="Guide categories" className="flex flex-wrap gap-2 mb-8">
            <button type="button" onClick={() => setParams({})} aria-pressed={!category}
              className={`px-4 py-2 rounded-full text-xs font-semibold border ${!category ? 'bg-forest text-ivory border-forest' : 'bg-white text-forest border-neutral-border hover:border-gold'}`}>
              All guides
            </button>
            {categories.map((c) => (
              <button key={c} type="button" onClick={() => setParams({ category: c })} aria-pressed={category === c}
                className={`px-4 py-2 rounded-full text-xs font-semibold border ${category === c ? 'bg-forest text-ivory border-forest' : 'bg-white text-forest border-neutral-border hover:border-gold'}`}>
                {GUIDE_CATEGORIES[c]}
              </button>
            ))}
          </nav>
        )}

        {guides === null ? (
          <p className="py-16 text-center text-neutral-grey">Loading guides…</p>
        ) : shown.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((guide) => <GuideCard key={guide.slug} guide={guide} />)}
          </div>
        ) : (
          <div className="py-16 text-center max-w-xl mx-auto">
            <h2 className="text-xl font-serif font-bold text-forest-dark mb-3">Our first guides are on their way</h2>
            <p className="text-sm text-charcoal/70 mb-6">In the meantime, our destination pages cover when to go, how long to stay and the highlights of each region.</p>
            <Link to="/destinations" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-ivory text-sm font-semibold">Explore destinations</Link>
          </div>
        )}

        <section className="mt-16 bg-white border border-gold/30 rounded-3xl p-8 sm:p-10 text-center shadow-soft">
          <h2 className="text-2xl font-serif font-bold text-forest-dark mb-3">Ready to plan your own trip?</h2>
          <p className="text-sm text-charcoal/75 max-w-2xl mx-auto mb-6">Tell us your dates, pace and interests. We will suggest a route that suits the season, with no obligation.</p>
          <Link to="/plan-trip" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold hover:bg-gold-dark text-forest-dark font-bold text-xs uppercase tracking-wider shadow-lg">
            <Compass size={16} aria-hidden="true" /> Plan Your Custom Trip
          </Link>
        </section>
      </div>
    </div>
  );
};

export default GuidesPage;
