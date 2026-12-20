import React from 'react';
import { Star } from 'lucide-react';

export const Stars = ({ rating }) => rating ? (
  <p role="img" aria-label={`${rating} of 5 stars`} className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((n) => <Star key={n} aria-hidden="true" className={`w-4 h-4 ${n <= rating ? 'fill-gold text-gold' : 'text-neutral-border'}`} />)}
  </p>
) : null;

export default Stars;
