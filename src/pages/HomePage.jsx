import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, MapPin, Calendar, CheckCircle2, ChevronRight, 
  Sparkles, ShieldCheck, HeartHandshake, PhoneCall, MessageCircle, ChevronDown, ChevronUp 
} from 'lucide-react';
import destinationService from '../services/destinationService';
import itineraryService from '../services/itineraryService';
import { prerendered } from '../services/prerendered';
import { buildWhatsAppUrl, getGeneralTripMessage } from '../utils/whatsapp';
import { useSite } from '../services/siteContent';
import DestinationImage from '../components/common/DestinationImage';
import { PhotoCredit } from '../components/common/PhotoCredits';
import OfferList from '../components/common/OfferList';
import PackagePrice from '../components/common/PackagePrice';
import Stars from '../components/common/Stars';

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

  useEffect(() => {
    destinationService.getAllDestinations().then((all) => setDestinations(featuredOrAll(all)));
    itineraryService.getAllItineraries().then((all) => setItineraries(featuredOrAll(all)));
  }, []);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="space-y-24 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-forest-dark overflow-hidden">
        {/* Scenic Background with Overlay */}
        <DestinationImage
          src={hero.image}
          sizes="100vw"
          loading="eager"
          priority
          className="absolute inset-0 w-full h-full object-cover opacity-40 transform scale-105 transition-transform duration-10000 hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/60 to-forest-dark/80" />
        <PhotoCredit src={hero.image} />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-16">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-forest-light/60 border border-gold/40 text-gold-light text-xs uppercase tracking-widest font-semibold mb-6 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>{hero.badge}</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-ivory tracking-tight leading-tight sm:leading-none mb-6">
            {hero.heading} <br />
            <span className="italic text-gold font-normal">{hero.accent}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-ivory/85 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            {hero.body}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/plan-trip"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-gold to-gold-accent hover:from-gold-dark hover:to-gold text-forest-dark font-bold text-sm tracking-wider uppercase shadow-elevated hover:shadow-gold-glow transition-all duration-300 transform hover:-translate-y-1"
            >
              <Compass className="w-5 h-5" />
              <span>Plan Your Custom Trip</span>
            </Link>

            <Link
              to="/destinations"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-forest/80 hover:bg-forest text-ivory font-medium text-sm tracking-wide border border-gold/30 hover:border-gold transition-all duration-300"
            >
              <span>Explore Destinations</span>
              <ChevronRight className="w-4 h-4 text-gold" />
            </Link>

            <a
              href={buildWhatsAppUrl(getGeneralTripMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/30 text-white font-medium text-sm border border-[#25D366]/40 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Talk to Expert</span>
            </a>
          </div>
        </div>
      </section>

      <OfferList offers={offers} />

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

      {/* 3. DESTINATION SHOWCASE */}
      <section className="below-fold bg-ivory-subtle py-16 border-y border-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-text">{home.destinations.eyebrow}</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-forest-dark mt-2">
                {home.destinations.heading}
              </h2>
            </div>
            <Link to="/destinations" className="text-forest font-semibold text-sm inline-flex items-center gap-1 mt-4 sm:mt-0 hover:text-gold">
              <span>{home.destinations.link}</span>
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {destinations.map((dest) => (
              <div key={dest.id} className="group bg-white rounded-2xl overflow-hidden border border-neutral-border shadow-soft hover:shadow-elevated transition-all flex flex-col">
                <div className="relative h-64 overflow-hidden bg-forest-dark">
                  <DestinationImage
                    src={dest.cardImage || dest.heroImage}
                    alt={dest.name}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-forest-dark/80 backdrop-blur-sm text-gold px-3 py-1 rounded-full text-xs font-semibold border border-gold/30">
                    {dest.suggestedDuration}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-forest-dark mb-1 group-hover:text-forest transition-colors">
                      {dest.name}
                    </h3>
                    <p className="text-xs text-gold-text font-medium mb-3 italic">
                      {dest.tagline}
                    </p>
                    <p className="text-sm text-charcoal/70 line-clamp-3 mb-4 leading-relaxed">
                      {dest.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-border flex items-center justify-between">
                    <Link
                      to={`/destinations/${dest.slug}`}
                      className="text-forest text-sm font-semibold hover:text-gold transition-colors"
                    >
                      Explore Guide &rarr;
                    </Link>
                    <Link
                      to={`/plan-trip?dest=${dest.slug}`}
                      className="text-xs uppercase tracking-wider font-bold px-3 py-1.5 rounded-lg bg-ivory text-forest-dark hover:bg-gold hover:text-forest-dark transition-colors"
                    >
                      Plan Trip
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SAMPLE ITINERARIES INSPIRATION */}
      <section className="below-fold max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-text">{home.itineraries.eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-forest-dark mt-2">
            {home.itineraries.heading}
          </h2>
          <p className="text-charcoal/70 mt-3 text-sm sm:text-base">
            {home.itineraries.text}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {itineraries.map((itinerary) => (
            <div key={itinerary.id} className="bg-white rounded-2xl border border-neutral-border p-6 shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-neutral-grey mb-3 pb-3 border-b border-neutral-border">
                  <span className="font-semibold text-forest flex items-center gap-1">
                    <MapPin size={14} /> {itinerary.destinationName}
                  </span>
                  <span className="bg-ivory px-2.5 py-1 rounded-md text-charcoal font-medium">
                    {itinerary.suggestedDuration}
                  </span>
                </div>

                <h3 className="text-xl font-serif font-bold text-forest-dark mb-2 leading-snug">
                  {itinerary.title}
                </h3>
                <p className="text-xs text-charcoal/70 mb-4 leading-relaxed line-clamp-3">
                  {itinerary.summary}
                </p>
                <PackagePrice price={itinerary.price} className="text-sm text-forest-dark mb-4" />

                {/* Highlights list */}
                <div className="space-y-1.5 mb-6">
                  {itinerary.highlights?.slice(0, 3).map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-charcoal/80">
                      <CheckCircle2 size={14} className="text-gold shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-border flex items-center justify-between">
                <Link
                  to={`/itineraries/${itinerary.slug}`}
                  className="text-xs font-semibold text-forest hover:text-gold"
                >
                  View Day-by-Day Plan
                </Link>
                <Link
                  to={`/plan-trip?itinerary=${itinerary.slug}`}
                  className="text-xs font-bold px-3 py-1.5 rounded-lg bg-forest text-ivory hover:bg-forest-dark transition-colors"
                >
                  Request Custom Version
                </Link>
              </div>
            </div>
          ))}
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
                  className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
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
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-105"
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
