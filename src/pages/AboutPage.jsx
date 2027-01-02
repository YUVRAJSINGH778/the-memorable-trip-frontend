import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Heart, Shield, CheckCircle } from 'lucide-react';
import ContentSections from '../components/common/ContentSections';
import ReviewList from '../components/common/ReviewList';
import { ABOUT_SECTIONS } from '../data/pageSeo';
import { useSite } from '../services/siteContent';

const VALUE_STYLES = [
  { Icon: Heart, colors: 'bg-forest/10 flex items-center justify-center text-forest' },
  { Icon: Shield, colors: 'bg-gold/20 flex items-center justify-center text-gold-dark' },
  { Icon: CheckCircle, colors: 'bg-forest/10 flex items-center justify-center text-forest' },
];

export const AboutPage = () => {
  const { sections: { about }, reviews } = useSite();
  return (
    <div className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 pb-24">
      {/* Hero Narrative */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-widest text-gold-text font-semibold">{about.eyebrow}</span>
        <h1 className="text-4xl sm:text-5xl font-serif font-bold text-forest-dark">
          {about.heading}
        </h1>
        <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed font-light">
          {about.text}
        </p>
      </div>

      {/* Origin & Northeast Focus */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-neutral-border shadow-soft space-y-6">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark">
          {about.storyHeading}
        </h2>
        {about.story.map((paragraph) => (
          <p key={paragraph} className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Core Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {about.values.map((value, index) => {
          const { Icon, colors } = VALUE_STYLES[index % VALUE_STYLES.length];
          return (
            <div key={value.title} className="bg-white p-6 rounded-2xl border border-neutral-border shadow-soft">
              <div className={`w-10 h-10 rounded-xl ${colors} mb-4`}>
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-forest-dark mb-2">{value.title}</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                {value.text}
              </p>
            </div>
          );
        })}
      </div>

      <ContentSections sections={ABOUT_SECTIONS} />

      {reviews.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark">What travellers say</h2>
          <ReviewList reviews={reviews} />
        </section>
      )}

      {/* Partnership Note */}
      {about.partnerNote && (
        <div className="bg-ivory rounded-2xl p-6 border border-neutral-border text-center max-w-2xl mx-auto">
          <p className="text-xs text-charcoal/70 leading-relaxed">
            {about.partnerNote}
          </p>
        </div>
      )}

      {/* CTA */}
      <div className="text-center pt-4">
        <Link
          to="/plan-trip"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-forest hover:bg-forest-dark text-ivory text-xs uppercase tracking-wider font-bold shadow-elevated transition-transform hover:scale-105"
        >
          <Compass size={16} />
          <span>{about.link}</span>
        </Link>
      </div>
    </div>
  );
};

export default AboutPage;
