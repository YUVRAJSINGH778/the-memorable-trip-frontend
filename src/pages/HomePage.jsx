import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, MapPin, Calendar, CheckCircle2, ChevronRight, 
  Sparkles, ShieldCheck, HeartHandshake, PhoneCall, MessageCircle, ChevronDown, ChevronUp, ChevronLeft, ArrowUpRight 
} from 'lucide-react';
import destinationService from '../services/destinationService';
import itineraryService from '../services/itineraryService';
import { prerendered } from '../services/prerendered';
import { previewOf } from '../services/preview';
import { buildWhatsAppUrl, getGeneralTripMessage } from '../utils/whatsapp';
import { useSite } from '../services/siteContent';
import DestinationImage from '../components/common/DestinationImage';
import { PhotoCredit } from '../components/common/PhotoCredits';
import OfferList from '../components/common/OfferList';
import PackagePrice from '../components/common/PackagePrice';
import { GuideCards } from './GuidePage';
import Stars from '../components/common/Stars';
import TravelSearch from '../components/common/TravelSearch';
import JourneyCatalog from '../components/common/JourneyCatalog';
import { SIKKIM_PHOTO, NOHKALIKAI_PHOTO, DAWKI_PHOTO, HOME_HERO_PHOTO } from '../data/destinationPhotos';

const HERO_VIEWS = [
  { src: SIKKIM_PHOTO.src, place: 'Gurudongmar Lake', region: 'Sikkim' },
  { src: NOHKALIKAI_PHOTO.src, place: 'Nohkalikai Falls', region: 'Meghalaya' },
  { src: DAWKI_PHOTO.src, place: 'Umngot River', region: 'Meghalaya' },
];

/** Once staff feature something, the homepage shows only that. Until then it shows everything. */
const featuredOrAll = (items) => {
  const featured = items.filter((item) => item.featured);
  return featured.length ? featured : items;
};

const POINT_ICONS = [ShieldCheck, HeartHandshake, Sparkles, PhoneCall];

