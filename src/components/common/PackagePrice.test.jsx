import React from 'react';
import { cleanup, render } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { PackagePrice } from './PackagePrice';

afterEach(cleanup);
const price = { amount: 125000, discountedAmount: null, currency: 'INR', basis: 'PER_PERSON', discountEndsOn: null };

test('without a confirmed price nothing is shown', () => {
  expect(render(<PackagePrice price={null} />).container).toBeEmptyDOMElement();
});

test('the price with its basis', () => {
  expect(render(<PackagePrice price={price} />).container).toHaveTextContent('₹1,25,000 per person');
});

test('a reduced price shows both amounts and the last day', () => {
  const { container } = render(<PackagePrice price={{ ...price, discountedAmount: 99999.5, basis: 'PER_GROUP', discountEndsOn: '2026-12-31' }} />);
  expect(container.querySelector('del')).toHaveTextContent('₹1,25,000');
  expect(container.querySelector('strong')).toHaveTextContent('₹99,999.50');
  expect(container).toHaveTextContent(/per group.*Offer until .*31/);
});
