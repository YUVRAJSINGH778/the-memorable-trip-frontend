import React from 'react';
import { Shield } from 'lucide-react';

/** Paragraph text; {email} becomes a link to the page's email address. */
const withEmail = (text, email) => text.split('{email}').flatMap((part, index) => (index === 0
  ? [part]
  : [<a key={index} href={`mailto:${email}`} className="text-forest underline">{email}</a>, part]));

const Block = ({ block, email }) => {
  if (block.list) {
    return (
      <ul className="list-disc pl-5 space-y-1">
        {block.list.map((item) => <li key={item}>{item}</li>)}
      </ul>
    );
  }
  if (block.note) return <p className="pt-1 text-xs text-neutral-grey italic">{block.note}</p>;
  return <p>{withEmail(block.text, email)}</p>;
};

/** Layout shared by the Privacy Policy and the Terms of Service. */
export const LegalPage = ({ content }) => (
  <div className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-24">
    <div>
      {content.badge && (
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/20 text-gold-dark text-xs font-semibold mb-3">
          <Shield size={14} /> {content.badge}
        </div>
      )}
      <h1 className="text-3xl sm:text-4xl font-serif font-bold text-forest-dark">
        {content.heading}
      </h1>
      <p className="text-xs text-neutral-grey mt-1">{content.updated}</p>
    </div>

    <div className="bg-white rounded-2xl p-8 border border-neutral-border shadow-soft space-y-6 text-sm text-charcoal/80 leading-relaxed">
      {content.sections.map((section) => (
        <section key={section.heading} className="space-y-2">
          <h2 className="text-lg font-serif font-bold text-forest-dark">{section.heading}</h2>
          {section.blocks.map((block, index) => <Block key={index} block={block} email={content.email} />)}
        </section>
      ))}
    </div>
  </div>
);

export default LegalPage;
