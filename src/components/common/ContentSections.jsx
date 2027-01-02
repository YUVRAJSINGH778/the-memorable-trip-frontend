import React from 'react';
import { Link } from 'react-router-dom';

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Plain text in which [label](/path) becomes a link. */
export const RichText = ({ text }) => {
  const parts = [];
  let end = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, label, href] = match;
    if (match.index > end) parts.push(text.slice(end, match.index));
    const className = 'text-forest font-medium underline hover:text-gold-text';
    // Guides open as full pages, which carry their corrected text
    parts.push(href.startsWith('/') && !href.startsWith('/guides/')
      ? <Link key={match.index} to={href} className={className}>{label}</Link>
      : <a key={match.index} href={href} {...(href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className={className}>{label}</a>);
    end = match.index + whole.length;
  }
  if (end < text.length) parts.push(text.slice(end));
  return <>{parts}</>;
};

const Table = ({ table, label }) => (
  <div className="overflow-x-auto rounded-xl border border-neutral-border" tabIndex={0} role="region" aria-label={label}>
    <table className="w-full text-left text-sm">
      <thead className="bg-ivory text-forest-dark">
        <tr>{table.head.map((cell, i) => <th key={i} scope="col" className="px-3 sm:px-4 py-3 font-semibold">{cell}</th>)}</tr>
      </thead>
      <tbody>
        {table.rows.map((row) => (
          <tr key={row[0]} className="border-t border-neutral-border align-top">
            {row.map((cell, i) => (i === 0
              ? <th key={i} scope="row" className="px-3 sm:px-4 py-3 font-semibold text-forest-dark"><RichText text={cell} /></th>
              : <td key={i} className="px-3 sm:px-4 py-3"><RichText text={cell} /></td>))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Block = ({ block, label }) => {
  if (typeof block === 'string') return <p><RichText text={block} /></p>;
  if (block.list) return <ul className="list-disc pl-5 space-y-2">{block.list.map((item) => <li key={item}><RichText text={item} /></li>)}</ul>;
  return <Table table={block.table} label={label} />;
};

/** Planning information under its own headings: paragraphs, lists and tables. */
export const ContentSections = ({ sections = [] }) => sections.map((section) => (
  <section key={section.heading} className="max-w-4xl space-y-4 text-sm sm:text-base text-charcoal/80 leading-relaxed">
    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-dark">{section.heading}</h2>
    {section.blocks.map((block, index) => <Block key={index} block={block} label={section.heading} />)}
  </section>
));

export default ContentSections;
