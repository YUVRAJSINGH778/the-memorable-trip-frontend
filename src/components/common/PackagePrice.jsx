import React from 'react';
import { shortDate } from '../../utils/formatters';

const amount = (value, currency) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: value % 1 ? 2 : 0 }).format(value);

/** Only prices that staff confirmed and published arrive here. Without one, nothing is shown. */
export const PackagePrice = ({ price, className = '' }) => {
  if (!price) return null;
  const reduced = price.discountedAmount != null;
  return (
    <p className={className}>
      {reduced && (
        <><span className="sr-only">Regular price </span><del className="opacity-70 mr-1.5">{amount(price.amount, price.currency)}</del><span className="sr-only">Now </span></>
      )}
      <strong>{amount(reduced ? price.discountedAmount : price.amount, price.currency)}</strong>{' '}
      <span className="font-normal opacity-80">{price.basis === 'PER_GROUP' ? 'per group' : 'per person'}</span>
      {reduced && price.discountEndsOn && <span className="block text-xs font-normal opacity-80">Offer until {shortDate(price.discountEndsOn)}</span>}
    </p>
  );
};

export default PackagePrice;