export const HomePage = () => {
  const { sections: { home }, banners, faqs, offers, reviews } = useSite();
  const hero = banners.find((banner) => banner.placement === 'home-hero') ?? banners[0];
  const [destinations, setDestinations] = useState(() => featuredOrAll(prerendered('destinations') ?? []));
  const [itineraries, setItineraries] = useState(() => featuredOrAll(prerendered('itineraries') ?? []));
  const [openFaq, setOpenFaq] = useState(null);
  const [heroView, setHeroView] = useState(0);
  // Admin-published custom banners are respected; the curated gallery is only for the built-in hero.
  const hasGallery = !previewOf('banners') && [SIKKIM_PHOTO.src, DAWKI_PHOTO.src, HOME_HERO_PHOTO.src].includes(hero.image);
  const view = hasGallery ? HERO_VIEWS[heroView] : { src: hero.image };
  const changeView = (delta) => setHeroView(index => (index + delta + HERO_VIEWS.length) % HERO_VIEWS.length);

  useEffect(() => {
    destinationService.getAllDestinations().then((all) => setDestinations(featuredOrAll(all)));
    itineraryService.getAllItineraries().then((all) => setItineraries(featuredOrAll(all)));
  }, []);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="home-journey coast-home pb-20">
      <section className="coast-container coast-hero-wrap">
        <div className="coast-hero">
          <DestinationImage key={view.src} src={view.src} sizes="(min-width: 1440px) 1320px, 100vw" loading="eager" priority className="coast-cover" />
          <div className="coast-hero-shade" aria-hidden="true" />
          <div className="coast-hero-copy">
            <h1>{hero.heading}<span>{hero.accent}</span></h1>
            <p>{hero.body}</p>
            <div className="coast-hero-links">
              <Link to="/destinations" className="coast-hero-link">Explore Destinations <ChevronRight size={18} /></Link>
              <a href={buildWhatsAppUrl(getGeneralTripMessage())} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Talk to Expert</a>
            </div>
          </div>
          {hasGallery && (
            <div className="coast-view-controls" role="group" aria-label="Destination photo gallery">
              <div className="coast-view-name" aria-live="polite">
                <MapPin size={19} aria-hidden="true" />
                <div><strong>{view.place}</strong><span>{view.region}, India</span></div>
              </div>
              <div className="coast-view-nav">
                <button type="button" onClick={() => changeView(-1)} aria-label="Previous destination photo"><ChevronLeft size={21} /></button>
                <span className="coast-view-progress">{heroView + 1} / {HERO_VIEWS.length}</span>
                <button type="button" onClick={() => changeView(1)} aria-label="Next destination photo"><ChevronRight size={21} /></button>
              </div>
            </div>
          )}
          <PhotoCredit src={view.src} />
        </div>
        <TravelSearch destinations={destinations} />
      </section>
      <OfferList offers={offers} />
      <JourneyCatalog itineraries={itineraries} destinations={destinations} copy={home.itineraries} />

      <section className="coast-container coast-destinations" aria-labelledby="discover-heading">
        <div className="coast-section-title">
          <div><p className="coast-kicker">{home.destinations.eyebrow}</p><h2 id="discover-heading">{home.destinations.heading}</h2></div>
          <Link to="/destinations" className="coast-text-link">{home.destinations.link} <ChevronRight size={18} /></Link>
        </div>
        <div className="coast-destination-grid">
          {destinations.map(dest => (
            <article key={dest.slug} className="coast-destination">
              <Link to={`/destinations/${dest.slug}`} aria-label={`View ${dest.name} destination — ${dest.suggestedDuration}`} className="coast-destination-photo">
                <DestinationImage src={dest.cardImage || dest.heroImage} alt={dest.name} sizes="(min-width: 1024px) 36vw, 100vw" className="coast-cover" />
                <span className="coast-destination-time"><MapPin size={14} /> {dest.suggestedDuration}</span>
              </Link>
              <div className="coast-destination-copy">
                <h3>{dest.name}</h3><p>{dest.tagline}</p>
                <div className="coast-destination-actions">
                  <Link to={`/destinations/${dest.slug}`}>Explore guide <ChevronRight size={16} /></Link>
                  <Link to={`/plan-trip?dest=${dest.slug}`} className="coast-mini-cta">Plan trip</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. THE THREE EXPERIENCES (HYBRID MODEL) */}
      <section className="below-fold max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-text">{home.approach.eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-forest-dark mt-2">
            {home.approach.heading}
          </h2>
          <p className="text-charcoal/70 mt-3 text-base">
            {home.approach.text}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-neutral-border shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center text-forest mb-6">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-forest-dark mb-3">{home.approach.destinations.title}</h3>
              <p className="text-sm text-charcoal/70 leading-relaxed mb-6">
                {home.approach.destinations.text}
              </p>
            </div>
            <Link to="/destinations" className="text-forest font-semibold text-sm inline-flex items-center gap-1.5 hover:text-gold transition-colors">
              <span>{home.approach.destinations.link}</span>
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-neutral-border shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-gold/15 rounded-xl flex items-center justify-center text-gold-dark mb-6">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-forest-dark mb-3">{home.approach.itineraries.title}</h3>
              <p className="text-sm text-charcoal/70 leading-relaxed mb-6">
                {home.approach.itineraries.text}
              </p>
            </div>
            <Link to="/itineraries" className="text-forest font-semibold text-sm inline-flex items-center gap-1.5 hover:text-gold transition-colors">
              <span>{home.approach.itineraries.link}</span>
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="bg-forest-dark text-ivory p-8 rounded-2xl shadow-elevated border border-gold/40 flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <div className="w-12 h-12 bg-gold rounded-xl flex items-center justify-center text-forest-dark mb-6">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-ivory mb-3">{home.approach.customTrip.title}</h3>
              <p className="text-sm text-ivory/80 leading-relaxed mb-6">
                {home.approach.customTrip.text}
              </p>
            </div>
            <Link 
              to="/plan-trip" 
              className="relative z-10 w-full py-3 px-4 rounded-xl bg-gold hover:bg-gold-dark text-forest-dark font-bold text-sm text-center transition-colors shadow-md"
            >
              {home.approach.customTrip.link}
            </Link>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE THE MEMORABLE TRIP */}
      <section className="below-fold bg-forest-dark text-ivory py-20 border-y border-forest-light/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">{home.philosophy.eyebrow}</span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-ivory mt-2 mb-6 leading-tight">
                {home.philosophy.heading} <br />
                <span className="text-gold italic font-normal">{home.philosophy.accent}</span>
              </h2>
              <p className="text-ivory/80 leading-relaxed mb-8 text-base">
                {home.philosophy.text}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {home.philosophy.points.map((point, index) => {
                  const Icon = POINT_ICONS[index % POINT_ICONS.length];
                  return (
                    <div key={point.title} className="space-y-2">
                      <div className="flex items-center gap-2.5 text-gold font-semibold text-base">
                        <Icon className="w-5 h-5" />
                        <span>{point.title}</span>
                      </div>
                      <p className="text-xs text-ivory/70 leading-relaxed">
                        {point.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Visual editorial card */}
            <div className="relative rounded-2xl overflow-hidden border border-gold/40 shadow-elevated p-8 bg-forest">
              <div className="text-gold text-4xl font-serif mb-4 font-bold">“</div>
              <p className="text-ivory text-lg font-serif italic leading-relaxed mb-6">
                {home.philosophy.quote}
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-forest-light/60">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold font-serif text-lg">
                  TMT
                </div>
                <div>
                  <p className="font-semibold text-ivory text-sm">{home.philosophy.quoteName}</p>
                  <p className="text-xs text-gold-light">{home.philosophy.quoteRole}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW THE PLANNING PROCESS WORKS */}
      <section className="below-fold max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-text">{home.process.eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-forest-dark mt-2">
            {home.process.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {home.process.steps.map((item, index) => (
            <div key={item.title} className="bg-white p-6 rounded-2xl border border-neutral-border shadow-soft relative">
              <span className="text-3xl font-serif font-bold text-gold/40 block mb-3">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-lg font-serif font-bold text-forest-dark mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. TESTIMONIALS: shown only when confirmed entries exist */}
      {reviews.length > 0 && (
        <section className="below-fold bg-ivory-subtle py-16 border-y border-neutral-border/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-text">{home.reviews.eyebrow}</span>
              <h2 className="text-3xl font-serif font-bold text-forest-dark mt-2">
                {home.reviews.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {reviews.map((t) => (
                <div key={t.id} className="bg-white p-6 rounded-2xl border border-neutral-border shadow-soft flex flex-col justify-between">
                  <div className="mb-6 space-y-3">
                    <Stars rating={t.rating} />
                    <p className="text-sm text-charcoal/80 italic leading-relaxed">
                      "{t.quote}"
                    </p>
                    {t.photos?.length > 0 && (
                      <div className="flex gap-2">
                        {t.photos.map((photo) => (
                          <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" className="w-20 h-20 rounded-lg object-cover" />
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="pt-4 border-t border-neutral-border">
                    <p className="font-semibold text-forest-dark text-sm">{t.author}</p>
                    <p className="text-xs text-neutral-grey">{[t.location, t.tripType].filter(Boolean).join(' • ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. FAQS ACCORDION */}
      <GuideCards />
      <section className="below-fold max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-text">{home.faqs.eyebrow}</span>
          <h2 className="text-3xl font-serif font-bold text-forest-dark mt-2">
            {home.faqs.heading}
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={index} className="bg-white rounded-xl border border-neutral-border overflow-hidden transition-all">
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-dark"
                >
                  <span className="text-sm sm:text-base font-serif font-semibold text-forest-dark">
                    {faq.q}
                  </span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-gold shrink-0" /> : <ChevronDown className="w-5 h-5 text-neutral-grey shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-charcoal/80 leading-relaxed border-t border-neutral-border/40">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. BOTTOM CTA CONVERSION BANNER */}
      <section className="below-fold max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-forest-dark rounded-3xl p-8 sm:p-14 text-center text-ivory shadow-elevated border border-gold/40 relative overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <span className="text-xs uppercase tracking-widest text-gold font-semibold">{home.closing.eyebrow}</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-ivory">
              {home.closing.heading}
            </h2>
            <p className="text-ivory/80 text-sm sm:text-base leading-relaxed">
              {home.closing.text}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                to="/plan-trip"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gold hover:bg-gold-dark text-forest-dark font-bold text-sm uppercase tracking-wider shadow-lg transition-transform hover:scale-105"
              >
                {home.closing.link}
              </Link>
              <a
                href={buildWhatsAppUrl(getGeneralTripMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#177b46] hover:bg-[#127340] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-105"
              >
                <MessageCircle size={18} />
                <span>{home.closing.whatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

