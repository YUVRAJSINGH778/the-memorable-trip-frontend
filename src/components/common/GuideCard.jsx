import React from 'react';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import DestinationImage from './DestinationImage';
import { guidePhoto } from '../../data/locationGallery';
import { GUIDE_CATEGORIES } from '../../services/guideService';

/** One guide in a list: photo, category, title, summary and reading time. */
export const GuideCard = ({ guide, headingLevel = 'h2' }) => {
  const Heading = headingLevel;
  const cover = guidePhoto(guide);
  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-neutral-border shadow-soft hover:shadow-elevated transition-shadow flex flex-col">
      <a href={`/guides/${guide.slug}`} className="block relative h-48 bg-forest-dark overflow-hidden" tabIndex={-1} aria-hidden="true">
        {cover.src
          ? <DestinationImage src={cover.src} alt={cover.alt} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          : <div className="w-full h-full flex items-center justify-center text-gold/60"><BookOpen size={40} /></div>}
      </a>
      <div className="p-6 flex flex-col flex-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-gold-text mb-2">{GUIDE_CATEGORIES[guide.category] ?? 'Travel guide'}</p>
        <Heading className="text-lg font-serif font-bold text-forest-dark leading-snug mb-2">
          <a href={`/guides/${guide.slug}`} className="hover:text-forest-light">{guide.title}</a>
        </Heading>
        <p className="text-sm text-charcoal/75 leading-relaxed mb-4 flex-1">{guide.summary}</p>
        <div className="flex items-center justify-between text-xs text-charcoal/60">
          <span className="inline-flex items-center gap-1"><Clock size={13} aria-hidden="true" /> {guide.readingMinutes} min read</span>
          <a href={`/guides/${guide.slug}`} className="inline-flex items-center gap-1 font-semibold text-forest hover:text-gold-text" aria-label={`Read: ${guide.title}`}>
            Read <ArrowRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
};

export default GuideCard;
