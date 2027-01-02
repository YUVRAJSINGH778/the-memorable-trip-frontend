import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

/** Questions that open one at a time. Closed answers stay in the HTML, so search engines and "find in page" can read them. */
export const FaqList = ({ faqs, id }) => {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => {
        const isOpen = open === index;
        const Icon = isOpen ? ChevronUp : ChevronDown;
        return (
          <div key={faq.q} className="bg-white rounded-xl border border-neutral-border overflow-hidden">
            <h3>
              <button type="button" onClick={() => setOpen(isOpen ? null : index)} aria-expanded={isOpen} aria-controls={`${id}-${index}`}
                className="w-full p-5 text-left flex items-center justify-between gap-4 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-dark">
                <span className="text-sm sm:text-base font-serif font-semibold text-forest-dark">{faq.q}</span>
                <Icon className={`w-5 h-5 shrink-0 ${isOpen ? 'text-gold' : 'text-neutral-grey'}`} aria-hidden="true" />
              </button>
            </h3>
            <div id={`${id}-${index}`} hidden={!isOpen} className="px-5 pb-5 pt-1 text-sm text-charcoal/80 leading-relaxed border-t border-neutral-border/40">
              {faq.a}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FaqList;
