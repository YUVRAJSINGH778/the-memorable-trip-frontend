import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Clock, Compass, MapPin, MessageSquare } from 'lucide-react';
import guideService, { GUIDE_CATEGORIES, guideDate } from '../services/guideService';
import { prerendered } from '../services/prerendered';
import DestinationImage from '../components/common/DestinationImage';
import { PhotoCredit } from '../components/common/PhotoCredits';
import { guidePhoto } from '../data/locationGallery';
import { tripPhoto, tripsForGuide } from '../data/tripPages';
import GuideCard from '../components/common/GuideCard';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { track } from '../analytics/analytics';
import { useDocumentMeta } from '../seo/useDocumentMeta';
import { guideMeta, staticMeta } from '../seo/meta';

const day = (instant) => (instant ? new Date(instant).toISOString().slice(0, 10) : null);

export const GuideDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [guide, setGuide] = useState(() => prerendered(`guide:${slug}`) ?? null);
  const [loading, setLoading] = useState(() => !prerendered(`guide:${slug}`));
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    if (guide?.slug !== slug) setLoading(true);
    setError(null);
    guideService.getGuideBySlug(slug)
      .then(data => active && setGuide(data))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const shown = !loading && !error && guide ? guide.slug : null;
  useEffect(() => {
    if (shown) track('view_guide', { guide: shown, category: guide?.category });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown]);
  useDocumentMeta(loading ? null : guide && !error ? guideMeta(guide) : staticMeta('*'));

  if (loading) return <div className="py-24 text-center text-neutral-grey">Loading guide…</div>;

  if (error || !guide) {
    return (
      <div className="py-24 max-w-xl mx-auto text-center px-4">
        <h1 className="text-2xl font-serif font-bold text-forest-dark mb-4">Guide Not Found</h1>
        <p className="text-sm text-charcoal/70 mb-6">{error || 'This guide is unavailable.'}</p>
        <Link to="/guides" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-forest text-ivory text-sm">
          <ArrowLeft size={16} aria-hidden="true" /> All Travel Guides
        </Link>
      </div>
    );
  }

  // Links to this website's own pages open without reloading
  const followInternalLinks = (e) => {
    const link = e.target.closest?.('a[href^="/"]');
    if (!link || link.getAttribute('href').startsWith('/guides/') || link.getAttribute('href').startsWith('//') || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(link.getAttribute('href'));
  };

  const cover = guidePhoto(guide);
  const published = guideDate(guide.publishedAt);
  const updated = guide.updatedAt && day(guide.updatedAt) !== day(guide.publishedAt) ? guideDate(guide.updatedAt) : null;
  const destination = guide.destinations?.length === 1 ? guide.destinations[0].slug : null;
  const whatsappUrl = buildWhatsAppUrl(`Hello The Memorable Trip team, I read your guide '${guide.title}' and would like help planning a trip.`);

  return (
    <div className="pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <nav aria-label="Breadcrumb" className="text-xs text-charcoal/60 mb-6">
          <ol className="flex flex-wrap items-center gap-1">
            <li><Link to="/" className="hover:text-forest">Home</Link></li>
            <li aria-hidden="true"><ChevronRight size={12} /></li>
            <li><Link to="/guides" className="hover:text-forest">Travel Guides</Link></li>
            <li aria-hidden="true"><ChevronRight size={12} /></li>
            <li aria-current="page" className="text-charcoal/80 truncate max-w-[16rem] sm:max-w-none">{guide.title}</li>
          </ol>
        </nav>

        <header className="mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-gold-text mb-3">{GUIDE_CATEGORIES[guide.category] ?? 'Travel guide'}</p>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-forest-dark leading-tight mb-4">{guide.title}</h1>
          <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed mb-5">{guide.summary}</p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-charcoal/60">
            <span>By {guide.author}</span>
            {published && <span>Published <time dateTime={guide.publishedAt}>{published}</time></span>}
            {updated && <span>Updated <time dateTime={guide.updatedAt}>{updated}</time></span>}
            <span className="inline-flex items-center gap-1"><Clock size={12} aria-hidden="true" /> {guide.readingMinutes} min read</span>
          </p>
        </header>

        {cover.src && (
          <figure className="relative h-64 sm:h-[26rem] rounded-3xl overflow-hidden bg-forest-dark mb-10">
            <DestinationImage src={cover.src} alt={cover.alt} loading="eager" priority sizes="(min-width: 1024px) 896px, 100vw" className="w-full h-full object-cover" />
            <PhotoCredit src={cover.src} />
          </figure>
        )}

        {/* The text was cleaned by the backend when it was saved: only headings, paragraphs, lists, quotes and links remain */}
        {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
        <article className="guide-article" onClick={followInternalLinks} dangerouslySetInnerHTML={{ __html: guide.body }} />

        <aside className="mt-12 bg-forest-dark text-ivory rounded-3xl p-8 sm:p-10 border border-gold/30 shadow-elevated">
          <h2 className="text-2xl font-serif font-bold mb-3">Planning a trip like this?</h2>
          <p className="text-sm text-ivory/80 leading-relaxed mb-6 max-w-2xl">
            Tell us your dates, who is travelling and how you like to travel. We will suggest a route and send a personalised proposal, with no obligation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to={destination ? `/plan-trip?dest=${destination}` : '/plan-trip'}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gold hover:bg-gold-dark text-forest-dark font-bold text-xs uppercase tracking-wider shadow-lg">
              <Compass size={16} aria-hidden="true" /> Plan Your Custom Trip
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-xs tracking-wide shadow-md">
              <MessageSquare size={16} aria-hidden="true" /> Ask on WhatsApp
            </a>
          </div>
        </aside>
      </div>

      {(guide.destinations?.length > 0 || guide.packages?.length > 0 || tripsForGuide(slug).length > 0) && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16" aria-labelledby="guide-places">
          <h2 id="guide-places" className="text-2xl font-serif font-bold text-forest-dark mb-6">Destinations and sample trips</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guide.destinations?.map((d) => (
              <Link key={`d-${d.slug}`} to={`/destinations/${d.slug}`} className="group flex items-center gap-4 bg-white rounded-2xl border border-neutral-border p-4 shadow-soft hover:border-gold">
                <div className="h-16 w-16 shrink-0 rounded-xl overflow-hidden bg-forest-dark">
                  {d.image && <DestinationImage src={d.image} alt={d.name} sizes="64px" className="w-full h-full object-cover" />}
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gold-text font-bold inline-flex items-center gap-1"><MapPin size={11} aria-hidden="true" /> Destination</p>
                  <p className="font-serif font-bold text-forest-dark group-hover:text-forest-light">{d.name}</p>
                </div>
              </Link>
            ))}
            {guide.packages?.map((p) => (
              <Link key={`p-${p.slug}`} to={`/itineraries/${p.slug}`} className="group flex items-center gap-4 bg-white rounded-2xl border border-neutral-border p-4 shadow-soft hover:border-gold">
                <div className="h-16 w-16 shrink-0 rounded-xl overflow-hidden bg-forest-dark">
                  {p.image && <DestinationImage src={p.image} alt={p.title} sizes="64px" className="w-full h-full object-cover" />}
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gold-text font-bold">Sample itinerary{p.suggestedDuration ? ` · ${p.suggestedDuration}` : ''}</p>
                  <p className="font-serif font-bold text-forest-dark group-hover:text-forest-light leading-snug">{p.title}</p>
                </div>
              </Link>
            ))}
            {tripsForGuide(slug).map((trip) => (
              <Link key={`t-${trip.slug}`} to={`/trips/${trip.slug}`} className="group flex items-center gap-4 bg-white rounded-2xl border border-neutral-border p-4 shadow-soft hover:border-gold">
                <div className="h-16 w-16 shrink-0 rounded-xl overflow-hidden bg-forest-dark">
                  <DestinationImage src={tripPhoto(trip)} alt="" sizes="64px" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gold-text font-bold">Trip plan</p>
                  <p className="font-serif font-bold text-forest-dark group-hover:text-forest-light leading-snug">{trip.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {guide.related?.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16" aria-labelledby="guide-related">
          <h2 id="guide-related" className="text-2xl font-serif font-bold text-forest-dark mb-6">Related guides</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {guide.related.map((g) => <GuideCard key={g.slug} guide={g} headingLevel="h3" />)}
          </div>
        </section>
      )}
    </div>
  );
};

export default GuideDetailPage;
